// Bài 04 - Bt02: Danh sách, tìm kiếm và lọc sản phẩm với Express
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const products = require("./products");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.locals.dinhDangGia = (gia) => `${gia.toLocaleString("vi-VN")} đ`;

app.use(express.static(path.join(__dirname, "public")));

// Tham số lặp lại (?name=a&name=b) là mảng, coi như không hợp lệ
const layChuoi = (giaTri) => (typeof giaTri === "string" ? giaTri.trim() : "");

// Bỏ dấu và chữ hoa để "ban phim" tìm được "Bàn phím"
const chuanHoa = (chuoi) =>
  chuoi.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

const baoLoi = (res, status, thongBao) =>
  res.status(status).render("loi", { status, thongBao });

app.get("/", (req, res) => res.redirect("/products"));

app.get("/products", (req, res) => {
  res.render("danhsach", { tieuDe: "Danh sách sản phẩm", products });
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => String(p.id) === req.params.id);
  if (!product) {
    return baoLoi(res, 404, `Không tìm thấy sản phẩm có mã ${req.params.id}`);
  }
  res.render("chitiet", { product });
});

app.get("/search", (req, res) => {
  const name = layChuoi(req.query.name);
  if (!name) return baoLoi(res, 400, "Vui lòng nhập tên sản phẩm cần tìm");

  const tuKhoa = chuanHoa(name);
  res.render("danhsach", {
    tieuDe: `Kết quả tìm kiếm: ${name}`,
    products: products.filter((p) => chuanHoa(p.name).includes(tuKhoa)),
    name,
  });
});

app.get("/filter", (req, res) => {
  const giaTri = layChuoi(req.query.maxPrice);
  // Chỉ nhận số nguyên không âm
  if (!/^\d+$/.test(giaTri)) {
    return baoLoi(res, 400, "Giá tối đa phải là số nguyên không âm");
  }

  const maxPrice = Number(giaTri);
  res.render("danhsach", {
    tieuDe: `Sản phẩm có giá từ ${app.locals.dinhDangGia(maxPrice)} trở xuống`,
    products: products.filter((p) => p.price <= maxPrice),
    maxPrice,
  });
});

// Đặt sau tất cả route: đường dẫn không tồn tại, rồi đến các lỗi khác
app.use((req, res) => baoLoi(res, 404, "Không tìm thấy trang"));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.status >= 400 && err.status < 500) {
    return baoLoi(res, err.status, "Yêu cầu không hợp lệ");
  }
  console.error(err);
  baoLoi(res, 500, "Máy chủ gặp lỗi, vui lòng thử lại sau");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
