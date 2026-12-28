# Bài 03 – Bt08: Tạo, đổi tên và xóa tập tin với module `fs`

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai03/Bt08>

## Yêu cầu

1. Dùng module `fs` tạo thư mục `data` và tập tin `ghichu.txt`.
2. Ghi vào tập tin ít nhất 3 dòng nội dung.
3. Đổi tên tập tin thành `ghichu_moi.txt` bằng `fs.rename()`.
4. Đọc và hiển thị nội dung sau khi đổi tên.
5. Tạo tập tin `tam.txt`, sau đó xóa bằng `fs.unlink()`.
6. Hiển thị thông báo kết quả từng thao tác.

## Cấu trúc thư mục

```
Bai03/
└── Bt08/
    ├── bai08.js              # Mã nguồn
    ├── data/
    │   └── ghichu_moi.txt    # Tập tin do chương trình tạo ra
    ├── Readme.md             # Mô tả bài làm
    └── images/
        ├── buoc-1.png        # Trước khi chạy
        ├── buoc-2.png        # Chạy chương trình
        └── buoc-3.png        # Kiểm tra thư mục data sau khi chạy
```

## Các lệnh thực hiện

Cần cài sẵn Node.js, không cần chạy `npm install`. Các lệnh dưới đây chạy trong Command Prompt, bắt đầu từ thư mục gốc `NodeJS`.

### Bước 1: Vào thư mục bài tập và kiểm tra

```bat
cd Bai03\Bt08
dir /b
node -v
```

Ở lần chạy đầu tiên, chưa có thư mục `data`:

![Bước 1: trước khi chạy chương trình](images/buoc-1.png)

### Bước 2: Chạy chương trình

```bat
node bai08.js
```

![Bước 2: chạy chương trình](images/buoc-2.png)

### Bước 3: Kiểm tra thư mục data

```bat
chcp 65001
dir /b data
type data\ghichu_moi.txt
```

`chcp 65001` chuyển Command Prompt sang UTF-8 để hiển thị đúng tiếng Việt. Thư mục `data` chỉ còn `ghichu_moi.txt`: tập tin đã được đổi tên và `tam.txt` đã bị xóa.

![Bước 3: kiểm tra thư mục data](images/buoc-3.png)

## Kết quả

```
1. Đã tạo thư mục data
2. Đã tạo tập tin ghichu.txt và ghi 3 dòng nội dung
3. Đã đổi tên ghichu.txt thành ghichu_moi.txt
4. Nội dung ghichu_moi.txt:
Dòng 1: Học module fs trong Node.js
Dòng 2: Tạo, đọc và ghi tập tin
Dòng 3: Đổi tên và xóa tập tin
5. Đã tạo tập tin tam.txt
   Trong thư mục data có: ghichu_moi.txt, tam.txt
6. Đã xóa tập tin tam.txt
   Trong thư mục data còn: ghichu_moi.txt
```

Có thể chạy lại nhiều lần, kết quả vẫn như trên.

## Giải thích mã nguồn

- `require("node:fs").promises` dùng phiên bản Promise của module `fs`, nhờ đó viết được với `await`.
- `mkdir(..., { recursive: true })` tạo thư mục và không báo lỗi nếu thư mục đã tồn tại.
- `writeFile()` tạo tập tin và ghi nội dung. Ba dòng được nối với nhau bằng ký tự xuống dòng `\n`.
- `rename(tên cũ, tên mới)` đổi tên tập tin. Nếu tên mới đã tồn tại, tập tin cũ mang tên đó bị thay thế.
- `readFile()` đọc nội dung từ tên mới, chứng minh việc đổi tên không làm mất dữ liệu.
- `unlink()` xóa hẳn tập tin, không đưa vào Thùng rác.
- `readdir()` liệt kê các tập tin trong `data` để thấy rõ trước và sau khi xóa `tam.txt`.
- `await` giúp các thao tác chạy đúng thứ tự, thông báo chỉ hiện sau khi thao tác đã xong.
