// Bài 04 - Bt03: Middleware ghi nhật ký, đếm yêu cầu và kiểm soát truy cập
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");
const { ghiNhatKy, demYeuCau, kiemTraMa, thongKe } = require("./middleware");
const pages = require("./pages");
const layout = require("./layout");

const app = express();

// Dịch vụ hosting cấp cổng qua biến môi trường PORT, trên máy cá nhân dùng 3000
const PORT = process.env.PORT || 3000;

// Tập tin CSS được phục vụ trước nên không bị ghi nhật ký và không bị đếm
app.use(express.static(path.join(__dirname, "public")));

app.use(ghiNhatKy);
app.use(demYeuCau);

app.get("/", (req, res) => res.send(layout(pages.home, "/")));
app.get("/news", (req, res) => res.send(layout(pages.news, "/news")));
app.get("/stats", (req, res) => res.send(layout(pages.stats(thongKe), "/stats")));

// kiemTraMa chạy trước, chỉ khi mã đúng mới hiển thị trang quản trị
app.get("/admin", kiemTraMa, (req, res) => res.send(layout(pages.admin, "/admin")));

// Đặt sau tất cả route: xử lý đường dẫn không tồn tại
app.use((req, res) => res.status(404).send(layout(pages.notFound)));

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
