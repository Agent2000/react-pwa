const staticCacheName = "static-site-v1";
const dynamicCacheName = "dynamic-site-v1";

const ASSETS = [
  "/",
  "/index.html",
  "/pages/home.html",
  "/css/style.css",
  "/css/materialize.min.css",
  "/js/app.js",
  "/js/materialize.min.js",
  "/js/ui.js",
  "/pages/offline.html",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "/manifest.json",
];

// install event
self.addEventListener("install", async (event) => {
  const cache = await caches.open(staticCacheName);
  await cache.addAll(ASSETS);
});

// activate event
self.addEventListener("activate", async (event) => {
  const cachesKeysArr = await caches.keys();
  await Promise.all(cachesKeysArr.filter((key) => key !== staticCacheName).map((key) => caches.delete(key)));
});

// fetch event
self.addEventListener("fetch", (event) => {
  event.respondWith(cacheWithNetwork(event.request));
});

async function cacheWithNetwork(request) {
  const cache = await caches.open(dynamicCacheName);
  const cached = await cache.match(request);

  try {
    const networkResponse = await fetch(request);
    await cache.put(request, networkResponse.clone());

    return networkResponse;
  } catch (e) {
    return cached || (await caches.match("/pages/offline.html"));
  }
}
