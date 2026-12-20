// GISELA Codex – Service Worker
// Immer zuerst aus dem Internet laden (damit jeder sofort die neueste Version hat).
// Nur wenn kein Internet da ist, wird die zuletzt geladene Kopie gezeigt.
// Die Familien-Sammlung und alles von fremden Seiten (KI, GitHub) wird NIE zwischengespeichert.
const CACHE = 'gisela-codex-v4.1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'logo/gisela-logo.svg', 'logo/icon-192.png', 'logo/icon-512.png', 'logo/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;          // KI, GitHub-API usw.: nicht anfassen
  if (url.pathname.endsWith('.json')) return;          // Familien-Sammlung: immer frisch
  if (req.cache === 'no-store') return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
      .then(hit => hit || Response.error()))
  );
});
