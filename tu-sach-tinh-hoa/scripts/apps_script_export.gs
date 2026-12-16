/**
 * Google Apps Script Bridge - Tủ Sách Tinh Hoa (Kiêm Thành)
 * Cho phép website đọc toàn văn file PDF từ Google Drive để:
 *  1) Hiển thị Sách Lật 3D StPageFlip
 *  2) Đọc thành tiếng toàn văn PDF (Nghe khi đi đường)
 *
 * Cách triển khai (chỉ làm 1 lần):
 *  1. Truy cập https://script.google.com -> Dự án mới (New Project)
 *  2. Xóa code mặc định, dán toàn bộ đoạn code này vào -> Lưu (Ctrl+S)
 *  3. Bấm "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment)
 *  4. Loại: Ứng dụng web (Web app)
 *     - Thực thi dưới danh nghĩa (Execute as): Tôi (Me)
 *     - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *  5. Copy URL Web App (.../exec) dán vào mục "🔗 Luồng 3D" trên Tủ Sách Tinh Hoa.
 */
function doGet(e) {
  try {
    var fileId = (e && e.parameter && e.parameter.id) ? String(e.parameter.id).trim() : "";
    if (!fileId) {
      return jsonOut({ ok: false, error: "Thiếu tham số id của file Google Drive." });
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
