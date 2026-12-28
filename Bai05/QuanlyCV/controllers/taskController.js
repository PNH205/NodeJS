const Task = require("../models/taskModel");
const { PRIORITIES, STATUSES } = Task;

const FIELDS = ["title", "description", "dueDate", "priority", "status"];

const httpError = (status, publicMessage) =>
  Object.assign(new Error(publicMessage), { status, publicMessage });

// Chỉ lấy các trường được phép, bỏ qua _id và các trường lạ
const pickFields = (body) =>
  Object.fromEntries(FIELDS.filter((f) => Object.hasOwn(body ?? {}, f)).map((f) => [f, body[f]]));

// Chạy trước mọi route có :id
const loadTask = async (req, res, next, id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) throw httpError(400, "Mã công việc không hợp lệ");
  req.task = await Task.findById(id);
  if (!req.task) throw httpError(404, "Không tìm thấy công việc");
  next();
};

// GET /api/tasks?status=...&priority=...
const getTasks = async (req, res) => {
  const filter = {};
  for (const [name, allowed] of [["status", STATUSES], ["priority", PRIORITIES]]) {
    const value = req.query[name];
    if (value === undefined) continue;
    if (!allowed.includes(value)) throw httpError(400, `${name} phải là: ${allowed.join(", ")}`);
    filter[name] = value;
  }
  res.json(await Task.find(filter).sort({ dueDate: 1, _id: 1 }));
};

const getTask = (req, res) => res.json(req.task);

const createTask = async (req, res) => {
  const task = await Task.create(pickFields(req.body));
  res.status(201).location(`/api/tasks/${task.id}`).json(task);
};

// Chỉ thay đổi các trường được gửi lên
const updateTask = async (req, res) => {
  const data = pickFields(req.body);
  if (Object.keys(data).length === 0) throw httpError(400, "Không có dữ liệu để cập nhật");
  req.task.set(data);
  res.json(await req.task.save());
};

const deleteTask = async (req, res) => {
  await req.task.deleteOne();
  res.json({ message: "Đã xóa công việc", task: req.task });
};

module.exports = { loadTask, getTasks, getTask, createTask, updateTask, deleteTask };
