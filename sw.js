// Кэширует приложение, чтобы оно открывалось без интернета.
const C = 'traty-v18';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'apps-script.txt',
  'cat/avto.webp', 'cat/benzin.webp', 'cat/dohod.webp', 'cat/dolg.webp', 'cat/drugoe.webp', 'cat/eda.webp', 'cat/gigiena.webp', 'cat/invest.webp', 'cat/keshbek.webp', 'cat/kofe.webp', 'cat/koshka.webp', 'cat/kvartira.webp', 'cat/odezhda.webp', 'cat/parking.webp', 'cat/podarki.webp', 'cat/podpiski.webp', 'cat/podrabotka.webp', 'cat/poezdki.webp', 'cat/strizhka.webp', 'cat/stroy.webp', 'cat/zarplata.webp', 'fx/e0.webp', 'fx/e1.webp', 'fx/e2.webp', 'fx/e3.webp', 'fx/e4.webp', 'fx/e5.webp', 'fx/e6.webp', 'fx/e7.webp', 'fx/coins.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Только свои файлы: сначала сеть (чтобы обновления доходили), без сети — из кэша.
// Запросы к Google и Wikimedia идут мимо кэша.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.headers.has('range') || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      if (r.ok) caches.open(C).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
