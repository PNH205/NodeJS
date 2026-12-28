// Controller: nhận yêu cầu, gọi model và chọn view để hiển thị
const Book = require("../models/bookModel");

// Thông báo sau khi thêm, sửa, xóa. Đường dẫn chỉ chứa khóa, không chứa nội dung
const MESSAGES = {
  created: "Đã thêm sách",
  updated: "Đã cập nhật sách",
  deleted: "Đã xóa sách",
};

const getMessage = (req) =>
  Object.hasOwn(MESSAGES, req.query.msg) ? MESSAGES[req.query.msg] : undefined;

// Chạy trước mọi route có :id
const loadBook = (req, res, next, id) => {
  req.book = Book.findById(id);
  if (req.book) return next();
  next(Object.assign(new Error(), { status: 404, publicMessage: `Không tìm thấy sách có mã ${id}` }));
};

const index = (req, res) => {
  const keyword = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const books = keyword ? Book.search(keyword) : Book.findAll();
  res.render("books/index", { books, keyword, message: getMessage(req) });
};

const show = (req, res) => {
  res.render("books/show", { book: req.book, message: getMessage(req) });
};

const renderForm = (req, res, values, errors = {}) => {
  res.render("books/form", { book: req.book, values, errors });
};

const createForm = (req, res) => renderForm(req, res, {});

const editForm = (req, res) => renderForm(req, res, req.book);

// Dữ liệu sai: hiện lại biểu mẫu kèm dữ liệu đã nhập và lỗi từng ô
const rejectInvalid = (req, res, next) => {
  if (!req.errors) return next();
  res.status(400);
  renderForm(req, res, req.values, req.errors);
};

const create = (req, res) => {
  const book = Book.create(req.bookData);
  res.redirect(`/books/${book.id}?msg=created`);
};

const update = (req, res) => {
  Book.update(req.book, req.bookData);
  res.redirect(`/books/${req.book.id}?msg=updated`);
};

const remove = (req, res) => {
  Book.remove(req.book);
  res.redirect("/books?msg=deleted");
};

module.exports = {
  loadBook, index, show, createForm, editForm, rejectInvalid, create, update, remove,
};
