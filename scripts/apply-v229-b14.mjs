#!/usr/bin/env node
/** Merge approved B14 r1 onto the v2.28 product library (never writes the pin). */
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
  if (h !== expect) throw new Error(`REFUSED: ${p} md5 ${h} does not match ${expect}`);
  console.log(`ok ${h}  ${p}`);
  return JSON.parse(buf);
};

const en = must(join(LOCK, 'batch-b14-en-a05e40e234bdbd4e740568376bebf3c7.json'), 'a05e40e234bdbd4e740568376bebf3c7');
const he = must(join(LOCK, 'batch-b14-he-afba3b5d1ba3941f1c54b7f607626b12.json'), 'afba3b5d1ba3941f1c54b7f607626b12');
const { merged: b14, unmapped } = mergeBatches(en, he);
console.log(`merged b14-r1: ${b14.drills.length} drills, unmapped labels ${unmapped.length}`);
if (unmapped.length) {
  for (const u of unmapped.slice(0, 20)) console.log('  unmapped', u.path, u.id, u.label);
}

const UNHIDE = (process.env.UNHIDE || '').split(',').filter(Boolean);
const library = JSON.parse(readFileSync(join(root, 'data/drills.json'), 'utf8'));
const hiddenDoc = JSON.parse(readFileSync(join(root, 'data/hidden-drills.json'), 'utf8'));
hiddenDoc.hidden = (hiddenDoc.hidden || []).filter((h) => !UNHIDE.includes(h.id));
const hiddenIds = new Set((hiddenDoc.hidden || []).map((h) => h.id));
const { library: overlaid, applied } = overlayBatches(library, [b14]);
const shown = new Set((library.drills || []).map((d) => d.id));
for (const d of b14.drills) {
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
// part tags (captain-approved, locked copy): append records for the new drills
const tagsEn = must(join(LOCK, 'drill-part-tags-b14-3674e37c7469d1ad696e36fe564c50ad.json'), '3674e37c7469d1ad696e36fe564c50ad');
const tagsPath = join(root, 'data/drill-part-tags.json');
const tags = JSON.parse(readFileSync(tagsPath, 'utf8'));
const have = new Map(tags.drills.map((r, i) => [r.id, i]));
let tAdd = 0; let tRep = 0;
for (const r of tagsEn.drills) {
  if (have.has(r.id)) { tags.drills[have.get(r.id)] = r; tRep++; } else { tags.drills.push(r); tAdd++; }
}
tags._meta.v229 = 'B14 part-tag records appended from data/inputs/drill-part-tags-b14-3674e37c7469d1ad696e36fe564c50ad.json.';
writeFileSync(tagsPath, JSON.stringify(tags, null, 2) + '\n');
console.log(`tags: added ${tAdd}, replaced ${tRep}`);
console.log('DONE');
