// Bài 03 - Bt10: Liên kết hai collection với aggregate() và $lookup
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const { MongoClient } = require("mongodb");

const URL = "mongodb://127.0.0.1:27017";
const DB_NAME = "qlsinhvien";

// Dữ liệu mẫu
const khoaMau = [
  { makhoa: "CNTT", tenkhoa: "Công nghệ thông tin" },
  { makhoa: "KT", tenkhoa: "Kế toán" },
  { makhoa: "NN", tenkhoa: "Ngoại ngữ" },
];

const sinhVienMau = [
  { masv: "SV01", hoten: "Nguyễn Văn An", makhoa: "CNTT" },
  { masv: "SV02", hoten: "Trần Thị Bình", makhoa: "KT" },
  { masv: "SV03", hoten: "Lê Hoàng Cường", makhoa: "CNTT" },
  { masv: "SV04", hoten: "Võ Thị Dung", makhoa: "NN" },
  { masv: "SV05", hoten: "Đặng Minh Khoa", makhoa: "KT" },
];

// Các bước xử lý của aggregate()
const lienKetKhoa = [
  // Tìm khoa có cùng makhoa, kết quả là mảng "khoa"
  {
    $lookup: {
      from: "departments",
      localField: "makhoa",
      foreignField: "makhoa",
      as: "khoa",
    },
  },
  // Chuyển mảng "khoa" thành một đối tượng
  { $unwind: "$khoa" },
  // Chỉ giữ các trường cần hiển thị
  { $project: { _id: 0, masv: 1, hoten: 1, makhoa: 1, tenkhoa: "$khoa.tenkhoa" } },
  { $sort: { masv: 1 } },
];

const main = async () => {
  // Báo lỗi sau 5 giây nếu MongoDB chưa chạy
  const client = new MongoClient(URL, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const departments = db.collection("departments");
    const students = db.collection("students_join");

    // Làm trống hai collection của bài để mỗi lần chạy cho cùng kết quả
    await departments.deleteMany({});
    await students.deleteMany({});

    const themKhoa = await departments.insertMany(khoaMau);
    console.log(`1. Đã thêm ${themKhoa.insertedCount} khoa vào departments`);

    const themSV = await students.insertMany(sinhVienMau);
    console.log(`2. Đã thêm ${themSV.insertedCount} sinh viên vào students_join`);

    const danhSach = await students.aggregate(lienKetKhoa).toArray();
    console.log("3. Danh sách sinh viên kèm tên khoa:");
    danhSach.forEach((sv) => {
      console.log(`   ${sv.masv} | ${sv.hoten} | ${sv.makhoa} | ${sv.tenkhoa}`);
    });
  } finally {
    await client.close();
  }
};

main().catch((err) => {
  console.error("Lỗi:", err.message);
  process.exitCode = 1;
});
