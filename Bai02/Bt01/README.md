# Bài 02 – Bt01: HTTP server bằng Node.js thuần

**Họ và tên:** Phạm Ngọc Hiếu

## Yêu cầu

1. Tạo HTTP server bằng Node.js thuần, không dùng thư viện ngoài.
2. Truy cập `localhost:3000` nhận được trang HTML chứa tên sinh viên.
3. Đẩy mã nguồn lên GitHub.

## Cấu trúc thư mục

```
Bai02/Bt01/
├── server.js             # Mã nguồn server
├── README.md             # Mô tả bài làm
└── images/
    ├── terminal.png      # Ảnh server đang chạy
    └── trinh-duyet.png   # Ảnh trang web trên trình duyệt
```

## Cách chạy

Cần cài sẵn Node.js. Bài này không cần chạy `npm install`.

1. Từ thư mục gốc của repository, khởi động server:

   ```bash
   cd Bai02/Bt01
   node server.js
   ```

2. Mở trình duyệt và truy cập <http://localhost:3000>.
3. Nhấn `Ctrl + C` trong terminal để dừng server.

Nếu gặp lỗi `EADDRINUSE`, cổng 3000 đang bị chương trình khác sử dụng. Hãy tắt chương trình đó rồi chạy lại.

## Kết quả

Server chạy trong terminal và ghi lại từng yêu cầu nhận được:

![Server đang chạy trong terminal](images/terminal.png)

Trang HTML hiển thị trên trình duyệt:

![Trang web tại localhost:3000](images/trinh-duyet.png)

| Đường dẫn | Mã trạng thái | Nội dung trả về |
| --- | --- | --- |
| `/` | 200 | Trang HTML chứa tên sinh viên |
| Đường dẫn khác, ví dụ `/abc` | 404 | Thông báo không tìm thấy trang |

Dòng `GET /favicon.ico -> 404` trong terminal là bình thường: trình duyệt tự động xin biểu tượng của trang, còn bài này không có biểu tượng.

## Mô tả

- `require("node:http")` nạp module HTTP có sẵn trong Node.js.
- `http.createServer()` tạo server. Hàm truyền vào được gọi mỗi khi có yêu cầu, với `req` là yêu cầu và `res` là phản hồi.
- `res.writeHead()` gửi mã trạng thái và header. `Content-Type: text/html; charset=utf-8` giúp trình duyệt hiểu nội dung là HTML và hiển thị đúng tiếng Việt.
- `res.end()` gửi nội dung và kết thúc phản hồi.
- `server.listen(3000)` cho server lắng nghe ở cổng 3000.
