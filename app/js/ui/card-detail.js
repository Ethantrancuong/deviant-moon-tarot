import { esc } from "../util.js";

const SIDE = { xuoi: "xuôi", nguoc: "ngược" };

function source(y) {
  if (y.loai === "truyen_thong" || !y.dua_tren?.length) return `<span class="src"><span class="chip chip-dim">Ý truyền thống</span></span>`;
  return `<span class="src"><span class="chip chip-dim">Dựa trên</span>${y.dua_tren.map((id) => `<span class="chip">${esc(id)}</span>`).join("")}</span>`;
}

function reading(card, key, open) {
  const r = card[key];
  const kw = card.tuKhoa?.[key] || [];
  return `<details class="panel fold"${open ? " open" : ""}>
    <summary><span class="label">Diễn giải ${SIDE[key]}</span><span class="fold-sub">${esc(r.tomTat)}</span></summary>
    <ul class="reading-list">${r.y.map((y) => `<li>${esc(y.noiDung)}${source(y)}</li>`).join("")}</ul>
    ${kw.length ? `<div class="keywords">${kw.map((k) => `<span class="chip chip-dim">${esc(k)}</span>`).join("")}</div>` : ""}
  </details>`;
}

// chieu: "xuoi" | "nguoc" | null (xem cả hai, như ở Thư viện); theme: chủ đề đã chọn hoặc null
export function cardDetailHTML(card, { chieu = null, theme = null, lens = null } = {}) {
  const order = chieu === "nguoc" ? ["nguoc", "xuoi"] : ["xuoi", "nguoc"];
  const thap = card.mau ? "" : card.doTinCay === "thap"
    ? `<p class="banner">Mô tả hình của lá này lấy từ nguồn ngoài, chưa đối chiếu với ảnh gốc. Độ tin cậy: thấp.</p>`
    : card.doTinCay === "trung"
      ? `<p class="banner">Mô tả hình viết từ ảnh lá Deviant Moon, chưa được kiểm lại kỹ. Độ tin cậy: trung bình.</p>`
      : "";
  const mau = card.mau
    ? `<p class="banner">Đây là nội dung mẫu để thử khung. Mô tả và diễn giải thật của lá này được viết ở Phase 2.</p>`
    : "";
  const themeBlock = theme
    ? `<section class="panel"><span class="label">Góc nhìn: ${esc(theme.ten)}</span>
        ${lens ? `<p class="lead" style="margin:6px 0 0">${esc(lens[chieu || "xuoi"])}</p>` : `<p class="note">Góc nhìn theo chủ đề của lá này sẽ có khi nội dung được viết xong.</p>`}
        ${theme.ghiChu ? `<p class="warn">${esc(theme.ghiChu)}</p>` : ""}</section>`
    : "";
  return `${mau}${thap}
    <section class="panel"><span class="label">Mô tả hình</span>
      <p class="lead" style="margin:0 0 12px">${esc(card.moTaHinh.tongQuan)}</p>
      <ul class="detail-list">${card.moTaHinh.chiTiet.map((d) => `<li><span class="chip">${esc(d.id)}</span>${esc(d.noiDung)}</li>`).join("")}</ul>
    </section>
    ${order.map((k, i) => reading(card, k, chieu ? i === 0 : true)).join("")}
    ${themeBlock}`;
}
