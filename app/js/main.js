import { loadData } from "./data.js";
import { parseHash } from "./util.js";
import { renderTabbar } from "./ui/tabbar.js";
import { injectDefs } from "./ui/card-art.js";
import { loadStoredImages } from "./ui/card-images.js";
import { renderOneCard } from "./views/one-card.js";
import { renderLibrary } from "./views/library.js";
import { renderSpread, renderQA } from "./views/coming.js";
import { renderAbout } from "./views/about.js";
import { renderCheck } from "./views/check.js";

const ROUTES = {
  "mot-la": renderOneCard,
  "trai-bai": renderSpread,
  "hoi-dap": renderQA,
  "thu-vien": renderLibrary,
  check: renderCheck,
  "gioi-thieu": renderAbout,
};
const view = document.getElementById("view");
const tabbar = document.getElementById("tabbar");

function drawStars() {
  const box = document.getElementById("stars");
  for (let i = 0; i < 38; i++) {
    const s = document.createElement("i");
    const size = 1 + Math.random() * 1.8;
    s.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;opacity:${(0.15 + Math.random() * 0.5).toFixed(2)}`;
    box.appendChild(s);
  }
}

const imagesReady = loadStoredImages();

async function route() {
  const { parts, query } = parseHash();
  if (!(parts[0] in ROUTES)) {
    location.replace("#/mot-la");
    return;
  }
  const data = await loadData();
  await imagesReady;
  renderTabbar(tabbar, parts[0]);
  view.innerHTML = "";
  ROUTES[parts[0]](view, { data, parts, query });
  window.scrollTo(0, 0);
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  setTimeout(() => (t.hidden = true), 6000);
}

function registerSW() {
  if (!("serviceWorker" in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController) toast("Đã có bản mới. Mở lại app để dùng bản mới nhất.");
  });
}

injectDefs();
drawStars();
window.addEventListener("hashchange", route);
route();
registerSW();
