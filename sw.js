const inventory=["README.md", "app.js", "art.js", "assets/anton-OFL.txt", "assets/anton.woff2", "assets/b0.js", "assets/b1.js", "assets/b118.webp", "assets/b2.js", "assets/b3.js", "assets/b4.js", "assets/b47.webp", "assets/b5.js", "assets/b54.webp", "assets/b65.webp", "assets/b90.webp", "assets/barlow-condensed-OFL.txt", "assets/barlow-condensed7.woff2", "assets/bdoom.webp", "assets/brand.svg", "assets/cosmos.webp", "assets/e0.js", "assets/e1.js", "assets/earth.webp", "assets/f0.js", "assets/g0.js", "assets/g1.js", "assets/h0.js", "assets/h1.js", "assets/h2.js", "assets/icon.webp", "assets/icon192.png", "assets/icon512.png", "assets/inter-OFL.txt", "assets/inter4.woff2", "assets/inter7.woff2", "assets/l118.webp", "assets/l47.webp", "assets/l54.webp", "assets/l65.webp", "assets/l90.webp", "assets/ldoom.webp", "assets/manrope-OFL.txt", "assets/manrope.woff2", "assets/p0.js", "assets/p1.js", "assets/p1.webp", "assets/p10.js", "assets/p11.js", "assets/p118.webp", "assets/p12.js", "assets/p127.webp", "assets/p13.js", "assets/p145.webp", "assets/p149.webp", "assets/p18.webp", "assets/p2.js", "assets/p3.js", "assets/p38.webp", "assets/p4.js", "assets/p44.webp", "assets/p47.webp", "assets/p5.js", "assets/p51.webp", "assets/p54.webp", "assets/p6.js", "assets/p65.webp", "assets/p68.webp", "assets/p7.js", "assets/p7.webp", "assets/p79.webp", "assets/p8.js", "assets/p8.webp", "assets/p9.js", "assets/portal.webp", "assets/studios.svg", "assets/t118.webp", "assets/t47.webp", "assets/t54.webp", "assets/t65.webp", "assets/t90.webp", "assets/triptych.webp", "atlas.css", "briefing.js", "cinema.css", "credits.txt", "data.js", "design.js", "extras.js", "guide.js", "index.html", "learn.js", "manifest.webmanifest", "media.js", "personal.js", "style.css"], revision='57c8891025af25';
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
