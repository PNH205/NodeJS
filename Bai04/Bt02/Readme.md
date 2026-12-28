# Bài 04 – Bt02: Danh sách, tìm kiếm và lọc sản phẩm với Express

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt02>

## Yêu cầu

1. Tạo mảng dữ liệu ít nhất 10 sản phẩm gồm mã, tên, giá và danh mục.
2. Hiển thị danh sách sản phẩm tại `/products`.
3. Xem chi tiết sản phẩm tại `/products/:id`.
4. Tìm kiếm theo tên tại `/search?name=...`.
5. Lọc sản phẩm theo giá tại `/filter?maxPrice=...`.
6. Xử lý trường hợp không tìm thấy sản phẩm.

## Cấu trúc thư mục

```
Bai04/
└── Bt02/
    ├── server.js             # Khởi tạo Express, khai báo route và xử lý lỗi
    ├── products.js           # Mảng 12 sản phẩm mẫu
    ├── views/
    │   ├── layout.pug        # Khung trang dùng chung
    │   ├── danhsach.pug      # Danh sách, kết quả tìm kiếm và lọc
    │   ├── chitiet.pug       # Chi tiết sản phẩm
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
cd Bai04\Bt02
npm init -y
npm install express pug
```

![Bước 1: khởi tạo dự án, cài Express và Pug](images/buoc-1.png)

- Pug được dùng để tạo các trang HTML.
- Sau `npm init -y`, `main` trong `package.json` được sửa lại thành `server.js`.
- Trong ảnh có thêm chữ `call` vì các lệnh chạy từ một file batch, khi gõ trực tiếp không cần.

**Nếu tải mã nguồn này từ GitHub,** dự án đã có sẵn `package.json` nên chỉ cần chạy `npm install`.

## Bước 2: Chạy server

```bat
node server.js
```

![Bước 2: chạy server](images/buoc-2.png)

## Bước 3: Mở trình duyệt

Truy cập <http://localhost:3000>, server chuyển đến `/products`. Nhấn `Ctrl + C` trong terminal để dừng server.

## Kết quả trên localhost

| Đường dẫn | Mã trạng thái | Kết quả |
| --- | --- | --- |
| `/products` | 200 | Danh sách 12 sản phẩm |
| `/products/6` | 200 | Chi tiết sản phẩm "Bàn phím cơ" |
| `/products/99` | 404 | Không tìm thấy sản phẩm có mã 99 |
| `/search?name=ban phim` | 200 | 2 sản phẩm |
| `/search?name=xyz` | 200 | Không tìm thấy sản phẩm phù hợp |
| `/search` (không có tên) | 400 | Vui lòng nhập tên sản phẩm cần tìm |
| `/filter?maxPrice=500000` | 200 | 3 sản phẩm có giá từ 500.000 đ trở xuống |
| `/filter?maxPrice=abc` | 400 | Giá tối đa phải là số nguyên không âm |
| `/abc` | 404 | Không tìm thấy trang |

**Danh sách sản phẩm `/products`**

![Danh sách sản phẩm](images/products.png)

**Chi tiết sản phẩm `/products/6`**

![Chi tiết sản phẩm](images/chi-tiet.png)

**Tìm kiếm `/search?name=ban phim`**

![Kết quả tìm kiếm](images/search.png)

**Lọc theo giá `/filter?maxPrice=500000`**

![Kết quả lọc theo giá](images/filter.png)

**Mã sản phẩm không tồn tại `/products/99`: 404**

![Không tìm thấy sản phẩm theo mã](images/loi-404.png)

**Tìm kiếm không có kết quả `/search?name=xyz`**

![Tìm kiếm không có kết quả](images/search-rong.png)

## Giải thích mã nguồn

- **`req.params.id`** lấy mã sản phẩm từ đường dẫn `/products/:id`. `find()` trả về sản phẩm đầu tiên có mã trùng khớp, hoặc `undefined` nếu không có, khi đó server trả về 404.
- **`req.query.name`** và **`req.query.maxPrice`** lấy giá trị sau dấu `?` trên đường dẫn. `filter()` trả về mảng các sản phẩm thỏa điều kiện.
- **`chuanHoa`** bỏ dấu và chữ hoa của cả từ khóa lẫn tên sản phẩm, nên gõ `ban phim` vẫn tìm được "Bàn phím". Vì vậy các từ chỉ khác dấu được coi là giống nhau.
- Tìm kiếm hoặc lọc không có kết quả vẫn trả về 200, vì yêu cầu hợp lệ và chỉ là danh sách rỗng. Mã 404 dùng khi mở một sản phẩm cụ thể không tồn tại.
- Thiếu từ khóa hoặc giá không hợp lệ thì trả về 400.
