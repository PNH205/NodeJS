# Bài 03 – Bt01: Lọc danh sách sinh viên đạt yêu cầu

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt01>

## Yêu cầu

1. Khai báo danh sách 5 sinh viên, mỗi sinh viên gồm mã, họ tên, tuổi và điểm.
2. Dùng `class` và `constructor` để biểu diễn sinh viên.
3. Dùng arrow function để lọc sinh viên có điểm từ 5 trở lên.
4. Hiển thị danh sách sinh viên đạt yêu cầu bằng `console.log()`.

## Cấu trúc thư mục

```
Bai03/
└── Bt01/
    ├── bai01.js              # Mã nguồn
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Ảnh vào thư mục và kiểm tra Node.js
        └── buoc-2.png        # Ảnh chạy chương trình và kết quả
```

## Các lệnh thực hiện

Cần cài sẵn Node.js. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt01
dir /b
node -v
```

- `cd` chuyển vào thư mục chứa bài.
- `dir /b` liệt kê các tập tin, cần thấy `bai01.js`.
- `node -v` kiểm tra Node.js đã được cài đặt.

![Bước 1: vào thư mục và kiểm tra Node.js](images/buoc-1.png)

### Bước 2: Chạy chương trình

```bat
node bai01.js
```

![Bước 2: chạy chương trình và kết quả](images/buoc-2.png)

## Kết quả

Dữ liệu mẫu ban đầu:

| Mã | Họ tên | Tuổi | Điểm | Đạt (điểm ≥ 5) |
| --- | --- | --- | --- | --- |
| SV01 | Nguyễn Văn An | 19 | 8.5 | Có |
| SV02 | Trần Thị Bình | 20 | 4.5 | Không |
| SV03 | Lê Hoàng Cường | 19 | 5 | Có |
| SV04 | Võ Thị Dung | 21 | 3 | Không |
| SV05 | Đặng Minh Khoa | 20 | 7 | Có |

Terminal hiển thị đúng 3 sinh viên đạt yêu cầu:

```
Danh sách sinh viên có điểm từ 5 trở lên:
SV01 | Nguyễn Văn An | 19 tuổi | Điểm: 8.5
SV03 | Lê Hoàng Cường | 19 tuổi | Điểm: 5
SV05 | Đặng Minh Khoa | 20 tuổi | Điểm: 7
Tổng số: 3/5 sinh viên đạt
```

## Giải thích mã nguồn

- `class SinhVien` mô tả một sinh viên. `constructor` gán mã, họ tên, tuổi và điểm khi tạo đối tượng bằng `new SinhVien(...)`.
- `danhSach` là mảng chứa 5 đối tượng `SinhVien`.
- `danhSach.filter((sv) => sv.diem >= DIEM_DAT)` dùng arrow function để giữ lại sinh viên có điểm từ 5 trở lên. Sinh viên có đúng 5 điểm vẫn đạt.
- `forEach` duyệt danh sách đã lọc và in từng sinh viên bằng `console.log()`.
