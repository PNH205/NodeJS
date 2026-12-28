// Bài 04 - Bt01: Website giới thiệu bản thân với Express
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const pages = require("./pages");
const layout = require("./layout");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

// Phục vụ tập tin CSS trong thư mục public
app.use(express.static(path.join(__dirname, "public")));

// Ghi lại mỗi yêu cầu kèm mã trạng thái
app.use((req, res, next) => {
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`));
  next();
});

app.get("/", (req, res) => res.send(layout(pages.home, "/")));
app.get("/about", (req, res) => res.send(layout(pages.about, "/about")));
app.get("/skills", (req, res) => res.send(layout(pages.skills, "/skills")));
app.get("/hobbies", (req, res) => res.send(layout(pages.hobbies, "/hobbies")));
app.get("/contact", (req, res) => res.send(layout(pages.contact, "/contact")));

// Đặt sau tất cả route: xử lý đường dẫn không tồn tại
app.use((req, res) => res.status(404).send(layout(pages.notFound)));

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
