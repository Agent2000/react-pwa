const staticCacheName = "static-site";

const ASSETS = [
  "/",
  "/index.html",
  "/css/style.css",
  "/css/materialize.min.css",
  "/js/app.js",
  "/js/materialize.min.js",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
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
  console.log("=== fetch ", event.request.url);
});
