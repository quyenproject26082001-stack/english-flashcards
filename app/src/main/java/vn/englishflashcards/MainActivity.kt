package vn.englishflashcards

import android.app.Activity
import android.app.AlertDialog
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.util.AtomicFile
import android.view.WindowInsets
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.IOException
import java.util.Locale
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.concurrent.thread

class MainActivity : Activity() {
    private val speaking by lazy {
        SpeakingBridge(this) { status ->
            if (!isDestroyed) cards.evaluateJavascript("window.onTake?.('" + status + "')", null)
        }
    }
    private val flashcards = FlashcardBridge()
    private lateinit var drive: DriveBackup
    private lateinit var cards: WebView
    private lateinit var progress: AtomicFile
    private val progressLock = Any()
    private val pickerBusy = AtomicBoolean(false)
    private val exportFile get() = File(cacheDir, "english-flashcards-backup.json")

    private val speechLock = Any()
    private var speech: TextToSpeech? = null
    private var speechStatus: Int? = null

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        progress = AtomicFile(File(filesDir, "toeic-progress-v1.json"))
        drive = DriveBackup(this, flashcards::load) { script ->
            if (!isFinishing && !isDestroyed) cards.evaluateJavascript(script, null)
        }
        pickerBusy.set(savedInstanceState?.getBoolean("pickerBusy") == true)

        val mainHandler = Handler(Looper.getMainLooper())
        speech = TextToSpeech(applicationContext) { status ->
            mainHandler.post {
                synchronized(speechLock) {
                    if (speech != null) speechStatus = status
                }
            }
        }

