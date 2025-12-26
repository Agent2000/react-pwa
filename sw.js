const staticCacheName = "static-site";

const ASSETS = [
  "/",
  "/index.html",
  "/css/style.css",
  "/css/materialize.min.css",
  "/js/app.js",
  "/js/materialize.min.js",
  "/js/ui.js",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "/manifest.json",
];

// install event
self.addEventListener("install", async (event) => {
  const cache = await caches.open(staticCacheName);
  await cache.addAll(ASSETS);
});

// activate event
self.addEventListener("activate", (event) => {
  console.log("=== Service Worker has been activated");
});

// fetch event
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cacheRes) => {
      return cacheRes || fetch(event.request);
    })
  );
});
