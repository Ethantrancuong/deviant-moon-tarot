const TABS = [
  {
    id: "mot-la", ten: "Một lá",
    icon: `<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M12 9.5v5M9.5 12h5"/>`,
  },
  {
    id: "trai-bai", ten: "Trải bài",
    icon: `<rect x="3.5" y="6.5" width="7" height="12" rx="2" transform="rotate(-12 7 12.5)"/><rect x="8.5" y="4" width="7" height="14" rx="2"/><rect x="13.5" y="6.5" width="7" height="12" rx="2" transform="rotate(12 17 12.5)"/>`,
  },
  {
    id: "hoi-dap", ten: "Hỏi–Đáp",
    icon: `<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M10 9.5a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.5M12 15h.01"/>`,
  },
  {
    id: "thu-vien", ten: "Thư viện",
    icon: [6, 12, 18].flatMap((x) => [6, 12, 18].map((y) => `<circle cx="${x}" cy="${y}" r="1.7"/>`)).join(""),
  },
];

export function renderTabbar(root, activeId) {
  root.innerHTML = `<div class="bar">${TABS.map((t) =>
    `<a class="tab" href="#/${t.id}"${t.id === activeId ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg><span>${t.ten}</span></a>`
  ).join("")}</div>`;
}
