// Bài 03 - Bt04: Kết nối MongoDB, thêm và hiển thị sinh viên
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const { MongoClient } = require("mongodb");

const URL = "mongodb://127.0.0.1:27017";
const DB_NAME = "qlsinhvien";
const COLLECTION_NAME = "students";

// Dữ liệu mẫu
const sinhVienMoi = [
  { masv: "SV01", hoten: "Nguyễn Văn An", tuoi: 19, diem: 8.5 },
  { masv: "SV02", hoten: "Trần Thị Bình", tuoi: 20, diem: 4.5 },
  { masv: "SV03", hoten: "Lê Hoàng Cường", tuoi: 19, diem: 7 },
];

const main = async () => {
  // Báo lỗi sau 5 giây nếu MongoDB chưa chạy
  const client = new MongoClient(URL, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    console.log("1. Đã kết nối MongoDB");

    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Xóa các mã mẫu của lần chạy trước để không bị trùng dữ liệu
    await students.deleteMany({ masv: { $in: sinhVienMoi.map((sv) => sv.masv) } });

    const ketQua = await students.insertMany(sinhVienMoi);
    console.log(`2. Đã thêm ${ketQua.insertedCount} sinh viên`);

    const danhSach = await students.find().toArray();
    console.log(`3. Danh sách sinh viên trong ${DB_NAME}.${COLLECTION_NAME}:`);
    danhSach.forEach((sv) => {
      console.log(`   ${sv.masv} | ${sv.hoten} | ${sv.tuoi} tuổi | Điểm: ${sv.diem}`);
    });
  } finally {
    await client.close();
    console.log("4. Đã đóng kết nối");
  }
};

main().catch((err) => {
  console.error("Lỗi:", err.message);
  process.exitCode = 1;
});
