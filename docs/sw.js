/* v2.20 offline cache — relative paths only, safe for a GitHub Pages subpath */
const CACHE = "iman-mutam-v2.20";
const ASSETS = ["./","./index.html","./version.json","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./sw.js"];

function isNetworkFirst(url) {
  try {
    const last = new URL(url, self.location.href).pathname.split('/').pop();
    return last === 'index.html' || last === 'version.json' || last === '' || last === 'version';
  } catch { return false; }
}

async function fromCache(request) {
  const hit = await caches.match(request, { ignoreSearch: true });
  if (hit) return hit;
  return caches.match('./index.html', { ignoreSearch: true });
}

async function networkFirst(request) {
  try {
    const res = await fetch(request);
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
    return res;
  } catch (err) {
    const hit = await fromCache(request);
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(request) {
  const hit = await caches.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
    return res;
  } catch (err) {
    const fallback = await caches.match('./index.html', { ignoreSearch: true });
    if (fallback) return fallback;
    throw err;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  event.respondWith((isNetworkFirst(req.url) || req.mode === 'navigate') ? networkFirst(req) : cacheFirst(req));
});
