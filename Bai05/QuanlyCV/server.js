// Bài 05 - QuanlyCV: API quản lý công việc hằng ngày với Express và MongoDB
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const connectDB = require("./db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));

// Trang giao diện bảng công việc tại "/"
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/tasks", taskRoutes);

// Đặt sau tất cả route
app.use(notFound);
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server đang chạy tại http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Không kết nối được MongoDB:", err.message);
    process.exit(1);
  });
