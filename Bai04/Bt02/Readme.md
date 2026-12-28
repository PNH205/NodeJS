# Bài 04 – Bt02: Danh sách, tìm kiếm và lọc sản phẩm với Express

- **Họ và tên:** Phạm Ngọc Hiếu
- **Mã sinh viên:** CDCNTT18B12
- **Lớp:** CDCNTT18B
- **Liên kết GitHub:** <https://github.com/PNH205/NodeJS/tree/main/Bai04/Bt02>
- **Ứng dụng đã triển khai:** <https://phamngochieu-bai04-bt02.onrender.com>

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
    │   ├── style.css         # Giao diện
    │   ├── hinh.svg          # Hình vẽ các loại sản phẩm
    │   └── gia.js            # Thanh kéo chọn giá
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
- **Hình sản phẩm** nằm chung trong `hinh.svg`. Trường `image` của sản phẩm cho biết hình cần dùng, ví dụ `/hinh.svg#ban-phim`.
- **Thanh kéo giá** (`gia.js`) điền giá vào ô nhập rồi gửi biểu mẫu đến `/filter`. Việc lọc vẫn do server thực hiện, nên khi tắt JavaScript vẫn nhập giá và bấm **Lọc** được.
- Hiệu ứng chuyển động viết bằng CSS và tự tắt khi người dùng bật chế độ giảm chuyển động trên máy.

---

# Phần 2: Triển khai trên hosting miễn phí

Bài này dùng **Render**. Phần khảo sát và so sánh các dịch vụ hosting có trong [Readme của Bt01](../Bt01/Readme.md).

## Các bước triển khai trên Render

1. Đẩy mã nguồn lên GitHub.
2. Truy cập <https://dashboard.render.com> và đăng nhập bằng tài khoản GitHub.
3. Chọn **New > Web Service**, sau đó chọn repository `PNH205/NodeJS`.
4. Điền cấu hình:

   | Mục | Giá trị |
   | --- | --- |
   | Name | `phamngochieu-bai04-bt02` |
   | Language | Node |
   | Branch | `main` |
   | Region | Singapore |
   | Root Directory | `Bai04/Bt02` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Bấm nút tạo dịch vụ và chờ trạng thái chuyển thành **Live**.
6. Mở đường link dạng `https://<tên>.onrender.com` để kiểm tra.

Ngoài cách dùng giao diện web, có thể triển khai bằng [Render CLI](https://render.com/docs/cli). Bài này đã được triển khai theo cách này, với cùng cấu hình như bảng trên:

```bat
render login
render services create --name phamngochieu-bai04-bt02 --type web_service --repo https://github.com/PNH205/NodeJS --branch main --root-directory Bai04/Bt02 --runtime node --region singapore --plan free --build-command "npm install" --start-command "npm start" --output json --confirm
```

Server đọc cổng từ biến môi trường `PORT` do Render cấp, nếu không có thì dùng cổng 3000.

## Kết quả triển khai

Ứng dụng đã triển khai thành công tại: **<https://phamngochieu-bai04-bt02.onrender.com>**

> Với gói miễn phí, nếu ứng dụng đang tạm dừng thì lần truy cập đầu tiên cần chờ khoảng 1 phút.

Tất cả đường dẫn trong bảng ở Phần 1 cho mã trạng thái trên Render giống trên localhost.

**Danh sách sản phẩm: [`/products`](https://phamngochieu-bai04-bt02.onrender.com/products)**

![Danh sách sản phẩm trên Render](images/render-products.png)

**Chi tiết sản phẩm: [`/products/6`](https://phamngochieu-bai04-bt02.onrender.com/products/6)**

![Chi tiết sản phẩm trên Render](images/render-chi-tiet.png)

**Tìm kiếm: [`/search?name=ban phim`](https://phamngochieu-bai04-bt02.onrender.com/search?name=ban%20phim)**

![Kết quả tìm kiếm trên Render](images/render-search.png)

**Lọc theo giá: [`/filter?maxPrice=500000`](https://phamngochieu-bai04-bt02.onrender.com/filter?maxPrice=500000)**

![Kết quả lọc theo giá trên Render](images/render-filter.png)

**Mã sản phẩm không tồn tại: [`/products/99`](https://phamngochieu-bai04-bt02.onrender.com/products/99)**

![Không tìm thấy sản phẩm trên Render](images/render-loi-404.png)

**Tìm kiếm không có kết quả: [`/search?name=xyz`](https://phamngochieu-bai04-bt02.onrender.com/search?name=xyz)**

![Tìm kiếm không có kết quả trên Render](images/render-search-rong.png)
