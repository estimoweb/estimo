// Guarda la web para que funcione sin conexión. Primero intenta la red; si no hay, usa la copia.
// Importante: lo que va detrás de ? en la dirección puede ser un mensaje compartido desde el móvil.
// Nunca se manda al servidor ni se guarda en la copia.
const CACHE = 'esuntimo-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Si la dirección lleva algo detrás de ?, se pide la misma página sin ello
  const clean = url.search ? url.origin + url.pathname : req;
  e.respondWith(
    fetch(clean).then(res => {
      if (res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(clean, copy)));
      }
      return res;
    }).catch(() => caches.match(clean, {ignoreSearch: true}).then(r => r || caches.match('./')))
  );
});
