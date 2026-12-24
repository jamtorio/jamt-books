// Keeps the app itself on the device so it opens without a connection.
const NAME = 'bookshelf-10';
const FILES = ['./', 'index.html', 'zxing.js', 'instrument.woff2', 'oswald.woff2', 'baskerville.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('bookshelf-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // The page is always stored and fetched without its ?q= part, so what you search for stays on the device.
  const req = e.request.mode === 'navigate' && new URL(e.request.url).pathname.endsWith('/') ? new URL('./', location).href : e.request;
  e.respondWith(caches.open(NAME).then(async c => {
    const old = await c.match(req, { ignoreSearch: true });
    const fresh = fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(req, r.clone()); return r; });
    if (old) { e.waitUntil(fresh.catch(() => {})); return old; }
    return fresh;
  }));
});
