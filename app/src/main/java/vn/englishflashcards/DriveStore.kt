package vn.englishflashcards

import android.net.Uri
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID
import java.util.zip.GZIPInputStream
import java.util.zip.GZIPOutputStream

/** Immutable snapshots keep concurrent uploads from overwriting one another. */
internal class DriveStore(private val token: String) {
    data class Snapshot(val id: String, val date: String, val source: String)

    class Failure(val status: Int) : IOException()

    private fun read(input: InputStream): ByteArray = input.use {
        val bytes = ByteArrayOutputStream()
        val buffer = ByteArray(8192)
        while (true) {
            val count = it.read(buffer)
            if (count < 0) break
            require(bytes.size() + count <= LIMIT)
            bytes.write(buffer, 0, count)
        }
        bytes.toByteArray()
    }

    private fun request(path: String, body: ByteArray? = null, type: String? = null, delete: Boolean = false): ByteArray {
        val connection = URL("https://www.googleapis.com" + path).openConnection() as HttpURLConnection
        try {
            connection.instanceFollowRedirects = false
            connection.connectTimeout = 12000
            connection.readTimeout = 20000
            connection.setRequestProperty("Authorization", "Bearer $token")
            if (delete) connection.requestMethod = "DELETE"
            if (body != null) {
                connection.requestMethod = "POST"
                connection.doOutput = true
                connection.setRequestProperty("Content-Type", type)
                connection.setFixedLengthStreamingMode(body.size)
                connection.outputStream.use { it.write(body) }
            }
            val code = connection.responseCode
            if (code !in 200..299) throw Failure(code)
            return if (code == 204) byteArrayOf() else read(connection.inputStream)
        } finally {
            connection.disconnect()
        }
    }

    fun list(): List<Snapshot> {
        val query = Uri.encode("name = '$NAME' and trashed = false")
        val path = "/drive/v3/files?spaces=appDataFolder&q=$query&orderBy=createdTime%20desc" +
            "&fields=nextPageToken,files(id,createdTime,appProperties)&pageSize=100"
        val snapshots = mutableListOf<Snapshot>()
        var next = ""
        do {
            val page = JSONObject(String(request(path + next), Charsets.UTF_8))
            val files = page.getJSONArray("files")
            for (i in 0 until files.length()) {
                val f = files.getJSONObject(i)
                snapshots.add(Snapshot(f.getString("id"), f.getString("createdTime"),
                    f.optJSONObject("appProperties")?.optString("source").orEmpty()))
            }
            next = page.optString("nextPageToken").let { if (it.isEmpty()) "" else "&pageToken=" + Uri.encode(it) }
        } while (next.isNotEmpty() && snapshots.size < 100)
        return snapshots
    }

    fun download(id: String): String {
        val data = request("/drive/v3/files/${Uri.encode(id)}?alt=media")
        return String(read(GZIPInputStream(data.inputStream())), Charsets.UTF_8)
    }

    fun upload(json: String, source: String): Snapshot {
        val data = json.toByteArray()
        require(data.size <= LIMIT)
        val boundary = UUID.randomUUID().toString()
        val header = JSONObject().put("name", NAME).put("parents", org.json.JSONArray().put("appDataFolder"))
            .put("appProperties", JSONObject().put("source", source))
        val bytes = ByteArrayOutputStream()
        bytes.write(("--$boundary\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
            "$header\r\n--$boundary\r\nContent-Type: application/gzip\r\n\r\n").toByteArray())
        GZIPOutputStream(bytes).use { it.write(data) }
        bytes.write("\r\n--$boundary--\r\n".toByteArray())
        require(bytes.size() <= 5 * 1024 * 1024)
        val response = request("/upload/drive/v3/files?uploadType=multipart&fields=id,createdTime",
            bytes.toByteArray(), "multipart/related; boundary=$boundary")
        val result = JSONObject(String(response, Charsets.UTF_8))
        return Snapshot(result.getString("id"), result.getString("createdTime"), source)
    }

    fun prune(previous: List<Snapshot>, source: String) {
        // Only retire older snapshots from this installation after a successful upload.
        previous.filter { it.source == source }.drop(2).forEach {
            request("/drive/v3/files/${Uri.encode(it.id)}", delete = true)
        }
    }

    companion object {
        private const val LIMIT = 8 * 1024 * 1024
        private const val NAME = "english-flashcards-v1.json.gz"
    }
}
