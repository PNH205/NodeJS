// Ví dụ 2: Định tuyến (Route)
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Trang chủ");
});

app.get("/about", (req, res) => {
  res.send("Trang giới thiệu");
});

// Tham số sau dấu ?, ví dụ /users?name=Hiếu
app.get("/users", (req, res) => {
  const { name } = req.query;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).send("Vui lòng nhập tên, ví dụ /users?name=Hiếu");
  }
  // Gửi dạng văn bản để thẻ HTML trong tên không được thực thi
  res.type("text").send(`Xin chào, ${name.trim()}`);
});

// Đặt sau tất cả route: đường dẫn không khớp route nào
app.use((req, res) => {
  res.status(404).send("Không tìm thấy trang");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
