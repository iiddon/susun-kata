/* Susun Kata service worker: network-first, cadangan offline */
const CACHE = 'susunkata-v4';
const CORE = ['./', 'index.html', 'app.js', 'words.js', 'themes.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'no-store' })))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  const isPage = req.mode === 'navigate' || (same && /\.html?$|\/$/.test(url.pathname));
  e.respondWith(
    fetch(isPage ? new Request(req, { cache: 'no-store' }) : same ? new Request(req, { cache: 'no-cache' }) : req).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(isPage ? 'index.html' : req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(isPage ? 'index.html' : req).then((r) => r || caches.match(req)))
  );
});
