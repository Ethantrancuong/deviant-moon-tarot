import { esc } from "../util.js";

const INFO_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`;

// Đầu mỗi màn hình: nhãn mono, nút giới thiệu, tiêu đề serif, dòng dẫn
export function head(label, title, lead) {
  return `<header class="head">
    <div class="head-row"><p class="label">${esc(label)}</p>
      <a class="icon-btn" href="#/gioi-thieu" aria-label="Giới thiệu và bản quyền">${INFO_ICON}</a></div>
    <h1 class="title">${esc(title)}</h1>
    ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
  </header>`;
}
