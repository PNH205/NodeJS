# Bài 05 – QuanlyCV: API quản lý công việc hằng ngày

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai05/QuanlyCV>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai05-quanlycv.onrender.com>

## Yêu cầu

Xây dựng API quản lý công việc. Mỗi công việc gồm tiêu đề, mô tả, thời hạn, mức độ ưu tiên và trạng thái.

| Phương thức | Đường dẫn | Chức năng |
| --- | --- | --- |
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao |

Yêu cầu bổ sung: lưu dữ liệu trong MongoDB; tách riêng models, controllers và routes; trao đổi bằng JSON; dùng mã trạng thái 200, 201, 400, 404, 500; kiểm thử tất cả API bằng Postman.

Phần làm thêm ngoài yêu cầu: trang giao diện bảng công việc tại đường dẫn `/`, sử dụng chính các API trên.

## Cấu trúc thư mục

```
Bai05/
└── QuanlyCV/
    ├── server.js                   # Khởi tạo Express, kết nối MongoDB rồi mở cổng
    ├── db.js                       # Kết nối MongoDB
    ├── seed.js                     # Thêm dữ liệu mẫu
    ├── models/
    │   └── taskModel.js            # Cấu trúc và quy tắc kiểm tra công việc
    ├── controllers/
    │   └── taskController.js       # Xử lý từng API
    ├── routes/
    │   └── taskRoutes.js           # Nối đường dẫn với controller
    ├── middleware/
    │   └── errorHandler.js         # Xử lý lỗi, trả về JSON
    ├── public/                     # Trang giao diện (làm thêm)
    │   ├── index.html
    │   ├── style.css
    │   └── app.js                  # Gọi API và hiển thị công việc
    ├── postman/
    │   └── QuanlyCV.postman_collection.json   # Bộ kiểm thử Postman
    ├── package.json                # Thông tin dự án và thư viện
    ├── package-lock.json           # Phiên bản thư viện chính xác
    ├── Readme.md                   # Mô tả bài làm
    └── images/                     # Ảnh chụp các bước
```

---

# Phần 1: Chạy trên máy cá nhân (localhost)

Cần có Node.js từ 20.19 và MongoDB đang chạy ở cổng 27017. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

## Bước 1: Khởi tạo dự án, cài Express và Mongoose

```bat
cd Bai05\QuanlyCV
npm init -y
npm install express mongoose
```

![Bước 1: khởi tạo dự án, cài Express và Mongoose](images/buoc-1.png)

- Mongoose là thư viện giúp định nghĩa model và làm việc với MongoDB.
- Sau `npm init -y`, `main` trong `package.json` được sửa lại thành `server.js` và có thêm lệnh `seed`.
- Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Thêm dữ liệu mẫu và chạy server

```bat
npm run seed
node server.js
```

![Bước 2: thêm dữ liệu mẫu và chạy server](images/buoc-2.png)

Lệnh `seed` chỉ thêm dữ liệu khi chưa có công việc nào. Nhấn `Ctrl + C` trong terminal để dừng server.

## Bước 3: Kiểm tra dữ liệu trong MongoDB

```bat
mongosh quanlycv --quiet --eval "db.tasks.find({}, {_id:0, title:1, priority:1, status:1})"
```

![Bước 3: dữ liệu trong MongoDB](images/mongodb.png)

## Bước 4: Mở các API GET trên trình duyệt

**Danh sách: <http://localhost:3000/api/tasks>** (sắp xếp theo thời hạn gần nhất)

![Danh sách công việc](images/get-tasks.png)

**Công việc ưu tiên cao: <http://localhost:3000/api/tasks?priority=high>**

![Công việc ưu tiên cao](images/get-high.png)

**Công việc đã hoàn thành: <http://localhost:3000/api/tasks?status=completed>**

![Công việc đã hoàn thành](images/get-completed.png)

## Bước 5: Kiểm thử tất cả API bằng Postman

