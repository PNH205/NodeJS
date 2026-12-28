// Bài 04 - Bt05: Quản lý sách với Express theo mô hình MVC
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const bookRoutes = require("./routes/bookRoutes");
const coverColor = require("./helpers/coverColor");
const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.locals.coverColor = coverColor;

app.use(express.static(path.join(__dirname, "public")));
app.use(logger);
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

app.get("/", (req, res) => res.redirect("/books"));
app.use("/books", bookRoutes);

// Đặt sau tất cả route
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
