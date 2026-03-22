const CACHE_VERSION = 'number-link-cache-v3';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './main.js',
    './drawLine.js',
    './checkWin.js',
    './manifest.json',
    './service-worker.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then((cache) => {
            return cache.addAll(ASSETS);
        }).catch(error => {
            console.error('Caching failed:', error);
        })
    );
    // Force activate immediately without waiting for old clients to close
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    // Delete all old caches
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_VERSION)
                    .map(name => caches.delete(name))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        }).catch(error => {
            console.error('Fetching failed:', error);
        })
    );
});
