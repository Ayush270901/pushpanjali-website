// Runs after `next build`: writes out/sw.js with every built file cached for offline use.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
// .woff is only a fallback for very old browsers; .txt files are Next.js prefetch data.
const files = walk("out").filter((f) => !/(sw\.js|\.map|\.txt|\.woff)$/.test(f));
const urls = files.map((f) => "/" + relative("out", f).split(sep).join("/")).map((u) => (u === "/index.html" ? "/" : u));
const hash = createHash("sha1");
files.forEach((f) => hash.update(readFileSync(f)));

writeFileSync(
  "out/sw.js",
  `const CACHE = "pushpanjali-${hash.digest("hex").slice(0, 10)}";
const FILES = ${JSON.stringify(urls)};
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: network first so updates show up. Everything else: cache first.
  e.respondWith(
    req.mode === "navigate"
      ? fetch(req).catch(() => caches.match("/"))
      : caches.match(req).then((hit) => hit || fetch(req))
  );
});
`
);
console.log(`sw.js caches ${urls.length} files`);
