#!/usr/bin/env node
/** Merge approved B21 r1 (28 drills) onto the v2.36 product library (never writes the pin). HE merged as-is, no content rewrite. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeBatches } from './merge-batch-he-en.mjs';
import { overlayBatches } from './lib/overlay-batch.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOCK = join(root, 'data/inputs');
const md5 = (buf) => createHash('md5').update(buf).digest('hex');
const must = (p, expect) => {
  const buf = readFileSync(p);
  const h = md5(buf);
  if (h !== expect) throw new Error(`REFUSED: P md5 H does not match E`.replace('P', p).replace('H', h).replace('E', expect));
  console.log(`ok H  P`.replace('H', h).replace('P', p));
  return JSON.parse(buf);
};

must(join(LOCK, 'batch-b21-he-c07b177c63b514c1f7fa105c0c0b62be.json'), 'c07b177c63b514c1f7fa105c0c0b62be');
const en = must(join(LOCK, 'batch-b21-en-ebe1994462c9841e7a8bf2d658147c4b.json'), 'ebe1994462c9841e7a8bf2d658147c4b');
const he = must(join(LOCK, 'batch-b21-he-c07b177c63b514c1f7fa105c0c0b62be.json'), 'c07b177c63b514c1f7fa105c0c0b62be');
const { merged: b21, unmapped } = mergeBatches(en, he);
console.log(`merged b21-r1: N drills, unmapped labels U`.replace('N', b21.drills.length).replace('U', unmapped.length));
if (unmapped.length) {
  for (const u of unmapped.slice(0, 20)) console.log('  unmapped', u.path, u.id, u.label);
}

const UNHIDE = (process.env.UNHIDE || '').split(',').filter(Boolean);
const library = JSON.parse(readFileSync(join(root, 'data/drills.json'), 'utf8'));
const hiddenDoc = JSON.parse(readFileSync(join(root, 'data/hidden-drills.json'), 'utf8'));
hiddenDoc.hidden = (hiddenDoc.hidden || []).filter((h) => !UNHIDE.includes(h.id));
const hiddenIds = new Set((hiddenDoc.hidden || []).map((h) => h.id));
const { library: overlaid, applied } = overlayBatches(library, [b21]);
const shown = new Set((library.drills || []).map((d) => d.id));
for (const d of b21.drills) {
  if (!hiddenIds.has(d.id)) shown.add(d.id);
}
overlaid.drills = overlaid.drills.filter((d) => shown.has(d.id) && !hiddenIds.has(d.id));
const shownIds = overlaid.drills.map((d) => d.id);
hiddenDoc.shownOnly = shownIds;
if (Array.isArray(overlaid._shownOnly)) overlaid._shownOnly = shownIds;
writeFileSync(join(root, 'data/drills.json'), JSON.stringify(overlaid, null, 2) + '\n');
writeFileSync(join(root, 'data/hidden-drills.json'), JSON.stringify(hiddenDoc, null, 2) + '\n');
const added = applied.filter((a) => a.action === 'add').map((a) => a.id);
console.log(`overlay actions: A (add=B)`.replace('A', applied.length).replace('B', added.length));
console.log(`wrote drills.json shown=S; hidden-drills hidden=H shownOnly=O`.replace('S', overlaid.drills.length).replace('H', hiddenDoc.hidden.length).replace('O', hiddenDoc.shownOnly.length));
console.log('added:', added.join('\n  '));
const tagsEn = must(join(LOCK, 'drill-part-tags-b21-1cd4f0e2ca895caa83d3c56ba0c28568.json'), '1cd4f0e2ca895caa83d3c56ba0c28568');
const tagsPath = join(root, 'data/drill-part-tags.json');
const tags = JSON.parse(readFileSync(tagsPath, 'utf8'));
const have = new Map(tags.drills.map((r, i) => [r.id, i]));
let tAdd = 0; let tRep = 0;
for (const r of tagsEn.drills) {
  if (have.has(r.id)) { tags.drills[have.get(r.id)] = r; tRep++; } else { tags.drills.push(r); tAdd++; }
}
tags._meta.v237 = 'B21 part-tag records appended from data/inputs/drill-part-tags-b21-1cd4f0e2ca895caa83d3c56ba0c28568.json.';
writeFileSync(tagsPath, JSON.stringify(tags, null, 2) + '\n');
console.log(`tags: added A, replaced R`.replace('A', tAdd).replace('R', tRep));
console.log('DONE');
