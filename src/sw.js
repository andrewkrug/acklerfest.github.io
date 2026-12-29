const CACHE_NAME = 'acklerfest-v4';
const ASSETS = [
  '/',
  '/css/style.css',
  '/js/countdown.js',
  '/js/ux.js',
  '/assets/hero-image.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Only handle same-origin GET requests. cache.put() rejects for POSTs
  // and for non-http(s) URLs (e.g. chrome-extension://), which surfaced
  // as unhandled promise rejections in the console.
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Cache only successful responses: error pages (404/500) would
        // otherwise be served from cache on later offline visits.
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(event.request, clone))
            .catch(() => {}); // Quota/over-size failures must not reject unhandled.
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
