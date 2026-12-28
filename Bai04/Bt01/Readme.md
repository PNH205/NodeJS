# Bài 04 – Bt01: Website giới thiệu bản thân với Express

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt01>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai04.onrender.com>

## Yêu cầu

1. Khởi tạo dự án Node.js và cài đặt Express.
2. Xây dựng các route `/`, `/about`, `/skills`, `/hobbies`, `/contact`.
3. Thiết kế giao diện HTML/CSS đơn giản, có menu điều hướng.
4. Xử lý đường dẫn không tồn tại (HTTP 404).
5. Khảo sát ít nhất 3 dịch vụ hosting miễn phí hỗ trợ Node.js và chọn một dịch vụ để triển khai.

## Cấu trúc thư mục

```
Bai04/
└── Bt01/
    ├── server.js             # Khởi tạo Express và khai báo các route
    ├── layout.js             # Khung HTML dùng chung, có menu điều hướng
    ├── pages.js              # Nội dung từng trang
    ├── hinh.js               # Hình vẽ SVG: góc học tập, sở thích
    ├── public/
    │   └── style.css         # Giao diện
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
cd Bai04\Bt01
npm init -y
npm install express
```

![Bước 1: khởi tạo dự án và cài Express](images/buoc-1.png)

- `npm init -y` tạo tập tin `package.json`. Sau đó `main` được sửa lại thành `server.js`.
- `npm install express` cài Express vào thư mục `node_modules`.
- Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Chạy server

```bat
node server.js
```

Ảnh dưới được chụp sau khi đã mở các trang ở bước 3:

![Bước 2: server đang chạy](images/buoc-2.png)

## Bước 3: Mở trình duyệt

Truy cập <http://localhost:3000> và dùng menu để chuyển trang. Nhấn `Ctrl + C` trong terminal để dừng server.

## Kết quả trên localhost

| Đường dẫn | Mã trạng thái | Nội dung |
| --- | --- | --- |
| `/` | 200 | Trang chủ |
| `/about` | 200 | Giới thiệu bản thân |
| `/skills` | 200 | Kỹ năng |
| `/hobbies` | 200 | Sở thích |
| `/contact` | 200 | Liên hệ |
| Đường dẫn khác, ví dụ `/abc` | 404 | Thông báo không tìm thấy trang |

**Trang chủ `/`**: mỗi đồ vật trong hình là một đường dẫn đến trang tương ứng

![Trang chủ](images/trang-chu.png)

**Giới thiệu `/about`**

![Trang giới thiệu](images/about.png)

**Kỹ năng `/skills`**

![Trang kỹ năng](images/skills.png)

**Sở thích `/hobbies`**

![Trang sở thích](images/hobbies.png)

**Liên hệ `/contact`**

![Trang liên hệ](images/contact.png)

**Đường dẫn không tồn tại `/abc`**

![Trang lỗi 404](images/loi-404.png)

## Giải thích mã nguồn

- `express.static()` phục vụ các tập tin trong `public`, nhờ đó trình duyệt tải được `/style.css`.
- `app.use((req, res, next) => ...)` là middleware ghi lại mỗi yêu cầu. `next()` chuyển sang bước xử lý tiếp theo.
- `app.get("/about", ...)` khai báo một route, mỗi trang có một route riêng.
- `layout()` ghép nội dung từng trang vào khung HTML chung, nên menu chỉ cần viết một lần.
- Hình ở trang chủ là SVG do server gửi kèm trong HTML. Mỗi đồ vật nằm trong thẻ `<a>` nên bấm được mà không cần JavaScript.
- Hiệu ứng chuyển động viết bằng CSS và tự tắt khi người dùng bật chế độ giảm chuyển động trên máy.
- Middleware xử lý 404 đặt sau tất cả route: khi không có route nào khớp, yêu cầu mới đi đến đây.
- `process.env.PORT || 3000` dùng cổng do dịch vụ hosting cấp, còn trên máy cá nhân thì dùng cổng 3000.

---

# Phần 2: Triển khai trên hosting miễn phí

## Khảo sát dịch vụ

Thông tin lấy từ tài liệu chính thức của từng dịch vụ, tháng 12/2026.

| Tiêu chí | [Render](https://render.com/docs/free) | [Vercel (Hobby)](https://vercel.com/docs/plans/hobby) | [Railway (Free)](https://docs.railway.com/reference/pricing/free-trial) |
| --- | --- | --- | --- |
| Cách chạy ứng dụng Express | Server Node.js chạy liên tục như trên máy cá nhân | Toàn bộ ứng dụng chạy thành một [Vercel Function](https://vercel.com/docs/frameworks/backend/express) | Server Node.js chạy trong container |
| Giới hạn miễn phí | 750 giờ mỗi tháng | Có hạn mức theo tháng, chỉ dùng cho mục đích cá nhân, phi thương mại | 5 USD tài nguyên mỗi tháng, không cần thẻ |
| Khi không có người truy cập | Tạm dừng sau 15 phút, lần truy cập sau chờ khoảng 1 phút | Không có server chạy thường trực | Tạm dừng sau 5–10 phút, tự chạy lại khi có truy cập |
| Ưu điểm | Không phải sửa mã nguồn, chọn được thư mục con của repository | Không phải chờ server khởi động lại lâu | Thời gian chờ ngắn, hỗ trợ cả cơ sở dữ liệu |
| Hạn chế | Lần truy cập đầu tiên chậm | Không phải server chạy liên tục, tập tin tĩnh phải nằm trong `public` | Ứng dụng dừng khi dùng hết 5 USD trong tháng |

## Lựa chọn: Render

- Chạy trực tiếp lệnh `npm start` như trên máy cá nhân, không phải sửa mã nguồn.
- Có mục **Root Directory** nên triển khai được riêng thư mục `Bai04/Bt01` trong repository `NodeJS`.
- 750 giờ mỗi tháng đủ cho một ứng dụng chạy cả tháng.
- Nhược điểm tạm dừng sau 15 phút chấp nhận được với bài tập.

## Các bước triển khai trên Render

1. Đẩy mã nguồn lên GitHub.
2. Truy cập <https://dashboard.render.com> và đăng nhập bằng tài khoản GitHub.
3. Chọn **New > Web Service**, sau đó chọn repository `PNH205/NodeJS`.
4. Điền cấu hình:

   | Mục | Giá trị |
   | --- | --- |
   | Name | `phamngochieu-bai04` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai04/Bt01` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.
6. Mở đường link dạng `https://<tên>.onrender.com` để kiểm tra các trang.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai04.onrender.com>**

> Với gói miễn phí, nếu ứng dụng đang tạm dừng thì lần truy cập đầu tiên cần chờ khoảng 1 phút.

| Đường dẫn | Mã trạng thái |
| --- | --- |
| [/](https://phamngochieu-bai04.onrender.com/) | 200 |
| [/about](https://phamngochieu-bai04.onrender.com/about) | 200 |
| [/skills](https://phamngochieu-bai04.onrender.com/skills) | 200 |
| [/hobbies](https://phamngochieu-bai04.onrender.com/hobbies) | 200 |
| [/contact](https://phamngochieu-bai04.onrender.com/contact) | 200 |
| [/abc](https://phamngochieu-bai04.onrender.com/abc) (không tồn tại) | 404 |

**Trang chủ trên Render**

![Trang chủ trên Render](images/render-trang-chu.png)

**Trang giới thiệu trên Render**

![Trang giới thiệu trên Render](images/render-about.png)

**Đường dẫn không tồn tại trên Render**

![Trang lỗi 404 trên Render](images/render-404.png)
