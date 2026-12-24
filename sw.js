/* Sripa Foods v3 Service Worker — Offline Shell & Menu Caching */
const CACHE = "sripa-v3-cache-1";
const ASSETS = [
  "/",
  "/index.html",
  "/defaults.js",
  "/manifest.json",
  "/favicon.png",
  "/images/hero-assorted-sweets.jpg",
  "/images/konda-kavum.jpg",
  "/images/mun-kavum.jpg",
  "/images/athirasa.jpg",
  "/images/weli-thalapa.jpg",
  "/images/helapa.jpg",
  "/images/mung-guli.jpg",
  "/images/aggala.jpg",
  "/images/kokis.jpg",
  "/images/butter-cake.jpg",
  "/images/cupcake.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("/index.html")))
  );
});
