// Nội dung của từng trang

module.exports = {
  home: {
    title: "Trang chủ",
    content: `<p>Ứng dụng minh họa Middleware trong Express.</p>
    <ul>
      <li>Mỗi yêu cầu đều được ghi nhật ký và được đếm.</li>
      <li>Trang quản trị chỉ mở khi có mã truy cập đúng.</li>
    </ul>`,
  },

  news: {
    title: "Tin tức",
    content: `<ul>
      <li>Hoàn thành Bài 3: Module, File System và MongoDB</li>
      <li>Triển khai website Express đầu tiên lên Render</li>
      <li>Đang tìm hiểu Middleware trong Express</li>
    </ul>`,
  },

  admin: {
    title: "Trang quản trị",
    content: `<p>Mã truy cập hợp lệ. Chào mừng quản trị viên!</p>
    <p><a href="/stats">Xem thống kê yêu cầu</a></p>`,
  },

  forbidden: {
    title: "403 - Không có quyền truy cập",
    content: `<p>Cần nhập đúng mã truy cập để vào trang quản trị.</p>
    <form action="/admin" method="get">
      <label for="code">Mã truy cập</label>
      <input id="code" name="code" type="password" autocomplete="off" required>
      <button type="submit">Truy cập</button>
    </form>`,
  },

  stats: ({ tong, theoTrangThai }) => ({
    title: "Thống kê",
    content: `<p>Tổng số yêu cầu, gồm cả yêu cầu này: <strong>${tong}</strong></p>
    <table>
      <caption>Các phản hồi đã gửi trước yêu cầu này</caption>
      <tr><th>200 - Thành công</th><td>${theoTrangThai[200]}</td></tr>
      <tr><th>403 - Không có quyền</th><td>${theoTrangThai[403]}</td></tr>
      <tr><th>404 - Không tìm thấy</th><td>${theoTrangThai[404]}</td></tr>
    </table>`,
  }),

  notFound: {
    title: "404 - Không tìm thấy trang",
    content: `<p>Đường dẫn bạn truy cập không tồn tại.</p>
    <p><a href="/">Quay về trang chủ</a></p>`,
  },
};
