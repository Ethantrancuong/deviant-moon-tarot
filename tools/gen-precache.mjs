// Sinh danh sách file cần cache và số phiên bản cho app/sw.js.
// Chạy: node tools/gen-precache.mjs  (mỗi lần trước khi phát hành)
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "app");
const swPath = join(root, "sw.js");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(root)
  .map((p) => relative(root, p).split("\\").join("/"))
  .filter((f) => f !== "sw.js" && !f.startsWith("."))
  .sort();

const hash = createHash("sha256");
for (const f of files) {
  hash.update(f);
  hash.update(readFileSync(join(root, f)));
}
const version = hash.digest("hex").slice(0, 10);

const block = `/* PRECACHE:START */\nconst VERSION = ${JSON.stringify(version)};\nconst PRECACHE = ${JSON.stringify(["./", ...files], null, 2)};\n/* PRECACHE:END */`;
const sw = readFileSync(swPath, "utf8").replace(/\/\* PRECACHE:START \*\/[\s\S]*?\/\* PRECACHE:END \*\//, block);
writeFileSync(swPath, sw);
console.log(`sw.js: phiên bản ${version}, ${files.length + 1} mục cache`);
