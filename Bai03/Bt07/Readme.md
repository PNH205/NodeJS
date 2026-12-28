# Bài 03 – Bt07: Đọc tham số trên URL

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt07>

## Yêu cầu

1. Sử dụng module `http` và đối tượng `URL`, tạo Web Server tại cổng 3001.
2. Truy cập `/hello?name=Minh`: hiển thị `Xin chào Minh`.
3. Truy cập `/sum?a=10&b=20`: hiển thị `Tổng = 30`.
4. Trả về thông báo lỗi nếu thiếu tham số hoặc giá trị không hợp lệ.

## Cấu trúc thư mục

```
Bai03/
└── Bt07/
    ├── bai07.js              # Mã nguồn server
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Vào thư mục và kiểm tra Node.js
        ├── buoc-2.png        # Server đang chạy trong terminal
        ├── hello.png         # /hello?name=Minh
        ├── sum.png           # /sum?a=10&b=20
        ├── thieu-tham-so.png # /hello (thiếu name)
        └── sai-gia-tri.png   # /sum?a=10&b=abc
```

## Các lệnh thực hiện

Cần cài sẵn Node.js, không cần chạy `npm install`. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt07
dir /b
node -v
```

![Bước 1: vào thư mục và kiểm tra Node.js](images/buoc-1.png)

### Bước 2: Chạy server

```bat
node bai07.js
```

Server ghi lại từng yêu cầu kèm mã trạng thái. Ảnh dưới được chụp sau khi đã mở các trang ở bước 3:

![Bước 2: server đang chạy](images/buoc-2.png)

Trình duyệt có thể tự gửi thêm yêu cầu `/favicon.ico` để lấy biểu tượng trang. Bài này không có biểu tượng nên server trả về 404, đây là điều bình thường.

### Bước 3: Mở trình duyệt

Truy cập lần lượt các địa chỉ trong phần Kết quả. Nhấn `Ctrl + C` trong terminal để dừng server.

Nếu gặp lỗi `EADDRINUSE`, cổng 3001 đang bị chương trình khác sử dụng. Hãy tắt chương trình đó rồi chạy lại.

## Kết quả

| Địa chỉ | Mã trạng thái | Nội dung |
| --- | --- | --- |
| <http://localhost:3001/hello?name=Minh> | 200 | `Xin chào Minh` |
| <http://localhost:3001/sum?a=10&b=20> | 200 | `Tổng = 30` |
| <http://localhost:3001/hello> | 400 | Báo lỗi thiếu tham số `name` |
| <http://localhost:3001/sum?a=10&b=abc> | 400 | Báo lỗi `a` và `b` phải là số hợp lệ |

**`/hello?name=Minh`**

![Kết quả hello](images/hello.png)

**`/sum?a=10&b=20`**

![Kết quả sum](images/sum.png)

**Thiếu tham số: `/hello`**

![Lỗi thiếu tham số](images/thieu-tham-so.png)

**Giá trị không hợp lệ: `/sum?a=10&b=abc`**

![Lỗi giá trị không hợp lệ](images/sai-gia-tri.png)

## Giải thích mã nguồn

- `new URL(req.url, "http://localhost:3001")` phân tích địa chỉ. `req.url` chỉ có phần đường dẫn nên cần thêm địa chỉ gốc.
- `url.pathname` là đường dẫn, ví dụ `/sum`. `url.searchParams.get("a")` lấy giá trị của tham số `a`, trả về `null` nếu không có.
- Tham số trên URL luôn là chuỗi, nên phải dùng `Number()` đổi sang số trước khi cộng. Nếu không, `"10" + "20"` sẽ thành `"1020"`.
- `Number.isFinite()` kiểm tra kết quả có phải là số hợp lệ. `Number("abc")` cho ra `NaN` nên bị báo lỗi.
- Mã trạng thái 400 (Bad Request) dùng khi người dùng gửi thiếu hoặc sai tham số, 404 dùng khi đường dẫn không tồn tại.
- Phản hồi có kiểu `text/plain`, nên nội dung người dùng nhập vào `name` chỉ hiện dưới dạng chữ, trình duyệt không chạy nó như mã HTML.
