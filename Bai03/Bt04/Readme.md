# Bài 03 – Bt04: Kết nối MongoDB bằng Node.js

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt04>

## Yêu cầu

1. Kết nối MongoDB đang chạy trên máy.
2. Sử dụng database `qlsinhvien`, collection `students`.
3. Thêm ít nhất 3 sinh viên bằng `insertMany()`, mỗi sinh viên gồm `masv`, `hoten`, `tuoi`, `diem`.
4. Dùng `find()` hiển thị danh sách sinh viên và đóng kết nối sau khi hoàn thành.

## Cấu trúc thư mục

```
Bai03/
└── Bt04/
    ├── bai04.js              # Mã nguồn
    ├── package.json          # Khai báo thư viện mongodb
    ├── package-lock.json     # Phiên bản thư viện chính xác
    ├── Readme.md             # Mô tả bài làm
    └── images/               # Ảnh chụp từng bước
```

Thư mục `node_modules` không được đưa lên GitHub, lệnh `npm install` sẽ tạo lại.

## Chuẩn bị

- Node.js từ phiên bản 22.24 trở lên.
- MongoDB Community Server đang chạy tại cổng mặc định 27017. Có thể cài MongoDB và công cụ dòng lệnh `mongosh` bằng:

  ```bat
  winget install MongoDB.Server
  winget install MongoDB.Shell
  ```

  Sau khi cài, mở lại Command Prompt.

## Các lệnh thực hiện

Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và cài thư viện

```bat
cd Bai03\Bt04
npm install
```

![Bước 1: cài thư viện](images/buoc-1.png)

> Trong ảnh, lệnh được ghi là `call npm install` vì chạy từ một file batch. Khi gõ trực tiếp chỉ cần `npm install`. Các ảnh ở bước 2 đến 4 được chụp với MongoDB 9.0.9.

### Bước 2: Kiểm tra MongoDB đang chạy

```bat
mongosh --quiet --eval "db.version()"
```

Lệnh in ra phiên bản MongoDB nghĩa là máy chủ đang chạy:

![Bước 2: kiểm tra MongoDB](images/buoc-2.png)

### Bước 3: Chạy chương trình

```bat
node bai04.js
```

![Bước 3: chạy chương trình](images/buoc-3.png)

### Bước 4: Kiểm tra dữ liệu đã lưu trong MongoDB

```bat
mongosh qlsinhvien --quiet --eval "db.students.find()"
```

![Bước 4: dữ liệu trong MongoDB](images/buoc-4.png)

## Kết quả

Terminal hiển thị 3 sinh viên đã thêm:

```
1. Đã kết nối MongoDB
2. Đã thêm 3 sinh viên
3. Danh sách sinh viên trong qlsinhvien.students:
   SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
   SV02 | Trần Thị Bình | 20 tuổi | Điểm: 4.5
   SV03 | Lê Hoàng Cường | 19 tuổi | Điểm: 7
4. Đã đóng kết nối
```

Bước 4 dùng một công cụ khác để đọc lại và vẫn thấy đủ 3 sinh viên, chứng tỏ dữ liệu đã được lưu trong MongoDB. MongoDB tự thêm trường `_id` cho mỗi sinh viên.

## Lỗi thường gặp

- `connect ECONNREFUSED 127.0.0.1:27017`: MongoDB chưa chạy. Mở Services trong Windows và khởi động dịch vụ **MongoDB Server**.
- `Cannot find module 'mongodb'`: chưa chạy `npm install` trong thư mục `Bt04`.

## Giải thích mã nguồn

- `new MongoClient(URL)` và `client.connect()` kết nối đến MongoDB trên máy.
- `client.db("qlsinhvien").collection("students")` chọn database và collection. MongoDB tự tạo chúng khi có dữ liệu đầu tiên.
- `deleteMany()` xóa các sinh viên có mã SV01, SV02, SV03 trước khi thêm, nhờ đó chạy lại nhiều lần không bị trùng.
- `insertMany()` thêm cả 3 sinh viên trong một lần gọi.
- `find().toArray()` lấy toàn bộ sinh viên trong collection thành một mảng.
- `client.close()` nằm trong khối `finally` nên kết nối luôn được đóng, kể cả khi có lỗi.
