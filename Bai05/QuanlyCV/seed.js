// Thêm dữ liệu mẫu khi chưa có công việc nào: npm run seed
const mongoose = require("mongoose");
const connectDB = require("./db");
const Task = require("./models/taskModel");

const tasks = [
  { title: "Nộp bài thực hành Node.js", description: "Hoàn thành API quản lý công việc", dueDate: "2027-01-05", priority: "high", status: "in-progress" },
  { title: "Ôn tập MongoDB", description: "Xem lại các lệnh truy vấn", dueDate: "2027-01-08", priority: "high" },
  { title: "Đọc tài liệu Express", description: "Phần middleware và routing", dueDate: "2027-01-03", priority: "medium", status: "completed" },
  { title: "Dọn dẹp góc học tập", dueDate: "2027-01-10", priority: "low" },
  { title: "Đăng ký học phần", description: "Học kỳ 2", dueDate: "2027-01-04", priority: "high", status: "completed" },
];

const seed = async () => {
  await connectDB();
  if (await Task.exists({})) {
    console.log("Đã có dữ liệu, không thêm dữ liệu mẫu");
  } else {
    await Task.create(tasks);
    console.log(`Đã thêm ${tasks.length} công việc mẫu`);
  }
};

seed()
  .catch((err) => {
    console.error("Lỗi:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
