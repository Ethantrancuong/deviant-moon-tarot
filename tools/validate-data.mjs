// Kiểm tra dữ liệu theo docs/data-schema.md. Chạy: node tools/validate-data.mjs
import { readFileSync } from "node:fs";
const R = (p) => JSON.parse(readFileSync(new URL(`../app/data/${p}`, import.meta.url), "utf8"));
const errs = [];
const err = (m) => errs.push(m);
const files = ["major", "wands", "cups", "swords", "pentacles"];
const cards = files.flatMap((f) => R(`cards/${f}.json`));
const themes = R("themes.json");
const themeIds = themes.map((t) => t.id);
const wc = (s) => s.trim().split(/\s+/).length;
const BAD = /\.\.\.|TODO|lorem/i;

if (cards.length !== 78) err(`Cần 78 lá, đang có ${cards.length}`);
const ids = new Set();
for (const c of cards) {
  if (ids.has(c.id)) err(`Trùng id ${c.id}`);
  ids.add(c.id);
  for (const k of ["id", "ten", "loai", "so", "tuKhoa", "moTaHinh", "xuoi", "nguoc", "doTinCay"])
    if (c[k] === undefined) err(`${c.id}: thiếu ${k}`);
  if (c.mau) err(`${c.id}: còn cờ mau`);
  if (typeof c.ten !== "string" || /[àáảãạăâđêôơưệộ]/i.test(c.ten)) err(`${c.id}: tên lá phải là tiếng Anh`);
  for (const d of ["xuoi", "nguoc"]) if (wc((c.tuKhoa?.[d] || []).join(" ")) < 1 || (c.tuKhoa[d] || []).some((w) => wc(w) > 5)) err(`${c.id}: tuKhoa.${d} sai`);
  const hs = c.moTaHinh?.chiTiet || [];
  if (hs.length < 3 || hs.length > 6) err(`${c.id}: chiTiet ${hs.length} mục`);
  const hid = new Set(hs.map((h) => h.id));
  for (const d of ["xuoi", "nguoc"]) {
    const y = c[d]?.y || [];
    if (y.length < 2 || y.length > 4) err(`${c.id}.${d}: ${y.length} ý`);
    for (const i of y) {
      if (wc(i.noiDung) > 30) err(`${c.id}.${d}: ý dài hơn 30 từ`);
      if (BAD.test(i.noiDung)) err(`${c.id}.${d}: chứa ký tự/nhãn lạ`);
      if (i.loai === "tu_hinh" && !i.dua_tren?.length) err(`${c.id}.${d}: ý tu_hinh thiếu dua_tren`);
      for (const r of i.dua_tren || []) if (!hid.has(r)) err(`${c.id}.${d}: dua_tren ${r} không tồn tại`);
    }
  }
}
const majors = cards.filter((c) => c.loai === "major");
const lensM = R("lenses/major.json");
const lensS = R("lenses/suits.json");
for (const c of majors) for (const t of themeIds) for (const d of ["xuoi", "nguoc"]) {
  const v = lensM[c.id]?.[t]?.[d];
  if (!v) err(`lens major thiếu ${c.id}/${t}/${d}`);
  else if (wc(v) > 30 || BAD.test(v)) err(`lens major ${c.id}/${t}/${d} không hợp lệ`);
}
for (const s of ["wands", "cups", "swords", "pentacles"]) for (const t of themeIds) for (const d of ["xuoi", "nguoc"]) {
  const v = lensS[s]?.[t]?.[d];
  if (!v) err(`lens suit thiếu ${s}/${t}/${d}`);
  else if (wc(v) > 30 || BAD.test(v)) err(`lens suit ${s}/${t}/${d} không hợp lệ`);
}
for (const t of ["suc-khoe"]) for (const c of majors) for (const d of ["xuoi", "nguoc"]) if (!/không thay lời bác sĩ/.test(lensM[c.id]?.[t]?.[d] || "") && d === "xuoi") err(`lens suc-khoe ${c.id} thiếu disclaimer`);
const counts = { major: 22, wands: 14, cups: 14, swords: 14, pentacles: 14 };
for (const [k, n] of Object.entries(counts)) {
  const got = cards.filter((c) => (k === "major" ? c.loai === "major" : c.bo === k)).length;
  if (got !== n) err(`${k}: cần ${n}, có ${got}`);
}
if (errs.length) { console.error(errs.join("\n")); console.error(`\n${errs.length} lỗi`); process.exit(1); }
console.log(`OK: ${cards.length} lá, ${themeIds.length} chủ đề, lens đầy đủ.`);
