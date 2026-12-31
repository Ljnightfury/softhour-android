const CACHE_NAME = "softhour-v41";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./offline.html",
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
  "./assets/items/real-bathsalt.jpg",
  "./assets/items/real-biscoff.jpg",
  "./assets/items/real-brownie.jpg",
  "./assets/items/real-candle.jpg",
  "./assets/items/real-chamomile-tin.jpg",
  "./assets/items/real-cheesecake.jpg",
  "./assets/items/real-coconut.jpg",
  "./assets/items/real-cola.jpg",
  "./assets/items/real-coldbrew.jpg",
  "./assets/items/real-croissant.jpg",
  "./assets/items/real-darkbar.jpg",
  "./assets/items/real-doritos.jpg",
  "./assets/items/real-eyemask.jpg",
  "./assets/items/real-eyepatch.jpg",
  "./assets/items/real-ferrero.jpg",
  "./assets/items/real-heatpatch.jpg",
  "./assets/items/real-hotbottle.jpg",
  "./assets/items/real-hydration.jpg",
  "./assets/items/real-icecream.jpg",
  "./assets/items/real-kitkat.jpg",
  "./assets/items/real-lays-blue.jpg",
  "./assets/items/real-lays-yellow.jpg",
  "./assets/items/real-maggi.jpg",
  "./assets/items/real-makhana.jpg",
  "./assets/items/real-nutella.jpg",
  "./assets/items/real-oreo.jpg",
  "./assets/items/real-pads-pink.jpg",
  "./assets/items/real-pads-teal.jpg",
  "./assets/items/real-pringles.jpg",
  "./assets/items/real-ramencup.jpg",
  "./assets/items/real-redsnack.jpg",
  "./assets/items/real-roses.jpg",
  "./assets/items/real-sheetmask.jpg",
  "./assets/items/real-silk.jpg",
  "./assets/items/real-teddy.jpg",
  "./assets/items/real-toblerone.jpg",
  "./assets/items/real-cornetto.jpg",
  "./assets/items/real-cupnoodle.jpg",
  "./assets/items/real-donut.jpg",
  "./assets/items/real-envelope.jpg",
  "./assets/items/real-handcream.jpg",
  "./assets/items/real-hotchoco.jpg",
  "./assets/items/real-lavender-sachet.jpg",
  "./assets/items/real-lipbalm.jpg",
  "./assets/items/real-muffin.jpg",
  "./assets/items/real-polaroid.jpg",
  "./assets/items/real-popcorn.jpg",
  "./assets/items/real-rollon.jpg",
  "./assets/items/real-scrunchie.jpg",
  "./assets/items/real-socks.jpg",
  "./assets/items/real-sunflower.jpg",
  "./assets/items/real-tampons.jpg",
  "./assets/items/real-waffle.jpg",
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
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(event.request, { cache: "no-store" }));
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
