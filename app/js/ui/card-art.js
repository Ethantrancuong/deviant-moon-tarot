import { getImageUrl } from "./card-images.js";
// Icon illustration cho lá bài, sinh bằng SVG (thiết kế gốc, không dùng tranh Deviant Moon).
import { esc } from "../util.js";

const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const RANK = { 1: "A", 11: "P", 12: "Kn", 13: "Q", 14: "K" };
const CREAM = "#FFF6DA";
const GOLD = "url(#dm-goldu)";

const GRADIENTS = {
  major: ["#5A3A1C", "#1B120B"],
  wands: ["#F29A6B", "#D9567A"],
  cups: ["#5CC8F0", "#5B6CF0"],
  swords: ["#B8C4F5", "#6B74B8"],
  pentacles: ["#D9B26B", "#7A9B6B"],
};

// Khai báo gradient và grain một lần cho cả trang
export function injectDefs() {
  if (document.getElementById("dm-defs")) return;
  const grads = Object.entries(GRADIENTS)
    .map(([k, [a, b]]) => `<linearGradient id="dm-g-${k}" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`)
    .join("");
  const wrap = document.createElement("div");
  wrap.id = "dm-defs";
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  wrap.innerHTML = `<svg width="0" height="0"><defs>${grads}
    <linearGradient id="dm-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8E4B4"/><stop offset="1" stop-color="#D9A94E"/></linearGradient>
    <linearGradient id="dm-goldu" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100"><stop offset="0" stop-color="#FBEBC2"/><stop offset="1" stop-color="#E2B35C"/></linearGradient>
    <radialGradient id="dm-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#E6C37A" stop-opacity=".32"/><stop offset="1" stop-color="#E6C37A" stop-opacity="0"/></radialGradient>
    <filter id="dm-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 -0.5"/></filter>
  </defs></svg>`;
  document.body.prepend(wrap);
}

function seeded(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296);
}

const sparkle = (x, y, r, fill) =>
  `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${fill}"/>`;

