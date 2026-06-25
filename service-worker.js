const CACHE_NAME = "taller-esperanza-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/admin.html",
  "/buscar.html",
  "/logo.jpeg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});