Bộ kiểm thử [`QuanlyCV.postman_collection.json`](postman/QuanlyCV.postman_collection.json) gồm 19 yêu cầu, chia làm 3 nhóm. Có thể chạy theo hai cách khi server đang hoạt động:

- **Ứng dụng Postman:** chọn **Import**, mở tập tin trên, rồi chọn **Run** để chạy cả bộ hoặc mở từng yêu cầu và bấm **Send**.
- **Newman**, công cụ dòng lệnh của Postman:

  ```bat
  npx newman run postman/QuanlyCV.postman_collection.json
  ```

### Kết quả trong ứng dụng Postman

Mục **Test Results** cho biết số phép kiểm tra đạt. `{{baseUrl}}` và `{{taskId}}` là biến của bộ kiểm thử: địa chỉ server và mã của công việc vừa thêm.

**Thêm công việc: `POST /api/tasks` → 201**

![Thêm công việc](images/app-them.png)

**Lấy danh sách: `GET /api/tasks` → 200**

![Lấy danh sách](images/app-danh-sach.png)

**Xem chi tiết: `GET /api/tasks/:id` → 200**

![Xem chi tiết](images/app-chi-tiet.png)

**Lọc công việc ưu tiên cao: `GET /api/tasks?priority=high` → 200**

![Lọc công việc ưu tiên cao](images/app-loc-high.png)

**Cập nhật công việc: `PUT /api/tasks/:id` → 200**

![Cập nhật công việc](images/app-cap-nhat.png)

**Lọc công việc đã hoàn thành: `GET /api/tasks?status=completed` → 200**

![Lọc công việc đã hoàn thành](images/app-loc-completed.png)

**Xóa công việc: `DELETE /api/tasks/:id` → 200**

![Xóa công việc](images/app-xoa.png)

**Xem lại công việc đã xóa → 404**

![Công việc không tồn tại](images/app-404.png)

**Thêm công việc thiếu tiêu đề và thời hạn → 400**

![Dữ liệu không hợp lệ](images/app-loi-400.png)

**Chạy cả bộ 19 yêu cầu bằng Run: 50 phép kiểm tra, không có lỗi**

![Chạy cả bộ kiểm thử](images/app-chay-ca-bo.png)

### Kết quả chạy bằng Newman

Các ảnh này cho thấy đầy đủ từng trường hợp của cả 3 nhóm.

**Nhóm 1: các chức năng**

![Kiểm thử các chức năng](images/postman-chuc-nang.png)

**Nhóm 2: dữ liệu không hợp lệ (400)**

![Kiểm thử dữ liệu không hợp lệ](images/postman-loi-400.png)

**Nhóm 3: không tìm thấy (404) và tổng kết khi chạy cả bộ**

![Kiểm thử không tìm thấy và tổng kết](images/postman-tong-ket.png)

Kết quả: 19 yêu cầu, 50 phép kiểm tra, không có lỗi.

## Bước 6: Kiểm tra lỗi 500

Lỗi 500 được thử bằng cách dừng MongoDB khi server vẫn đang chạy, rồi gọi API. Để không ảnh hưởng dữ liệu thật, bước này dùng một MongoDB tạm riêng.

```bat
curl -i http://localhost:3000/api/tasks
```

![Lỗi 500 khi mất kết nối MongoDB](images/loi-500.png)

## Bước 7: Mở trang giao diện

Khi server đang chạy, mở <http://localhost:3000>.

![Trang giao diện bảng công việc](images/web-giao-dien.png)

- Công việc nằm trong ba cột theo trạng thái. Màu giấy cho biết mức ưu tiên: đỏ là cao, vàng là vừa, xanh là thấp.
- Chuyển trạng thái bằng cách kéo thả thẻ sang cột khác hoặc bấm nút trên thẻ. Trên điện thoại dùng nút.
- Có thể thêm, sửa, xóa, tìm kiếm không cần gõ dấu và lọc theo mức ưu tiên.
- Khuôn mặt ở góc trái cười tươi hơn khi có nhiều việc hoàn thành.

