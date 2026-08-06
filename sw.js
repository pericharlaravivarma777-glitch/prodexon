const CACHE = 'prodexon-v1';
const ASSETS = ['./', './index.html', './styles.css', './script.js', './site.webmanifest', './assets/favicon.svg', './assets/icon-192.svg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))));
