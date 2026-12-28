// Bài 02 - Bt01: HTTP server bằng Node.js thuần
// Sinh viên: Phạm Ngọc Hiếu

const http = require("node:http");

const PORT = 3000;
const HO_TEN = "Phạm Ngọc Hiếu";

const trangChu = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bài 02 - ${HO_TEN}</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; margin: 64px auto; max-width: 640px; padding: 0 24px; color: #222; }
    h1 { color: #2f7d32; }
  </style>
</head>
<body>
  <h1>Xin chào từ Node.js!</h1>
  <p>Sinh viên: <strong>${HO_TEN}</strong></p>
  <p>Trang này được trả về từ HTTP server viết bằng Node.js thuần.</p>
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
