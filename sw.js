// Service Worker per uso offline
// Cache tutti i file dell'app + Tesseract.js dopo il primo utilizzo

const CACHE_NAME = "ipc-guide-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];

// INSTALL: pre-cache dei file principali
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn("Cache parziale:", err);
      });
    })
  );
  self.skipWaiting();
});

// ACTIVATE: pulizia cache vecchie
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// FETCH: stale-while-revalidate per asset locali, cache-first per Tesseract
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isTesseract = url.hostname.includes("jsdelivr.net") || url.hostname.includes("tessdata");

  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return response;
        })
        .catch(() => cached);

      // Tesseract: usa cache se presente (pesante, no network)
      if (isTesseract && cached) return cached;
      return cached || fetchPromise;
    })
  );
});
