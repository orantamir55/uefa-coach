/**
 * PWA auto-update: versioned cache, network-first HTML/version file, skipWaiting + claim,
 * and a single guarded reload when a new worker takes control.
 * Used by app.js (registration), scripts/build-pwa.mjs (sw.js source), and tests.
 */
export const VERSION_PATH = './version.json';
export const RELOAD_FLAG = 'iman-mutam-sw-reloaded';

export function cacheNameFor(version) {
  return `iman-mutam-${String(version)}`;
}

export function precacheAssets() {
  return ['./', './index.html', './version.json', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './sw.js'];
}

export function isNetworkFirstUrl(url, base = 'http://pwa.local/') {
  let path;
  try { path = new URL(String(url?.url || url), base).pathname; } catch { return false; }
  const last = path.split('/').pop();
  return last === 'index.html' || last === 'version.json' || last === '' || last === 'version';
}

function requestUrl(request) {
  return typeof request === 'string' ? request : (request && request.url) || '';
}

function requestMode(request) {
  return (request && request.mode) || 'same-origin';
}

function requestMethod(request) {
  return (request && request.method) || 'GET';
}

/**
 * Install / activate / fetch against injected caches and fetch — the same policy as serviceWorkerSource().
 */
export function createServiceWorkerRuntime({ cacheName, assets = precacheAssets(), caches, fetchImpl, skipWaiting, claim }) {
  const match = async (req) => {
    if (typeof caches.match === 'function') {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
    }
    const keys = await caches.keys();
    const want = String(requestUrl(req)).split('?')[0];
    for (const key of keys) {
      const cache = await caches.open(key);
      if (typeof cache.match === 'function') {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
      }
      const bag = cache._bag;
      if (bag) {
        for (const [u, res] of bag) {
          if (String(u).split('?')[0] === want || String(u) === want) return res;
        }
      }
    }
    return undefined;
  };
  const put = async (req, res) => {
    const cache = await caches.open(cacheName);
    await cache.put(req, res);
  };
  const fallbackIndex = async () => match('./index.html') || match('/');

  return {
    cacheName,
    async install() {
      const cache = await caches.open(cacheName);
      await cache.addAll(assets);
      if (skipWaiting) await skipWaiting();
    },
    async activate() {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== cacheName).map((k) => caches.delete(k)));
      if (claim) await claim();
    },
    async handleFetch(request, { online = true } = {}) {
      if (requestMethod(request) !== 'GET') return null;
      const url = requestUrl(request);
      const networkFirst = isNetworkFirstUrl(url) || requestMode(request) === 'navigate';
      const tryNetwork = async () => {
        if (!online) throw new Error('offline');
        const res = await fetchImpl(request);
        try { await put(request, res); } catch { /* cache write is best-effort */ }
        return res;
      };
      if (networkFirst) {
        try { return await tryNetwork(); } catch {
          return (await match(request)) || (await fallbackIndex()) || null;
        }
      }
      const hit = await match(request);
      if (hit) return hit;
      try { return await tryNetwork(); } catch {
        return (await fallbackIndex()) || null;
      }
    },
  };
}

export function serviceWorkerSource(version) {
  const cache = cacheNameFor(version);
  const assets = precacheAssets();
  return `/* ${version} offline cache — relative paths only, safe for a GitHub Pages subpath */
const CACHE = ${JSON.stringify(cache)};
const ASSETS = ${JSON.stringify(assets)};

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
`;
}

/**
 * Register the service worker, check for updates on load and when the tab is visible,
 * and reload once when a new worker takes control (in-memory flag + sessionStorage).
 */
export async function attachPwaRegistration(env = globalThis) {
  const nav = env.navigator;
  const loc = env.location;
  if (!nav?.serviceWorker || (loc && loc.protocol === 'file:')) return { started: false };
  const storage = env.sessionStorage;
  const reload = env.reload || (() => loc.reload());

  let ignoreNext = false;
  if (storage && storage.getItem(RELOAD_FLAG) === '1') {
    storage.removeItem(RELOAD_FLAG);
    ignoreNext = true;
  }
  let reloading = false;
  const onControllerChange = () => {
    if (ignoreNext) { ignoreNext = false; return; }
    if (reloading) return;
    reloading = true;
    try { storage?.setItem(RELOAD_FLAG, '1'); } catch { /* private mode */ }
    reload();
  };
  nav.serviceWorker.addEventListener('controllerchange', onControllerChange);

  const registration = await nav.serviceWorker.register('./sw.js');
  const update = () => { try { return registration.update(); } catch { /* ignore */ } };
  try { await update(); } catch { /* offline */ }
  env.document?.addEventListener?.('visibilitychange', () => {
    if (env.document.visibilityState === 'visible') { try { update(); } catch { /* ignore */ } }
  });
  return { started: true, registration, onControllerChange, update };
}
