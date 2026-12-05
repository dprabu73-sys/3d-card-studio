const CACHE = 'card-studio-v3';
const ASSETS = [
  './',
  './index.html',
  './viewer.html',
  './css/studio.css',
  './css/viewer.css',
  './engine/three.min.js',
  './engine/themes.js',
  './engine/audio.js',
  './engine/scene3d.js',
  './engine/viewer.js',
  './js/studio.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('workers.dev')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
