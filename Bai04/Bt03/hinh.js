// Các hình vẽ SVG dùng trong trang

// Con đường của một yêu cầu: chấm vàng đi lần lượt qua từng middleware
const conDuong = `<svg class="con-duong" viewBox="0 0 900 250" role="img" aria-label="Yêu cầu đi qua ghiNhatKy, demYeuCau, kiemTraMa rồi đến trang quản trị">
      <rect class="nhua" x="0" y="130" width="900" height="76" />
      <path class="vach" d="M0 168 H900" />
      <g class="bien"><path d="M150 130 V84" /><rect x="58" y="24" width="184" height="62" rx="8" /><text x="150" y="64">ghiNhatKy</text></g>
      <g class="bien"><path d="M390 130 V84" /><rect x="294" y="24" width="192" height="62" rx="8" /><text x="390" y="64">demYeuCau</text></g>
      <g class="bien canh-bao"><path d="M630 130 V84" /><rect x="536" y="24" width="188" height="62" rx="8" /><text x="630" y="64">kiemTraMa</text></g>
      <g class="dich"><path d="M790 130 V56 L832 30 L874 56 V130 Z" /><rect x="818" y="92" width="28" height="38" /></g>
      <g class="xe"><rect x="-32" y="-20" width="64" height="30" rx="8" /><path d="M-16 -20 L-8 -36 H16 L24 -20 Z" /><circle cx="-17" cy="12" r="8" /><circle cx="17" cy="12" r="8" /></g>
      <text class="chu-thich" x="20" y="240">Yêu cầu</text><text class="chu-thich" x="880" y="240" text-anchor="end">Phản hồi</text>
    </svg>`;

// Rào chắn ở trang quản trị: đóng khi không có quyền, mở khi mã đúng
const raoChan = (mo) => `<svg class="rao-chan ${mo ? "mo" : "dong"}" viewBox="0 0 560 230" aria-hidden="true">
      <rect class="nhua" x="0" y="196" width="560" height="34" />
      <g class="thanh-chan"><rect class="nen-vach" x="66" y="104" width="440" height="30" rx="6" /><path class="vach-do" d="M110 104 h36 l-22 30 h-36z M190 104 h36 l-22 30 h-36z M270 104 h36 l-22 30 h-36z M350 104 h36 l-22 30 h-36z M430 104 h36 l-22 30 h-36z" /></g>
      <rect class="tru" x="40" y="86" width="52" height="112" rx="6" />
      <circle class="den" cx="66" cy="66" r="18" />
    </svg>`;

module.exports = { conDuong, raoChan };
