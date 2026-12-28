// Nội dung của từng trang
const { conDuong, raoChan } = require("./hinh");

// Mỗi mã trạng thái là một hàng: tên, thanh biểu đồ và số lượng
const TRANG_THAI = [
  { ma: 200, nhan: "Thành công" },
  { ma: 403, nhan: "Không có quyền" },
  { ma: 404, nhan: "Không tìm thấy" },
];

const taoHang = (theoTrangThai) => {
  const lonNhat = Math.max(1, ...Object.values(theoTrangThai));
  return TRANG_THAI.map(({ ma, nhan }) => {
    const soLuong = theoTrangThai[ma];
    const doDai = (soLuong / lonNhat) * 100;
    return `<tr title="${ma} - ${nhan}: ${soLuong} phản hồi">
        <th scope="row"><span class="ma ma-${ma}">${ma}</span> ${nhan}</th>
        <td class="o-thanh"><div class="thanh thanh-${ma}" style="width: ${doDai}%"></div></td>
        <td class="so">${soLuong}</td>
      </tr>`;
  }).join("\n      ");
};

module.exports = {
  home: {
    title: "Con đường của một yêu cầu",
    content: `<p class="mo-dau">Ứng dụng minh họa Middleware trong Express. Mỗi yêu cầu đều được ghi nhật ký và được đếm. Riêng trang quản trị có thêm một trạm kiểm tra mã truy cập.</p>
    ${conDuong}`,
  },

  news: {
    title: "Tin tức",
    content: `<ul class="tin">
      <li>Hoàn thành Bài 3: Module, File System và MongoDB</li>
      <li>Triển khai website Express đầu tiên lên Render</li>
      <li>Đang tìm hiểu Middleware trong Express</li>
    </ul>`,
  },

  admin: {
    title: "Trang quản trị",
    content: `${raoChan(true)}
    <p class="mo-dau">Mã truy cập hợp lệ. Chào mừng quản trị viên!</p>
    <p><a class="nut" href="/stats">Xem thống kê yêu cầu</a></p>`,
  },

  forbidden: {
    title: "403 - Không có quyền truy cập",
    content: `${raoChan(false)}
    <p class="mo-dau">Cần nhập đúng mã truy cập để vào trang quản trị.</p>
    <form action="/admin" method="get">
      <label for="code">Mã truy cập</label>
      <input id="code" name="code" type="password" autocomplete="off" required>
      <button type="submit">Truy cập</button>
    </form>`,
  },

  stats: ({ tong, theoTrangThai }) => ({
    title: "Thống kê",
    content: `<p class="tong"><strong>${tong}</strong> yêu cầu, gồm cả yêu cầu này</p>
    <table>
      <caption>Các phản hồi đã gửi trước yêu cầu này</caption>
      ${taoHang(theoTrangThai)}
    </table>`,
  }),

  notFound: {
    title: "404 - Không tìm thấy trang",
    content: `<div class="duong-cut" aria-hidden="true"></div>
    <p class="mo-dau">Đường cụt rồi! Đường dẫn bạn truy cập không tồn tại.</p>
    <p><a class="nut" href="/">Quay về trang chủ</a></p>`,
  },
};
