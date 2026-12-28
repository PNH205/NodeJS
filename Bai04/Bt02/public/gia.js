// Thanh kéo và ô nhập giá luôn hiển thị cùng một giá trị
const thanhKeo = document.querySelector("#keoGia");
const oGia = document.querySelector("#maxPrice");

thanhKeo.addEventListener("input", () => (oGia.value = thanhKeo.value));
oGia.addEventListener("input", () => (thanhKeo.value = oGia.value));
// Thả thanh kéo thì lọc ngay
thanhKeo.addEventListener("change", () => oGia.form.requestSubmit());
