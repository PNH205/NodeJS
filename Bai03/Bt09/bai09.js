// Bài 03 - Bt09: Xóa dữ liệu trong MongoDB với deleteOne() và deleteMany()
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const { MongoClient } = require("mongodb");

const URL = "mongodb://127.0.0.1:27017";
const DB_NAME = "qlsinhvien";
const COLLECTION_NAME = "students_test";

const MASV_XOA = "SV03";
const DIEM_DAT = 5;

// Dữ liệu mẫu
const sinhVienMau = [
  { masv: "SV01", hoten: "Nguyễn Văn An", tuoi: 19, diem: 8.5 },
  { masv: "SV02", hoten: "Trần Thị Bình", tuoi: 20, diem: 4.5 },
  { masv: "SV03", hoten: "Lê Hoàng Cường", tuoi: 19, diem: 7 },
  { masv: "SV04", hoten: "Võ Thị Dung", tuoi: 21, diem: 3 },
  { masv: "SV05", hoten: "Đặng Minh Khoa", tuoi: 20, diem: 5 },
  { masv: "SV06", hoten: "Bùi Thu Hà", tuoi: 19, diem: 9 },
];

const hienThi = async (students) => {
  const danhSach = await students.find().toArray();
  danhSach.forEach((sv) => {
    console.log(`   ${sv.masv} | ${sv.hoten} | ${sv.tuoi} tuổi | Điểm: ${sv.diem}`);
  });
};

const main = async () => {
  // Báo lỗi sau 5 giây nếu MongoDB chưa chạy
  const client = new MongoClient(URL, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Làm trống collection thử nghiệm để mỗi lần chạy cho cùng kết quả
    await students.deleteMany({});

    const them = await students.insertMany(sinhVienMau);
    console.log(`1. Đã thêm ${them.insertedCount} sinh viên vào ${COLLECTION_NAME}:`);
    await hienThi(students);

    const xoaMot = await students.deleteOne({ masv: MASV_XOA });
    console.log(`\n2. deleteOne() - xóa sinh viên ${MASV_XOA}: đã xóa ${xoaMot.deletedCount} bản ghi`);

    const xoaNhieu = await students.deleteMany({ diem: { $lt: DIEM_DAT } });
    console.log(`3. deleteMany() - xóa sinh viên có điểm dưới ${DIEM_DAT}: đã xóa ${xoaNhieu.deletedCount} bản ghi`);

    console.log("\n4. Danh sách còn lại:");
    await hienThi(students);
  } finally {
    await client.close();
  }
};

main().catch((err) => {
  console.error("Lỗi:", err.message);
  process.exitCode = 1;
});
