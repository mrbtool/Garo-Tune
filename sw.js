const CACHE_NAME = 'garotune-v1';

// We cache an empty array by default to let the dynamic API handle fetching
// But this fulfills the PWA criteria of having a working Service Worker!
self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
  // Pass-through strategy to ensure everything loads fresh or uses your LocalStorage caching.
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
