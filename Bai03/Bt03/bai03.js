// Bài 03 - Bt03: Tạo, đọc và ghi nối tập tin với module fs
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12

const fs = require("node:fs").promises;
const path = require("node:path");

const HO_TEN = "Phạm Ngọc Hiếu";
const MSSV = "CDCNTT18B12";
const LOP = "CDCNTT18B";

// Luôn tạo tập tin cạnh bai03.js, dù chạy lệnh từ thư mục nào
const TAP_TIN = path.join(__dirname, "thongtin.txt");

const main = async () => {
  await fs.writeFile(TAP_TIN, `Họ và tên: ${HO_TEN}\nMã sinh viên: ${MSSV}\n`, "utf8");
  console.log("1. Đã tạo tập tin thongtin.txt");

  const banDau = await fs.readFile(TAP_TIN, "utf8");
  console.log("\n2. Nội dung ban đầu:");
  console.log(banDau);

  await fs.appendFile(TAP_TIN, `Lớp: ${LOP}\n`, "utf8");
  console.log("3. Đã ghi nối thêm tên lớp vào cuối tập tin");

  const sauCapNhat = await fs.readFile(TAP_TIN, "utf8");
  console.log("\n4. Nội dung sau khi cập nhật:");
  console.log(sauCapNhat);
};

main().catch((err) => {
  console.error("Lỗi khi xử lý tập tin:", err.message);
  process.exitCode = 1;
});
