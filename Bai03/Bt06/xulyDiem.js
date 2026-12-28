// Bài 03 - Bt06: Module xử lý điểm
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

// Tính điểm trung bình 3 môn, làm tròn 2 chữ số thập phân
const tinhDiemTrungBinh = (mon1, mon2, mon3) =>
  Math.round(((mon1 + mon2 + mon3) / 3) * 100) / 100;

// Xếp loại học tập theo điểm trung bình
const xepLoai = (diemTB) => {
  if (diemTB >= 8) return "Giỏi";
  if (diemTB >= 6.5) return "Khá";
  if (diemTB >= 5) return "Trung bình";
  return "Yếu";
};

module.exports = { tinhDiemTrungBinh, xepLoai };
