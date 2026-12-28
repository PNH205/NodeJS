// Bài 03 - Bt05: Lọc, sắp xếp và cập nhật sinh viên trong MongoDB
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const { MongoClient } = require("mongodb");

const URL = "mongodb://127.0.0.1:27017";
const DB_NAME = "qlsinhvien";
const COLLECTION_NAME = "students";

const DIEM_LOC = 7;
const MASV_CAP_NHAT = "SV02";
const DIEM_MOI = 9;

const inSinhVien = (sv) => {
  console.log(`   ${sv.masv} | ${sv.hoten} | ${sv.tuoi} tuổi | Điểm: ${sv.diem}`);
};

// Tìm sinh viên có điểm >= DIEM_LOC, sắp xếp điểm giảm dần (-1)
const timSinhVien = (students) =>
  students.find({ diem: { $gte: DIEM_LOC } }).sort({ diem: -1 }).toArray();

const main = async () => {
  // Báo lỗi sau 5 giây nếu MongoDB chưa chạy
  const client = new MongoClient(URL, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    const truoc = await students.findOne({ masv: MASV_CAP_NHAT });
    if (!truoc) {
      throw new Error(`Không có sinh viên ${MASV_CAP_NHAT}. Hãy chạy bai04.js trước để tạo dữ liệu.`);
    }

    console.log(`1. Sinh viên có điểm >= ${DIEM_LOC}, điểm giảm dần:`);
    (await timSinhVien(students)).forEach(inSinhVien);

    console.log(`\n2. Cập nhật điểm của ${MASV_CAP_NHAT} thành ${DIEM_MOI}`);
    console.log("   Trước khi cập nhật:");
    inSinhVien(truoc);

    const ketQua = await students.updateOne(
      { masv: MASV_CAP_NHAT },
      { $set: { diem: DIEM_MOI } }
    );
    console.log(`   Tìm thấy: ${ketQua.matchedCount}, đã sửa: ${ketQua.modifiedCount}`);

    console.log("   Sau khi cập nhật:");
    inSinhVien(await students.findOne({ masv: MASV_CAP_NHAT }));

    console.log(`\n3. Danh sách điểm >= ${DIEM_LOC} sau khi cập nhật:`);
    (await timSinhVien(students)).forEach(inSinhVien);
  } finally {
    await client.close();
  }
};

main().catch((err) => {
  console.error("Lỗi:", err.message);
  process.exitCode = 1;
});
