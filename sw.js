const inventory=["README.md", "artwork-1.js", "artwork-2.js", "artwork-3.js", "artwork-4.js", "artwork-5.js", "artwork-6.js", "artwork-7.js", "atlas-stories.css", "atlas-stories.js", "b90.webp", "brand.svg", "featured.js", "font-licenses.txt", "gallery.js", "icon192.png", "icon512.png", "index.html", "manifest.webmanifest", "portraits.js", "spotlight.js"], revision='d505cf17015eb94';
// Cache only files belonging to this static deployment. Never store external traffic.
const scopeURL = self.registration.scope;
const prefix = "multiverse-" + scopeURL + "-";
const cacheName = prefix + revision;
const files = new Set(inventory.map((f) => new URL(f, scopeURL).href));
const saved = new URL("offline.complete", scopeURL).href;
self.addEventListener("install", (event) =>
  event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
async function cacheAll(port) {
  const db = await caches.open(cacheName);
  let cursor = 0,
    count = 0;
  const all = Array.from(files);
  async function run() {
    while (cursor < all.length) {
      const url = all[cursor++],
        resp = await fetch(url, { cache: "reload", redirect: "error" });
      if (!resp.ok) throw Error("offline download failed");
      await db.put(url, resp);
      count++;
      if (count % 4 === 0)
        port.postMessage({
          status: "Downloaded " + count + " of " + all.length + " files",
        });
    }
  }
  try {
    await Promise.all(Array.from({ length: 4 }, run));
    await db.put(saved, new Response("ready"));
    await Promise.all(
      (await caches.keys())
        .filter((k) => k.startsWith(prefix) && k !== cacheName)
        .map((k) => caches.delete(k)),
    );
    port.postMessage({ done: true });
  } catch {
    port.postMessage({ done: false });
  }
}
self.addEventListener("message", (event) => {
  if (event.data === "saveAtlas" && event.ports[0])
    event.waitUntil(cacheAll(event.ports[0]));
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  url.search = "";
  url.hash = "";
  if (url.href === scopeURL) url.pathname += "index.html";
  if (!files.has(url.href)) return;
  event.respondWith(
    (async () => {
      try {
        return await fetch(req);
      } catch (err) {
        const cached = await caches.match(url.href, { cacheName });
        if (cached) return cached;
        const previous = (await caches.keys()).filter(
          (k) => k.startsWith(prefix) && k !== cacheName,
        );
        for (const k of previous) {
          const page = await caches.match(url.href, { cacheName: k });
          if (page) return page;
        }
        throw err;
      }
    })(),
  );
});
