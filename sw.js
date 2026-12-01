/* Service worker: la app abre sin internet después de la primera visita.
   Páginas: primero la red, y si no hay, lo guardado. Lo demás: lo guardado primero. */
const V = 'apostofres-v1';
const SHELL = ['./', 'Los-12-Apostofres.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const isPage = r.mode === 'navigate' || u.pathname.endsWith('.html');
  if (isPage) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('Los-12-Apostofres.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok && (u.origin === location.origin || u.hostname.endsWith('gstatic.com') || u.hostname.endsWith('googleapis.com'))) {
      const cp = res.clone(); caches.open(V).then(c => c.put(r, cp));
    }
    return res;
  }).catch(() => m)));
});
