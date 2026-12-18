import { norm } from "./util.js";

const CARD_FILES = ["major", "wands", "cups", "swords", "pentacles"];
let cache;

async function getJSON(url, fallback) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.json() : fallback;
  } catch {
    return fallback;
  }
}

export async function loadData() {
  if (cache) return cache;
  const [themes, ...lists] = await Promise.all([
    getJSON("data/themes.json", []),
    ...CARD_FILES.map((f) => getJSON(`data/cards/${f}.json`, [])),
  ]);
  const cards = lists.flat();
  cache = { themes, cards, byId: Object.fromEntries(cards.map((c) => [c.id, c])), total: 78 };
  return cache;
}

export const FILTERS = [
  { id: "all", ten: "Tất cả" },
  { id: "major", ten: "Ẩn chính" },
  { id: "wands", ten: "Gậy" },
  { id: "cups", ten: "Cốc" },
  { id: "swords", ten: "Kiếm" },
  { id: "pentacles", ten: "Tiền" },
];

export function filterCards(cards, filter, query) {
  const q = norm(query);
  return cards.filter((c) => {
    const okFilter = filter === "all" || (filter === "major" ? c.loai === "major" : c.bo === filter);
    return okFilter && (!q || norm(`${c.ten.vi} ${c.ten.en}`).includes(q));
  });
}
