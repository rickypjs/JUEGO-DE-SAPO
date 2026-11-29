// Guarda el juego en el dispositivo para que funcione sin internet.
// La página principal se pide siempre primero a internet (así se ven las versiones nuevas)
// y solo si no hay conexión se usa la copia guardada.
const V = 'sapo-v3';
const SHELL = ['./', 'index.html', 'three.min.js', 'peerjs.min.js', 'fonts.css', 'fonts/Nunito.woff2', 'fonts/AlfaSlabOne-400.woff2',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const isPage = r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('/index.html') || u.pathname.endsWith('.webmanifest');
  if (isPage) {
    // primero internet; si falla, la copia guardada
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(r.mode === 'navigate' ? 'index.html' : r, copy)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || caches.match('index.html'))));
    return;
  }
  // archivos que no cambian (motor 3D, fuentes, iconos): primero la copia guardada
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); }
    return res;
  })));
});
