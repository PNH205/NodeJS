const notFound = (req, res) => res.status(404).json({ message: "Không tìm thấy đường dẫn" });

// Lỗi sai kiểu dữ liệu do Mongoose tạo, thay bằng thông báo tiếng Việt
const fieldMessage = (err, field) => {
  if (err.name !== "CastError") return err.message;
  return field === "dueDate"
    ? "Thời hạn phải là ngày hợp lệ, ví dụ 2026-12-31"
    : `${field} phải là chuỗi`;
};

// Middleware xử lý lỗi: Express nhận biết nhờ có đủ 4 tham số
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.name === "ValidationError") {
    const errors = Object.fromEntries(
      Object.entries(err.errors).map(([field, e]) => [field, fieldMessage(e, field)])
    );
    return res.status(400).json({ message: "Dữ liệu không hợp lệ", errors });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Nội dung gửi lên không phải JSON hợp lệ" });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: err.publicMessage ?? "Yêu cầu không hợp lệ" });
  }

  // Lỗi hệ thống: ghi chi tiết ở server, không gửi cho người dùng
  console.error(err);
  res.status(500).json({ message: "Máy chủ gặp lỗi, vui lòng thử lại sau" });
};

module.exports = { notFound, errorHandler };
