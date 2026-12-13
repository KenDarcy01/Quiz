// Retires the offline worker from before the app moved to /play/ (December 2026).
// Browsers that still have the old worker for the whole site fetch this file, which clears the old
// caches and unregisters itself. The app's own worker is /play/sw.js, scoped to /play/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('fq-shell-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
  })());
});
