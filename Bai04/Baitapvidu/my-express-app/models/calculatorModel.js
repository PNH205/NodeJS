// Model: thực hiện phép tính, không phụ thuộc vào Express
const OPERATIONS = {
  add: { label: "Cộng", sign: "+", run: (a, b) => a + b },
  subtract: { label: "Trừ", sign: "-", run: (a, b) => a - b },
  multiply: { label: "Nhân", sign: "×", run: (a, b) => a * b },
  divide: { label: "Chia", sign: ":", run: (a, b) => a / b },
};

const toNumber = (text) => (typeof text === "string" && text.trim() ? Number(text) : NaN);

// Trả về { result } hoặc { error }
const calculate = (num1, num2, operation) => {
  const a = toNumber(num1);
  const b = toNumber(num2);

  if (!Number.isFinite(a) || !Number.isFinite(b)) return { error: "Vui lòng nhập hai số hợp lệ" };
  if (!Object.hasOwn(OPERATIONS, operation)) return { error: "Phép tính không hợp lệ" };
  if (operation === "divide" && b === 0) return { error: "Không thể chia cho 0" };

  const { sign, run } = OPERATIONS[operation];
  const value = run(a, b);
  if (!Number.isFinite(value)) return { error: "Kết quả quá lớn" };
  // Làm tròn 12 chữ số có nghĩa để 0.1 + 0.2 ra 0.3
  return { result: `${a} ${sign} ${b < 0 ? `(${b})` : b} = ${Number(value.toPrecision(12))}` };
};

module.exports = { OPERATIONS, calculate };
