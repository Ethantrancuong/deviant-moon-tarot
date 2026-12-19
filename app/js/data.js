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
  const [themes, lensMajor, lensSuits, ...lists] = await Promise.all([
    getJSON("data/themes.json", []),
    getJSON("data/lenses/major.json", {}),
    getJSON("data/lenses/suits.json", {}),
    ...CARD_FILES.map((f) => getJSON(`data/cards/${f}.json`, [])),
  ]);
  const cards = lists.flat();
  cache = { themes, lensMajor, lensSuits, cards, byId: Object.fromEntries(cards.map((c) => [c.id, c])), total: 78 };
  return cache;
}

export const FILTERS = [
  { id: "all", ten: "Tất cả" },
  { id: "major", ten: "Major Arcana" },
  { id: "wands", ten: "Wands" },
  { id: "cups", ten: "Cups" },
  { id: "swords", ten: "Swords" },
  { id: "pentacles", ten: "Pentacles" },
];

const GROUP = { major: "Major Arcana", wands: "Wands", cups: "Cups", swords: "Swords", pentacles: "Pentacles" };
export const groupName = (c) => (c.loai === "major" ? GROUP.major : GROUP[c.bo]);

export function filterCards(cards, filter, query) {
  const q = norm(query);
  return cards.filter((c) => {
    const okFilter = filter === "all" || (filter === "major" ? c.loai === "major" : c.bo === filter);
    return okFilter && (!q || norm(c.ten).includes(q));
  });
}
