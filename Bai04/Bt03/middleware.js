const pages = require("./pages");
const layout = require("./layout");

// Mã truy cập giả lập, có thể thay bằng biến môi trường ADMIN_CODE trên hosting
const ADMIN_CODE = process.env.ADMIN_CODE || "123456";

// Số liệu lưu trong bộ nhớ, trở về 0 khi server khởi động lại
const thongKe = {
  tong: 0,
  theoTrangThai: { 200: 0, 403: 0, 404: 0 },
};

const thoiGianHienTai = () =>
  new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

// Ghi nhật ký: thời gian, phương thức HTTP, đường dẫn và mã trạng thái.
// Dùng req.path (không có phần ?code=...) để mã truy cập không lộ trong nhật ký.
const ghiNhatKy = (req, res, next) => {
  const thoiGian = thoiGianHienTai();
  const duongDan = req.path;
  res.on("finish", () => {
    console.log(`[${thoiGian}] ${req.method} ${duongDan} -> ${res.statusCode}`);
  });
  next();
};

// Đếm tổng số yêu cầu và số phản hồi theo từng mã trạng thái
const demYeuCau = (req, res, next) => {
  thongKe.tong += 1;
  res.on("finish", () => {
    if (res.statusCode in thongKe.theoTrangThai) {
      thongKe.theoTrangThai[res.statusCode] += 1;
    }
  });
  next();
};

// Chỉ cho đi tiếp khi mã truy cập đúng, ngược lại trả về 403
const kiemTraMa = (req, res, next) => {
  if (req.query.code === ADMIN_CODE) {
    return next();
  }
  res.status(403).send(layout(pages.forbidden, "/admin"));
};

module.exports = { ghiNhatKy, demYeuCau, kiemTraMa, thongKe };
