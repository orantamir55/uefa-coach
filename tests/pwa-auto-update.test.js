/** Node test: old SW → new version changes the cache name, claims, reloads once; offline serves from cache. */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  cacheNameFor, precacheAssets, isNetworkFirstUrl, serviceWorkerSource,
  createServiceWorkerRuntime, attachPwaRegistration, RELOAD_FLAG,
} from '../js/pwa-auto-update.js';

function mockCaches(initial = {}) {
  const store = new Map();
  for (const [name, entries] of Object.entries(initial)) store.set(name, new Map(Object.entries(entries)));
  const api = {
    async open(name) {
      if (!store.has(name)) store.set(name, new Map());
      const bag = store.get(name);
      return {
        _bag: bag,
        async addAll(urls) { for (const u of urls) bag.set(String(u).split('?')[0], { url: u, body: `cached:${u}`, ok: true }); },
        async put(req, res) { bag.set(String(req?.url || req).split('?')[0], res); },
        async match(req) { return bag.get(String(req?.url || req).split('?')[0]); },
      };
    },
    async keys() { return [...store.keys()]; },
    async delete(name) { return store.delete(name); },
    async match(req) {
      const want = String(req?.url || req).split('?')[0];
      for (const bag of store.values()) if (bag.has(want)) return bag.get(want);
    },
    store,
  };
  return api;
}

describe('PWA auto-update', () => {
  it('cache name is per version and SW source has skipWaiting, claim, and network-first paths', () => {
    assert.equal(cacheNameFor('v2.19'), 'iman-mutam-v2.19');
    assert.ok(precacheAssets().includes('./version.json'));
    const src = serviceWorkerSource('v2.19');
    assert.match(src, /iman-mutam-v2\.19/);
    assert.match(src, /skipWaiting/);
    assert.match(src, /clients\.claim/);
    assert.match(src, /version\.json/);
    assert.equal(isNetworkFirstUrl('./index.html'), true);
    assert.equal(isNetworkFirstUrl('./version.json'), true);
    assert.equal(isNetworkFirstUrl('./icon-192.png'), false);
  });

  it('old sw → new version: cache name changes, new sw takes control, a single reload', async () => {
    const caches = mockCaches({ 'iman-mutam-v2.18': { './index.html': { body: 'v2.18', ok: true } } });
    let skipped = 0, claimed = 0, reloads = 0;
    const storage = new Map();
    const sessionStorage = { getItem: (k) => (storage.has(k) ? storage.get(k) : null), setItem: (k, v) => storage.set(k, v), removeItem: (k) => storage.delete(k) };
    const listeners = {};
    const registration = { update: async () => { registration._updated = true; } };
    const env = {
      navigator: {
        serviceWorker: {
          controller: { scriptURL: './sw.js' },
          register: async () => registration,
          addEventListener: (t, fn) => { listeners[t] = fn; },
        },
      },
      document: { visibilityState: 'visible', addEventListener() {} },
      location: { protocol: 'https:', reload: () => { reloads++; } },
      sessionStorage,
      reload: () => { reloads++; },
    };
    await attachPwaRegistration(env);
    assert.equal(registration._updated, true, 'update() on load');

    const sw = createServiceWorkerRuntime({
      cacheName: cacheNameFor('v2.19'),
      assets: ['./index.html', './version.json'],
      caches,
      fetchImpl: async (req) => ({ url: req?.url || req, body: 'v2.19-network', ok: true }),
      skipWaiting: async () => { skipped++; },
      claim: async () => { claimed++; },
    });
    await sw.install();
    await sw.activate();
    assert.equal(skipped, 1);
    assert.equal(claimed, 1);
    assert.ok(caches.store.has('iman-mutam-v2.19'));
    assert.ok(!caches.store.has('iman-mutam-v2.18'), 'old cache deleted');

    listeners.controllerchange();
    assert.equal(reloads, 1);
    assert.equal(sessionStorage.getItem(RELOAD_FLAG), '1');
    listeners.controllerchange();
    assert.equal(reloads, 1, 'in-memory flag blocks a second reload');

    // After reload the new page consumes the flag and does not reload again.
    const reloads2 = { n: 0 };
    const listeners2 = {};
    const env2 = {
      navigator: {
        serviceWorker: {
          controller: { scriptURL: './sw.js' },
          register: async () => ({ update: async () => {} }),
          addEventListener: (t, fn) => { listeners2[t] = fn; },
        },
      },
      document: { visibilityState: 'visible', addEventListener() {} },
      location: { protocol: 'https:' },
      sessionStorage,
      reload: () => { reloads2.n++; },
    };
    await attachPwaRegistration(env2);
    listeners2.controllerchange();
    assert.equal(reloads2.n, 0, 'sessionStorage blocks a reload loop');
  });

  it('offline is served from cache (index.html and version.json, network-first fallback)', async () => {
    const caches = mockCaches();
    const sw = createServiceWorkerRuntime({
      cacheName: cacheNameFor('v2.19'),
      assets: ['./index.html', './version.json', './icon-192.png'],
      caches,
      fetchImpl: async () => { throw new Error('network down'); },
      skipWaiting: async () => {},
      claim: async () => {},
    });
    await sw.install();
    const html = await sw.handleFetch({ url: 'http://pwa.local/index.html', method: 'GET' }, { online: false });
    assert.ok(html, 'cached index.html when offline');
    const ver = await sw.handleFetch({ url: 'http://pwa.local/version.json', method: 'GET' }, { online: false });
    assert.ok(ver, 'cached version.json when offline');
    const icon = await sw.handleFetch({ url: 'http://pwa.local/icon-192.png', method: 'GET' }, { online: false });
    assert.ok(icon, 'cached icon when offline');
  });
});
