/* বিদ্যানিধি ERP — Service Worker (offline-first)
   বাম্প CACHE_NAME every release so old shells auto-purge. */
const CACHE_NAME = 'bidyanidhi-erp-v3.1.0-offline';
const CORE = [
  './',
  './index.html',
  './login.html',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  // Fully local vendor assets (no CDN required)
  './assets/vendor/tailwind.js',
  './assets/vendor/fontawesome.css',
  './assets/vendor/hind-siliguri.css',
  './assets/vendor/chart.min.js',
  './assets/vendor/html2pdf.bundle.min.js',
  './assets/vendor/xlsx.full.min.js',
  './assets/fonts/hind-400.ttf',
  './assets/fonts/hind-500.ttf',
  './assets/fonts/hind-600.ttf',
  './assets/fonts/hind-700.ttf',
  './assets/webfonts/fa-solid-900.woff2',
  './assets/webfonts/fa-regular-400.woff2',
  './assets/webfonts/fa-brands-400.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(CORE.map(u => cache.add(u).catch(err => console.warn('skip', u, err))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Strategy:
//  - Navigation requests: network-first, fallback to cached index.html (offline SPA)
//  - Everything else: stale-while-revalidate
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req).then(res => {
        if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
