# Bài 03 – Bt03: Đọc và ghi tập tin với module `fs`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt03>

## Yêu cầu

1. Tạo tập tin `thongtin.txt` chứa họ tên và mã sinh viên.
2. Đọc và hiển thị nội dung tập tin lên Terminal.
3. Ghi nối thêm tên lớp vào cuối tập tin bằng `appendFile()`.
4. Đọc lại tập tin để chứng minh nội dung đã được cập nhật.

## Cấu trúc thư mục

```
Bai03/
└── Bt03/
    ├── bai03.js              # Mã nguồn
    ├── thongtin.txt          # Tập tin do chương trình tạo ra
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Trước khi chạy
        ├── buoc-2.png        # Chạy chương trình
        └── buoc-3.png        # Kiểm tra tập tin sau khi chạy
```

## Các lệnh thực hiện

Cần cài sẵn Node.js, không cần chạy `npm install`. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt03
dir /b
node -v
```

Ở lần chạy đầu tiên, thư mục chưa có `thongtin.txt`:

![Bước 1: trước khi chạy chương trình](images/buoc-1.png)

### Bước 2: Chạy chương trình

```bat
node bai03.js
```

![Bước 2: chạy chương trình](images/buoc-2.png)

### Bước 3: Kiểm tra tập tin vừa tạo

```bat
chcp 65001
dir /b
type thongtin.txt
```

`chcp 65001` chuyển Command Prompt sang UTF-8 để lệnh `type` hiển thị đúng tiếng Việt. Thư mục đã có thêm `thongtin.txt` với đủ ba dòng:

![Bước 3: kiểm tra tập tin](images/buoc-3.png)

## Kết quả

| Thời điểm | Nội dung `thongtin.txt` |
| --- | --- |
| Sau khi tạo | Họ và tên, mã sinh viên |
| Sau khi ghi nối | Họ và tên, mã sinh viên, **lớp** |

Nội dung cuối cùng của tập tin:

```
Họ và tên: Phạm Ngọc Hiếu
Mã sinh viên: CDCNTT18B12
Lớp: CDCNTT18B
```

## Giải thích mã nguồn

- `writeFile()` tạo tập tin mới. Nếu tập tin đã tồn tại, nội dung cũ bị ghi đè, nên chạy lại nhiều lần vẫn cho cùng kết quả.
- `readFile()` với tham số `"utf8"` đọc nội dung dưới dạng văn bản và giữ đúng tiếng Việt.
- `appendFile()` thêm nội dung vào cuối tập tin mà không xóa phần đã có.
- Các hàm này chạy bất đồng bộ. `await` giúp chúng thực hiện đúng thứ tự: tạo, đọc, ghi nối, đọc lại.
- `path.join(__dirname, "thongtin.txt")` bảo đảm tập tin luôn nằm cạnh `bai03.js`.
- `main().catch()` thông báo lỗi nếu không đọc hoặc ghi được tập tin.
