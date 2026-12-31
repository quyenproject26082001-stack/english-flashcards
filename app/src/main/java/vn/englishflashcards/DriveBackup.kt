package vn.englishflashcards

import android.accounts.Account
import android.accounts.AccountManager
import android.app.Activity
import android.content.Intent
import android.os.Handler
import android.os.Looper
import com.google.android.gms.auth.api.identity.AuthorizationRequest
import com.google.android.gms.auth.api.identity.AuthorizationResult
import com.google.android.gms.auth.api.identity.Identity
import com.google.android.gms.common.api.ApiException
import com.google.android.gms.common.api.Scope
import org.json.JSONArray
import org.json.JSONObject
import java.security.MessageDigest
import java.util.UUID
import kotlin.concurrent.thread

/** Account selection, Google consent and tokens stay entirely on the Android side. */
internal class DriveBackup(
    private val activity: Activity,
    private val readProgress: () -> String?,
    private val evaluate: (String) -> Unit,
) {
    private val prefs = activity.getSharedPreferences("drive-backup", Activity.MODE_PRIVATE)
    private val main = Handler(Looper.getMainLooper())
    private val client by lazy { Identity.getAuthorizationClient(activity) }
    private val source = prefs.getString("source", null) ?: UUID.randomUUID().toString().also {
        prefs.edit().putString("source", it).apply()
    }
    private var account = prefs.getString("account", null)
    private var versions = emptyList<DriveStore.Snapshot>()
    private var message = ""
    private var pending: String? = null
    private var busy = false
    private var waiting = account != null && !prefs.contains("head")
    private var dirty = false
    private var lastSave = ""
    private var restoring: DriveStore.Snapshot? = null
    private var action = ""
    private var selected = ""
    private var closed = false
    private var foreground = false
    private val automatic = Runnable {
        if (dirty && !busy && !waiting && account != null) start("auto")
    }

    private fun later(delay: Long) {
        main.removeCallbacks(automatic)
        if (!closed && account != null && !waiting && dirty) main.postDelayed(automatic, delay)
    }

    fun saved(hash: String) {
        if (closed || hash == lastSave) return
        lastSave = hash
        dirty = prefs.getString("hash", "") != hash
        if (!busy) {
            if (dirty && account != null && !waiting) message = ""
            if (account != null) status()
            later(if (foreground) 15000 else 500)
        }
    }

    fun pause() {
        foreground = false
        if (!busy) later(500)
    }

    fun resume() {
        foreground = true
        if (!busy && account != null) {
            if (dirty && !waiting) later(3000)
            else start("check")
        }
    }

    fun close() {
        closed = true
        main.removeCallbacks(automatic)
    }

    fun status() {
        if (closed) return
        val items = JSONArray()
        versions.take(10).forEach {
            items.put(JSONObject().put("id", it.id).put("date", it.date))
        }
        val state = JSONObject().put("account", account.orEmpty()).put("message", message)
            .put("busy", busy).put("waiting", waiting).put("versions", items)
            .put("last", prefs.getString("date", "")).put("dirty", dirty)
        evaluate("window.onDriveState?.($state)")
    }

    fun command(op: String, value: String) {
        if (closed) return
        if (op == "status") return status()
        if (op == "cancelRestore" && restoring != null) {
            restoring = null
            return finish("Chưa thay đổi dữ liệu trên máy.")
        }
        if (busy) return
        when (op) {
            "login" -> if (account == null) {
                busy = true
                message = "Chọn tài khoản Google…"
                status()
                try {
                    val intent = AccountManager.newChooseAccountIntent(null, null, arrayOf("com.google"),
                        null, null, null, null)
                    activity.startActivityForResult(intent, CHOOSE)
                } catch (_: Exception) {
                    finish("Không mở được trình chọn tài khoản Google.")
                }
            }
            "logout" -> {
                main.removeCallbacks(automatic)
                prefs.edit().remove("account").remove("hash").remove("head").remove("date").apply()
                pending = null
                account = null
                versions = emptyList()
                waiting = false
                dirty = true
                finish("Đã đăng xuất. Tiến độ trên máy được giữ lại.")
            }
            "list", "upload", "restore" -> if (account != null) {
                if (op == "restore" && versions.none { it.id == value }) return
                selected = value
                start(op)
            }
        }
    }

    fun result(code: Int, result: Int, data: Intent?): Boolean {
        if (code != CHOOSE && code != CONSENT) return false
        if (!busy || closed) return true
        if (result != Activity.RESULT_OK || data == null) {
            finish("Đã hủy kết nối Google.")
        } else try {
            if (code == CHOOSE) {
                require(data.getStringExtra(AccountManager.KEY_ACCOUNT_TYPE) == "com.google")
                pending = requireNotNull(data.getStringExtra(AccountManager.KEY_ACCOUNT_NAME))
                start("login")
            } else authorized(client.getAuthorizationResultFromIntent(data))
        } catch (e: Exception) {
            failure(e)
        }
        return true
    }

    private fun start(op: String) {
        val email = pending ?: account ?: return
        action = op
        busy = true
        message = "Đang kết nối Google Drive…"
        status()
        try {
            val request = AuthorizationRequest.builder()
                .setAccount(Account(email, "com.google"))
                .setRequestedScopes(listOf(Scope("https://www.googleapis.com/auth/drive.appdata")))
                .build()
            client.authorize(request).addOnSuccessListener { result ->
                if (closed) return@addOnSuccessListener
                try {
                    if (!result.hasResolution()) authorized(result)
                    else if (op == "auto" || op == "check") {
                        waiting = true
                        finish("Bấm Kiểm tra Drive để cấp lại quyền.")
                    } else activity.startIntentSenderForResult(
                        requireNotNull(result.pendingIntent).intentSender, CONSENT, null, 0, 0, 0)
                } catch (e: Exception) { failure(e) }
            }.addOnFailureListener { if (!closed) failure(it) }
        } catch (e: Exception) { failure(e) }
    }

    private fun authorized(result: AuthorizationResult) {
        val drive = DriveStore(requireNotNull(result.accessToken))
        val op = action
        val expected = if (op == "upload") selected else prefs.getString("head", "").orEmpty()
        val target = selected
        thread(name = "drive-backup") {
            try {
                val files = drive.list()
                val head = files.firstOrNull()?.id.orEmpty()
                when {
                    op == "restore" -> {
                        val item = files.first { it.id == target }
                        val text = drive.download(item.id)
                        post {
                            versions = files
                            restoring = item
                            waiting = true
                            val json = JSONObject.quote(text).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
                            evaluate("window.onDriveRestore?.($json)")
                        }
                    }
                    op == "login" || head != expected || op == "list" || op == "check" -> post {
                        versions = files
                        if (op == "login") {
                            account = requireNotNull(pending)
                            prefs.edit().putString("account", account).apply()
                            dirty = true
                        }
                        waiting = op == "login" || head != prefs.getString("head", "") || waiting
                        finish(when {
                            waiting && files.isEmpty() -> "Chưa có bản trên Drive. Bấm Sao lưu ngay để bật sao lưu tự động."
                            waiting -> "Chọn khôi phục từ Drive hoặc sao lưu tiến độ trên máy để tiếp tục."
                            else -> "Đã kiểm tra Drive."
                        })
                    }
                    else -> {
                        val local = requireNotNull(readProgress())
                        val hash = digest(local)
                        val payload = """{"format":"toeic-progress-backup","version":1,"progress":$local}"""
                        val uploaded = drive.upload(payload, source)
                        post {
                            val retained = files.filter { it.source == source }.take(2)
                            versions = listOf(uploaded) + files.filter { it.source != source || it in retained }
                            acknowledge(uploaded, hash)
                            finish("Đã sao lưu lên Drive.")
                        }
                        runCatching { drive.prune(files, source) }
                    }
                }
            } catch (e: Exception) { post { failure(e) } }
        }
    }


    private fun post(run: () -> Unit) {
        main.post { if (!closed) run() }
    }

    fun didRestore(hash: String) {
        val item = restoring ?: return
        restoring = null
        lastSave = hash
        acknowledge(versions.first(), hash)
        dirty = versions.first().id != item.id
        if (dirty) prefs.edit().remove("hash").apply()
        finish("Đã khôi phục tiến độ.")
    }

    private fun acknowledge(head: DriveStore.Snapshot, hash: String) {
        prefs.edit().putString("head", head.id).putString("date", head.date).putString("hash", hash).apply()
        dirty = lastSave != hash
        waiting = false
    }

    private fun finish(text: String, retry: Boolean = false) {
        pending = null
        message = text
        busy = false
        status()
        later(if (retry) 120000 else 15000)
    }

    private fun failure(e: Exception) {
        val text = when {
            e is ApiException && e.statusCode == 10 -> "Cần cấu hình OAuth Android cho tên gói và chứng chỉ ký."
            e is DriveStore.Failure && e.status in listOf(401, 403) -> "Kiểm tra quyền Google Drive và cấu hình Drive API."
            e is IllegalArgumentException -> "Dữ liệu không hợp lệ hoặc vượt giới hạn sao lưu."
            else -> "Chưa kết nối được Drive. Tiến độ vẫn lưu trên máy."
        }
        finish(text, retry = true)
    }

    companion object {
        private const val CHOOSE = 61
        private const val CONSENT = 62
        fun digest(json: String): String = android.util.Base64.encodeToString(
            MessageDigest.getInstance("SHA-256").digest(json.toByteArray()), android.util.Base64.NO_WRAP)
    }
}
