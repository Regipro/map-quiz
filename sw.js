// ---- Minimal SW: no caching, instant activate ----
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (evt) => evt.waitUntil(self.clients.claim()));

// Allow the page to tell this SW to activate immediately after an update
self.addEventListener('message', (evt) => {
  if (evt.data && evt.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// Pass-through fetch (no caching). If you later want offline, see Option B.
self.addEventListener('fetch', () => { /* no-op */ });
