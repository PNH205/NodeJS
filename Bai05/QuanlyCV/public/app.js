// Giao diện bảng công việc: gọi các API trong /api/tasks
const API = "/api/tasks";
const UU_TIEN = { high: "Cao", medium: "Vừa", low: "Thấp" };
const COT_TRONG = {
  pending: "Không có việc nào đang chờ.",
  "in-progress": "Kéo một việc vào đây để bắt đầu.",
  completed: "Việc làm xong sẽ nằm ở đây.",
};
// Nút chuyển trạng thái trên mỗi thẻ
const BUOC_TIEP = {
  pending: ["Bắt đầu", "in-progress"],
  "in-progress": ["Hoàn thành", "completed"],
  completed: ["Làm lại", "pending"],
};

const $ = (id) => document.getElementById(id);
const itChuyenDong = matchMedia("(prefers-reduced-motion: reduce)");

let tasks = [];
let dangSua = null; // công việc đang sửa, null là thêm mới
let canXoa = null;
let theMoi = null; // mã công việc vừa thêm, để chạy hiệu ứng

// ---------- Gọi API ----------
const goiApi = async (method, url, body) => {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Không kết nối được máy chủ");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(data.message ?? "Máy chủ gặp lỗi"), { errors: data.errors });
  }
  return data;
};

// ---------- Hiển thị ----------
const tao = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  // textContent nên thẻ HTML trong dữ liệu không được thực thi
  if (text !== undefined) el.textContent = text;
  return el;
};

const boDau = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

const moTaHan = (task) => {
  const [nam, thang, ngay] = task.dueDate.slice(0, 10).split("-").map(Number);
  const nay = new Date();
  const con = Math.round(
    (Date.UTC(nam, thang - 1, ngay) - Date.UTC(nay.getFullYear(), nay.getMonth(), nay.getDate())) / 864e5
  );
  const han = `Hạn ${ngay}/${thang}/${nam}`;
  if (task.status === "completed") return { chu: han, quaHan: false };
  if (con < 0) return { chu: `${han}, quá hạn ${-con} ngày`, quaHan: true };
  if (con === 0) return { chu: `${han}, hôm nay`, quaHan: false };
  return { chu: `${han}, còn ${con} ngày`, quaHan: false };
};

const nut = (chu, tenViec, xuLy) => {
  const b = tao("button", "", chu);
  b.type = "button";
  b.setAttribute("aria-label", `${chu}: ${tenViec}`);
  b.addEventListener("click", xuLy);
  return b;
};

const taoThe = (task) => {
  const the = tao("li", `the ${task.priority} ${task.status}`);
  the.draggable = true;
  the.dataset.id = task._id;
  the.style.viewTransitionName = `viec-${task._id}`;
  if (task._id === theMoi) the.classList.add("moi");

  the.append(tao("h3", "", task.title));
  if (task.description) the.append(tao("p", "", task.description));
  const han = moTaHan(task);
  the.append(tao("p", `thong-tin${han.quaHan ? " qua-han" : ""}`, han.chu));
  the.append(tao("p", "thong-tin", `Ưu tiên: ${UU_TIEN[task.priority].toLowerCase()}`));

  const [chu, trangThai] = BUOC_TIEP[task.status];
  const thaoTac = tao("div", "thao-tac");
  thaoTac.append(
    nut(chu, task.title, () => doiTrangThai(task, trangThai)),
    nut("Sửa", task.title, () => moBieuMau(task)),
    nut("Xóa", task.title, () => hoiXoa(task))
  );
  the.append(thaoTac);

  the.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", task._id);
    e.dataTransfer.effectAllowed = "move";
    the.classList.add("dang-keo");
  });
  the.addEventListener("dragend", () => the.classList.remove("dang-keo"));
  return the;
};

