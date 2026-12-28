// Bài 03 - Bt07: Đọc tham số trên URL với module http và đối tượng URL
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B

const http = require("node:http");

const PORT = 3001;

// Đọc một tham số, bỏ khoảng trắng thừa. Thiếu tham số thì trả về chuỗi rỗng
const layThamSo = (url, ten) => (url.searchParams.get(ten) ?? "").trim();

const xuLyHello = (url) => {
  const name = layThamSo(url, "name");
  if (!name) {
    return { status: 400, text: "Lỗi: thiếu tham số name. Ví dụ: /hello?name=Minh" };
  }
  return { status: 200, text: `Xin chào ${name}` };
};

const xuLySum = (url) => {
  const a = layThamSo(url, "a");
  const b = layThamSo(url, "b");
  if (!a || !b) {
    return { status: 400, text: "Lỗi: thiếu tham số a hoặc b. Ví dụ: /sum?a=10&b=20" };
  }

  const soA = Number(a);
  const soB = Number(b);
  if (!Number.isFinite(soA) || !Number.isFinite(soB)) {
    return { status: 400, text: "Lỗi: a và b phải là số hợp lệ" };
  }
  return { status: 200, text: `Tổng = ${soA + soB}` };
};

const xuLy = (req) => {
  let url;
  try {
    url = new URL(req.url, `http://localhost:${PORT}`);
  } catch {
    return { status: 400, text: "Lỗi: đường dẫn không hợp lệ" };
  }

  switch (url.pathname) {
    case "/":
      return { status: 200, text: "Hãy thử: /hello?name=Minh hoặc /sum?a=10&b=20" };
    case "/hello":
      return xuLyHello(url);
    case "/sum":
      return xuLySum(url);
    default:
      return { status: 404, text: "Lỗi: không tìm thấy đường dẫn" };
  }
};

const server = http.createServer((req, res) => {
  const { status, text } = xuLy(req);
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
  console.log(`${req.method} ${req.url} -> ${status}`);
});

server.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
