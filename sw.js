/* 현관문만 폰에 두어 인터넷이 없어도 열리게 한다. 앱과 기록은 여기서 다루지 않는다. */
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open('door').then(function (c) { return c.add('./'); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async function () {
    var c = await caches.open('door');
    try { var r = await fetch(e.request); if (r.ok) await c.put('./', r.clone()); return r; }
    catch (x) { return (await c.match('./')) || Response.error(); }
  })());
});
