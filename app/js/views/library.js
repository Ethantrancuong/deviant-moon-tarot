import { head } from "../ui/layout.js";
import { mountPicker } from "../ui/picker.js";
import { cardArt } from "../ui/card-art.js";
import { cardDetailHTML } from "../ui/card-detail.js";
import { groupName } from "../data.js";
import { esc, go } from "../util.js";

export function renderLibrary(root, ctx) {
  const id = ctx.parts[1];
  if (id) return renderDetail(root, ctx, id);
  root.innerHTML = `${head("Tab 4 · Thư viện", "Thư viện 78 lá", "Duyệt từng lá để tự học: mô tả hình, diễn giải xuôi và ngược.")}<div id="picker"></div>`;
  mountPicker(root.querySelector("#picker"), ctx.data.cards, {
    total: ctx.data.total,
    onPick: (cardId) => go("/thu-vien/" + cardId),
  });
}

function renderDetail(root, { data }, id) {
  const card = data.byId[id];
  if (!card) {
    go("/thu-vien");
    return;
  }
  root.innerHTML = `
    <a class="back" href="#/thu-vien">← Thư viện</a>
    <div class="hero">${cardArt(card)}</div>
    <p class="label center">${esc(groupName(card))}</p>
    <h1 class="title center">${esc(card.ten)}</h1>
    ${cardDetailHTML(card)}`;
}
