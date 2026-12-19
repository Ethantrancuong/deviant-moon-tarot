import { head } from "../ui/layout.js";
import { mountPicker } from "../ui/picker.js";
import { cardArt } from "../ui/card-art.js";
import { cardDetailHTML } from "../ui/card-detail.js";
import { store } from "../store.js";
import { groupName } from "../data.js";
import { esc, go } from "../util.js";

export function renderOneCard(root, ctx) {
  if (ctx.parts[1] === "ket-qua") return renderResult(root, ctx);
  const { data } = ctx;
  const state = {
    chuDe: data.themes.some((t) => t.id === store.get("chuDe")) ? store.get("chuDe") : null,
    la: null,
    chieu: store.get("chieu", "xuoi") === "nguoc" ? "nguoc" : "xuoi",
  };

  root.innerHTML = `
    ${head("Tab 1 · Một lá", "Đọc một lá bài", "Chọn chủ đề, chọn lá, rồi xác nhận để xem mô tả hình và diễn giải.")}
    <section class="step"><h2 class="step-title"><span class="step-no">1</span>Chủ đề</h2>
      <div class="pills" id="themes" role="group" aria-label="Chủ đề">${data.themes.map((t) =>
        `<button type="button" class="pill" data-id="${esc(t.id)}" aria-pressed="${t.id === state.chuDe}">${esc(t.ten)}</button>`).join("")}</div></section>
    <section class="step"><h2 class="step-title"><span class="step-no">2</span>Lá bài</h2><div id="picker"></div></section>
    <section class="step"><h2 class="step-title"><span class="step-no">3</span>Chiều của lá</h2>
      <div class="seg" id="chieu" role="group" aria-label="Chiều của lá">
        <button type="button" data-c="xuoi" aria-pressed="${state.chieu === "xuoi"}">Xuôi</button>
        <button type="button" data-c="nguoc" aria-pressed="${state.chieu === "nguoc"}">Ngược</button></div></section>
    <div class="cta-bar"><p class="cta-hint" id="hint"></p><button type="button" class="btn" id="ok" disabled>Xác nhận</button></div>`;

  const ok = root.querySelector("#ok");
  const hint = root.querySelector("#hint");

  function updateCta() {
    const ready = Boolean(state.chuDe && state.la);
    ok.disabled = !ready;
    hint.textContent = ready ? "" : !state.chuDe ? "Chọn một chủ đề để tiếp tục" : "Chọn một lá bài để tiếp tục";
  }

  root.querySelector("#themes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-id]");
    if (!b) return;
    state.chuDe = b.dataset.id;
    store.set("chuDe", state.chuDe);
    root.querySelectorAll("#themes .pill").forEach((p) => p.setAttribute("aria-pressed", String(p === b)));
    updateCta();
  });
  root.querySelector("#chieu").addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]");
    if (!b) return;
    state.chieu = b.dataset.c;
    store.set("chieu", state.chieu);
    root.querySelectorAll("#chieu button").forEach((p) => p.setAttribute("aria-pressed", String(p === b)));
  });
  ok.addEventListener("click", () => go("/mot-la/ket-qua", { chuDe: state.chuDe, la: state.la, chieu: state.chieu }));

  mountPicker(root.querySelector("#picker"), data.cards, {
    total: data.total,
    onPick: (id) => {
      state.la = id;
      updateCta();
    },
  });
  updateCta();
}

function renderResult(root, { data, query }) {
  const card = data.byId[query.la];
  const theme = data.themes.find((t) => t.id === query.chuDe);
  const chieu = query.chieu === "nguoc" ? "nguoc" : "xuoi";
  if (!card || !theme) {
    go("/mot-la");
    return;
  }
  root.innerHTML = `
    <a class="back" href="#/mot-la">← Chọn lại</a>
    <div class="hero">${cardArt(card, { reversed: chieu === "nguoc" })}</div>
    <p class="label center">${esc(groupName(card))} · ${chieu === "nguoc" ? "ngược" : "xuôi"}</p>
    <h1 class="title center">${esc(card.ten)}</h1>
    <p class="center" style="margin-top:10px"><span class="chip">${esc(theme.ten)}</span></p>
    ${cardDetailHTML(card, { chieu, theme, lens: card.loai === "major" ? data.lensMajor?.[card.id]?.[theme.id] : data.lensSuits?.[card.bo]?.[theme.id] })}`;
}
