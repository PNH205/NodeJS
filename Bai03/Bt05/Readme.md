# Bài 03 – Bt05: Lọc, sắp xếp và cập nhật dữ liệu MongoDB

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt05>

## Yêu cầu

Sử dụng collection `students` của [Bt04](../Bt04):

1. Tìm các sinh viên có `diem >= 7` bằng `find()` và `$gte`.
2. Sắp xếp kết quả theo điểm giảm dần bằng `sort()`.
3. Cập nhật điểm của một sinh viên theo `masv` bằng `updateOne()` và `$set`.
4. Hiển thị lại thông tin sau cập nhật để kiểm tra kết quả.

## Cấu trúc thư mục

```
Bai03/
└── Bt05/
    ├── bai05.js              # Mã nguồn
    ├── package.json          # Khai báo thư viện mongodb
    ├── package-lock.json     # Phiên bản thư viện chính xác
    ├── Readme.md             # Mô tả bài làm
    └── images/               # Ảnh chụp từng bước
```

## Chuẩn bị

- Node.js từ phiên bản 22.24 trở lên.
- MongoDB đang chạy tại cổng 27017 và có công cụ `mongosh`. Cách cài đặt có trong [Readme của Bt04](../Bt04/Readme.md).
- Đã chạy `npm install` trong thư mục `Bt04`.

## Các lệnh thực hiện

Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Tạo dữ liệu ban đầu bằng Bt04

```bat
node Bai03\Bt04\bai04.js
```

![Bước 1: tạo dữ liệu ban đầu](images/buoc-1.png)

### Bước 2: Vào thư mục bài tập và cài thư viện

```bat
cd Bai03\Bt05
npm install
```

![Bước 2: cài thư viện](images/buoc-2.png)

> Trong ảnh, lệnh được ghi là `call npm install` vì chạy từ một file batch. Khi gõ trực tiếp chỉ cần `npm install`.

### Bước 3: Chạy chương trình

```bat
node bai05.js
```

![Bước 3: chạy chương trình](images/buoc-3.png)

### Bước 4: Kiểm tra lại trong MongoDB

```bat
mongosh qlsinhvien --quiet --eval "db.students.find({masv:'SV02'})"
```

![Bước 4: kiểm tra trong MongoDB](images/buoc-4.png)

## Kết quả

```
1. Sinh viên có điểm >= 7, điểm giảm dần:
   SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
   SV03 | Lê Hoàng Cường | 19 tuổi | Điểm: 7

2. Cập nhật điểm của SV02 thành 9
   Trước khi cập nhật:
   SV02 | Trần Thị Bình | 20 tuổi | Điểm: 4.5
   Tìm thấy: 1, đã sửa: 1
   Sau khi cập nhật:
   SV02 | Trần Thị Bình | 20 tuổi | Điểm: 9

3. Danh sách điểm >= 7 sau khi cập nhật:
   SV02 | Trần Thị Bình | 20 tuổi | Điểm: 9
   SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
   SV03 | Lê Hoàng Cường | 19 tuổi | Điểm: 7
```

- **Lọc đúng:** ban đầu SV02 có 4.5 điểm nên không xuất hiện. SV03 có đúng 7 điểm vẫn được chọn vì `$gte` là "lớn hơn hoặc bằng".
- **Sắp xếp đúng:** sau khi được 9 điểm, SV02 lên đầu danh sách.
- **Cập nhật thành công:** bước 4 đọc trực tiếp từ MongoDB và thấy điểm mới là 9.

Nếu chạy `bai05.js` lần thứ hai, SV02 đã có sẵn 9 điểm nên chương trình báo `đã sửa: 0`. Để làm lại từ đầu, chạy lại bước 1 từ thư mục gốc `NodeJS`.

## Giải thích mã nguồn

- `find({ diem: { $gte: 7 } })` tìm sinh viên có điểm lớn hơn hoặc bằng 7.
- `sort({ diem: -1 })` sắp xếp theo điểm giảm dần. Giá trị `1` sẽ là tăng dần.
- `updateOne({ masv: "SV02" }, { $set: { diem: 9 } })` tìm một sinh viên theo mã và chỉ thay trường `diem`, các trường khác giữ nguyên.
- `matchedCount` là số sinh viên tìm thấy, `modifiedCount` là số sinh viên thực sự thay đổi.
- `findOne()` đọc lại sinh viên từ MongoDB để kiểm tra kết quả sau cập nhật.
- `client.close()` nằm trong khối `finally` nên kết nối luôn được đóng, kể cả khi có lỗi.
