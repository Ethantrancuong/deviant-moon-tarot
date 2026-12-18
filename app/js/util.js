export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/mot-la";
  const [path, qs = ""] = raw.split("?");
  return {
    parts: path.split("/").filter(Boolean),
    query: Object.fromEntries(new URLSearchParams(qs)),
  };
}

export function go(path, query) {
  const qs = query ? "?" + new URLSearchParams(query) : "";
  location.hash = "#" + path + qs;
}

export const norm = (s) =>
  (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
