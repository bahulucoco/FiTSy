/* =====================================================================
   sw.js — Service Worker FiTSy PWA
   Tukar nombor VERSI setiap kali fail di GitHub dikemas kini supaya
   semua peranti memuat turun versi terbaharu.
   ===================================================================== */
var VERSI = 'fitsy-v9.1';
var ASET = [
  './',
  './index.html',
  './config.js',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(VERSI).then(function(c) { return c.addAll(ASET); }).then(function() { return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(kunci) {
      return Promise.all(kunci.filter(function(k) { return k !== VERSI; }).map(function(k) { return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  var req = e.request;
  var url = new URL(req.url);
  /* Hanya fail statik di laman ini. Data FiTSy (Apps Script), fon & video terus ke rangkaian. */
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.endsWith('.mp4')) return;

  var halaman = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('config.js') || url.pathname.endsWith('/');
  if (halaman) {
    /* Rangkaian dahulu (tanpa cache pelayar) supaya versi terkini sentiasa diterima; simpanan jika luar talian */
    e.respondWith(
      fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then(function(res) {
        var salin = res.clone();
        caches.open(VERSI).then(function(c) { c.put(req, salin); });
        return res;
      }).catch(function() {
        return caches.match(req).then(function(r) { return r || caches.match('./index.html'); });
      })
    );
    return;
  }
  /* Ikon & aset lain: simpanan dahulu */
  e.respondWith(caches.match(req).then(function(r) {
    return r || fetch(req).then(function(res) {
      var salin = res.clone();
      caches.open(VERSI).then(function(c) { c.put(req, salin); });
      return res;
    });
  }));
});
