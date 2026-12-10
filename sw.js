// Network first: always fetch the newest page and icons (bypassing the browser cache),
// keep the last good copy for when the phone is offline. Only this site's own files;
// GitHub API and Data Dragon requests are left alone.
const CACHE = 'ranked-coach-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req, {cache: 'no-store'});
      if (res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
      return res;
    } catch (err) {
      const hit = await caches.match(req, {ignoreSearch: true});
      if (hit) return hit;
      throw err;
    }
  })());
});