        val assets = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        cards = WebView(this).apply {
            setBackgroundColor(Color.rgb(241, 245, 249))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.blockNetworkLoads = true
            addJavascriptInterface(speaking, "SpeakingDevice")
            addJavascriptInterface(flashcards, "ToeicAndroid")
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
                    val url = request.url.toString()
                    val allowed = if (request.isForMainFrame) url == PAGE_URL else url in LOCAL_RESOURCES
                    if (allowed && request.method == "GET") {
                        assets.shouldInterceptRequest(request.url)?.let { return it }
                    }
                    return WebResourceResponse("text/plain", "UTF-8", 403, "Forbidden", emptyMap(), null)
                }

                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    if (request.isForMainFrame && request.url.toString() == PAGE_URL) return false
                    if (request.isForMainFrame && request.hasGesture() && request.url.scheme in setOf("http", "https")) {
                        try {
                            startActivity(Intent(Intent.ACTION_VIEW, request.url))
                        } catch (_: ActivityNotFoundException) {
                            notifyUser(R.string.no_browser)
                        }
                    }
                    return true
                }

                override fun onPageFinished(view: WebView, url: String) {
                    if (url != PAGE_URL) return
                    view.evaluateJavascript("typeof ToeicFlashcards === 'function' && typeof ReactDOM.createRoot === 'function' && typeof BY_ID !== 'undefined'") { ready ->
                        if (ready != "true" && !isFinishing && !isDestroyed) {
                            AlertDialog.Builder(this@MainActivity)
                                .setTitle(R.string.load_error_title)
                                .setMessage(R.string.load_error_message)
                                .setPositiveButton(android.R.string.ok, null)
                                .show()
                        }
                    }
                }
            }
        }

        val content = FrameLayout(this).apply {
            setBackgroundColor(Color.rgb(55, 48, 163))
            addView(cards)
        }
        if (Build.VERSION.SDK_INT >= 35) {
            content.setOnApplyWindowInsetsListener { view, insets ->
                val area = insets.getInsets(
                    WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout() or WindowInsets.Type.ime()
                )
                view.setPadding(area.left, area.top, area.right, area.bottom)
                insets
            }
        }
        setContentView(content)
        cards.loadUrl(PAGE_URL)
    }

    private inner class FlashcardBridge {
        @JavascriptInterface
        fun load(): String? = synchronized(progressLock) {
            try {
                progress.readFully().toString(Charsets.UTF_8)
            } catch (_: IOException) {
                null
            }
        }

        @JavascriptInterface
        fun driveCommand(op: String, value: String) {
            runOnUiThread { drive.command(op, value) }
        }

        @JavascriptInterface
        fun save(json: String): Boolean = persist(json, false)

        @JavascriptInterface
        fun saveRestored(json: String): Boolean = persist(json, true)

        private fun persist(json: String, restored: Boolean): Boolean = synchronized(progressLock) {
            val output = try {
                progress.startWrite()
            } catch (_: IOException) {
                return@synchronized false
            }
            try {
                output.write(json.toByteArray(Charsets.UTF_8))
                progress.finishWrite(output)
                val hash = DriveBackup.digest(json)
                runOnUiThread { if (restored) drive.didRestore(hash) else drive.saved(hash) }
                true
            } catch (_: IOException) {
                progress.failWrite(output)
                false
            }
        }

        @JavascriptInterface
        fun speak(text: String): String = speakEnglish(text, null)

        @JavascriptInterface
        fun speakAccent(text: String, accent: String): String {
            val locale = if (accent == "UK") Locale.UK else Locale.US
            return speakEnglish(text, locale)
        }

        private fun speakEnglish(text: String, locale: Locale?): String = synchronized(speechLock) {
            val engine = speech
            if (speechStatus == null) return@synchronized getString(R.string.speech_starting)
            if (engine == null || speechStatus != TextToSpeech.SUCCESS) {
                return@synchronized getString(R.string.speech_failed)
            }
            val voices = engine.voices.orEmpty().filter { voice ->
                voice.locale.language == Locale.ENGLISH.language && !voice.isNetworkConnectionRequired &&
                    TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED !in voice.features.orEmpty()
            }
            val preferred = locale ?: Locale.US
            val matching = voices.firstOrNull { it.locale.country == preferred.country }
            if (locale != null && matching == null) {
                return@synchronized getString(R.string.accent_install, locale.toLanguageTag())
            }
            val voice = matching ?: voices.firstOrNull()
            if (voice == null || engine.setVoice(voice) != TextToSpeech.SUCCESS) {
                return@synchronized getString(R.string.speech_install)
            }
            engine.setSpeechRate(0.9f)
            if (engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, "english-flashcard") == TextToSpeech.SUCCESS) {
                ""
            } else {
                getString(R.string.speech_failed)
            }
        }

        @JavascriptInterface
        fun stop() {
            stopSpeaking()
        }

        @JavascriptInterface
        fun importProgress() {
            if (!pickerBusy.compareAndSet(false, true)) return
            runOnUiThread {
                openPicker(Intent.ACTION_OPEN_DOCUMENT, IMPORT_REQUEST)
            }
        }

        @JavascriptInterface
        fun exportProgress(json: String) {
            if (!pickerBusy.compareAndSet(false, true)) return
            val bytes = json.toByteArray(Charsets.UTF_8)
            if (bytes.size > MAX_BACKUP_BYTES) {
                completeOperation(R.string.backup_too_large)
                return
            }
            try {
                exportFile.writeBytes(bytes)
            } catch (_: IOException) {
                completeOperation(R.string.export_failed)
                return
            }
            runOnUiThread {
                openPicker(Intent.ACTION_CREATE_DOCUMENT, EXPORT_REQUEST)
            }
        }
    }

    @Suppress("DEPRECATION")
    private fun openPicker(action: String, requestCode: Int) {
        if (isFinishing || isDestroyed) {
            completeOperation()
            return
        }
        val intent = Intent(action).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = "application/json"
            if (requestCode == EXPORT_REQUEST) {
                putExtra(Intent.EXTRA_TITLE, "toeic-progress-${System.currentTimeMillis()}.json")
            }
        }
        try {
            startActivityForResult(intent, requestCode)
        } catch (_: ActivityNotFoundException) {
            completeOperation(R.string.no_file_picker)
        }
    }

    @Deprecated("Android delivers document picker results through this callback.")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (drive.result(requestCode, resultCode, data)) return
        if (requestCode != IMPORT_REQUEST && requestCode != EXPORT_REQUEST) return
        val uri = data?.data?.takeIf { resultCode == RESULT_OK && it.scheme == "content" }
        if (uri == null) {
            completeOperation()
        } else if (requestCode == IMPORT_REQUEST) {
            importBackup(uri)
        } else {
            thread(name = "flashcards-export") {
                val message = try {
                    val output = contentResolver.openOutputStream(uri, "wt") ?: throw IOException("No output stream")
                    output.use { stream -> exportFile.inputStream().use { it.copyTo(stream) } }
                    R.string.export_done
                } catch (_: IOException) {
                    R.string.export_failed
                } catch (_: SecurityException) {
                    R.string.export_failed
                }
                completeOperation(message)
            }
        }
    }

    private fun importBackup(uri: Uri) {
        thread(name = "flashcards-import") {
            try {
                val input = contentResolver.openInputStream(uri) ?: throw IOException("No input stream")
                val output = ByteArrayOutputStream()
                input.use {
                    val buffer = ByteArray(8192)
                    while (true) {
                        val count = it.read(buffer)
                        if (count < 0) break
                        if (output.size() + count > MAX_BACKUP_BYTES) {
                            completeOperation(R.string.backup_too_large)
                            return@thread
                        }
                        output.write(buffer, 0, count)
                    }
                }
                val argument = JSONObject.quote(output.toByteArray().toString(Charsets.UTF_8).removePrefix("\uFEFF"))
                    .replace("\u2028", "\\u2028")
                    .replace("\u2029", "\\u2029")
                runOnUiThread { deliverBackup(argument) }
            } catch (_: IOException) {
                completeOperation(R.string.import_failed)
            } catch (_: SecurityException) {
                completeOperation(R.string.import_failed)
            }
        }
    }

    private fun deliverBackup(argument: String, attempts: Int = 25) {
        if (isFinishing || isDestroyed) {
            completeOperation()
            return
        }
        cards.evaluateJavascript("typeof window.receiveToeicBackup === 'function'") { ready ->
            if (isFinishing || isDestroyed) {
                completeOperation()
            } else if (ready == "true") {
                cards.evaluateJavascript("window.receiveToeicBackup($argument)", null)
                completeOperation()
            } else if (attempts > 0) {
                cards.postDelayed({ deliverBackup(argument, attempts - 1) }, 200)
            } else {
                completeOperation(R.string.import_failed)
            }
        }
    }

    private fun completeOperation(message: Int? = null) {
        exportFile.delete()
        pickerBusy.set(false)
        if (message != null) runOnUiThread { notifyUser(message) }
    }

    private fun notifyUser(message: Int) {
        if (!isFinishing && !isDestroyed) Toast.makeText(this, message, Toast.LENGTH_SHORT).show()
    }

    private fun stopSpeaking() {
        synchronized(speechLock) { speech?.stop() }
    }

    override fun onResume() {
        super.onResume()
        speaking.active = true
        drive.resume()
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 31) {
            val status = if (grantResults.firstOrNull() == android.content.pm.PackageManager.PERMISSION_GRANTED) "ready" else "denied"
            cards.evaluateJavascript("window.onTake?.('" + status + "')", null)
        }
    }

    override fun onPause() {
        speaking.active = false
        speaking.stop()
        cards.evaluateJavascript("window.dispatchEvent(new Event('toeic-flush'))", null)
        stopSpeaking()
        drive.pause()
        super.onPause()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        outState.putBoolean("pickerBusy", pickerBusy.get())
        super.onSaveInstanceState(outState)
    }

    override fun onDestroy() {
        drive.close()
        synchronized(speechLock) {
            speech?.stop()
            speech?.shutdown()
            speech = null
        }
        (cards.parent as? FrameLayout)?.removeView(cards)
        cards.destroy()
        super.onDestroy()
    }

    private companion object {
        const val ASSET_ROOT = "https://appassets.androidplatform.net/assets/"
        const val PAGE_URL = ASSET_ROOT + "index.html"
        val LOCAL_RESOURCES = setOf("original.js", "vocabulary.js", "alignment.js", "coach.js", "study.js", "curriculum.js", "grammar-contexts.js", "grammar.js", "workplace.js", "grammar-ui.js", "grammar.css", "speaking-sets.js", "speaking.js", "speaking-ipa.js", "speaking-ui.js", "speaking.css", "vocab-map.js", "vocab.js", "vocab.css", "writing-bank.js", "writing.js", "writing.css", "meaning-bank.js", "meaning-contexts.js", "meaning.js", "meaning.css", "app.js", "study.css")
            .map { ASSET_ROOT + it }
            .toSet()
        const val IMPORT_REQUEST = 1
        const val EXPORT_REQUEST = 2
        const val MAX_BACKUP_BYTES = 8 * 1024 * 1024
    }
}
