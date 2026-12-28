const mongoose = require("mongoose");

// Trên hosting, chuỗi kết nối nằm trong biến môi trường, không ghi vào mã nguồn
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/quanlycv";

// Mất kết nối quá 5 giây thì báo lỗi thay vì để người dùng chờ lâu
const connectDB = async () => {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("Đã kết nối MongoDB");
};

module.exports = connectDB;
