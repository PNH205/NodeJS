# Bài 04 – Bt05: Quản lý sách với Express theo mô hình MVC

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt05>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai04-bt05.onrender.com>

## Yêu cầu

1. Tổ chức mã nguồn theo mô hình MVC: Models, Views, Controllers, Routes.
2. Tạo dữ liệu ít nhất 10 quyển sách gồm mã, tên, tác giả, thể loại, năm xuất bản và số lượng.
3. Xây dựng các chức năng xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.
4. Xây dựng giao diện bằng Template Engine kết hợp HTML/CSS (bài này dùng **Pug**).
5. Sử dụng Middleware ghi nhật ký và xử lý lỗi.
6. Kiểm tra tính hợp lệ của dữ liệu.
7. Chia sẻ ứng dụng cho ít nhất 3 bạn học kiểm thử, ghi nhận phản hồi và cải tiến sản phẩm.

## Cấu trúc thư mục

```
Bai04/
└── Bt05/
    ├── server.js                   # Khởi tạo Express, đăng ký middleware và routes
    ├── models/
    │   └── bookModel.js            # Dữ liệu 12 quyển sách và các hàm truy xuất
    ├── views/
    │   ├── layout.pug              # Khung trang dùng chung
    │   ├── error.pug               # Trang báo lỗi
    │   └── books/
    │       ├── index.pug           # Danh sách và tìm kiếm
    │       ├── show.pug            # Chi tiết sách
    │       └── form.pug            # Biểu mẫu thêm và sửa
    ├── controllers/
    │   └── bookController.js       # Xử lý từng chức năng
    ├── routes/
    │   └── bookRoutes.js           # Nối đường dẫn với controller
    ├── helpers/
    │   └── coverColor.js           # Chọn màu bìa theo thể loại
    ├── middleware/
    │   ├── logger.js               # Ghi nhật ký
    │   ├── validateBook.js         # Kiểm tra dữ liệu sách
    │   └── errorHandler.js         # Xử lý lỗi
    ├── public/
    │   └── style.css               # Giao diện
    ├── package.json                # Thông tin dự án và thư viện
    ├── package-lock.json           # Phiên bản thư viện chính xác
    ├── Readme.md                   # Mô tả bài làm
    └── images/                     # Ảnh chụp các bước
```

---

# Phần 1: Chạy trên máy cá nhân (localhost)

Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

## Bước 1: Khởi tạo dự án, cài Express và Pug

```bat
cd Bai04\Bt05
npm init -y
npm install express pug
```

![Bước 1: khởi tạo dự án, cài Express và Pug](images/buoc-1.png)

Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Chạy server

```bat
node server.js
```

Mỗi yêu cầu được ghi một dòng gồm thời gian, phương thức, đường dẫn, mã trạng thái và thời gian xử lý. Ảnh dưới được chụp sau khi đã thực hiện các thao tác ở phần kết quả:

![Bước 2: nhật ký của server](images/buoc-2.png)

Mã 302 là chuyển hướng sau khi thêm, sửa hoặc xóa. Mã 304 nghĩa là trang không thay đổi nên trình duyệt dùng lại bản đã lưu.

## Bước 3: Mở trình duyệt

Truy cập <http://localhost:3000>, server chuyển đến `/books`. Nhấn `Ctrl + C` trong terminal để dừng server.

## Kết quả trên localhost

| Chức năng | Phương thức và đường dẫn | Mã trạng thái |
| --- | --- | --- |
| Xem danh sách | `GET /books` | 200 |
| Tìm kiếm | `GET /books?q=...` | 200 |
| Xem chi tiết | `GET /books/:id` | 200, hoặc 404 nếu không có sách |
| Mở biểu mẫu thêm | `GET /books/new` | 200 |
| Thêm sách | `POST /books` | 302, hoặc 400 nếu dữ liệu sai |
| Mở biểu mẫu sửa | `GET /books/:id/edit` | 200 |
| Sửa sách | `POST /books/:id` | 302, hoặc 400 nếu dữ liệu sai |
| Xóa sách | `POST /books/:id/delete` | 302 |

**1. Xem danh sách**

Mỗi quyển sách là một bìa trên kệ, màu bìa theo thể loại. Sách có số lượng 0 hiện **Hết sách**.

![Danh sách](images/danh-sach.png)

**2. Tìm kiếm theo tên, tác giả hoặc thể loại**

Có thể gõ không dấu, ví dụ `nguyen nhat anh`:

![Tìm kiếm](images/tim-kiem.png)

**3. Xem chi tiết**

![Chi tiết sách](images/chi-tiet.png)

**4. Thêm sách khi dữ liệu không hợp lệ: 400**

Biểu mẫu hiện lỗi ở từng ô và giữ lại dữ liệu đã nhập:

![Dữ liệu không hợp lệ](images/them-loi.png)

**5. Thêm sách thành công**

![Thêm sách thành công](images/them.png)

**6. Sửa sách**

Biểu mẫu có sẵn dữ liệu hiện tại:

![Biểu mẫu sửa sách](images/sua-form.png)

Sau khi đổi số lượng từ 5 thành 20:

![Sửa sách thành công](images/sua.png)

**7. Xóa sách**

Trình duyệt hỏi xác nhận trước khi xóa. Sau khi xóa sách mã 13, server chuyển về danh sách và hiện thông báo:

![Xóa sách thành công](images/xoa.png)

**8. Mở sách không tồn tại: 404**

![Trang lỗi 404](images/loi-404.png)

