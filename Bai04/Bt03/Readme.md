# Bài 04 – Bt03: Middleware ghi nhật ký, đếm yêu cầu và kiểm soát truy cập

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt03>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai04-bt03.onrender.com>

## Yêu cầu

1. Xây dựng các trang `/`, `/news`, `/admin`, `/stats`.
2. Tạo Middleware ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn truy cập.
3. Tạo Middleware đếm số lượng yêu cầu gửi đến máy chủ.
4. Kiểm soát truy cập trang quản trị bằng mã truy cập giả lập.
5. Xử lý các trạng thái HTTP 200, 403 và 404.
6. Quan sát Server Logs trên hosting khi người dùng truy cập ứng dụng.

## Cấu trúc thư mục

```
Bai04/
└── Bt03/
    ├── server.js             # Khởi tạo Express, đăng ký middleware và route
    ├── middleware.js         # Ghi nhật ký, đếm yêu cầu, kiểm tra mã truy cập
    ├── layout.js             # Khung HTML dùng chung, có menu điều hướng
    ├── pages.js              # Nội dung từng trang
    ├── public/
    │   └── style.css         # Giao diện
    ├── hinh.js               # Hình vẽ SVG: con đường, rào chắn
    ├── package.json          # Thông tin dự án và thư viện
    ├── package-lock.json     # Phiên bản thư viện chính xác
    ├── Readme.md             # Mô tả bài làm
    └── images/               # Ảnh chụp các bước
```

---

# Phần 1: Chạy trên máy cá nhân (localhost)

Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

## Bước 1: Khởi tạo dự án và cài Express

```bat
cd Bai04\Bt03
npm init -y
npm install express
```

![Bước 1: khởi tạo dự án và cài Express](images/buoc-1.png)

- Sau `npm init -y`, `main` trong `package.json` được sửa lại thành `server.js`.
- Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Chạy server

```bat
node server.js
```

Mỗi yêu cầu được ghi một dòng gồm thời gian, phương thức, đường dẫn và mã trạng thái. Ảnh dưới được chụp sau khi đã mở các trang ở bước 3:

![Bước 2: nhật ký của server](images/buoc-2.png)

## Bước 3: Mở trình duyệt

Truy cập <http://localhost:3000>. Để vào trang quản trị, nhập mã truy cập giả lập **`123456`**. Nhấn `Ctrl + C` trong terminal để dừng server.

## Kết quả trên localhost

| Đường dẫn | Mã trạng thái | Nội dung |
| --- | --- | --- |
| `/` | 200 | Trang chủ |
| `/news` | 200 | Tin tức |
| `/admin` (không có mã hoặc sai mã) | 403 | Thông báo không có quyền và ô nhập mã |
| `/admin?code=123456` | 200 | Trang quản trị |
| `/abc` | 404 | Thông báo không tìm thấy trang |
| `/stats` | 200 | Số lượng yêu cầu |

**Trang chủ `/`**: hình minh họa một yêu cầu đi qua từng middleware

![Trang chủ](images/trang-chu.png)

**Tin tức `/news`**

![Trang tin tức](images/news.png)

**Quản trị `/admin` khi chưa có mã: 403**

![Trang quản trị khi chưa có mã](images/admin-403.png)

**Quản trị `/admin?code=123456` khi mã đúng: 200**

![Trang quản trị khi mã đúng](images/admin-200.png)

**Đường dẫn không tồn tại `/abc`: 404**

![Trang lỗi 404](images/loi-404.png)

**Thống kê `/stats`**

![Trang thống kê](images/stats.png)

Số liệu khớp với nhật ký ở bước 2: trước khi mở `/stats` có 3 phản hồi 200, 1 phản hồi 403 và 1 phản hồi 404. Cộng thêm chính yêu cầu `/stats` là 6.

## Giải thích mã nguồn

Mỗi yêu cầu đi qua các middleware theo đúng thứ tự khai báo trong `server.js`:

```
Yêu cầu → express.static → ghiNhatKy → demYeuCau → route (hoặc 404)
                                                     └ /admin: kiemTraMa → trang quản trị
```

