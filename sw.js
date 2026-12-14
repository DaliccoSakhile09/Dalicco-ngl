const CACHE = "dalicco-qa-latest";
const FILES = ["./", "./index.html", "./manifest.json", "./icon.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => k !== CACHE ? caches.delete(k) : null))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  // Try internet FIRST, so you always get LATEST code. Only use cache if offline.
  e.respondWith(
    fetch(e.request).then((res) => {
      return res;
    }).catch(() => {
      return caches.match(e.request).then((cached) => {
        return cached || caches.match("./index.html");
      });
    })
  );
});
