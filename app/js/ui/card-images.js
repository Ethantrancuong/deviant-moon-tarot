// Ảnh lá bài do user tự nạp. Chỉ lưu trong IndexedDB của thiết bị này, không nằm trong repo hay bản deploy.
const DB = "dm-card-images";
const STORE = "images";
const ID_RE = /^(maj|cups|wands|swords|pentacles)-\d\d$/;
const urls = new Map();

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const done = (tx) => new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = tx.onabort = () => rej(tx.error); });

function setUrl(id, blob) {
  if (urls.has(id)) URL.revokeObjectURL(urls.get(id));
  urls.set(id, URL.createObjectURL(blob));
}

export const getImageUrl = (id) => urls.get(id) || null;
export const imageCount = () => urls.size;

export async function loadStoredImages() {
  try {
    const db = await open();
    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const keys = await new Promise((r) => { const q = store.getAllKeys(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
    const vals = await new Promise((r) => { const q = store.getAll(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
    keys.forEach((k, i) => setUrl(k, vals[i]));
    db.close();
  } catch {
    /* IndexedDB không dùng được: app vẫn chạy với hình vẽ SVG */
  }
}

export async function importPack(file) {
  const pack = JSON.parse(await file.text());
  if (!pack || typeof pack.images !== "object") throw new Error("File không đúng định dạng gói ảnh.");
  const entries = Object.entries(pack.images).filter(([id, d]) => ID_RE.test(id) && typeof d === "string" && d.startsWith("data:image/jpeg;base64,"));
  if (!entries.length) throw new Error("Không tìm thấy ảnh hợp lệ trong file.");
  const blobs = await Promise.all(entries.map(async ([id, d]) => [id, await (await fetch(d)).blob()]));
  const db = await open();
  const tx = db.transaction(STORE, "readwrite");
  blobs.forEach(([id, b]) => tx.objectStore(STORE).put(b, id));
  await done(tx);
  db.close();
  blobs.forEach(([id, b]) => setUrl(id, b));
  return blobs.length;
}

export async function clearImages() {
  const db = await open();
  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).clear();
  await done(tx);
  db.close();
  urls.forEach((u) => URL.revokeObjectURL(u));
  urls.clear();
}