const veTienDo = () => {
  const tong = tasks.length;
  const xong = tasks.filter((t) => t.status === "completed").length;
  const tiLe = tong ? xong / tong : 0;
  const mat = document.querySelector(".mat");
  mat.classList.toggle("trong", xong === 0);
  mat.style.setProperty("--phan-tram", tiLe * 100);
  // Miệng từ hơi mếu đến cười tươi
  $("mieng").setAttribute("d", `M34 ${66 - tiLe * 6} Q50 ${58 + tiLe * 26} 66 ${66 - tiLe * 6}`);

  $("tien-do").textContent = !tong
    ? "Chưa có công việc nào. Thêm việc đầu tiên nhé!"
    : xong === tong
      ? `Tuyệt vời, cả ${tong} việc đã xong!`
      : `Đã xong ${xong} trên ${tong} việc`;
};

const ve = () => {
  const tuKhoa = boDau($("tim").value.trim());
  const mucLoc = document.querySelector("[name=loc]:checked").value;
  const hienThi = tasks.filter(
    (t) => (!mucLoc || t.priority === mucLoc) && boDau(`${t.title} ${t.description}`).includes(tuKhoa)
  );

  for (const cot of document.querySelectorAll("#bang section")) {
    const { status } = cot.dataset;
    const trongCot = hienThi.filter((t) => t.status === status);
    cot.querySelector(".dem").textContent = trongCot.length;
    const rong = tuKhoa || mucLoc ? "Không có việc phù hợp." : COT_TRONG[status];
    cot.querySelector("ul").replaceChildren(
      ...(trongCot.length ? trongCot.map(taoThe) : [tao("li", "trong-cot", rong)])
    );
  }
  veTienDo();
  theMoi = null;
};

// Các thẻ trượt sang vị trí mới nếu trình duyệt hỗ trợ
const veChuyenDong = () => {
  if (document.startViewTransition && !itChuyenDong.matches) document.startViewTransition(ve);
  else ve();
};

const thayViec = (moi) => {
  tasks = tasks.filter((t) => t._id !== moi._id).concat(moi);
  // Cùng thứ tự với API: hạn gần nhất trước
  tasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a._id.localeCompare(b._id));
};

let henTat;
const thongBao = (chu) => {
  $("thong-bao").textContent = chu;
  $("thong-bao").classList.add("hien");
  clearTimeout(henTat);
  henTat = setTimeout(() => $("thong-bao").classList.remove("hien"), 3500);
};

const tungHoaGiay = () => {
  if (itChuyenDong.matches) return;
  const mau = ["#f08a24", "#2f6fed", "#1e8a5a", "#ffd84d", "#ef5b47"];
  for (let i = 0; i < 70; i++) {
    const manh = tao("i", "hoa-giay");
    manh.style.background = mau[i % mau.length];
    manh.style.left = `${Math.random() * 100}vw`;
    manh.style.top = "-20px";
    document.body.append(manh);
    const lech = (Math.random() - 0.5) * 240;
    manh
      .animate(
        [
          { transform: "none", opacity: 1 },
          { transform: `translate(${lech}px, 105vh) rotate(${lech * 5}deg)`, opacity: 0.8 },
        ],
        { duration: 1600 + Math.random() * 1400, delay: Math.random() * 300, easing: "ease-in" }
      )
      .finished.finally(() => manh.remove());
  }
};

// ---------- Thao tác ----------
const taiDuLieu = async () => {
  $("loi-tai").hidden = true;
  $("tien-do").textContent = "Đang tải công việc…";
  try {
    tasks = await goiApi("GET", API);
    ve();
  } catch (err) {
    $("tien-do").textContent = "Chưa tải được công việc";
    $("loi-tai").querySelector("p").textContent = err.message;
    $("loi-tai").hidden = false;
  }
};

const doiTrangThai = async (task, status) => {
  if (task.status === status) return;
  try {
    thayViec(await goiApi("PUT", `${API}/${task._id}`, { status }));
    veChuyenDong();
    if (status === "completed") {
      tungHoaGiay();
      thongBao(`Đã hoàn thành "${task.title}"`);
    }
  } catch (err) {
    thongBao(err.message);
  }
};

