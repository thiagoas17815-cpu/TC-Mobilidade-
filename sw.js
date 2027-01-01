const CACHE = 'tc-v3';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './manifest.json', './IMG-20261231-WA0196.png', './IMG-20261231-WA0197.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(chaves => Promise.all(chaves.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(resposta => {
    const copia = resposta.clone();
    caches.open(CACHE).then(c => c.put(e.request, copia));
    return resposta;
  }).catch(() => caches.match(e.request)));
});
