// Fonctionnement hors ligne : tout est enregistré à la première ouverture. Changer VERSION à chaque publication.
const VERSION = 'laroute-1';
const FICHIERS = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'fonts/overpass.woff2', 'icons/icone-180.png', 'icons/icone-192.png', 'icons/icone-512.png', 'js/app.js', 'js/engine.js', 'js/lecons.js', 'js/questions.js', 'js/scenes.js', 'js/signs.js', 'js/sources.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('laroute-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'maj') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => (await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