## Giải thích mã nguồn

```
Yêu cầu → logger → routes → [validateBook] → controller ⇄ model
                                                  └→ view → phản hồi
          có lỗi ở bất kỳ bước nào → errorHandler → error.pug
```

- **Model** (`bookModel.js`) là nơi duy nhất đọc và thay đổi mảng dữ liệu. Nếu sau này chuyển sang cơ sở dữ liệu, phần cần viết lại chủ yếu nằm ở đây.
- **View** (`views/`) chỉ hiển thị dữ liệu được controller truyền vào. Pug tự mã hóa ký tự HTML khi hiển thị nên thẻ HTML do người dùng nhập không được thực thi.
- **Controller** (`bookController.js`) nhận yêu cầu, gọi model rồi chọn view. `loadBook` tìm sách một lần cho mọi đường dẫn có `:id` và báo 404 nếu không có.
- **Routes** (`bookRoutes.js`) nối phương thức và đường dẫn với controller. `/books/new` phải khai báo trước `/books/:id`, nếu không `new` sẽ bị hiểu là mã sách.
- **`logger`** ghi nhật ký khi phản hồi hoàn tất. **`errorHandler`** có đủ 4 tham số `(err, req, res, next)` nên được Express dùng làm middleware xử lý lỗi, và phải đặt sau tất cả route.
- **`coverColor`** chọn màu bìa theo thể loại. Thể loại mới do người dùng nhập cũng luôn có một màu cố định.
- Hiệu ứng chuyển động viết bằng CSS và tự tắt khi người dùng bật chế độ giảm chuyển động trên máy.
- Sau khi thêm, sửa, xóa, server chuyển hướng sang trang khác nên tải lại trang không gửi lại biểu mẫu.

**Quy tắc kiểm tra dữ liệu** (`validateBook.js`)

| Trường | Quy tắc |
| --- | --- |
| Tên sách | Bắt buộc, tối đa 150 ký tự |
| Tác giả | Bắt buộc, tối đa 100 ký tự |
| Thể loại | Bắt buộc, tối đa 50 ký tự |
| Năm xuất bản | Số nguyên từ 1 đến năm hiện tại |
| Số lượng | Số nguyên từ 0 đến 9999 |

**Giới hạn cần biết**

- Dữ liệu lưu trong bộ nhớ nên trở về 12 quyển ban đầu khi server khởi động lại.
- Ứng dụng chưa có đăng nhập, ai có đường link cũng có thể thêm, sửa, xóa.

---

# Phần 2: Triển khai trên hosting miễn phí

Bài này dùng **Render**. Phần khảo sát và so sánh các dịch vụ hosting có trong [Readme của Bt01](../Bt01/Readme.md).

## Các bước triển khai trên Render

1. Đẩy mã nguồn lên GitHub.
2. Truy cập <https://dashboard.render.com> và đăng nhập bằng tài khoản GitHub.
3. Chọn **New > Web Service**, sau đó chọn repository `PNH205/NodeJS`.
4. Điền cấu hình:

   | Mục | Giá trị |
   | --- | --- |
   | Name | `phamngochieu-bai04-bt05` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai04/Bt05` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.
6. Mở đường link dạng `https://<tên>.onrender.com` để kiểm tra.

Ngoài cách dùng giao diện web, có thể triển khai bằng [Render CLI](https://render.com/docs/cli). Bài này đã được triển khai theo cách này, với cùng cấu hình như bảng trên:

```bat
render login
render services create --name phamngochieu-bai04-bt05 --type web_service --repo https://github.com/PNH205/NodeJS --branch main --root-directory Bai04/Bt05 --runtime node --region singapore --plan free --build-command "npm install" --start-command "npm start" --output json --confirm
```

Khi có commit mới trên nhánh `main`, Render tự triển khai lại.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai04-bt05.onrender.com>**

> Với gói miễn phí, ứng dụng tạm dừng khi không có người truy cập. Lần truy cập tiếp theo cần chờ khoảng 1 phút, và dữ liệu trở về 12 quyển ban đầu.

**Danh sách**

![Danh sách trên Render](images/render-danh-sach.png)

**Tìm kiếm**

![Tìm kiếm trên Render](images/render-tim-kiem.png)

**Thêm sách khi dữ liệu không hợp lệ: 400**

![Dữ liệu không hợp lệ trên Render](images/render-them-loi.png)

**Thêm sách thành công**

![Thêm sách trên Render](images/render-them.png)

**Sửa sách thành công**

![Sửa sách trên Render](images/render-sua.png)

**Xóa sách thành công**

![Xóa sách trên Render](images/render-xoa.png)

## Bạn học kiểm thử và cải tiến

> **Trạng thái: chưa thực hiện.** Bảng phản hồi sẽ được điền sau khi có ít nhất 3 bạn học dùng thử.

**Kịch bản kiểm thử gửi cho bạn học**

1. Mở ứng dụng, xem danh sách và chi tiết một quyển sách.
2. Tìm sách theo tên, tác giả hoặc thể loại.
3. Thêm một quyển sách mới, sau đó sửa rồi xóa chính quyển sách đó.
4. Thử nhập sai: để trống ô, nhập năm lớn hơn năm hiện tại, nhập chữ vào ô số lượng.
5. Ghi lại lỗi gặp phải, điểm khó dùng và góp ý.

**Phản hồi và cải tiến**

| STT | Người kiểm thử | Ngày | Phản hồi | Cải tiến đã thực hiện |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
