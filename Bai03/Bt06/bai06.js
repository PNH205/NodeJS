// Bài 03 - Bt06: Sử dụng module tự tạo với require()
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const { tinhDiemTrungBinh, xepLoai } = require("./xulyDiem");

// Dữ liệu mẫu: diem gồm điểm của 3 môn
const danhSach = [
  { hoTen: "Nguyễn Văn An", diem: [9, 8, 8.5] },
  { hoTen: "Trần Thị Bình", diem: [7, 6.5, 6] },
  { hoTen: "Lê Hoàng Cường", diem: [4, 5, 4.5] },
];

console.log("Kết quả học tập:");
danhSach.forEach((sv) => {
  const diemTB = tinhDiemTrungBinh(...sv.diem);
  console.log(`${sv.hoTen} | Điểm trung bình: ${diemTB.toFixed(2)} | Xếp loại: ${xepLoai(diemTB)}`);
});
