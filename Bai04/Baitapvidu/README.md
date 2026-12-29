# Bài 04 – Bài tập ví dụ: Các ví dụ cơ bản với Express

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Baitapvidu>

## Yêu cầu

| Ví dụ | Nội dung | Tập tin |
| --- | --- | --- |
| 1 | Cài đặt Express và chạy ứng dụng đầu tiên | `app.js` |
| 2 | Định tuyến (Route) | `express_route.js` |
| 3 | Middleware | `express_middleware.js` |
| 4 | Template Engine với Pug | `express_pug.js` |
| 5 | Xử lý lỗi | `express_errorhandling.js` |
| 6 | Ứng dụng máy tính theo mô hình MVC | `my-express-app/` |

## Cấu trúc thư mục

```
Bai04/
└── Baitapvidu/
    ├── app.js                      # Ví dụ 1
    ├── express_route.js            # Ví dụ 2
    ├── express_middleware.js       # Ví dụ 3
    ├── express_pug.js              # Ví dụ 4
    ├── views/
    │   └── index.pug               # Giao diện của ví dụ 4
    ├── express_errorhandling.js    # Ví dụ 5
    ├── my-express-app/             # Ví dụ 6
    │   ├── app.js
    │   ├── models/calculatorModel.js
    │   ├── views/calculator.pug
    │   ├── controllers/calculatorController.js
    │   └── public/styles.css
    ├── package.json                # Thông tin dự án và thư viện
    ├── package-lock.json           # Phiên bản thư viện chính xác
    ├── README.md                   # Mô tả bài làm
    └── images/                     # Ảnh chụp kết quả
```

## Cài đặt

Chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`:

```bat
cd Bai04\Baitapvidu
npm init -y
npm install express pug
```

![Khởi tạo dự án, cài Express và Pug](images/cai-dat.png)

Nếu tải mã nguồn này từ GitHub, dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

Các ví dụ đều dùng cổng 3000 nên chỉ chạy một ví dụ mỗi lần. Nhấn `Ctrl + C` để dừng server trước khi chạy ví dụ khác.

## Ví dụ 1: Ứng dụng Express đầu tiên

```bat
node app.js
```

![Chạy ví dụ 1](images/vd1-terminal.png)

Mở <http://localhost:3000>:

![Kết quả ví dụ 1](images/vd1.png)

`app.get("/", ...)` khai báo cách trả lời khi truy cập trang chủ, `app.listen()` mở cổng để nhận yêu cầu.

## Ví dụ 2: Định tuyến (Route)

```bat
node express_route.js
```

| Đường dẫn | Mã trạng thái | Kết quả |
| --- | --- | --- |
| `/` | 200 | Trang chủ |
| `/about` | 200 | Trang giới thiệu |
| `/users?name=Hiếu` | 200 | Xin chào, Hiếu |
| `/users` (thiếu tên) | 400 | Yêu cầu nhập tên |
| `/abc` | 404 | Không tìm thấy trang |

**Trang chủ `/`**

![Trang chủ](images/vd2-trang-chu.png)

**Trang giới thiệu `/about`**

![Trang giới thiệu](images/vd2-about.png)

**Truyền tham số `/users?name=Hiếu`**

![Truyền tham số name](images/vd2-users.png)

**Đường dẫn không tồn tại `/abc`**

![Không tìm thấy trang](images/vd2-404.png)

`req.query.name` lấy giá trị sau dấu `?`. Phần xử lý 404 đặt sau tất cả route nên chỉ chạy khi không route nào khớp.

## Ví dụ 3: Middleware

```bat
node express_middleware.js
```

![Kết quả ví dụ 3](images/vd3.png)

Middleware ghi địa chỉ của yêu cầu ra terminal trước khi route trả lời:

![Nhật ký của middleware](images/vd3-terminal.png)

`next()` chuyển yêu cầu sang bước tiếp theo. Nếu quên gọi, trình duyệt sẽ chờ mãi.

## Ví dụ 4: Template Engine với Pug

```bat
node express_pug.js
```

![Kết quả ví dụ 4](images/vd4.png)

`res.render("index", { name })` đưa biến `name` vào `views/index.pug`, Pug tạo ra HTML gửi về trình duyệt.

## Ví dụ 5: Xử lý lỗi

```bat
node express_errorhandling.js
```

**Biểu mẫu nhập số bị chia và số chia**

![Biểu mẫu](images/vd5-bieu-mau.png)

**Dữ liệu hợp lệ: 10 chia 4**

![Kết quả phép chia](images/vd5-ket-qua.png)

**Chia cho 0: mã trạng thái 400**

![Thông báo lỗi](images/vd5-loi.png)

Khi dữ liệu sai, route ném ra lỗi kèm mã 400. Middleware xử lý lỗi có đủ 4 tham số `(err, req, res, next)`, đặt sau tất cả route, nhận lỗi đó và trả lời người dùng.

## Ví dụ 6: Ứng dụng máy tính theo mô hình MVC

```bat
cd my-express-app
node app.js
```

Mở <http://localhost:3000/calculator>. Thư viện đã cài ở thư mục `Baitapvidu` nên không cần cài lại.

**Phép cộng**

![Phép cộng](images/vd6-cong.png)

**Phép trừ**

![Phép trừ](images/vd6-tru.png)

**Phép nhân**

![Phép nhân](images/vd6-nhan.png)

**Phép chia**

![Phép chia](images/vd6-chia.png)

**Chia cho 0: mã trạng thái 400**

![Chia cho 0](images/vd6-loi.png)

- **Model** (`calculatorModel.js`) kiểm tra dữ liệu và thực hiện phép tính. Kết quả được làm tròn 12 chữ số có nghĩa để `0.1 + 0.2` ra `0.3`.
- **View** (`calculator.pug`) hiển thị biểu mẫu, kết quả hoặc lỗi.
- **Controller** (`calculatorController.js`) nhận dữ liệu từ biểu mẫu, gọi model rồi đưa kết quả cho view.
