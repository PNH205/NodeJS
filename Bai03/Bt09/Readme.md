# Bài 03 – Bt09: Xóa dữ liệu MongoDB với `deleteOne()` và `deleteMany()`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt09>

## Yêu cầu

1. Kết nối database `qlsinhvien`, sử dụng collection riêng `students_test`.
2. Thêm ít nhất 5 sinh viên mẫu có `masv`, `hoten`, `tuoi`, `diem`.
3. Dùng `deleteOne()` xóa một sinh viên theo mã sinh viên.
4. Dùng `deleteMany()` xóa các sinh viên có điểm dưới 5.
5. Hiển thị số bản ghi đã xóa và danh sách còn lại bằng `find()`.

## Cấu trúc thư mục

```
Bai03/
└── Bt09/
    ├── bai09.js              # Mã nguồn
    ├── package.json          # Khai báo thư viện mongodb
    ├── package-lock.json     # Phiên bản thư viện chính xác
    ├── Readme.md             # Mô tả bài làm
    └── images/               # Ảnh chụp từng bước
```

## Chuẩn bị

- Node.js từ phiên bản 22.24 trở lên.
- MongoDB đang chạy tại cổng 27017 và có công cụ `mongosh`. Cách cài đặt có trong [Readme của Bt04](../Bt04/Readme.md).

## Các lệnh thực hiện

Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và cài thư viện

```bat
cd Bai03\Bt09
npm install
```

![Bước 1: cài thư viện](images/buoc-1.png)

> Trong ảnh, lệnh được ghi là `call npm install` vì chạy từ một file batch. Khi gõ trực tiếp chỉ cần `npm install`.

### Bước 2: Chạy chương trình

```bat
node bai09.js
```

![Bước 2: chạy chương trình](images/buoc-2.png)

### Bước 3: Kiểm tra lại trong MongoDB

```bat
mongosh qlsinhvien --quiet --eval "db.students_test.find()"
```

![Bước 3: kiểm tra trong MongoDB](images/buoc-3.png)

## Kết quả

```
1. Đã thêm 6 sinh viên vào students_test:
   SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
   SV02 | Trần Thị Bình | 20 tuổi | Điểm: 4.5
   SV03 | Lê Hoàng Cường | 19 tuổi | Điểm: 7
   SV04 | Võ Thị Dung | 21 tuổi | Điểm: 3
   SV05 | Đặng Minh Khoa | 20 tuổi | Điểm: 5
   SV06 | Bùi Thu Hà | 19 tuổi | Điểm: 9

2. deleteOne() - xóa sinh viên SV03: đã xóa 1 bản ghi
3. deleteMany() - xóa sinh viên có điểm dưới 5: đã xóa 2 bản ghi

4. Danh sách còn lại:
   SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
   SV05 | Đặng Minh Khoa | 20 tuổi | Điểm: 5
   SV06 | Bùi Thu Hà | 19 tuổi | Điểm: 9
```

| Mã | Điểm | Kết quả |
| --- | --- | --- |
| SV01 | 8.5 | Còn lại |
| SV02 | 4.5 | Bị xóa bởi `deleteMany()` |
| SV03 | 7 | Bị xóa bởi `deleteOne()` |
| SV04 | 3 | Bị xóa bởi `deleteMany()` |
| SV05 | 5 | Còn lại, vì đúng 5 điểm không phải là dưới 5 |
| SV06 | 9 | Còn lại |

Bước 3 đọc trực tiếp từ MongoDB và cũng chỉ còn 3 sinh viên.

## Giải thích mã nguồn

- Bài dùng collection riêng `students_test` nên không ảnh hưởng đến dữ liệu trong `students` của Bt04 và Bt05.
- `deleteMany({})` ở đầu chương trình làm trống `students_test`, nhờ đó chạy lại nhiều lần vẫn cho cùng kết quả. Bộ lọc rỗng `{}` sẽ xóa **toàn bộ** collection, nên chỉ dùng với dữ liệu thử nghiệm.
- `deleteOne({ masv: "SV03" })` xóa tối đa một sinh viên khớp với mã.
- `deleteMany({ diem: { $lt: 5 } })` xóa mọi sinh viên có điểm nhỏ hơn 5. `$lt` là "less than".
- `deletedCount` là số bản ghi thực sự đã bị xóa.
- `find()` không có điều kiện nên trả về toàn bộ sinh viên còn lại.
- `client.close()` nằm trong khối `finally` nên kết nối luôn được đóng, kể cả khi có lỗi.
