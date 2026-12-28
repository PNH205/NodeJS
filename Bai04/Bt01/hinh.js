// Các hình vẽ SVG dùng trong trang

// Góc học tập ở trang chủ: mỗi đồ vật là một đường dẫn
const banHoc = `<svg class="ban-hoc" viewBox="0 0 900 400" role="group" aria-label="Góc học tập, chọn một đồ vật để mở trang">
      <rect class="mat-ban" x="0" y="318" width="900" height="82" />
      <rect class="canh-ban" x="0" y="318" width="900" height="12" />

      <a href="/about" class="do-vat">
        <g class="dung-dua">
          <path class="day" d="M130 0 L104 92 M130 0 L156 92" />
          <rect class="giay net" x="54" y="90" width="152" height="112" rx="10" />
          <rect class="xanh" x="54" y="90" width="152" height="26" rx="10" />
          <circle class="vang net" cx="88" cy="150" r="17" />
          <path class="net-manh" d="M118 140 H190 M118 158 H176 M70 184 H190" />
        </g>
        <text x="130" y="242">Giới thiệu</text>
      </a>

      <a href="/skills" class="do-vat">
        <rect class="muc" x="288" y="96" width="304" height="196" rx="14" />
        <rect class="man-hinh" x="302" y="110" width="276" height="168" rx="5" />
        <g class="dong-lenh">
          <path class="l1" d="M322 138 H420" />
          <path class="l2" d="M342 162 H500" />
          <path class="l3" d="M342 186 H462" />
          <path class="l4" d="M342 210 H532" />
          <path class="l5" d="M322 234 H380" />
        </g>
        <rect class="con-tro" x="322" y="250" width="12" height="16" />
        <path class="than-may net" d="M258 318 L288 292 H592 L622 318 Z" />
        <text x="440" y="366">Kỹ năng</text>
      </a>

      <a href="/hobbies" class="do-vat">
        <path class="quai" d="M688 268 V240 A52 52 0 0 1 792 240 V268" />
        <rect class="cam net" x="672" y="254" width="32" height="62" rx="13" />
        <rect class="cam net" x="776" y="254" width="32" height="62" rx="13" />
        <g class="not-nhac"><path d="M744 160 V120 L772 112 V152" /><circle cx="737" cy="161" r="8" /><circle cx="765" cy="153" r="8" /></g>
        <text x="740" y="366">Sở thích</text>
      </a>

      <a href="/contact" class="do-vat">
        <g class="la-thu">
          <rect class="giay net" x="618" y="26" width="132" height="84" rx="8" />
          <path class="net-day" d="M620 32 L684 76 L748 32" />
        </g>
        <text x="822" y="78">Liên hệ</text>
      </a>
    </svg>`;

const diaNhac = `<svg viewBox="0 0 160 120" aria-hidden="true">
        <g class="quay"><circle class="muc" cx="80" cy="60" r="50" /><circle class="ranh" cx="80" cy="60" r="38" /><circle class="ranh" cx="80" cy="60" r="28" /><circle class="cam" cx="80" cy="60" r="17" /><circle class="giay" cx="80" cy="50" r="4" /></g>
      </svg>`;

const banPhim = `<svg viewBox="0 0 160 120" aria-hidden="true">
        <g class="go"><path class="muc" d="M22 34 L136 14 L139 30 L25 50 Z" /><path class="vach" d="M50 29 L56 44 M78 24 L84 39 M106 19 L112 34" /></g>
        <rect class="muc" x="25" y="50" width="114" height="58" rx="4" /><path class="phat" d="M70 64 L98 79 L70 94 Z" />
      </svg>`;

const viMach = `<svg viewBox="0 0 160 120" aria-hidden="true">
        <path class="chan" d="M58 8 V112 M80 8 V112 M102 8 V112 M26 38 H134 M26 60 H134 M26 82 H134" />
        <rect class="muc" x="42" y="22" width="76" height="76" rx="8" /><rect class="nhay-sang" x="62" y="42" width="36" height="36" rx="4" />
      </svg>`;

module.exports = { banHoc, diaNhac, banPhim, viMach };
