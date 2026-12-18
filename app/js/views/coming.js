import { head } from "../ui/layout.js";
import { cardArt } from "../ui/card-art.js";
import { esc } from "../util.js";

function steps(list) {
  return `<ol class="steps-list">${list.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
}

export function renderSpread(root, { data }) {
  const preview = data.cards.slice(0, 3).map((c) => cardArt(c)).join("");
  root.innerHTML = `
    ${head("Tab 2 · Trải bài", "Đọc cả một trải bài", "Dùng cho trải 3 đến 10 lá: xem từng lá theo vị trí và cái nhìn chung của cả trải.")}
    <div class="preview-row" aria-hidden="true">${preview}</div>
    <section class="panel"><span class="label">Cách dùng</span>
      ${steps(["Chọn chủ đề và số lá (3–10).", "Nhập từng lá theo vị trí, chọn xuôi hay ngược.", "Xem từng lá và cái nhìn chung: số ẩn chính, bộ chiếm đa số, tỉ lệ xuôi/ngược."])}
      <p class="soon"><span class="chip">Có ở Phase 4</span></p></section>`;
}

export function renderQA(root) {
  root.innerHTML = `
    ${head("Tab 3 · Hỏi–Đáp", "Hỏi một câu cụ thể", "Dành cho những câu không biết xếp vào chủ đề nào: chọn kiểu câu hỏi, chọn 1–3 lá, nhận câu trả lời.")}
    <section class="panel"><span class="label">Cách dùng</span>
      ${steps(["Chọn kiểu câu hỏi.", "Chọn 1–3 lá.", "Đọc câu trả lời theo đúng kiểu câu hỏi, dẫn lại chi tiết hình làm căn cứ."])}</section>
    <section class="panel"><span class="label">Ví dụ kiểu câu hỏi</span>
      <div class="pills" style="margin-top:4px"><span class="chip chip-dim">Có hay không</span><span class="chip chip-dim">Nên hay không nên</span><span class="chip chip-dim">Khi nào</span><span class="chip chip-dim">Người kia nghĩ gì</span><span class="chip chip-dim">Điều đang cản trở</span></div>
      <p class="note" style="margin-top:12px">Danh sách chính thức được chốt cùng bạn ở task 4.2.1.</p>
      <p class="soon"><span class="chip">Có ở Phase 4</span></p></section>`;
}
