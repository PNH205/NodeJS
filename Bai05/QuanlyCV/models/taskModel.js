const mongoose = require("mongoose");

const PRIORITIES = ["low", "medium", "high"];
const STATUSES = ["pending", "in-progress", "completed"];

// Mặc định Mongoose tự đổi kiểu (số 123 thành "123"). Tắt đi để báo lỗi khi sai kiểu
mongoose.Schema.Types.String.cast(false);

// Chỉ nhận ngày có thật, dạng 2026-12-31 hoặc 2026-12-31T17:00:00Z
mongoose.Schema.Types.Date.cast((value) => {
  if (value == null || value instanceof Date) return value;

  const day = /^(\d{4}-\d{2}-\d{2})(T.+)?$/.exec(value)?.[1];
  const date = new Date(value);
  const calendarDay = new Date(`${day}T00:00:00Z`);
  if (!day || isNaN(date) || isNaN(calendarDay) || calendarDay.toISOString().slice(0, 10) !== day) {
    throw new Error("Ngày không hợp lệ");
  }
  return date;
});

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      required: [true, "Tiêu đề không được để trống"],
      maxlength: [200, "Tiêu đề không được dài quá 200 ký tự"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      // Cho phép chuỗi rỗng nhưng không cho phép null
      required: [function () { return this.description === null; }, "Mô tả phải là chuỗi"],
      maxlength: [1000, "Mô tả không được dài quá 1000 ký tự"],
    },
    dueDate: { type: Date, required: [true, "Thời hạn không được để trống"] },
    priority: {
      type: String,
      default: "medium",
      required: [true, "Mức độ ưu tiên không được để trống"],
      enum: { values: PRIORITIES, message: `Mức độ ưu tiên phải là: ${PRIORITIES.join(", ")}` },
    },
    status: {
      type: String,
      default: "pending",
      required: [true, "Trạng thái không được để trống"],
      enum: { values: STATUSES, message: `Trạng thái phải là: ${STATUSES.join(", ")}` },
    },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model("Task", taskSchema);
module.exports.PRIORITIES = PRIORITIES;
module.exports.STATUSES = STATUSES;
