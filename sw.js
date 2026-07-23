const CACHE_NAME = 'thomas-cant-stop-v11';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

// Install Service Worker and cache assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate Service Worker and clean old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Network-First strategy (Crucial for development updates, falls back to cache offline)
self.addEventListener('fetch', (e) => {
  // Only intercept requests for standard HTTP/HTTPS or relative paths
  if (e.request.url.startsWith('http') || e.request.url.startsWith('https')) {
    e.respondWith(
      fetch(e.request)
        .then((networkResponse) => {
          // Cache the updated version if it is a successful asset fetch
          if (networkResponse && networkResponse.status === 200 && e.request.method === 'GET') {
            const responseCopy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(e.request, responseCopy);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Offline: Serve from cache
          return caches.match(e.request);
        })
    );
  }
});
