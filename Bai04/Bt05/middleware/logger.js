// Ghi thời gian, phương thức, đường dẫn, mã trạng thái và thời gian xử lý
const logger = (req, res, next) => {
  const start = performance.now();
  const { method, originalUrl } = req;

  res.on("finish", () => {
    const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    const ms = Math.round(performance.now() - start);
    console.log(`[${time}] ${method} ${originalUrl} -> ${res.statusCode} (${ms} ms)`);
  });
  next();
};

module.exports = logger;
