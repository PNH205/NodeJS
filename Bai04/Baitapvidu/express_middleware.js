// Ví dụ 3: Middleware ghi nhật ký
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");

const app = express();
const PORT = 3000;

// Chạy với mọi yêu cầu, trước khi đến route
app.use((req, res, next) => {
  console.log(`Yêu cầu đến địa chỉ: ${req.method} ${req.url}`);
  next(); // Chuyển sang middleware hoặc route tiếp theo
});

app.get("/", (req, res) => {
  res.send("Chào mừng đến với ứng dụng Express!");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
