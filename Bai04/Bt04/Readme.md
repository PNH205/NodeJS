# Bài 04 – Bt04: Tính điểm trung bình với Express và Pug

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt04>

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
- Pug tự mã hóa ký tự HTML khi hiển thị bằng `=`, nên họ tên có chứa thẻ HTML không được trình duyệt thực thi.

Đề bài không quy định mức xếp loại nên bài này dùng thang sau:

| Điểm trung bình | Xếp loại |
| --- | --- |
| Từ 8,0 | Giỏi |
| Từ 6,5 đến dưới 8,0 | Khá |
| Từ 5,0 đến dưới 6,5 | Trung bình |
| Dưới 5,0 | Yếu |
