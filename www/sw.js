const CACHE_NAME = "softhour-v33";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/hero.jpg",
  "./assets/tier_399.jpg",
  "./assets/tier_499.jpg",
  "./assets/tier_699.jpg",
  "./assets/items/c-almond.jpg",
  "./assets/items/c-cookie.jpg",
  "./assets/items/c-dark.jpg",
  "./assets/items/c-praline.jpg",
  "./assets/items/r-bottle.jpg",
  "./assets/items/r-pads.jpg",
  "./assets/items/r-patch1.jpg",
  "./assets/items/r-patch2.jpg",
  "./assets/items/s-biscuit.jpg",
  "./assets/items/s-chilli.jpg",
  "./assets/items/s-chips.jpg",
  "./assets/items/s-mix.jpg",
  "./assets/items/t-cham.jpg",
  "./assets/items/t-ginger.jpg",
  "./assets/items/t-tin.jpg",
  "./assets/items/z-scrunchie.jpg",
  "./assets/items/z-socks.jpg",
  "./assets/items/z-sprig.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/favicon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    event.respondWith(fetch(event.request).catch(() => new Response("", { status: 408 })));
    return;
  }
  const isHtml = event.request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  if (isHtml) {
    // Network-first for HTML so users always get the latest working build immediately
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((c) => c || caches.match("./")))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (!res || res.status !== 200 || res.type !== "basic") return res;
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      });
    })
  );
});
