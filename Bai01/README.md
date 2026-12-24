# Bài 01 – Cài đặt Node.js và chương trình đầu tiên

**Họ và tên:** Phạm Ngọc Hiếu

## Yêu cầu

1. Cài Node.js bản LTS.
2. Chạy `node -v` và `npm -v` để kiểm tra phiên bản.
3. Tạo file `hello.js` và mô tả kết quả.

## Cấu trúc thư mục

```
Bai01/
├── hello.js            # Chương trình
├── README.md           # Mô tả bài làm
└── images/
    └── ket-qua.png     # Ảnh chụp kết quả
```

## Cách chạy

1. Tải bản **LTS** tại <https://nodejs.org> và cài đặt, sau đó mở lại terminal.
2. Kiểm tra phiên bản:

   ```bash
   node -v
   npm -v
   ```

3. Từ thư mục gốc của repository, chạy chương trình:

   ```bash
   cd Bai01
   node hello.js
   ```

## Kết quả

| Lệnh | Kết quả |
| --- | --- |
| `node -v` | `v26.15.1` (LTS) |
| `npm -v` | `11.21.3` |

Kết quả của `node hello.js`:

```
Hello, Node.js!
Xin chào, tôi là Phạm Ngọc Hiếu.
Phiên bản Node.js đang dùng: v26.15.1
```

Ảnh chụp màn hình:

![Kết quả chạy Bài 01](images/ket-qua.png)

> Trong ảnh, lệnh npm được ghi là `call npm -v` vì các lệnh được chạy từ một file batch. Khi gõ trực tiếp chỉ cần `npm -v`.

## Mô tả

- `node -v` và `npm -v` in ra số phiên bản, chứng tỏ Node.js và npm đã được cài đặt thành công.
- `node hello.js` yêu cầu Node.js đọc và thực thi file JavaScript ngay trong terminal, không cần trình duyệt.
- `console.log()` in từng dòng văn bản ra terminal.
- `process.version` là thông tin do Node.js cung cấp, cho biết phiên bản đang chạy. Giá trị này trùng với kết quả của `node -v`.
