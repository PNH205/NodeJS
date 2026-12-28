// Chọn màu bìa theo thể loại, dùng trong các view
const COLORS = {
  "Thiếu nhi": "vang",
  "Tiểu thuyết": "do",
  "Truyện ngắn": "xanh-la",
  "Kỹ năng": "cam",
  "Công nghệ thông tin": "xanh",
};
const NAMES = ["tim", ...Object.values(COLORS)];

// Thể loại do người dùng tự nhập: cùng một tên luôn cho cùng một màu
const coverColor = (category) => {
  if (Object.hasOwn(COLORS, category)) return COLORS[category];
  const sum = [...category].reduce((total, char) => total + char.codePointAt(0), 0);
  return NAMES[sum % NAMES.length];
};

module.exports = coverColor;
