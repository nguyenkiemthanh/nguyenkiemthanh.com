/**
 * Google Apps Script Bridge - Tủ Sách Tinh Hoa (Kiêm Thành)
 * Cho phép website:
 *  1) Đọc toàn văn file PDF từ Google Drive (?id=FILE_ID)
 *  2) Tạo audio MP3 giọng nữ tiếng Việt chuẩn tự nhiên (?tts=TEXT)
 */
function doGet(e) {
  try {
    var ttsText = (e && e.parameter && e.parameter.tts) ? String(e.parameter.tts).trim() : "";
    if (ttsText) {
      var q = ttsText.slice(0, 195);
      var ttsUrl = "https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=" + encodeURIComponent(q);
      var res = UrlFetchApp.fetch(ttsUrl, {
        muteHttpExceptions: true,
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      if (res.getResponseCode() === 200) {
        var mp3Bytes = res.getContent();
        return jsonOut({
          ok: true,
          mime: "audio/mpeg",
          base64: Utilities.base64Encode(mp3Bytes)
        });
      }
      return jsonOut({ ok: false, error: "TTS HTTP " + res.getResponseCode() });
    }

    var fileId = (e && e.parameter && e.parameter.id) ? String(e.parameter.id).trim() : "";
    if (!fileId) {
      return jsonOut({ ok: false, error: "Thiếu tham số id hoặc tts." });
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

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