**Khi nhập thiếu, trang hiển thị lỗi do API trả về dưới từng ô**

![Lỗi nhập liệu trên giao diện](images/web-them-loi.png)

**Khi hoàn thành một công việc**

![Hiệu ứng khi hoàn thành công việc](images/web-hoan-thanh.png)

## Mã trạng thái

| Mã | Khi nào |
| --- | --- |
| 200 | Xem, lọc, cập nhật, xóa thành công |
| 201 | Thêm công việc thành công |
| 400 | Dữ liệu hoặc bộ lọc không hợp lệ, mã công việc sai định dạng, JSON sai cú pháp |
| 404 | Công việc hoặc đường dẫn không tồn tại |
| 413 | Dữ liệu gửi lên lớn hơn 10 KB |
| 500 | Lỗi máy chủ, ví dụ mất kết nối MongoDB |

## Dữ liệu của một công việc

| Trường | Kiểu | Quy tắc |
| --- | --- | --- |
| `title` | Chuỗi | Bắt buộc, tối đa 200 ký tự |
| `description` | Chuỗi | Không bắt buộc, tối đa 1000 ký tự |
| `dueDate` | Ngày | Bắt buộc, dạng `2026-12-31` |
| `priority` | Chuỗi | `low`, `medium` (mặc định) hoặc `high` |
| `status` | Chuỗi | `pending` (mặc định), `in-progress` hoặc `completed` |

Ví dụ nội dung gửi lên khi thêm công việc:

```json
{
  "title": "Ôn tập MongoDB",
  "description": "Xem lại các lệnh truy vấn",
  "dueDate": "2027-01-08",
  "priority": "high"
}
```

Ví dụ phản hồi khi dữ liệu không hợp lệ:

```json
{
  "message": "Dữ liệu không hợp lệ",
  "errors": {
    "title": "Tiêu đề không được để trống",
    "dueDate": "Thời hạn không được để trống"
  }
}
```

## Giải thích mã nguồn

- **Model** khai báo cấu trúc và quy tắc kiểm tra. Mongoose kiểm tra trước khi lưu nên dữ liệu sai không vào được MongoDB. Việc tự đổi kiểu được tắt, vì vậy gửi `"title": 123` sẽ báo lỗi thay vì được đổi thành chuỗi.
- **Controller** chỉ nhận 5 trường trong bảng trên, các trường khác bị bỏ qua. `loadTask` tìm công việc một lần cho mọi đường dẫn có `:id`.
- **PUT** chỉ thay đổi các trường được gửi lên, ví dụ gửi `{"status": "completed"}` để đánh dấu hoàn thành mà không cần gửi lại tiêu đề.
- **Middleware xử lý lỗi** đổi mọi lỗi thành JSON. Chi tiết lỗi 500 chỉ ghi ở server, không gửi cho người dùng.
- **Trang giao diện** được phục vụ bằng `express.static`, viết bằng HTML, CSS và JavaScript thuần nên không cần cài thêm thư viện npm. Dữ liệu được đưa vào trang bằng `textContent`, vì vậy thẻ HTML trong tiêu đề hoặc mô tả không được thực thi.
- API chưa có đăng nhập nên ai có đường link cũng có thể thêm, sửa, xóa.

---

# Phần 2: Triển khai trên hosting miễn phí

Khi đưa lên hosting, server không dùng được MongoDB trên máy cá nhân, nên bài này dùng hai dịch vụ miễn phí: **MongoDB Atlas** lưu dữ liệu và **Render** chạy ứng dụng. Phần khảo sát và so sánh các dịch vụ hosting có trong [Readme của Bai04/Bt01](../../Bai04/Bt01/Readme.md).

## Bước 1: Tạo cơ sở dữ liệu trên MongoDB Atlas