function pentagram(cx, cy, r) {
  const p = [0, 1, 2, 3, 4].map((i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const order = [0, 2, 4, 1, 3];
  return "M" + order.map((i) => p[i].map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";
}

// Nét vẽ: đường vàng/kem mảnh, bo tròn, kiểu tranh khắc
const L = (c, w) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const wash = (c, d, o = 0.16) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;

// Biểu tượng của bộ, vẽ trong ô 100×100; w = độ dày nét (đã bù theo tỉ lệ)
const SUIT = {
  cups: (c, w) => {
    const bowl = "M24 20C24 46 36 60 50 60C64 60 76 46 76 20";
    return `${wash(c, bowl + "Z")}<ellipse cx="50" cy="20" rx="26" ry="6.5" ${L(c, w)}/><path d="${bowl}" ${L(c, w)}/><path d="M33 30C35 42 41 50 50 54M67 30C65 42 59 50 50 54" ${L(c, w * 0.6)} opacity=".7"/><path d="M50 60V74" ${L(c, w)}/><ellipse cx="50" cy="67" rx="7" ry="3.6" ${L(c, w)}/><path d="M30 90C32 81 41 77 50 77C59 77 68 81 70 90Z" ${L(c, w)}/>`;
  },
  wands: (c, w) =>
    `<path d="M50 94V32" ${L(c, w)}/><path d="M50 30C39 22 41 10 50 4C59 10 61 22 50 30Z" ${L(c, w)}/><path d="M50 8V26" ${L(c, w * 0.6)} opacity=".7"/>${wash(c, "M50 30C39 22 41 10 50 4C59 10 61 22 50 30Z")}<path d="M50 72C37 71 30 63 28 52C41 54 48 62 50 72Z" ${L(c, w)}/><path d="M50 58C63 57 70 49 72 38C59 40 52 48 50 58Z" ${L(c, w)}/><path d="M50 86C58 85 63 80 65 73C57 74 52 79 50 86Z" ${L(c, w * 0.8)}/>`,
  swords: (c, w) =>
    `${wash(c, "M50 4L57 58H43Z")}<path d="M50 4L57 58H43Z" ${L(c, w)}/><path d="M50 14V54" ${L(c, w * 0.6)} opacity=".7"/><path d="M27 61C40 55 60 55 73 61" ${L(c, w)}/><circle cx="27" cy="61" r="2.2" fill="${c}"/><circle cx="73" cy="61" r="2.2" fill="${c}"/><path d="M50 58V82" ${L(c, w * 1.4)}/><path d="M46 66H54M46 71H54M46 76H54" ${L(c, w * 0.6)}/><circle cx="50" cy="88" r="5" ${L(c, w)}/>`,
  pentacles: (c, w) => {
    const dots = [0, 1, 2, 3, 4].map((i) => {
      const t = ((-90 + i * 72) * Math.PI) / 180;
      return `<circle cx="${(50 + 36 * Math.cos(t)).toFixed(1)}" cy="${(50 + 36 * Math.sin(t)).toFixed(1)}" r="2.3" fill="${c}"/>`;
    }).join("");
    return `<circle cx="50" cy="50" r="36" fill="${c}" opacity=".12"/><circle cx="50" cy="50" r="36" ${L(c, w)}/><circle cx="50" cy="50" r="30" ${L(c, w * 0.55)} opacity=".7"/><path d="${pentagram(50, 52, 25)}" ${L(c, w * 0.9)}/>${dots}`;
  },
};

// Vị trí các biểu tượng cho lá số 1–10, trong khung 200×300
const PIPS = {
  1: [[100, 150]],
  2: [[100, 98], [100, 202]],
  3: [[100, 86], [100, 150], [100, 214]],
  4: [[72, 100], [128, 100], [72, 200], [128, 200]],
  5: [[72, 100], [128, 100], [100, 150], [72, 200], [128, 200]],
  6: [[72, 86], [128, 86], [72, 150], [128, 150], [72, 214], [128, 214]],
  7: [[72, 86], [128, 86], [100, 118], [72, 150], [128, 150], [72, 214], [128, 214]],
  8: [[72, 86], [128, 86], [100, 118], [72, 150], [128, 150], [100, 182], [72, 214], [128, 214]],
  9: [[72, 78], [128, 78], [72, 126], [128, 126], [100, 150], [72, 174], [128, 174], [72, 222], [128, 222]],
  10: [[72, 78], [128, 78], [100, 102], [72, 126], [128, 126], [72, 174], [128, 174], [100, 198], [72, 222], [128, 222]],
};

const placed = (svg, x, y, s) => `<g transform="translate(${x - 50 * s} ${y - 50 * s}) scale(${s})">${svg}</g>`;

// Dấu hiệu bậc cung đình (vương miện/mũ), nét kem mảnh
const COURT = {
  11: (c) => `${sparkle(100, 92, 17, c)}<circle cx="100" cy="92" r="26" ${L(c, 1.6)} opacity=".6"/>`,
  12: (c) => `<path d="M74 116C74 84 126 84 126 116Z" ${L(c, 2.2)}/><path d="M74 116H126" ${L(c, 2.2)}/><path d="M100 84C108 76 112 70 120 72" ${L(c, 1.8)}/><circle cx="122" cy="72" r="2.6" fill="${c}"/>`,
  13: (c) => `<path d="M70 118L76 90L90 104L100 84L110 104L124 90L130 118Z" ${L(c, 2.2)}/><path d="M70 124H130" ${L(c, 2.2)}/><circle cx="100" cy="82" r="2.6" fill="${c}"/><circle cx="76" cy="88" r="2.2" fill="${c}"/><circle cx="124" cy="88" r="2.2" fill="${c}"/>`,
  14: (c) => `<path d="M68 118L72 84L88 102L100 76L112 102L128 84L132 118Z" ${L(c, 2.2)}/><path d="M68 124H132" ${L(c, 2.2)}/><path d="M80 130H120" ${L(c, 1.6)} opacity=".7"/><circle cx="100" cy="74" r="2.8" fill="${c}"/><circle cx="72" cy="82" r="2.4" fill="${c}"/><circle cx="128" cy="82" r="2.4" fill="${c}"/>`,
};

// Ẩn chính: tranh khắc vàng mảnh trong ô 100×100 (lá chưa vẽ dùng biểu tượng dự phòng)
const MAJOR = {
  "maj-00": (c, id, w) => {
    const rays = Array.from({ length: 8 }, (_, i) => {
      const t = (i * 45 * Math.PI) / 180;
      return `M${(20 + 10.5 * Math.cos(t)).toFixed(1)} ${(16 + 10.5 * Math.sin(t)).toFixed(1)}L${(20 + 14.5 * Math.cos(t)).toFixed(1)} ${(16 + 14.5 * Math.sin(t)).toFixed(1)}`;
    }).join("");
    return `<circle cx="20" cy="16" r="6.5" ${L(c, w)}/><path d="${rays}" ${L(c, w * 0.8)}/>
      <path d="M2 82L28 74L44 78L60 70L98 74" ${L(c, w)}/><path d="M14 90L34 84M44 92L64 84M70 94L92 86" ${L(c, w * 0.6)} opacity=".6"/>
      <circle cx="60" cy="36" r="5.6" ${L(c, w)}/><path d="M57 31C56 23 65 20 70 26" ${L(c, w * 0.9)}/><circle cx="71" cy="26" r="2" fill="${c}"/>
      ${wash(c, "M60 43L49 70H71Z", 0.2)}<path d="M60 43L49 70H71Z" ${L(c, w)}/><path d="M60 50L56 66M60 50L64 66" ${L(c, w * 0.6)} opacity=".7"/>
      <path d="M68 50L84 30" ${L(c, w)}/><circle cx="86" cy="27" r="5" ${L(c, w)}/>
      <path d="M52 52L44 58M68 56L74 66" ${L(c, w * 0.8)}/>${sparkle(84, 8, 8, c)}`;
  },
  "maj-18": (c, id, w) =>
    `<mask id="dm-m-${id}"><rect width="100" height="100" fill="#fff"/><circle cx="64" cy="30" r="26" fill="#000"/></mask>
     <clipPath id="dm-c-${id}"><circle cx="46" cy="38" r="30"/></clipPath>
     <circle cx="46" cy="38" r="30" fill="${c}" opacity=".2" mask="url(#dm-m-${id})"/>
     <circle cx="46" cy="38" r="30" ${L(c, w)} mask="url(#dm-m-${id})"/>
     <circle cx="64" cy="30" r="26" ${L(c, w)} clip-path="url(#dm-c-${id})"/>
     <path d="M24 48C27 40 30 34 36 28M30 56C34 50 38 44 44 40" ${L(c, w * 0.6)} opacity=".65"/>
     ${sparkle(82, 14, 6, c)}${sparkle(90, 40, 4, c)}
     <path d="M8 92V64H13V58H18V64H23V58H28V64H33V92" ${L(c, w)}/><path d="M67 92V64H72V58H77V64H82V58H87V64H92V92" ${L(c, w)}/>
     <path d="M16 74V80M20.5 74V80M75 74V80M79.5 74V80" ${L(c, w * 0.7)}/>
     <path d="M48 92C44 84 55 80 50 73C47 69 53 67 51 62" ${L(c, w * 0.9)} stroke-dasharray="1.5 4.5"/>
     <path d="M4 97H96" ${L(c, w * 0.6)} opacity=".5"/>`,
};
const FALLBACK_MAJOR = (c, id, w) =>
  `<circle cx="50" cy="50" r="32" ${L(c, w)}/><circle cx="50" cy="50" r="25" ${L(c, w * 0.6)} stroke-dasharray="1.5 4" opacity=".7"/>${wash(c, "M50 20L56 44L80 50L56 56L50 80L44 56L20 50L44 44Z", 0.2)}<path d="M50 20L56 44L80 50L56 56L50 80L44 56L20 50L44 44Z" ${L(c, w)}/>`;

export function cardArt(card, { reversed = false, label = true } = {}) {
  const photo = getImageUrl(card.id);
  if (photo) {
    const b = reversed && label ? `<span class="rev-badge">NGƯỢC</span>` : "";
    return `<div class="card-art has-photo${reversed ? " is-reversed" : ""}"><img src="${photo}" alt="${esc(card.ten)}" decoding="async"/>${b}</div>`;
  }
  const key = card.loai === "major" ? "major" : card.bo;
  const rnd = seeded(card.id);
  const stars = Array.from({ length: 7 }, () => {
    const x = 18 + rnd() * 164;
    const y = 16 + rnd() * 268;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.6 + rnd() * 1.1).toFixed(1)}" fill="#fff" opacity="${(0.25 + rnd() * 0.45).toFixed(2)}"/>`;
  }).join("");

  const numText = card.loai === "major" ? ROMAN[Number(card.so)] : RANK[card.so] || String(card.so);
  let body;
  if (card.loai === "major") {
    const arch = "M30 258V130C30 84 62 56 100 56C138 56 170 84 170 130V258Z";
    body = `<ellipse cx="100" cy="158" rx="84" ry="98" fill="url(#dm-glow)"/><path d="${arch}" fill="rgba(255,255,255,.04)" stroke="rgba(230,195,122,.55)" stroke-width="1.2"/><path d="M36 252V130C36 88 66 62 100 62C134 62 164 88 164 130V252Z" fill="none" stroke="rgba(230,195,122,.28)" stroke-width=".8"/>` +
      placed((MAJOR[card.id] || FALLBACK_MAJOR)(GOLD, card.id, 1.7), 100, 160, 1.3) +
      `<path d="M70 274H92M108 274H130" stroke="rgba(230,195,122,.6)" stroke-width="1" stroke-linecap="round"/>${sparkle(100, 274, 5, "rgba(230,195,122,.85)")}`;
  } else if (card.so <= 10) {
    const s = card.so === 1 ? 1.35 : card.so >= 9 ? 0.4 : 0.46;
    body = PIPS[card.so].map(([x, y]) => placed(SUIT[key](CREAM, 2.1 / s), x, y, s)).join("");
  } else {
    body = COURT[card.so](CREAM) + placed(SUIT[key](CREAM, 2.1 / 0.95), 100, 196, 0.95);
  }

  const aria = esc(card.ten);
  const badge = reversed && label ? `<span class="rev-badge">NGƯỢC</span>` : "";
  return `<div class="card-art${reversed ? " is-reversed" : ""}"><svg viewBox="0 0 200 300" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="300" rx="22" fill="url(#dm-g-${key})"/>${stars}
    <rect width="200" height="300" rx="22" filter="url(#dm-grain)" opacity=".22"/>
    <rect x="8" y="8" width="184" height="284" rx="16" fill="none" stroke="rgba(255,255,255,.24)"/>
    ${[[22, 22], [178, 22], [22, 278], [178, 278]].map(([x, y]) => sparkle(x, y, 4.5, "rgba(230,195,122,.7)")).join("")}
    <text class="art-num" x="100" y="34" text-anchor="middle">${esc(numText)}</text>${body}</svg>${badge}</div>`;
}
