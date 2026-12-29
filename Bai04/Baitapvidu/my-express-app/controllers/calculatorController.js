// Controller: nhận yêu cầu, gọi model rồi chọn view
const express = require("express");
const { OPERATIONS, calculate } = require("../models/calculatorModel");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("calculator", { operations: OPERATIONS, values: {} });
});

router.post("/calculate", (req, res) => {
  const values = req.body ?? {};
  const { result, error } = calculate(values.num1, values.num2, values.operation);
  // Có lỗi thì trả về 400, biểu mẫu giữ lại dữ liệu đã nhập
  res.status(error ? 400 : 200);
  res.render("calculator", { operations: OPERATIONS, values, result, error });
});

module.exports = router;
