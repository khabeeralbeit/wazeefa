const CACHE = 'wazeefa-v1';
const SHELL = ['/', '/wazeefa/app/', '/app/app.js', '/assets/styles.css', '/wazeefa/manifest.webmanifest', '/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // بيانات المنصة بتيجي من الشبكة مباشرة
  // الأصول الثابتة: الكاش الأول
  if (url.pathname.startsWith('/wazeefa/assets/') || url.pathname.startsWith('/app/app.js') || url.pathname.startsWith('/wazeefa/icons/')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => hit)));
    return;
  }
  // الصفحات: الشبكة الأول، ولو مفيش نت نرجع النسخة المحفوظة
  e.respondWith(fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match(req).then((hit) => hit || caches.match('/wazeefa/app/'))));
});
