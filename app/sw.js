/* Xgo Exchange Demo App — service worker v4 (renamed from Garland Exchange, 11 Dec 2026).
   Fix for Joel seeing the OLD version: index.html is NEVER served
   from cache first. It is always fetched from the network, and only
   falls back to cache when offline. Icons/manifest are cache-first
   (they rarely change). Bumping the cache name to v4 forces every
   phone that had v1 cached to drop the old cache on next visit. */
const CACHE = 'xgo-exchange-app-v4';
const ASSETS = ['manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-512-maskable.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // never cache CoinGecko / other origins
  const isPage = url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('manifest.json');
  if (isPage) {
    // Network-first for the app itself: updates show immediately.
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html'))));
    return;
  }
  // Cache-first only for icons / other static assets.
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request)))
  );
});
