// Guarda la web para que funcione sin conexión. Primero intenta la red; si no hay, usa la copia.
// Importante: lo que va detrás de ? en la dirección puede ser un mensaje compartido desde el móvil.
// Nunca se manda al servidor ni se guarda en la copia.
const CACHE = 'esuntimo-v10';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
// Esto también se guarda para usarlo sin conexión. Si algo no se puede descargar, la web se instala igual.
const EXTRA = ['./en/', './fotos.js', './dni.js', './listas/dominios.json', './listas/ia.json', './listas/timos-nuevos.txt', './lector/jsqr.js', './aviso-amazon.webp', './aviso-nube.webp', './aviso-amazon-en.webp', './aviso-nube-en.webp', './aviso-correos-en.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => Promise.all(EXTRA.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Mensaje compartido desde el móvil. Se atiende aquí mismo y se pasa a la página detrás de #,
  // que es la parte de la dirección que los navegadores nunca envían al servidor.
  if (req.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/compartir')) {
    e.respondWith(req.formData().then(f => {
      const t = ['title', 'text', 'url'].map(k => f.get(k)).filter(x => typeof x === 'string' && x).join('\n').slice(0, 20000);
      return Response.redirect(new URL('./', self.registration.scope).href + '#m=' + encodeURIComponent(t), 303);
    }).catch(() => Response.redirect(self.registration.scope, 303)));
    return;
  }
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Si la dirección lleva algo detrás de ? o de #, se pide y se guarda la misma página sin ello
  const clean = url.search || url.hash || req.url.includes('#') ? url.origin + url.pathname : req;
  // Al abrir una página se pregunta siempre si hay una versión más nueva, sin esperar a que caduque la copia del navegador
  const pagina = req.mode === 'navigate';
  e.respondWith(
    (pagina ? fetch(url.origin + url.pathname, {cache: 'no-cache'}) : fetch(clean)).then(res => {
      if (pagina && res.redirected) return Response.redirect(res.url, 302);
      if (res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(clean, copy)));
      }
      return res;
    }).catch(() => caches.match(clean, {ignoreSearch: true}).then(r => r || (pagina ? caches.match('./') : Response.error())))
  );
});
