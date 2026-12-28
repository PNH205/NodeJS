// Bài 02 - Bt02: Trang chủ hiển thị họ tên và mã sinh viên với module http
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12

const http = require("node:http");

const PORT = 3000;
const sinhVien = {
  hoTen: "Phạm Ngọc Hiếu",
  mssv: "CDCNTT18B12",
};

const trangChu = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${sinhVien.hoTen} - ${sinhVien.mssv}</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; margin: 64px auto; max-width: 640px; padding: 0 24px; color: #222; }
    h1 { color: #1a5fb4; }
    th, td { padding: 8px 24px 8px 0; text-align: left; }
  </style>
</head>
<body>
  <h1>Thông tin sinh viên</h1>
  <table>
    <tr><th>Họ và tên</th><td>${sinhVien.hoTen}</td></tr>
    <tr><th>Mã sinh viên</th><td>${sinhVien.mssv}</td></tr>
  </table>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  const pathname = req.url.split("?")[0];

  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(trangChu);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 - Không tìm thấy trang");
  }

  console.log(`${req.method} ${req.url} -> ${res.statusCode}`);
});

server.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
