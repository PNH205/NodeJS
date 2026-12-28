const { kiemTra } = require("./diem");

// Ghi phương thức, đường dẫn và mã trạng thái của mỗi yêu cầu
const ghiNhatKy = (req, res, next) => {
  const duongDan = req.path;
  res.on("finish", () => console.log(`${req.method} ${duongDan} -> ${res.statusCode}`));
  next();
};

const taoLoi = (status, message, thongTin = {}) =>
  Object.assign(new Error(message), { status, ...thongTin });

// Dữ liệu hợp lệ thì đi tiếp, ngược lại chuyển lỗi 400 cho xuLyLoi
const kiemTraDuLieu = (req, res, next) => {
  const { duLieu, sinhVien, loi } = kiemTra(req.body ?? {});
  if (Object.keys(loi).length > 0) {
    return next(taoLoi(400, "Dữ liệu không hợp lệ", { duLieu, loi }));
  }
  req.sinhVien = sinhVien;
  next();
};

const khongTimThay = (req, res, next) => next(taoLoi(404, "Không tìm thấy trang"));

// Middleware xử lý lỗi: Express nhận biết nhờ có đủ 4 tham số
const xuLyLoi = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) console.error(err);
  res.status(status);

  // Lỗi nhập liệu: hiện lại biểu mẫu kèm dữ liệu đã nhập và lỗi từng ô
  if (err.loi) {
    return res.render("index", { duLieu: err.duLieu, loi: err.loi });
  }

  // Chỉ hiện nội dung do ứng dụng tự đặt, không để lộ chi tiết lỗi của hệ thống
  const thongBao = {
    404: "Không tìm thấy trang",
    413: "Dữ liệu gửi lên quá lớn",
    500: "Máy chủ gặp lỗi, vui lòng thử lại sau",
  };
  res.render("loi", { status, thongBao: thongBao[status] ?? "Yêu cầu không hợp lệ" });
};

module.exports = { ghiNhatKy, kiemTraDuLieu, khongTimThay, xuLyLoi };
