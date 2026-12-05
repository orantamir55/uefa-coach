#!/usr/bin/env node
/** Merge approved B5 r1 onto the v2.18 product library (never writes the pin). */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeBatches } from './merge-batch-he-en.mjs';
import { overlayBatches } from './lib/overlay-batch.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOCK = join(root, 'data/inputs');
const md5 = (buf) => createHash('md5').update(buf).digest('hex');
const must = (p, prefix) => {
  const buf = readFileSync(p);
  const h = md5(buf);
  if (!h.startsWith(prefix)) throw new Error(`REFUSED: ${p} md5 ${h} does not match ${prefix}`);
  console.log(`ok ${h}  ${p}`);
  return JSON.parse(buf);
};

const en = must(join(LOCK, 'batch-b5-en-a514c06d1dcbc70c8ca738c40f126e6b.json'), 'a514c06d');
const he = must(join(LOCK, 'batch-b5-he-cfaf5cc6644f4c7b34533edf03c7f14d.json'), 'cfaf5cc6');
const { merged: b5, unmapped } = mergeBatches(en, he);
console.log(`merged b5-r1: ${b5.drills.length} drills, unmapped labels ${unmapped.length}`);
if (unmapped.length) {
  for (const u of unmapped.slice(0, 20)) console.log('  unmapped', u.path, u.id, u.label);
}

const library = JSON.parse(readFileSync(join(root, 'data/drills.json'), 'utf8'));
const hiddenDoc = JSON.parse(readFileSync(join(root, 'data/hidden-drills.json'), 'utf8'));
const hiddenIds = new Set((hiddenDoc.hidden || []).map((h) => h.id));
const { library: overlaid, applied } = overlayBatches(library, [b5]);
const shown = new Set((library.drills || []).map((d) => d.id));
for (const d of b5.drills) {
  if (!hiddenIds.has(d.id)) shown.add(d.id);
}
overlaid.drills = overlaid.drills.filter((d) => shown.has(d.id) && !hiddenIds.has(d.id));
const shownIds = overlaid.drills.map((d) => d.id);
hiddenDoc.shownOnly = shownIds;
if (Array.isArray(overlaid._shownOnly)) overlaid._shownOnly = shownIds;
writeFileSync(join(root, 'data/drills.json'), JSON.stringify(overlaid, null, 2) + '\n');
writeFileSync(join(root, 'data/hidden-drills.json'), JSON.stringify(hiddenDoc, null, 2) + '\n');
const added = applied.filter((a) => a.action === 'add').map((a) => a.id);
console.log(`overlay actions: ${applied.length} (add=${added.length})`);
console.log(`wrote drills.json shown=${overlaid.drills.length}; hidden-drills hidden=${hiddenDoc.hidden.length} shownOnly=${hiddenDoc.shownOnly.length}`);
console.log('added:', added.join('\n  '));
console.log('DONE');