const hienLoi = (errors = {}, chung = "") => {
  for (const o of $("bieu-mau").querySelectorAll(".o")) {
    const nhap = o.querySelector("input, select, textarea");
    o.querySelector(".loi")?.remove();
    nhap.removeAttribute("aria-invalid");
    nhap.removeAttribute("aria-describedby");
    if (!errors[nhap.name]) continue;
    const loi = tao("p", "loi", errors[nhap.name]);
    loi.id = `loi-${nhap.name}`;
    o.append(loi);
    nhap.setAttribute("aria-invalid", "true");
    nhap.setAttribute("aria-describedby", loi.id);
  }
  $("loi-chung").textContent = chung;
  $("bieu-mau").querySelector("[aria-invalid]")?.focus();
};

const moBieuMau = (task = null) => {
  dangSua = task;
  $("ten-hop").textContent = task ? "Sửa việc" : "Thêm việc";
  $("title").value = task?.title ?? "";
  $("description").value = task?.description ?? "";
  $("dueDate").value = task?.dueDate.slice(0, 10) ?? "";
  $("priority").value = task?.priority ?? "medium";
  $("status").value = task?.status ?? "pending";
  hienLoi();
  $("hop-nhap").showModal();
  $("title").focus();
};

$("bieu-mau").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nutLuu = e.target.querySelector("[type=submit]");
  if (nutLuu.disabled) return;
  const data = Object.fromEntries(new FormData(e.target));
  // Bỏ trống thời hạn thì gửi null để server báo đúng lỗi
  data.dueDate ||= null;
  nutLuu.disabled = true;
  try {
    const cu = dangSua;
    const moi = cu
      ? await goiApi("PUT", `${API}/${cu._id}`, data)
      : await goiApi("POST", API, data);
    thayViec(moi);
    if (!cu) theMoi = moi._id;
    $("hop-nhap").close();
    ve();
    thongBao(cu ? "Đã lưu thay đổi" : "Đã thêm việc mới");
    if (moi.status === "completed" && cu?.status !== "completed") tungHoaGiay();
  } catch (err) {
    hienLoi(err.errors, err.errors ? "" : err.message);
  } finally {
    nutLuu.disabled = false;
  }
});

const hoiXoa = (task) => {
  canXoa = task;
  $("viec-xoa").textContent = `"${task.title}" sẽ bị xóa và không khôi phục được.`;
  $("hop-xoa").showModal();
};

$("dong-y-xoa").addEventListener("click", async (e) => {
  e.target.disabled = true;
  try {
    await goiApi("DELETE", `${API}/${canXoa._id}`);
    tasks = tasks.filter((t) => t._id !== canXoa._id);
    veChuyenDong();
    thongBao("Đã xóa công việc");
  } catch (err) {
    thongBao(err.message);
  } finally {
    e.target.disabled = false;
    $("hop-xoa").close();
  }
});

for (const b of document.querySelectorAll(".dong")) {
  b.addEventListener("click", () => b.closest("dialog").close());
}

// Kéo thả thẻ giữa các cột
for (const cot of document.querySelectorAll("#bang section")) {
  cot.addEventListener("dragover", (e) => {
    e.preventDefault();
    cot.classList.add("nhan-tha");
  });
  cot.addEventListener("dragleave", (e) => {
    if (!cot.contains(e.relatedTarget)) cot.classList.remove("nhan-tha");
  });
  cot.addEventListener("drop", (e) => {
    e.preventDefault();
    cot.classList.remove("nhan-tha");
    const task = tasks.find((t) => t._id === e.dataTransfer.getData("text/plain"));
    if (task) doiTrangThai(task, cot.dataset.status);
  });
}

$("nut-them").addEventListener("click", () => moBieuMau());
$("thu-lai").addEventListener("click", taiDuLieu);
$("tim").addEventListener("input", ve);
$("loc").addEventListener("change", veChuyenDong);

taiDuLieu();
