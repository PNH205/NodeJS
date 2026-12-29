// Ví dụ 4: Template Engine với Pug
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const express = require("express");
const path = require("node:path");

const app = express();
const PORT = 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Truyền biến name vào views/index.pug
app.get("/", (req, res) => {
  res.render("index", { name: "Phạm Ngọc Hiếu" });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