- **`ghiNhatKy`** ghi thời gian (giờ Việt Nam), phương thức và đường dẫn. Dòng nhật ký được in khi phản hồi hoàn tất (sự kiện `finish`) nên có cả mã trạng thái.
- **`demYeuCau`** tăng bộ đếm cho mỗi yêu cầu. Tập tin CSS được `express.static` trả về trước nên không bị đếm.
- **`kiemTraMa`** chỉ áp dụng cho `/admin`. Mã đúng thì gọi `next()` để đi tiếp, sai thì trả về 403 và dừng lại.
- Biểu đồ ở `/stats` do server tạo: độ dài mỗi thanh tính theo mã trạng thái có nhiều phản hồi nhất.
- Hiệu ứng chuyển động viết bằng CSS và tự tắt khi người dùng bật chế độ giảm chuyển động trên máy.
- `next()` chuyển yêu cầu sang bước tiếp theo. Nếu quên gọi `next()` và cũng không gửi phản hồi, trình duyệt sẽ chờ mãi.

Một số giới hạn cần biết:

- Bộ đếm lưu trong bộ nhớ nên trở về 0 khi server khởi động lại.
- Mã truy cập chỉ là giả lập cho bài tập, vì mã hiện trên thanh địa chỉ. Ứng dụng thật cần đăng nhập bằng tài khoản và mật khẩu được mã hóa.
- Nhật ký dùng `req.path` nên không ghi phần `?code=...`, tránh lộ mã truy cập.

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
   | Name | `phamngochieu-bai04-bt03` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai04/Bt03` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.
6. Mở đường link dạng `https://<tên>.onrender.com` để kiểm tra các trang.

Ngoài cách dùng giao diện web, có thể triển khai bằng [Render CLI](https://render.com/docs/cli). Bài này đã được triển khai theo cách này, với cùng cấu hình như bảng trên:

```bat
render login
render services create --name phamngochieu-bai04-bt03 --type web_service --repo https://github.com/PNH205/NodeJS --branch main --root-directory Bai04/Bt03 --runtime node --region singapore --plan free --build-command "npm install" --start-command "npm start" --output json --confirm
```

## Quan sát Server Logs

1. Trong trang của dịch vụ trên Render, chọn mục **Logs**.
2. Mở ứng dụng ở một tab khác và truy cập các trang.
3. Mỗi lần truy cập, một dòng nhật ký mới do `ghiNhatKy` tạo ra sẽ xuất hiện.

Cũng có thể xem bằng lệnh `render logs -r <mã dịch vụ>` của Render CLI. Ảnh dưới là Server Logs trên Render sau khi mở lần lượt 6 trang:

![Server Logs trên Render](images/render-logs.png)

Quan sát được:

- Mỗi lượt truy cập tạo đúng một dòng nhật ký, có đủ thời gian, phương thức, đường dẫn và mã trạng thái 200, 403 hoặc 404.
- Cột thời gian đầu tiên do Render thêm vào. Thời gian trong ngoặc vuông do `ghiNhatKy` ghi, theo giờ Việt Nam.
- `/admin` xuất hiện hai lần: 403 khi chưa có mã và 200 khi mã đúng. Mã truy cập không hiện trong nhật ký.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai04-bt03.onrender.com>**

> Với gói miễn phí, nếu ứng dụng đang tạm dừng thì lần truy cập đầu tiên cần chờ khoảng 1 phút. Khi đó server khởi động lại nên bộ đếm ở `/stats` cũng trở về 0.

**Trang chủ `/`: 200**

![Trang chủ trên Render](images/render-trang-chu.png)

**Tin tức `/news`: 200**

![Trang tin tức trên Render](images/render-news.png)

**Quản trị `/admin` khi chưa có mã: 403**

![Trang quản trị trên Render khi chưa có mã](images/render-admin-403.png)

**Quản trị `/admin?code=123456` khi mã đúng: 200**

![Trang quản trị trên Render khi mã đúng](images/render-admin-200.png)

**Đường dẫn không tồn tại `/abc`: 404**

![Trang lỗi 404 trên Render](images/render-404.png)

**Thống kê `/stats`: 200**

![Trang thống kê trên Render](images/render-stats.png)

Tổng số là 8 thay vì 6, vì khi khởi động dịch vụ, Render tự gửi 2 yêu cầu đến `/` để kiểm tra server đã sẵn sàng.
