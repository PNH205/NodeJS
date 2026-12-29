// Ví dụ 5: Xử lý lỗi (Error Handling)
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");

const app = express();
const PORT = 3000;

// Đọc dữ liệu biểu mẫu vào req.body
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>Phép chia</title></head>
<body>
  <form action="/divide" method="post">
    <p><label>Số bị chia: <input type="number" step="any" name="dividend" required></label></p>
    <p><label>Số chia: <input type="number" step="any" name="divisor" required></label></p>
    <button type="submit">Tính</button>
  </form>
</body>
</html>`);
});

const docSo = (giaTri) =>
  typeof giaTri === "string" && giaTri.trim() ? Number(giaTri) : NaN;

app.post("/divide", (req, res) => {
  const soBiChia = docSo(req.body?.dividend);
  const soChia = docSo(req.body?.divisor);

  // Lỗi được ném ra sẽ chuyển đến middleware xử lý lỗi bên dưới
  if (!Number.isFinite(soBiChia) || !Number.isFinite(soChia)) {
    throw Object.assign(new Error("Dữ liệu nhập phải là số"), { status: 400 });
  }
  if (soChia === 0) {
    throw Object.assign(new Error("Không thể chia cho 0"), { status: 400 });
  }
  res.send(`Kết quả: ${soBiChia / soChia}`);
});

// Middleware xử lý lỗi có đủ 4 tham số và đặt sau tất cả route
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  console.error(`Lỗi ${status}: ${err.message}`);
  res.status(status).send(status < 500 ? `Lỗi: ${err.message}` : "Máy chủ gặp lỗi");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
