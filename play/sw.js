// The game left the website on 29 December 2026 and now lives only in the iPhone and Android apps.
// Browsers and home-screen icons that still have the old offline copy of /play/ fetch this file when
// they next go online: it deletes the cached game, unregisters itself and reloads open pages, which
// then show /play/index.html ("Family Quiz is now an app").
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('fq-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: 'window' });
    pages.forEach((c) => c.navigate(c.url));
  })());
});
