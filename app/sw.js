// Service worker: cache toàn bộ app khi cài, trả từ cache trước (chạy offline).
// Hai hằng số bên dưới được ghi lại bởi tools/gen-precache.mjs, không sửa tay.
/* PRECACHE:START */
const VERSION = "7761782381";
const PRECACHE = [
  "./",
  "css/fonts.css",
  "css/styles.css",
  "data/cards/cups.json",
  "data/cards/major.json",
  "data/cards/pentacles.json",
  "data/cards/swords.json",
  "data/cards/wands.json",
  "data/lenses/major.json",
  "data/lenses/suits.json",
  "data/themes.json",
  "fonts/be-vietnam-pro-latin-400-normal.woff2",
  "fonts/be-vietnam-pro-latin-600-normal.woff2",
  "fonts/be-vietnam-pro-vietnamese-400-normal.woff2",
  "fonts/be-vietnam-pro-vietnamese-600-normal.woff2",
  "fonts/fraunces-latin-wght-normal.woff2",
  "fonts/fraunces-vietnamese-wght-normal.woff2",
  "fonts/jetbrains-mono-latin-400-normal.woff2",
  "fonts/jetbrains-mono-latin-500-normal.woff2",
  "fonts/jetbrains-mono-vietnamese-400-normal.woff2",
  "fonts/jetbrains-mono-vietnamese-500-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/icon-maskable.svg",
  "icons/icon.svg",
  "index.html",
  "js/data.js",
  "js/main.js",
  "js/store.js",
  "js/ui/card-art.js",
  "js/ui/card-detail.js",
  "js/ui/card-images.js",
  "js/ui/layout.js",
  "js/ui/picker.js",
  "js/ui/tabbar.js",
  "js/util.js",
  "js/views/about.js",
  "js/views/check.js",
  "js/views/coming.js",
  "js/views/library.js",
  "js/views/one-card.js",
  "manifest.webmanifest"
];
/* PRECACHE:END */

const CACHE_PREFIX = "dm-";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_PREFIX + VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_PREFIX + VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_PREFIX + VERSION).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => (req.mode === "navigate" ? caches.match("./") : Response.error()))
    )
  );
});
