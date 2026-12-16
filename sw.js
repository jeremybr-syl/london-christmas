const CACHE = 'london-noel-2026-public-v10';
const PRECACHE = ["./", "./index.html", "./theme.js?v=7", "./style.css?v=7", "./data.js?v=7", "./food.js?v=7", "./stories.js?v=7", "./cinema.js?v=7", "./personal.js?v=7", "./app.js?v=7", "./pwa.js?v=7", "./manifest.webmanifest", "./assets/apple-touch-icon.png", "./assets/day-19.png", "./assets/day-20.png", "./assets/day-21.png", "./assets/day-22.png", "./assets/day-23.png", "./assets/day-24.png", "./assets/day-25.png", "./assets/day-26.png", "./assets/day-27.png", "./assets/day-28.png", "./assets/guide.pdf", "./assets/hero.png", "./assets/london-cover-v4.webp", "./assets/london-days-v4.webp", "./assets/dm-sans-regular.ttf", "./assets/dm-sans-bold.ttf", "./assets/space-grotesk-bold.ttf", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/icon-maskable-512.png", "./assets/map.png"];
const scoped = path => new URL(path, self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('london-noel-2026-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match(scoped('./index.html')).then(r => r || Response.error())));
    return;
  }
  // Serve bundled resources from the exact versioned cache. External reservations and navigation remain online.
  if (PRECACHE.some(p => scoped(p) === request.url)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(r => r || fetch(request)));
  }
});
