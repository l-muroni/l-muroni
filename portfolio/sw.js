const CACHE = 'portfolio-v5';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll([
      './',
      './index.html',
      './styles.css',
      './manifest.json',
      './favicon.svg',
      './icons/icon-192.png',
      './icons/icon-512.png',
      // CV always available offline: picker, online pages and PDFs
      './cv/',
      './cv/index.html',
      './cv/picker.css',
      './cv/cv.css',
      './cv/it.html',
      './cv/en.html',
      './cv/luca-muroni-cv-it.pdf',
      './cv/luca-muroni-cv-en.pdf',
      './assets/luca-muroni-cv.jpg',
    ])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => {
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      }))
  );
});
