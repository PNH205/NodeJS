// Các hàm kiểm tra và tính điểm

// Các cột điểm và trọng số (%)
const COT_DIEM = [
  { ten: "thuongXuyen", nhan: "Điểm thường xuyên", trongSo: 20 },
  { ten: "giuaKy", nhan: "Điểm giữa kỳ", trongSo: 30 },
  { ten: "cuoiKy", nhan: "Điểm cuối kỳ", trongSo: 50 },
];

const DO_DAI_TEN = 100;

const layChuoi = (giaTri) => (typeof giaTri === "string" ? giaTri.trim() : "");

// Trả về dữ liệu người dùng đã nhập, dữ liệu đã chuyển đổi và danh sách lỗi
const kiemTra = (body) => {
  const duLieu = { hoTen: layChuoi(body.hoTen) };
  const sinhVien = { hoTen: duLieu.hoTen };
  const loi = {};

  if (!duLieu.hoTen) {
    loi.hoTen = "Vui lòng nhập họ tên";
  } else if (duLieu.hoTen.length > DO_DAI_TEN) {
    loi.hoTen = `Họ tên không được dài quá ${DO_DAI_TEN} ký tự`;
  }

  for (const { ten, nhan } of COT_DIEM) {
    duLieu[ten] = layChuoi(body[ten]);
    // Chấp nhận cả dấu phẩy và dấu chấm: 7,5 hoặc 7.5
    const diem = Number(duLieu[ten].replace(",", "."));

    if (!duLieu[ten]) {
      loi[ten] = `Vui lòng nhập ${nhan.toLowerCase()}`;
    } else if (!Number.isFinite(diem)) {
      loi[ten] = `${nhan} phải là số`;
    } else if (diem < 0 || diem > 10) {
      loi[ten] = `${nhan} phải từ 0 đến 10`;
    } else {
      sinhVien[ten] = diem;
    }
  }

  return { duLieu, sinhVien, loi };
};

const xepLoai = (diemTB) => {
  if (diemTB >= 8) return "Giỏi";
  if (diemTB >= 6.5) return "Khá";
  if (diemTB >= 5) return "Trung bình";
  return "Yếu";
};

// Điểm trung bình = 20% thường xuyên + 30% giữa kỳ + 50% cuối kỳ, làm tròn 2 chữ số
const tinhKetQua = (sinhVien) => {
  const tong = COT_DIEM.reduce((t, { ten, trongSo }) => t + sinhVien[ten] * trongSo, 0);
  const diemTB = Math.round(tong) / 100;
  // Điểm từng cột và phần đóng góp vào điểm trung bình
  const chiTiet = COT_DIEM.map(({ ten, nhan, trongSo }) => ({
    nhan,
    trongSo,
    diem: sinhVien[ten],
    dongGop: Number(((sinhVien[ten] * trongSo) / 100).toFixed(3)),
  }));
  return { hoTen: sinhVien.hoTen, diemTB: diemTB.toFixed(2), xepLoai: xepLoai(diemTB), chiTiet };
};

module.exports = { COT_DIEM, kiemTra, xepLoai, tinhKetQua };
