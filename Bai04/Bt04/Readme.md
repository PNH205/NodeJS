# Bài 04 – Bt04: Tính điểm trung bình với Express và Pug

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt04>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai04-bt04.onrender.com>

## Yêu cầu

1. Sử dụng Pug hoặc Handlebars để xây dựng giao diện (bài này dùng **Pug**).
2. Tạo biểu mẫu nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
3. Sử dụng phương thức POST để tiếp nhận dữ liệu.
4. Tính điểm trung bình theo trọng số 20%, 30% và 50%.
5. Hiển thị điểm trung bình và xếp loại học tập.
6. Kiểm tra dữ liệu đầu vào và xây dựng Middleware xử lý lỗi.
7. Cập nhật ứng dụng trên hosting ít nhất một lần thông qua mã nguồn GitHub.

## Cấu trúc thư mục

```
Bai04/
└── Bt04/
    ├── server.js             # Khởi tạo Express, khai báo route
    ├── diem.js               # Kiểm tra dữ liệu, tính điểm, xếp loại
    ├── middleware.js         # Nhật ký, kiểm tra dữ liệu, xử lý lỗi
    ├── views/
    │   ├── layout.pug        # Khung trang dùng chung
    │   ├── index.pug         # Biểu mẫu nhập điểm
    │   ├── ketqua.pug        # Trang kết quả
    │   └── loi.pug           # Trang báo lỗi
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

## Bước 1: Khởi tạo dự án, cài Express và Pug

```bat
cd Bai04\Bt04
npm init -y
npm install express pug
```

![Bước 1: khởi tạo dự án, cài Express và Pug](images/buoc-1.png)

- Sau `npm init -y`, `main` trong `package.json` được sửa lại thành `server.js`.
- Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Chạy server

```bat
node server.js
```

Ảnh dưới được chụp sau khi đã thực hiện các bước tiếp theo, mỗi yêu cầu được ghi một dòng:

![Bước 2: nhật ký của server](images/buoc-6.png)

Mã 304 nghĩa là trang không thay đổi so với lần mở trước nên trình duyệt dùng lại bản đã lưu.

## Bước 3: Mở biểu mẫu

Truy cập <http://localhost:3000>. Nhấn `Ctrl + C` trong terminal để dừng server.

![Bước 3: biểu mẫu nhập điểm](images/buoc-2.png)

## Bước 4: Nhập điểm và xem kết quả

Nhập họ tên `Phạm Ngọc Hiếu`, điểm thường xuyên `8`, giữa kỳ `7,5`, cuối kỳ `8.5` rồi bấm **Tính điểm**:

![Bước 4: kết quả](images/buoc-3.png)

Bảng **Điểm thành phần** được thêm ở lần cập nhật trong Phần 2. Thanh màu dài 10 điểm, mỗi đoạn là phần đóng góp của một cột điểm.

Kiểm tra lại: 8 × 20% + 7,5 × 30% + 8,5 × 50% = 1,6 + 2,25 + 4,25 = **8,10**, xếp loại **Giỏi**.

## Bước 5: Nhập dữ liệu sai

Để trống họ tên, nhập `11` và `abc`. Server trả về mã 400, hiện lỗi ở từng ô và giữ lại dữ liệu đã nhập:

![Bước 5: thông báo lỗi nhập liệu](images/buoc-4.png)

## Bước 6: Mở đường dẫn không tồn tại

Truy cập <http://localhost:3000/abc>, server trả về mã 404:

![Bước 6: trang lỗi 404](images/buoc-5.png)

## Kết quả kiểm tra trên localhost

| Trường hợp | Mã trạng thái | Kết quả |
| --- | --- | --- |
| Điểm 8; 9; 8,5 | 200 | 8.55, Giỏi |
| Điểm 7,5; 6; 6 | 200 | 6.30, Trung bình |
| Điểm 5; 5; 5 | 200 | 5.00, Trung bình |
| Điểm 0; 0; 0 | 200 | 0.00, Yếu |
| Để trống, không phải số, ngoài khoảng 0–10 | 400 | Báo lỗi ở từng ô |
| Đường dẫn không tồn tại | 404 | Không tìm thấy trang |
| Dữ liệu gửi lên lớn hơn 10 KB | 413 | Dữ liệu gửi lên quá lớn |

## Giải thích mã nguồn

```
POST /ket-qua → ghiNhatKy → express.urlencoded → kiemTraDuLieu ─ hợp lệ ──→ tinhKetQua → ketqua.pug
                                                       └─ có lỗi: next(err) → xuLyLoi → index.pug (400)
