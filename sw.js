// Service Worker: speichert beim ersten Besuch alle Dateien, danach läuft der Trainer offline.
// VERSION ist ein Hash über alle ausgelieferten Dateien: nach Änderungen node scripts/version.mjs ausführen.
const VERSION = '4cded6f4be03';
const CACHE = `nuebelnet-trainer-${VERSION}`;
const DATEIEN = [
  './',
  './ablauf.js',
  './ansicht.js',
  './app.js',
  './bilder/apple-touch-icon.png',
  './bilder/schritt-1.svg',
  './bilder/schritt-2.svg',
  './bilder/schritt-3.svg',
  './bilder/schritt-4.svg',
  './bilder/schritt-5.svg',
  './bilder/schritt-6.svg',
  './bilder/schritt-7.svg',
  './bilder/symbol-192.png',
  './bilder/symbol-512.png',
  './bilder/symbol.svg',
  './index.html',
  './inhalt.js',
  './manifest.webmanifest',
  './stil.css',
  './umgebung.js',
];

self.addEventListener('install', (ereignis) => {
  ereignis.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (ereignis) => {
  ereignis.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen
        .filter((name) => name.startsWith('nuebelnet-trainer-') && name !== CACHE)
        .map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (ereignis) => {
  const anfrage = ereignis.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  ereignis.respondWith(
    caches.match(anfrage, { ignoreSearch: true }).then((treffer) => {
      if (treffer) return treffer;
      return fetch(anfrage).catch(() => {
        if (anfrage.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    }),
  );
});
