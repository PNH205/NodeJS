// Nội dung của từng trang

module.exports = {
  home: {
    title: "Xin chào, tôi là Phạm Ngọc Hiếu",
    content: `<p>Chào mừng bạn đến với trang giới thiệu cá nhân của tôi.</p>
    <p>Website này được xây dựng bằng Node.js và Express. Hãy dùng menu phía trên để xem từng trang.</p>`,
  },

  about: {
    title: "Giới thiệu",
    content: `<ul>
      <li>Họ và tên: <strong>Phạm Ngọc Hiếu</strong></li>
      <li>Mã sinh viên: <strong>CDCNTT18B12</strong></li>
      <li>Lớp: <strong>CDCNTT18B</strong></li>
      <li>Đang học: lập trình Web với Node.js</li>
    </ul>`,
  },

  skills: {
    title: "Kỹ năng",
    content: `<p>Những công nghệ tôi đang học và thực hành:</p>
    <ul>
      <li>JavaScript và Node.js</li>
      <li>Express</li>
      <li>MongoDB</li>
      <li>HTML và CSS</li>
      <li>Git và GitHub</li>
    </ul>`,
  },

  hobbies: {
    title: "Sở thích",
    content: `<ul>
      <li>Nghe nhạc</li>
      <li>Xem phim</li>
      <li>Tìm hiểu công nghệ mới</li>
    </ul>`,
  },

  contact: {
    title: "Liên hệ",
    content: `<p>Bạn có thể liên hệ với tôi qua:</p>
    <ul>
      <li>GitHub: <a href="https://github.com/PNH205">github.com/PNH205</a></li>
    </ul>`,
  },

  notFound: {
    title: "404 - Không tìm thấy trang",
    content: `<p>Đường dẫn bạn truy cập không tồn tại.</p>
    <p><a href="/">Quay về trang chủ</a></p>`,
  },
};