1. Đăng ký tại <https://www.mongodb.com/cloud/atlas/register>.
2. Tạo cluster **M0 (Free)**, khu vực Singapore để gần server Render.
3. Trong **Database Access**, tạo tài khoản riêng cho ứng dụng. Bài này dùng tài khoản chỉ có quyền `readWrite` trên cơ sở dữ liệu `quanlycv`.
4. Trong **Network Access**, thêm các dải IP của Render. Dải IP của từng khu vực có trong mục **Outbound** trên trang của dịch vụ Render. Bài này dùng `74.220.52.0/24` và `74.220.60.0/24` (Singapore).
5. Chọn **Connect > Drivers** để lấy chuỗi kết nối, rồi thêm tên cơ sở dữ liệu `quanlycv` vào sau địa chỉ:

   ```
   mongodb+srv://<tài khoản>:<mật khẩu>@<địa chỉ cluster>/quanlycv
   ```

**Không ghi chuỗi kết nối thật vào mã nguồn hoặc GitHub** vì trong đó có mật khẩu. Ứng dụng đọc chuỗi này từ biến môi trường `MONGODB_URI`.

## Bước 2: Triển khai trên Render

1. Đẩy mã nguồn lên GitHub.
2. Truy cập <https://dashboard.render.com> và đăng nhập bằng tài khoản GitHub.
3. Chọn **New > Web Service**, sau đó chọn repository `PNH205/NodeJS`.
4. Điền cấu hình:

   | Mục | Giá trị |
   | --- | --- |
   | Name | `phamngochieu-bai05-quanlycv` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai05/QuanlyCV` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |
   | Environment Variables | `MONGODB_URI` = chuỗi kết nối ở bước 1 |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.

Ngoài cách dùng giao diện web, có thể dùng [Atlas CLI](https://www.mongodb.com/docs/atlas/cli/current/) và [Render CLI](https://render.com/docs/cli). Bài này đã được triển khai bằng hai công cụ đó, với cùng cấu hình như trên. Khi có commit mới trên nhánh `main`, Render tự triển khai lại.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai05-quanlycv.onrender.com>**

| Trang | Đường link |
| --- | --- |
| Giao diện bảng công việc | <https://phamngochieu-bai05-quanlycv.onrender.com> |
| Danh sách công việc | <https://phamngochieu-bai05-quanlycv.onrender.com/api/tasks> |
| Công việc đã hoàn thành | <https://phamngochieu-bai05-quanlycv.onrender.com/api/tasks?status=completed> |
| Công việc ưu tiên cao | <https://phamngochieu-bai05-quanlycv.onrender.com/api/tasks?priority=high> |

> Với gói miễn phí, nếu ứng dụng đang tạm dừng thì lần truy cập đầu tiên cần chờ khoảng 1 phút. Dữ liệu nằm trên MongoDB Atlas nên không bị mất khi server khởi động lại.

**Giao diện bảng công việc**

![Giao diện trên Render](images/render-giao-dien.png)

**Giao diện ở kích thước màn hình điện thoại**

<img src="images/render-dien-thoai.png" alt="Giao diện ở kích thước điện thoại" width="300">

**Danh sách công việc**

![Danh sách công việc trên Render](images/render-tasks.png)

**Công việc đã hoàn thành**

![Công việc đã hoàn thành trên Render](images/render-completed.png)

## Kiểm thử ứng dụng đã triển khai

Chạy lại bộ kiểm thử Postman, thay `baseUrl` bằng địa chỉ trên Render:

```bat
npx newman run postman/QuanlyCV.postman_collection.json --env-var baseUrl=https://phamngochieu-bai05-quanlycv.onrender.com
```

**Nhóm 1: các chức năng**

![Kiểm thử các chức năng trên Render](images/render-chuc-nang.png)

**Tổng kết khi chạy cả bộ**

![Tổng kết kiểm thử trên Render](images/render-tong-ket.png)

Kết quả giống trên localhost: 19 yêu cầu, 50 phép kiểm tra, không có lỗi. Riêng lỗi 500 chỉ được thử trên localhost.
