const staticCacheName = "static-site-v1";
const dynamicCacheName = "dynamic-site-v1";

const ASSETS = [
  "/",
  "/index.html",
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
  //   event.respondWith(cacheFirst(event.request));

  event.respondWith(
    caches.match(event.request).then((cacheRes) => {
      return (
        cacheRes ||
        fetch(event.request).then((response) => {
          return caches.open(dynamicCacheName).then((cache) => {
            cache.put(event.request.url, response.clone());
            return response;
          });
        })
      );
    })
  );
});

// async function cacheFirst(request) {
//   const cached = await caches.match(request);
//   console.log("###: cached", cached);

//   try {
//     const response = await fetch(request);
//     // console.log("###: response", response);
//     return cached ?? response;
//   } catch (e) {
//     console.log("###: ---> e", e);
//     return networkFirst(request);
//   }
// }

// async function networkFirst(request) {
//   const cache = await caches.open(dynamicCacheName);
//   try {
//     const response = await fetch(request);
//     await caches.put(request, response.clone());
//     return response;
//   } catch (e) {
//     console.log("###: e", e);
//     const cached = await cache.match(request);
//     console.log("###: cached", cached);
//     return await caches.match("/pages/offline.html");
//   }
// }
