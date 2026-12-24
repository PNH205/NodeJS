// Bài 03 - Bt01: Lọc danh sách sinh viên đạt yêu cầu
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12

class SinhVien {
  constructor(ma, hoTen, tuoi, diem) {
    this.ma = ma;
    this.hoTen = hoTen;
    this.tuoi = tuoi;
    this.diem = diem;
  }
}

// Dữ liệu mẫu
const danhSach = [
  new SinhVien("SV01", "Nguyễn Văn An", 19, 8.5),
  new SinhVien("SV02", "Trần Thị Bình", 20, 4.5),
  new SinhVien("SV03", "Lê Hoàng Cường", 19, 5),
  new SinhVien("SV04", "Võ Thị Dung", 21, 3),
  new SinhVien("SV05", "Đặng Minh Khoa", 20, 7),
];

const DIEM_DAT = 5;
const danhSachDat = danhSach.filter((sv) => sv.diem >= DIEM_DAT);

console.log(`Danh sách sinh viên có điểm từ ${DIEM_DAT} trở lên:`);
danhSachDat.forEach((sv) => {
  console.log(`${sv.ma} | ${sv.hoTen} | ${sv.tuoi} tuổi | Điểm: ${sv.diem}`);
});
console.log(`Tổng số: ${danhSachDat.length}/${danhSach.length} sinh viên đạt`);
