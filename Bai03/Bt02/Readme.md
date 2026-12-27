# Bài 03 – Bt02: Web Server với module `http`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt02>

## Yêu cầu

1. Dùng module `http` tạo Web Server tại cổng 3000.
2. Truy cập `/`: hiển thị lời chào và mã sinh viên.
3. Truy cập `/about`: hiển thị thông tin giới thiệu bản thân.
4. Truy cập đường dẫn không tồn tại: trả về mã trạng thái HTTP 404.

## Cấu trúc thư mục

```
Bai03/
└── Bt02/
    ├── bai02.js              # Mã nguồn server
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Vào thư mục và kiểm tra Node.js
        ├── buoc-2.png        # Server đang chạy trong terminal
        ├── trang-chu.png     # Trang chủ /
        ├── about.png         # Trang /about
        └── loi-404.png       # Đường dẫn không tồn tại
```

## Các lệnh thực hiện

Cần cài sẵn Node.js, không cần chạy `npm install`. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt02
dir /b
node -v
```

![Bước 1: vào thư mục và kiểm tra Node.js](images/buoc-1.png)

### Bước 2: Chạy server

```bat
node bai02.js
```

Server ghi lại từng yêu cầu nhận được kèm mã trạng thái. Ảnh dưới được chụp sau khi đã mở các trang ở bước 3:

![Bước 2: server đang chạy](images/buoc-2.png)

Trình duyệt có thể tự gửi thêm yêu cầu `/favicon.ico` để lấy biểu tượng trang. Bài này không có biểu tượng nên server trả về 404, đây là điều bình thường.

### Bước 3: Mở trình duyệt

Truy cập lần lượt các địa chỉ trong phần Kết quả. Nhấn `Ctrl + C` trong terminal để dừng server.

Nếu gặp lỗi `EADDRINUSE`, cổng 3000 đang bị chương trình khác sử dụng. Hãy tắt chương trình đó rồi chạy lại.

## Kết quả

| Địa chỉ | Mã trạng thái | Nội dung |
| --- | --- | --- |
| <http://localhost:3000> | 200 | Lời chào và mã sinh viên |
| <http://localhost:3000/about> | 200 | Giới thiệu bản thân |
| <http://localhost:3000/abc> | 404 | Thông báo không tìm thấy trang |

**Trang chủ `/`**

![Trang chủ](images/trang-chu.png)

**Trang `/about`**

![Trang giới thiệu bản thân](images/about.png)

**Đường dẫn không tồn tại `/abc`**

![Trang lỗi 404](images/loi-404.png)

## Giải thích mã nguồn

- `http.createServer()` tạo server. Hàm bên trong chạy mỗi khi có yêu cầu gửi đến.
- `req.url.split("?")[0]` lấy phần đường dẫn, bỏ qua tham số phía sau dấu `?`.
- `switch (pathname)` chọn nội dung theo đường dẫn. Trường hợp `default` xử lý mọi đường dẫn không tồn tại và đặt mã trạng thái 404.
- `res.writeHead()` gửi mã trạng thái và kiểu nội dung, `res.end()` gửi trang HTML về trình duyệt.
- `taoTrang()` là arrow function tạo khung HTML dùng chung cho cả ba trang.
