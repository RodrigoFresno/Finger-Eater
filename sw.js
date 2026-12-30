/* Finger Eater — cache versionado; suba a versao a cada publicacao */
var CACHE = 'finger-eater-v17';
var PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon-preto-512.png",
  "./assets/icon-preto-180.png",
  "./assets/icon-preto-167.png",
  "./assets/icon-preto-152.png",
  "./assets/icon-preto-120.png",
  "./assets/by-hudson-original-1.mp3",
  "./assets/by-hudson-original-3.mp3",
  "./assets/hudson-logo.svg",
  "./assets/mouth-frames.webp",
  "./assets/rugido-monstro-dente-v4.mp3",
  "./assets/titulo-finger-eater.webp"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      if (e.request.mode === 'navigate') return caches.match('./index.html');
    });
  }));
});
