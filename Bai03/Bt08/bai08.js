// Bài 03 - Bt08: Tạo, đổi tên và xóa tập tin với module fs
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const fs = require("node:fs").promises;
const path = require("node:path");

// Thư mục data luôn nằm cạnh bai08.js, dù chạy lệnh từ thư mục nào
const THU_MUC = path.join(__dirname, "data");
const GHI_CHU = path.join(THU_MUC, "ghichu.txt");
const GHI_CHU_MOI = path.join(THU_MUC, "ghichu_moi.txt");
const TAM = path.join(THU_MUC, "tam.txt");

const NOI_DUNG = [
  "Dòng 1: Học module fs trong Node.js",
  "Dòng 2: Tạo, đọc và ghi tập tin",
  "Dòng 3: Đổi tên và xóa tập tin",
].join("\n");

const lietKe = async () => (await fs.readdir(THU_MUC)).join(", ");

const main = async () => {
  // recursive: true giúp không báo lỗi nếu thư mục đã tồn tại
  await fs.mkdir(THU_MUC, { recursive: true });
  console.log("1. Đã tạo thư mục data");

  await fs.writeFile(GHI_CHU, NOI_DUNG, "utf8");
  console.log("2. Đã tạo tập tin ghichu.txt và ghi 3 dòng nội dung");

  await fs.rename(GHI_CHU, GHI_CHU_MOI);
  console.log("3. Đã đổi tên ghichu.txt thành ghichu_moi.txt");

  const noiDung = await fs.readFile(GHI_CHU_MOI, "utf8");
  console.log("4. Nội dung ghichu_moi.txt:");
  console.log(noiDung);

  await fs.writeFile(TAM, "Tập tin tạm", "utf8");
  console.log("5. Đã tạo tập tin tam.txt");
  console.log(`   Trong thư mục data có: ${await lietKe()}`);

  await fs.unlink(TAM);
  console.log("6. Đã xóa tập tin tam.txt");
  console.log(`   Trong thư mục data còn: ${await lietKe()}`);
};

main().catch((err) => {
  console.error("Lỗi khi xử lý tập tin:", err.message);
  process.exitCode = 1;
});
