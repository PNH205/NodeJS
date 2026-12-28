// Nội dung của từng trang
const { banHoc, diaNhac, banPhim, viMach } = require("./hinh");

module.exports = {
  home: {
    title: "Xin chào, tôi là Phạm Ngọc Hiếu",
    content: `<p class="mo-dau">Chào mừng bạn đến góc học tập của tôi. Chọn một đồ vật trong hình hoặc dùng menu để xem từng trang.</p>
    ${banHoc}
    <p>Website này được xây dựng bằng Node.js và Express.</p>`,
  },

  about: {
    title: "Giới thiệu",
    content: `<div class="the-sv">
      <p class="dau-the">Thẻ sinh viên</p>
      <div class="chu-cai" aria-hidden="true">PNH</div>
      <dl>
        <dt>Họ và tên</dt><dd class="ten">Phạm Ngọc Hiếu</dd>
        <dt>Mã sinh viên</dt><dd>CDCNTT18B12</dd>
        <dt>Lớp</dt><dd>CDCNTT18B</dd>
        <dt>Đang học</dt><dd>Lập trình Web với Node.js</dd>
      </dl>
    </div>`,
  },

  skills: {
    title: "Kỹ năng",
    content: `<p class="mo-dau">Những công nghệ tôi đang học và thực hành:</p>
    <ul class="ky-nang">
      <li><strong>JavaScript và Node.js</strong> Module, đọc ghi tập tin, HTTP server</li>
      <li><strong>Express</strong> Route, middleware, mô hình MVC</li>
      <li><strong>MongoDB</strong> Lọc, sắp xếp và liên kết dữ liệu</li>
      <li><strong>HTML và CSS</strong> Bố cục trang, màn hình điện thoại</li>
      <li><strong>Git và GitHub</strong> Lưu mã nguồn và tự động triển khai</li>
    </ul>`,
  },

  hobbies: {
    title: "Sở thích",
    content: `<ul class="so-thich">
      <li>${diaNhac}Nghe nhạc</li>
      <li>${banPhim}Xem phim</li>
      <li>${viMach}Tìm hiểu công nghệ mới</li>
    </ul>`,
  },

  contact: {
    title: "Liên hệ",
    content: `<p class="mo-dau">Bạn có thể xem các bài thực hành và liên hệ với tôi qua GitHub:</p>
    <p><a class="nut" href="https://github.com/PNH205">github.com/PNH205</a></p>`,
  },

  notFound: {
    title: "404 - Không tìm thấy trang",
    content: `<p class="mo-dau">Đường dẫn bạn truy cập không tồn tại.</p>
    <p><a class="nut" href="/">Quay về trang chủ</a></p>`,
  },
};
