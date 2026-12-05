#!/usr/bin/env node
/**
 * Build releases/<version>/web/ from that release's frozen standalone.html.
 *   node scripts/build-pwa.mjs v2.18
 *
 * Writes index.html (standalone + manifest/apple-touch tags, one theme-color),
 * manifest.webmanifest, icons, version.json, and sw.js (cache iman-mutam-<version>).
 * The SW is network-first for index.html and version.json (cache fallback offline),
 * skipWaiting + clients.claim, and deletes other caches on activate.
 * Never writes or overwrites standalone.html.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, chmodSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { serviceWorkerSource, cacheNameFor } from '../js/pwa-auto-update.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const version = args.find((a) => /^v\d+\.\d+$/.test(a));
if (!version) {
  console.error('usage: node scripts/build-pwa.mjs v2.<N>');
  process.exit(2);
}

const relDir = join(root, 'releases', version);
const standalonePath = join(relDir, 'standalone.html');
const webDir = join(relDir, 'web');
const assetsDir = join(root, 'scripts', 'pwa-assets');

if (!existsSync(standalonePath)) {
  console.error(`REFUSED: ${standalonePath} not found`);
  process.exit(1);
}

const shaBefore = createHash('sha256').update(readFileSync(standalonePath)).digest('hex');

// The freeze marks the release folder 555; open it only long enough to add web/.
const relMode = statSync(relDir).mode & 0o777;
try { chmodSync(relDir, relMode | 0o200); } catch { /* may already be writable */ }

mkdirSync(webDir, { recursive: true });

const html = readFileSync(standalonePath, 'utf8');
const themeRe = /<meta name="theme-color" content="#0A5A2A">/;
if ((html.match(/name="theme-color"/g) || []).length !== 1) {
  console.error('REFUSED: standalone must have exactly one theme-color');
  process.exit(1);
}
const tags = `  <link rel="manifest" href="./manifest.webmanifest">\n  <link rel="apple-touch-icon" href="./apple-touch-icon.png">`;
let index = html;
if (!html.includes('rel="manifest"')) {
  if (!themeRe.test(html)) {
    console.error('REFUSED: cannot find the theme-color tag to insert PWA links after');
    process.exit(1);
  }
  index = html.replace(themeRe, (m) => `${m}\n${tags}`);
}
writeFileSync(join(webDir, 'index.html'), index);

const manifest = {
  name: 'אימון מותאם',
  short_name: 'אימון מותאם',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#0A5A2A',
  theme_color: '#0A5A2A',
  lang: 'he',
  dir: 'rtl',
  icons: [
    { src: './icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: './icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: './icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: './icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};
writeFileSync(join(webDir, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

for (const name of ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  const src = join(assetsDir, name);
  if (!existsSync(src)) {
    console.error(`REFUSED: missing PWA icon ${src}`);
    process.exit(1);
  }
  copyFileSync(src, join(webDir, name));
}

writeFileSync(join(webDir, 'version.json'), JSON.stringify({ version }, null, 2) + '\n');
const sw = serviceWorkerSource(version);
if (!sw.includes(cacheNameFor(version)) || !sw.includes('skipWaiting') || !sw.includes('clients.claim')) {
  console.error('REFUSED: sw.js is missing the versioned cache or skipWaiting/clients.claim');
  process.exit(1);
}
writeFileSync(join(webDir, 'sw.js'), sw);

// Match v2.17 perms: icons + manifest 444; index + sw 644.
for (const name of ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest']) {
  chmodSync(join(webDir, name), 0o444);
}
chmodSync(join(webDir, 'index.html'), 0o644);
chmodSync(join(webDir, 'sw.js'), 0o644);
chmodSync(join(webDir, 'version.json'), 0o644);

const shaAfter = createHash('sha256').update(readFileSync(standalonePath)).digest('hex');
if (shaAfter !== shaBefore) {
  console.error(`REFUSED: standalone.html sha changed ${shaBefore} → ${shaAfter}`);
  process.exit(1);
}

try { chmodSync(relDir, relMode); } catch { /* leave writable if restore fails */ }

const files = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'sw.js', 'version.json'];
console.log(`PWA ${version} → ${webDir}`);
for (const f of files) {
  const st = statSync(join(webDir, f));
  console.log(`  ${f}  ${st.size} bytes`);
}
console.log(`standalone sha256 unchanged ${shaAfter}`);
