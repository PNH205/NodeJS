// Bài 04 - Bt04: Tính điểm trung bình với Express và Pug
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const { tinhKetQua } = require("./diem");
const { ghiNhatKy, kiemTraDuLieu, khongTimThay, xuLyLoi } = require("./middleware");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(ghiNhatKy);
// Đọc dữ liệu biểu mẫu gửi bằng POST và đưa vào req.body
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

app.get("/", (req, res) => res.render("index", { duLieu: {}, loi: {} }));

// Mở trực tiếp trang kết quả thì quay về biểu mẫu
app.get("/ket-qua", (req, res) => res.redirect("/"));

app.post("/ket-qua", kiemTraDuLieu, (req, res) => {
  res.render("ketqua", tinhKetQua(req.sinhVien));
});

// Đặt sau tất cả route: xử lý đường dẫn không tồn tại, rồi đến các lỗi khác
app.use(khongTimThay);
app.use(xuLyLoi);

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
