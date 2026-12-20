import { head } from "../ui/layout.js";
import { cardArt } from "../ui/card-art.js";
import { groupName } from "../data.js";
import { esc, go } from "../util.js";
import { store } from "../store.js";
import { imageCount } from "../ui/card-images.js";

// Tab Check: user đối chiếu mô tả hình với ảnh lá bài, đánh dấu Đồng ý hoặc Mô tả lại.
// Kết quả chỉ lưu trong máy; nút "Sao chép kết quả" để dán gửi cho Claude sửa hàng loạt.
const LABEL = { ok: "Đồng ý", redo: "Mô tả lại" };
const getAll = () => store.get("check2", {});
function setMark(id, patch) {
  const all = getAll();
  const cur = all[id] || {};
  const next = { ...cur, ...patch };
  if (!next.s && !next.n) delete all[id];
  else all[id] = next;
  store.set("check2", all);
}

export function renderCheck(root, ctx) {
  const id = ctx.parts[1];
  if (id && ctx.data.byId[id]) return renderOne(root, ctx, id);
  return renderList(root, ctx);
}

function summaryText(cards) {
  const all = getAll();
  const by = (s) => cards.filter((c) => all[c.id]?.s === s);
  const ok = by("ok");
  const redo = by("redo");
  const todo = cards.filter((c) => !all[c.id]?.s);
  const line = (c) => `${c.id} ${c.ten}`;
  return [
    `CHECK MÔ TẢ HÌNH – Deviant Moon (${ok.length + redo.length}/${cards.length} đã xét)`,
    "",
    `ĐỒNG Ý (${ok.length}): ${ok.map((c) => c.id).join(", ") || "không có"}`,
    "",
    `MÔ TẢ LẠI (${redo.length}):`,
    ...(redo.length ? redo.map((c) => `- ${line(c)}${all[c.id]?.n ? `: ${all[c.id].n}` : ""}`) : ["- không có"]),
    "",
    `CHƯA XÉT (${todo.length}): ${todo.map((c) => c.id).join(", ") || "không có"}`,
    ...cards.filter((c) => all[c.id]?.s === "ok" && all[c.id]?.n).map((c) => `Ghi chú ${c.id}: ${all[c.id].n}`),
  ].join("\n");
}

function renderList(root, { data }) {
  const cards = data.cards;
  const all = getAll();
  const filter = store.get("checkFilter", "all");
  const count = (s) => cards.filter((c) => (s === "todo" ? !all[c.id]?.s : all[c.id]?.s === s)).length;
  const pass = (c) => filter === "all" || (filter === "todo" ? !all[c.id]?.s : all[c.id]?.s === filter);
  const next = cards.find((c) => !all[c.id]?.s);
  const noImg = imageCount() === 0;
  const chips = [["all", "Tất cả", cards.length], ["todo", "Chưa", count("todo")], ["ok", "Đồng ý", count("ok")], ["redo", "Làm lại", count("redo")]];
  root.innerHTML = `${head("Tab 5 · Check", "Đối chiếu mô tả với ảnh", "Mở từng lá, so mô tả với ảnh rồi bấm Đồng ý hoặc Mô tả lại. Xong thì sao chép kết quả gửi cho Claude.")}
    ${noImg ? `<div class="banner">Chưa có ảnh lá bài. Vào tab Thư viện, bấm “Nạp ảnh từ file” trước khi check.</div>` : ""}
    <div class="panel check-sum"><span class="label">Tiến độ</span>
      <p class="check-big">${count("ok") + count("redo")}<span>/${cards.length} lá đã xét</span></p>
      <div class="check-bar"><i style="width:${((count("ok") + count("redo")) / cards.length) * 100}%"></i></div>
      <div class="row">
        ${next ? `<a class="btn" href="#/check/${next.id}">${count("ok") + count("redo") ? "Tiếp tục" : "Bắt đầu"}</a>` : ""}
        <button class="btn-ghost" id="ck-copy" type="button">Sao chép</button>
      </div>
      <p class="note" id="ck-msg" role="status"></p>
    </div>
    <div class="seg" role="group" aria-label="Lọc">${chips.map(([k, t, n]) => `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${t} ${n}</button>`).join("")}</div>
    <div class="check-grid">${cards.filter(pass).map((c) => `<a class="ck-tile" href="#/check/${c.id}" data-s="${all[c.id]?.s || ""}">${cardArt(c)}<span class="ck-name">${esc(c.ten)}</span><span class="ck-mark">${LABEL[all[c.id]?.s] || ""}</span></a>`).join("")}</div>`;
  root.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { store.set("checkFilter", b.dataset.f); renderList(root, { data }); }));
  const msg = root.querySelector("#ck-msg");
  root.querySelector("#ck-copy").addEventListener("click", async () => {
    const text = summaryText(cards);
    try {
      await navigator.clipboard.writeText(text);
      msg.textContent = "Đã sao chép. Dán vào khung chat với Claude.";
    } catch {
      msg.innerHTML = `Không tự sao chép được. Giữ và chọn đoạn dưới để sao chép:<textarea class="ck-note" readonly rows="8">${esc(text)}</textarea>`;
      msg.querySelector("textarea").select();
    }
  });
}

function renderOne(root, { data }, id) {
  const cards = data.cards;
  const i = cards.findIndex((c) => c.id === id);
  const card = cards[i];
  const prev = cards[i - 1];
  const nxt = cards[i + 1];
  const m = getAll()[id] || {};
  root.innerHTML = `
    <a class="back" href="#/check">← Danh sách check</a>
    <p class="label center">Lá ${i + 1}/${cards.length} · ${esc(groupName(card))}</p>
    <h1 class="title center">${esc(card.ten)}</h1>
    <div class="hero">${cardArt(card)}</div>
    <div class="panel"><span class="label">Mô tả đang dùng</span>
      <p class="lead">${esc(card.moTaHinh.tongQuan)}</p>
      <ul class="ck-list">${card.moTaHinh.chiTiet.map((d) => `<li><span class="chip">${esc(d.id)}</span> ${esc(d.noiDung)}</li>`).join("")}</ul>
    </div>
    <div class="check-choice" role="group" aria-label="Kết quả check">
      <button type="button" class="ck-btn ok" data-s="ok" aria-pressed="${m.s === "ok"}">✓ Đồng ý</button>
      <button type="button" class="ck-btn redo" data-s="redo" aria-pressed="${m.s === "redo"}">✎ Mô tả lại</button>
    </div>
    <label class="label" for="ck-note">Ghi chú (không bắt buộc)</label>
    <textarea id="ck-note" class="ck-note" rows="3" placeholder="Vd: lá này có thêm con mèo đen dưới chân">${esc(m.n || "")}</textarea>
    <div class="ck-nav">
      ${prev ? `<a class="btn-ghost" href="#/check/${prev.id}">← Lá trước</a>` : "<span></span>"}
      ${nxt ? `<a class="btn" href="#/check/${nxt.id}">Lá tiếp theo →</a>` : `<a class="btn" href="#/check">Về danh sách</a>`}
    </div>`;
  root.querySelectorAll(".ck-btn").forEach((b) =>
    b.addEventListener("click", () => {
      const cur = getAll()[id]?.s;
      setMark(id, { s: cur === b.dataset.s ? undefined : b.dataset.s });
      renderOne(root, { data }, id);
    }));
  root.querySelector("#ck-note").addEventListener("input", (e) => setMark(id, { n: e.target.value.trim() || undefined }));
}
