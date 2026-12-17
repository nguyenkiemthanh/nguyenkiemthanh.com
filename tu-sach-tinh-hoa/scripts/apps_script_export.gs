/**
 * Google Apps Script Bridge - Tủ Sách Tinh Hoa (Kiêm Thành)
 * Hỗ trợ:
 *  1) Đọc toàn văn file PDF từ Google Drive (?id=FILE_ID)
 *  2) Tạo audio MP3 giọng nữ tiếng Việt liền mạch (?tts=TEXT)
 *  3) Đồng bộ tiến độ đọc, ghi chú & trang nghe dở giữa Điện thoại <-> Máy tính (?sync_get=KEY / doPost)
 */
function splitTtsParts(text, maxLen) {
  var cleaned = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  var sentences = cleaned.split(/(?<=[.!?…。;:,])\s+/);
  var parts = [];
  var buf = "";
  for (var i = 0; i < sentences.length; i++) {
    var s = sentences[i].trim();
    if (!s) continue;
    while (s.length > maxLen) {
      var cut = s.lastIndexOf(" ", maxLen);
      if (cut < 60) cut = maxLen;
      if (buf) { parts.push(buf); buf = ""; }
      parts.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (!buf) {
      buf = s;
    } else if (buf.length + 1 + s.length <= maxLen) {
      buf += " " + s;
    } else {
      parts.push(buf);
      buf = s;
    }
  }
  if (buf) parts.push(buf);
  return parts;
}

function getOrCreateSyncFolder() {
  var name = "TuSachTinhHoa_Sync";
  var it = DriveApp.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(name);
}

function sanitizeSyncKey(rawKey) {
  return String(rawKey || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 48);
}

function doGet(e) {
  try {
    var syncGetKey = (e && e.parameter && e.parameter.sync_get) ? sanitizeSyncKey(e.parameter.sync_get) : "";
    if (syncGetKey) {
      var folder = getOrCreateSyncFolder();
      var fname = "sync_" + syncGetKey + ".json";
      var files = folder.getFilesByName(fname);
      if (!files.hasNext()) {
        return jsonOut({ ok: true, empty: true, data: null });
      }
      var content = files.next().getBlob().getDataAsString("UTF-8");
      return jsonOut({ ok: true, empty: false, data: JSON.parse(content) });
    }

    var ttsText = (e && e.parameter && e.parameter.tts) ? String(e.parameter.tts).trim() : "";
    if (ttsText) {
      var parts = splitTtsParts(ttsText.slice(0, 1200), 185);
      if (!parts.length) return jsonOut({ ok: false, error: "Nội dung trống." });
      var reqs = parts.map(function (p) {
        return {
          url: "https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=" + encodeURIComponent(p),
          muteHttpExceptions: true,
          headers: { "User-Agent": "Mozilla/5.0" }
        };
      });
      var responses = UrlFetchApp.fetchAll(reqs);
      var merged = [];
      for (var r = 0; r < responses.length; r++) {
        if (responses[r].getResponseCode() === 200) {
          var b = responses[r].getContent();
          for (var j = 0; j < b.length; j++) merged.push(b[j]);
        }
      }
      if (merged.length > 0) {
        return jsonOut({
          ok: true,
          mime: "audio/mpeg",
          parts: parts.length,
          base64: Utilities.base64Encode(merged)
        });
      }
      return jsonOut({ ok: false, error: "Không tải được audio TTS." });
    }

    var fileId = (e && e.parameter && e.parameter.id) ? String(e.parameter.id).trim() : "";
    if (!fileId) {
      return jsonOut({ ok: false, error: "Thiếu tham số id, tts hoặc sync_get." });
    }
    var file = DriveApp.getFileById(fileId);
    var blob = file.getBlob();
    var bytes = blob.getBytes();
    var base64 = Utilities.base64Encode(bytes);
    return jsonOut({
      ok: true,
      name: file.getName(),
      size: bytes.length,
      base64: base64
    });
  } catch (err) {
    return jsonOut({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function doPost(e) {
  try {
    var bodyStr = (e && e.postData && e.postData.contents) ? e.postData.contents : "";
    if (!bodyStr) return jsonOut({ ok: false, error: "Thiếu dữ liệu đồng bộ." });
    var body = JSON.parse(bodyStr);
    var key = sanitizeSyncKey(body.sync_key);
    if (!key) return jsonOut({ ok: false, error: "Mã đồng bộ không hợp lệ." });
    var folder = getOrCreateSyncFolder();
    var fname = "sync_" + key + ".json";
    var files = folder.getFilesByName(fname);
    var payloadStr = JSON.stringify(body.payload || {});
    if (files.hasNext()) {
      files.next().setContent(payloadStr);
    } else {
      folder.createFile(fname, payloadStr, MimeType.PLAIN_TEXT);
    }
    return jsonOut({ ok: true, saved_at: new Date().toISOString() });
  } catch (err) {
    return jsonOut({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
