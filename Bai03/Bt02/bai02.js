// Bài 03 - Bt02: Web Server nhiều đường dẫn với module http
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12

const http = require("node:http");

const PORT = 3000;
const HO_TEN = "Phạm Ngọc Hiếu";
const MSSV = "CDCNTT18B12";

// Tạo trang HTML hoàn chỉnh từ tiêu đề và nội dung
const taoTrang = (tieuDe, noiDung) => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${tieuDe}</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; margin: 48px auto; max-width: 640px; padding: 0 24px; color: #222; line-height: 1.6; }
    nav a { margin-right: 16px; }
    h1 { color: #1a5fb4; }
  </style>
</head>
<body>
  <nav><a href="/">Trang chủ</a><a href="/about">Giới thiệu</a></nav>
  <h1>${tieuDe}</h1>
  ${noiDung}
</body>
</html>
`;

const trangChu = taoTrang(
  "Xin chào!",
  `<p>Chào mừng bạn đến với Web Server của tôi.</p>
  <p>Mã sinh viên: <strong>${MSSV}</strong></p>`
);

const trangGioiThieu = taoTrang(
  "Giới thiệu bản thân",
  `<ul>
    <li>Họ và tên: <strong>${HO_TEN}</strong></li>
    <li>Mã sinh viên: <strong>${MSSV}</strong></li>
    <li>Đang học: lập trình Web với Node.js</li>
    <li>GitHub: <a href="https://github.com/PNH205">PNH205</a></li>
  </ul>`
);

const trangLoi = taoTrang(
  "404 - Không tìm thấy trang",
  "<p>Đường dẫn bạn truy cập không tồn tại.</p>"
);

const server = http.createServer((req, res) => {
  const pathname = req.url.split("?")[0];
  let maTrangThai = 200;
  let noiDung;

  switch (pathname) {
    case "/":
      noiDung = trangChu;
      break;
    case "/about":
      noiDung = trangGioiThieu;
      break;
    default:
      maTrangThai = 404;
      noiDung = trangLoi;
  }

  res.writeHead(maTrangThai, { "Content-Type": "text/html; charset=utf-8" });
  res.end(noiDung);
  console.log(`${req.method} ${req.url} -> ${maTrangThai}`);
});

server.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
