import { cardArt } from "./card-art.js";
import { FILTERS, filterCards } from "../data.js";
import { esc } from "../util.js";

// Bộ chọn lá: lọc theo bộ, tìm theo tên, lưới thẻ. Dùng chung cho tab Một lá và Thư viện.
export function mountPicker(root, cards, { total = 78, selectedId = null, onPick } = {}) {
  let filter = "all";
  let query = "";
  let selected = selectedId;

  root.innerHTML = `
    <div class="pills" role="group" aria-label="Lọc theo bộ">${FILTERS.map((f) =>
      `<button type="button" class="pill pill-sm" data-f="${f.id}" aria-pressed="${f.id === "all"}">${f.ten}</button>`).join("")}</div>
    <label class="search"><span class="sr-only">Tìm lá bài theo tên</span>
      <input type="search" placeholder="Gõ tên lá, ví dụ: Cốc, Mặt Trăng" autocomplete="off" enterkeyhint="search"></label>
    <p class="count" aria-live="polite"></p>
    <div class="grid" role="list"></div>`;

  const grid = root.querySelector(".grid");
  const count = root.querySelector(".count");
  const input = root.querySelector("input");

  function draw() {
    const list = filterCards(cards, filter, query);
    const partial = cards.length < total ? ` · bản thử khung mới có ${cards.length}/${total} lá` : "";
    count.textContent = `${list.length} lá${partial}`;
    grid.innerHTML = list.length
      ? list.map((c) => `<button type="button" class="tile" role="listitem" data-id="${esc(c.id)}" aria-pressed="${c.id === selected}">
          ${cardArt(c)}<span class="tile-name">${esc(c.ten.vi)}</span><span class="tile-en">${esc(c.ten.en)}</span></button>`).join("")
      : `<p class="empty">Không thấy lá nào khớp.</p>`;
  }

  root.addEventListener("click", (e) => {
    const f = e.target.closest("[data-f]");
    if (f) {
      filter = f.dataset.f;
      root.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(b === f)));
      draw();
      return;
    }
    const t = e.target.closest(".tile");
    if (t) {
      selected = t.dataset.id;
      grid.querySelectorAll(".tile").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      onPick?.(selected);
    }
  });
  input.addEventListener("input", () => {
    query = input.value;
    draw();
  });
  draw();
}
