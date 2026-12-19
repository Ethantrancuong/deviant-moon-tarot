import { head } from "../ui/layout.js";
import { mountPicker } from "../ui/picker.js";
import { cardArt } from "../ui/card-art.js";
import { cardDetailHTML } from "../ui/card-detail.js";
import { groupName } from "../data.js";
import { esc, go } from "../util.js";
import { importPack, clearImages, imageCount } from "../ui/card-images.js";

export function renderLibrary(root, ctx) {
  const id = ctx.parts[1];
  if (id) return renderDetail(root, ctx, id);
  root.innerHTML = `${head("Tab 4 · Thư viện", "Thư viện 78 lá", "Duyệt từng lá để tự học: mô tả hình, diễn giải xuôi và ngược.")}<div id="img-panel" class="panel img-panel"></div><div id="picker"></div>`;
  mountImagePanel(root.querySelector("#img-panel"), () => renderLibrary(root, ctx));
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

function mountImagePanel(box, refresh) {
  const n = imageCount();
  box.innerHTML = `<span class="label">Ảnh lá bài (tùy chọn)</span>
    <p class="note">${n ? `Đã nạp ${n}/78 ảnh trên thiết bị này.` : "Chưa nạp ảnh, app đang dùng hình vẽ minh họa."} Ảnh chỉ lưu trong máy bạn, không đưa lên mạng.</p>
    <div class="row"><button class="btn" id="img-pick" type="button">Nạp ảnh từ file</button>${n ? `<button class="btn-ghost" id="img-clear" type="button">Xóa ảnh đã nạp</button>` : ""}</div>
    <input id="img-file" type="file" accept=".json,application/json" hidden /><p class="note" id="img-msg" role="status"></p>`;
  const msg = box.querySelector("#img-msg");
  const input = box.querySelector("#img-file");
  box.querySelector("#img-pick").addEventListener("click", () => input.click());
  input.addEventListener("change", async () => {
    if (!input.files[0]) return;
    msg.textContent = "Đang nạp ảnh…";
    try {
      const k = await importPack(input.files[0]);
      msg.textContent = `Đã nạp ${k} ảnh.`;
      refresh();
    } catch (e) {
      msg.textContent = "Không nạp được: " + e.message;
    }
  });
  box.querySelector("#img-clear")?.addEventListener("click", async () => {
    await clearImages();
    refresh();
  });
}
