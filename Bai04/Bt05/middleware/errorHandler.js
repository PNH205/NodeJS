const DEFAULT_MESSAGES = {
  404: "Không tìm thấy trang",
  413: "Dữ liệu gửi lên quá lớn",
  500: "Máy chủ gặp lỗi, vui lòng thử lại sau",
};

const notFound = (req, res, next) => next(Object.assign(new Error(), { status: 404 }));

// Middleware xử lý lỗi: Express nhận biết nhờ có đủ 4 tham số
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);

  // Không hiện err.message vì có thể chứa chi tiết nội bộ
  const errorMessage = err.publicMessage ?? DEFAULT_MESSAGES[status] ?? "Yêu cầu không hợp lệ";
  res.status(status).render("error", { status, errorMessage });
};

module.exports = { notFound, errorHandler };
