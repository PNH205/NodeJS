// Ví dụ 6: Ứng dụng máy tính theo mô hình MVC
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const calculatorController = require("./controllers/calculatorController");

const app = express();
const PORT = 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => res.redirect("/calculator"));
app.use("/calculator", calculatorController);

app.use((req, res) => res.status(404).send("Không tìm thấy trang"));

// Middleware xử lý lỗi đặt cuối cùng
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).send(status < 500 ? "Yêu cầu không hợp lệ" : "Máy chủ gặp lỗi");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
