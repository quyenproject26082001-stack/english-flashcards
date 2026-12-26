package vn.englishflashcards

import android.Manifest
import android.app.Activity
import android.content.pm.PackageManager
import android.media.MediaPlayer
import android.media.MediaRecorder
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.util.AtomicFile
import android.webkit.JavascriptInterface
import org.json.JSONObject
import java.io.File

/** Only the bundled page can call this bridge. Audio never crosses into JavaScript. */
internal class SpeakingBridge(
    private val activity: Activity,
    private val emit: (String) -> Unit
) {
    private val dir = File(activity.noBackupFilesDir, "speaking").apply { mkdirs() }
    private val profile = AtomicFile(File(dir, "profile.json"))
    private val temp = File(dir, "take.tmp")
    private val main = Handler(Looper.getMainLooper())
    private var recorder: MediaRecorder? = null
    private var player: MediaPlayer? = null
    private var target: File? = null
    private val limit = Runnable { stop() }
    private val valid = Regex("(?:t|p[23]-)[0-9]{1,3}-[0-9]")
    var active = false

    @JavascriptInterface
    @Synchronized
    fun readProfile(): String = try {
        profile.readFully().toString(Charsets.UTF_8)
    } catch (_: Exception) { "{}" }

    @JavascriptInterface
    @Synchronized
    fun writeProfile(data: String): Boolean {
        if (data.length > 2_000_000) return false
        if (data == "{}") {
            profile.delete()
            return !profile.baseFile.exists()
        }
        return try {
            JSONObject(data)
            val stream = profile.startWrite()
            try {
                stream.write(data.toByteArray())
                profile.finishWrite(stream)
                true
            } catch (_: Exception) {
                profile.failWrite(stream)
                false
            }
        } catch (_: Exception) { false }
    }

    @JavascriptInterface
    fun recentTakes(): String = dir.listFiles().orEmpty()
        .filter { it.extension == "m4a" && valid.matches(it.nameWithoutExtension) }
        .sortedByDescending { it.lastModified() }
        .joinToString(",") { it.nameWithoutExtension }

    @JavascriptInterface
    fun hasTake(id: String) = valid.matches(id) && File(dir, "$id.m4a").isFile

    @JavascriptInterface
    fun audio(action: String, id: String) {
        if (!valid.matches(id)) return
        main.post {
            if (!active || activity.isDestroyed) return@post
            val file = File(dir, "$id.m4a")
            if (recorder != null || player != null) stop()
            try {
                when (action) {
                    "record" -> {
                        if (activity.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                            activity.requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), 31)
                            return@post
                        }
                        record(file)
                    }
                    "play" -> {
                        player = MediaPlayer()
                        player!!.apply {
                            setDataSource(file.absolutePath)
                            setOnCompletionListener { if (it === player) stop() }
                            setOnErrorListener { p, _, _ ->
                                if (p === player) { stop(); emit("error") }
                                true
                            }
                            prepare()
                            start()
                        }
                        emit("playing")
                    }
                    "delete" -> emit(if (file.delete()) "deleted" else "error")
                }
            } catch (_: Exception) {
                target = null
                stop()
                emit("error")
            }
        }
    }

    @Suppress("DEPRECATION")
    private fun record(file: File) {
        recorder = if (Build.VERSION.SDK_INT >= 31) MediaRecorder(activity) else MediaRecorder()
        recorder!!.apply {
            setAudioSource(MediaRecorder.AudioSource.MIC)
            setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
            setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
            setAudioSamplingRate(44100)
            setAudioEncodingBitRate(64000)
            setOutputFile(temp.absolutePath)
            setOnErrorListener { r, _, _ ->
                if (r === recorder) { target = null; stop(); emit("error") }
            }
            prepare()
            start()
        }
        target = file
        main.postDelayed(limit, if (file.name.startsWith("p2-")) 120_000L else 90_000L)
        emit("recording")
    }

    fun stop() {
        main.removeCallbacks(limit)
        player?.let {
            player = null
            it.release()
            emit("idle")
        }
        recorder?.let { r ->
            recorder = null
            val file = target
            target = null
            val saved = try {
                r.stop()
                file != null && temp.renameTo(file)
            } catch (_: Exception) { false } finally {
                r.release()
                temp.delete()
            }
            if (saved) {
                dir.listFiles()?.filter { it.extension == "m4a" && it != file }
                    ?.sortedByDescending { it.lastModified() }?.drop(29)?.forEach { it.delete() }
            }
            emit(if (saved) "saved" else "error")
        }
    }
}
