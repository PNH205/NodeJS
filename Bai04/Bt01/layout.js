// Khung HTML dùng chung cho mọi trang: menu điều hướng, nội dung, chân trang

const menu = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/skills", label: "Kỹ năng" },
  { href: "/hobbies", label: "Sở thích" },
  { href: "/contact", label: "Liên hệ" },
];

const taoMenu = (trangHienTai) =>
  menu
    .map(({ href, label }) => {
      const dangMo = href === trangHienTai ? ' aria-current="page"' : "";
      return `<a href="${href}"${dangMo}>${label}</a>`;
    })
    .join("\n      ");

const layout = ({ title, content }, trangHienTai) => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Phạm Ngọc Hiếu</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header>
    <nav aria-label="Menu chính">
      ${taoMenu(trangHienTai)}
    </nav>
  </header>
  <main>
    <h1>${title}</h1>
    ${content}
  </main>
  <footer>Phạm Ngọc Hiếu - CDCNTT18B12</footer>
</body>
</html>
`;

module.exports = layout;
