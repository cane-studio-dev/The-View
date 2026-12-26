// Service Worker: يخزّن ملفات التطبيق فقط (مش بيانات Firebase) علشان يفتح بسرعة وبدون نت.
const V = 'theview-v13', ASSETS = ['./', 'index.html', 'admin.html', 'base.css', 'store.css', 'admin.css', 'config.js', 'core.js', 'art.js', 'seed.js', 'data.js', 'store.js', 'admin.js', 'backend-demo.js', 'backend-firebase.js', 'icon.svg', 'qr.svg', 'manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
