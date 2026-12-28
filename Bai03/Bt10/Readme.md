# Bài 03 – Bt10: Liên kết dữ liệu với `aggregate()` và `$lookup`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt10>

## Yêu cầu

1. Tạo collection `departments` gồm ít nhất 2 khoa, mỗi khoa có `makhoa`, `tenkhoa`.
2. Tạo collection `students_join` gồm ít nhất 4 sinh viên, mỗi sinh viên có `masv`, `hoten`, `makhoa`.
3. Dùng `aggregate()` kết hợp `$lookup` để liên kết sinh viên với khoa thông qua `makhoa`.
4. Hiển thị danh sách sinh viên kèm tên khoa, không chỉ mã khoa.

## Cấu trúc thư mục

```
Bai03/
└── Bt10/
    ├── bai10.js              # Mã nguồn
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
cd Bai03\Bt10
npm install
```

![Bước 1: cài thư viện](images/buoc-1.png)

> Trong ảnh, lệnh được ghi là `call npm install` vì chạy từ một file batch. Khi gõ trực tiếp chỉ cần `npm install`.

### Bước 2: Chạy chương trình

```bat
node bai10.js
```

![Bước 2: chạy chương trình](images/buoc-2.png)

### Bước 3: Xem dữ liệu gốc trong MongoDB

```bat
mongosh qlsinhvien --quiet --eval "db.departments.find({}, {_id:0})"
mongosh qlsinhvien --quiet --eval "db.students_join.find({}, {_id:0})"
```

Trong `students_join` chỉ có mã khoa. Tên khoa nằm ở `departments`, nên tên khoa hiển thị ở bước 2 là do `$lookup` lấy sang:

![Bước 3: dữ liệu gốc của hai collection](images/buoc-3.png)

## Kết quả

```
1. Đã thêm 3 khoa vào departments
2. Đã thêm 5 sinh viên vào students_join
3. Danh sách sinh viên kèm tên khoa:
   SV01 | Nguyễn Văn An | CNTT | Công nghệ thông tin
   SV02 | Trần Thị Bình | KT | Kế toán
   SV03 | Lê Hoàng Cường | CNTT | Công nghệ thông tin
   SV04 | Võ Thị Dung | NN | Ngoại ngữ
   SV05 | Đặng Minh Khoa | KT | Kế toán
```

## Giải thích mã nguồn

`aggregate()` xử lý dữ liệu qua nhiều bước, kết quả của bước trước là đầu vào của bước sau:

| Bước | Tác dụng |
| --- | --- |
| `$lookup` | Với mỗi sinh viên, tìm trong `departments` các khoa có cùng `makhoa` và đưa vào mảng `khoa` |
| `$unwind` | Chuyển mảng `khoa` thành một đối tượng để dễ lấy dữ liệu |
| `$project` | Chọn các trường cần hiển thị, lấy `tenkhoa` từ `khoa.tenkhoa` |
| `$sort` | Sắp xếp theo mã sinh viên tăng dần |

Các tham số của `$lookup`:

- `from`: collection cần liên kết (`departments`).
- `localField`: trường của sinh viên dùng để so khớp (`makhoa`).
- `foreignField`: trường tương ứng bên `departments` (`makhoa`).
- `as`: tên trường chứa kết quả tìm được (`khoa`).

Một số điểm khác:

- `$lookup` tương tự `LEFT JOIN` trong SQL. Tuy nhiên, `$unwind` sẽ bỏ qua sinh viên có mã khoa không tồn tại trong `departments`.
- Đầu chương trình, `deleteMany({})` làm trống `departments` và `students_join` để chạy lại nhiều lần vẫn cho cùng kết quả. Dữ liệu trong `students` và `students_test` của các bài khác không bị ảnh hưởng.
- `client.close()` nằm trong khối `finally` nên kết nối luôn được đóng, kể cả khi có lỗi.
