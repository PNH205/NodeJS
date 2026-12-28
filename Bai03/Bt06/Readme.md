# Bài 03 – Bt06: Tạo và sử dụng module trong Node.js

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt06>

## Yêu cầu

1. Trong `xulyDiem.js`, xây dựng hàm tính điểm trung bình 3 môn và hàm xếp loại học tập.
2. Xuất các hàm bằng `module.exports`.
3. Trong `bai06.js`, dùng `require()` để gọi các hàm.
4. Tạo dữ liệu 3 sinh viên, hiển thị họ tên, điểm trung bình và xếp loại trên Terminal.

Cách xếp loại:

| Điểm trung bình | Xếp loại |
| --- | --- |
| Từ 8 trở lên | Giỏi |
| Từ 6,5 đến dưới 8 | Khá |
| Từ 5 đến dưới 6,5 | Trung bình |
| Dưới 5 | Yếu |

## Cấu trúc thư mục

```
Bai03/
└── Bt06/
    ├── bai06.js              # Chương trình chính
    ├── xulyDiem.js           # Module tính điểm và xếp loại
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Vào thư mục và kiểm tra Node.js
        └── buoc-2.png        # Chạy chương trình và kết quả
```

## Các lệnh thực hiện

Cần cài sẵn Node.js, không cần chạy `npm install`. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt06
dir /b
node -v
```

Thư mục cần có đủ `bai06.js` và `xulyDiem.js`:

![Bước 1: vào thư mục và kiểm tra Node.js](images/buoc-1.png)

### Bước 2: Chạy chương trình

```bat
node bai06.js
```

![Bước 2: chạy chương trình và kết quả](images/buoc-2.png)

## Kết quả

```
Kết quả học tập:
Nguyễn Văn An | Điểm trung bình: 8.50 | Xếp loại: Giỏi
Trần Thị Bình | Điểm trung bình: 6.50 | Xếp loại: Khá
Lê Hoàng Cường | Điểm trung bình: 4.50 | Xếp loại: Yếu
```

| Họ tên | Môn 1 | Môn 2 | Môn 3 | Điểm trung bình | Xếp loại |
| --- | --- | --- | --- | --- | --- |
| Nguyễn Văn An | 9 | 8 | 8.5 | 8.50 | Giỏi |
| Trần Thị Bình | 7 | 6.5 | 6 | 6.50 | Khá |
| Lê Hoàng Cường | 4 | 5 | 4.5 | 4.50 | Yếu |

## Giải thích mã nguồn

- `xulyDiem.js` là một module, chỉ chứa các hàm xử lý và không tự in ra kết quả.
- `tinhDiemTrungBinh()` cộng điểm 3 môn, chia 3 rồi làm tròn 2 chữ số thập phân.
- `xepLoai()` so sánh điểm trung bình từ mức cao xuống thấp và trả về xếp loại đầu tiên phù hợp.
- `module.exports = { tinhDiemTrungBinh, xepLoai }` cho phép tập tin khác sử dụng hai hàm này.
- `require("./xulyDiem")` nạp module. Dấu `./` cho biết module nằm cùng thư mục với `bai06.js`.
- `...sv.diem` tách mảng 3 điểm thành 3 tham số khi gọi hàm.
