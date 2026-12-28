// Model: lưu và truy xuất dữ liệu sách (trong bộ nhớ)

// Mã, tên, tác giả, thể loại, năm xuất bản lần đầu và số lượng
const books = [
  { id: 1, title: "Dế Mèn phiêu lưu ký", author: "Tô Hoài", category: "Thiếu nhi", year: 1941, quantity: 12 },
  { id: 2, title: "Số đỏ", author: "Vũ Trọng Phụng", category: "Tiểu thuyết", year: 1938, quantity: 7 },
  { id: 3, title: "Tắt đèn", author: "Ngô Tất Tố", category: "Tiểu thuyết", year: 1939, quantity: 9 },
  { id: 4, title: "Lão Hạc", author: "Nam Cao", category: "Truyện ngắn", year: 1943, quantity: 15 },
  { id: 5, title: "Đất rừng phương Nam", author: "Đoàn Giỏi", category: "Thiếu nhi", year: 1957, quantity: 8 },
  { id: 6, title: "Mắt biếc", author: "Nguyễn Nhật Ánh", category: "Tiểu thuyết", year: 1990, quantity: 10 },
  { id: 7, title: "Cho tôi xin một vé đi tuổi thơ", author: "Nguyễn Nhật Ánh", category: "Tiểu thuyết", year: 2008, quantity: 11 },
  { id: 8, title: "Hoàng tử bé", author: "Antoine de Saint-Exupéry", category: "Thiếu nhi", year: 1943, quantity: 14 },
  { id: 9, title: "Nhà giả kim", author: "Paulo Coelho", category: "Tiểu thuyết", year: 1988, quantity: 6 },
  { id: 10, title: "Đắc nhân tâm", author: "Dale Carnegie", category: "Kỹ năng", year: 1936, quantity: 5 },
  { id: 11, title: "Clean Code", author: "Robert C. Martin", category: "Công nghệ thông tin", year: 2008, quantity: 4 },
  { id: 12, title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "Công nghệ thông tin", year: 2008, quantity: 0 },
];

let nextId = books.length + 1;

// Bỏ dấu và chữ hoa để "mat biec" tìm được "Mắt biếc"
const normalize = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

const findAll = () => books;

const findById = (id) => books.find((book) => String(book.id) === id);

// Tìm theo tên, tác giả hoặc thể loại
const search = (keyword) => {
  const key = normalize(keyword);
  return books.filter((book) =>
    [book.title, book.author, book.category].some((text) => normalize(text).includes(key))
  );
};

const create = (data) => {
  const book = { id: nextId++, ...data };
  books.push(book);
  return book;
};

const update = (book, data) => Object.assign(book, data);

const remove = (book) => {
  books.splice(books.indexOf(book), 1);
};

module.exports = { findAll, findById, search, create, update, remove };