```

- **`express.urlencoded`** đọc dữ liệu biểu mẫu gửi bằng POST và đưa vào `req.body`.
- **`kiemTraDuLieu`** kiểm tra từng ô: không được để trống, điểm phải là số từ 0 đến 10. Có thể nhập `7,5` hoặc `7.5`.
- **`tinhKetQua`** tính điểm trung bình, làm tròn 2 chữ số thập phân rồi xếp loại.
- **`xuLyLoi`** là middleware xử lý lỗi. Express nhận biết nhờ hàm có đủ 4 tham số `(err, req, res, next)`, và hàm này phải đặt sau tất cả route.
- Hiệu ứng chuyển động viết bằng CSS và tự tắt khi người dùng bật chế độ giảm chuyển động trên máy.
- Pug tự mã hóa ký tự HTML khi hiển thị bằng `=`, nên họ tên có chứa thẻ HTML không được trình duyệt thực thi.

Đề bài không quy định mức xếp loại nên bài này dùng thang sau:

| Điểm trung bình | Xếp loại |
| --- | --- |
| Từ 8,0 | Giỏi |
| Từ 6,5 đến dưới 8,0 | Khá |
| Từ 5,0 đến dưới 6,5 | Trung bình |
| Dưới 5,0 | Yếu |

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
   | Name | `phamngochieu-bai04-bt04` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai04/Bt04` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.
6. Mở đường link dạng `https://<tên>.onrender.com` để kiểm tra.

Ngoài cách dùng giao diện web, có thể triển khai bằng [Render CLI](https://render.com/docs/cli). Bài này đã được triển khai theo cách này, với cùng cấu hình như bảng trên:

```bat
render login
render services create --name phamngochieu-bai04-bt04 --type web_service --repo https://github.com/PNH205/NodeJS --branch main --root-directory Bai04/Bt04 --runtime node --region singapore --plan free --build-command "npm install" --start-command "npm start" --output json --confirm
```

## Cập nhật ứng dụng thông qua GitHub

**Nội dung cập nhật:** thêm bảng **Điểm thành phần** vào trang kết quả, cho biết mỗi cột điểm đóng góp bao nhiêu vào điểm trung bình. Hai tập tin được sửa là `diem.js` và `views/ketqua.pug`.

1. Sửa mã nguồn và chạy thử trên localhost.
2. Đẩy thay đổi lên GitHub, chạy từ thư mục gốc `NodeJS`:

   ```bat
   git add Bai04/Bt04
   git commit -m "Show component scores on the result page of Bai04/Bt04"
   git push
   ```

3. Render phát hiện commit mới trên nhánh `main` và tự triển khai lại, không cần thao tác trên Render.

Danh sách các lần triển khai, xem bằng lệnh `render deploys list <mã dịch vụ>` hoặc mục **Events** trên trang của dịch vụ:

![Danh sách các lần triển khai trên Render](images/render-deploys.png)

- Dòng dưới là lần triển khai đầu tiên, tạo thủ công (`manual`) từ commit [`35fdcb9`](https://github.com/PNH205/NodeJS/commit/35fdcb9).
- Dòng trên là lần cập nhật, được kích hoạt bởi commit mới (`new commit`) [`4078d2d`](https://github.com/PNH205/NodeJS/commit/4078d2d) và hoàn tất sau 23 giây.

**Trang kết quả trên Render trước khi cập nhật**

![Trang kết quả trước khi cập nhật](images/render-truoc.png)

**Trang kết quả trên Render sau khi cập nhật**

![Trang kết quả sau khi cập nhật](images/render-sau.png)

Hai ảnh trên chụp tại thời điểm cập nhật. Sau đó giao diện được làm lại theo kiểu bảng phấn, cách tính điểm không đổi.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai04-bt04.onrender.com>**

> Với gói miễn phí, nếu ứng dụng đang tạm dừng thì lần truy cập đầu tiên cần chờ khoảng 1 phút.

Các trường hợp kiểm tra trên Render cho mã trạng thái giống trên localhost: biểu mẫu 200, dữ liệu hợp lệ 200, dữ liệu sai 400, đường dẫn không tồn tại 404, dữ liệu quá lớn 413.

**Trang kết quả với giao diện hiện tại: 200**

![Giao diện hiện tại trên Render](images/render-giao-dien-moi.png)

**Nhập dữ liệu sai trên Render: 400**

![Thông báo lỗi nhập liệu trên Render](images/render-loi.png)
