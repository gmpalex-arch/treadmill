// Service worker: κρατάει όλα τα αρχεία της εφαρμογής στην cache ώστε να δουλεύει offline.
// Αύξησε το VERSION όταν αλλάζεις αρχεία, για να ανανεωθεί η cache.
const VERSION = 'v1.4.0';
const CACHE = 'treadmill-' + VERSION;
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './lib/chart.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  // cache: 'reload' = πάντα φρέσκα από το δίκτυο, όχι από την HTTP cache του browser
  // (το GitHub Pages στέλνει max-age=600, οπότε αλλιώς μπορεί να μπει στην cache η παλιά έκδοση).
  event.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('treadmill-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first με γρήγορο fallback στην cache: όταν υπάρχει σύνδεση παίρνεις πάντα την τελευταία
// έκδοση, όταν δεν υπάρχει (ή αργεί πάνω από 3") ανοίγει από την cache.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // cache: 'no-cache' = ρωτάει πάντα τον server αν άλλαξε το αρχείο (παρακάμπτει το max-age=600).
    // Οι σελίδες (navigate) δεν δέχονται init, γι' αυτό φτιάχνουμε νέο αίτημα από το URL.
    const netReq = req.mode === 'navigate'
      ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })
      : new Request(req, { cache: 'no-cache' });
    const network = fetch(netReq).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    });
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    try {
      const res = await Promise.race([network, timeout]);
      if (res) return res;
    } catch (_) { /* offline */ }
    const cached = await cache.match(req, { ignoreSearch: true }) ||
      (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
    if (cached) return cached;
    return network; // τίποτα στην cache: περίμενε το δίκτυο
  })());
});
