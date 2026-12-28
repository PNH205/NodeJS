// Kiểm tra dữ liệu biểu mẫu.
// Hợp lệ: req.bookData là dữ liệu đã chuyển đổi. Không hợp lệ: req.errors là lỗi từng ô.
const TEXT_FIELDS = [
  { name: "title", label: "Tên sách", max: 150 },
  { name: "author", label: "Tác giả", max: 100 },
  { name: "category", label: "Thể loại", max: 50 },
];

const validateBook = (req, res, next) => {
  const body = req.body ?? {};
  const values = {};
  const data = {};
  const errors = {};

  const read = (name) => {
    values[name] = typeof body[name] === "string" ? body[name].trim() : "";
    return values[name];
  };

  for (const { name, label, max } of TEXT_FIELDS) {
    const text = read(name);
    if (!text) errors[name] = `${label} không được để trống`;
    else if (text.length > max) errors[name] = `${label} không được dài quá ${max} ký tự`;
    else data[name] = text;
  }

  const numberFields = [
    { name: "year", label: "Năm xuất bản", min: 1, max: new Date().getFullYear() },
    { name: "quantity", label: "Số lượng", min: 0, max: 9999 },
  ];
  for (const { name, label, min, max } of numberFields) {
    const text = read(name);
    const number = Number(text);
    if (!text) errors[name] = `${label} không được để trống`;
    else if (!/^\d+$/.test(text) || number < min || number > max) {
      errors[name] = `${label} phải là số nguyên từ ${min} đến ${max}`;
    } else data[name] = number;
  }

  req.values = values;
  if (Object.keys(errors).length > 0) req.errors = errors;
  else req.bookData = data;
  next();
};

module.exports = validateBook;
