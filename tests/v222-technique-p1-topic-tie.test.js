/** v2.22 (professor): at U9–U12 a technique topic takes P1 only from its own topic, never from the shared technique pool. */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { buildSessionV2, resolveV2Topic } from '../js/generator-v2.js';
import { isNoSession } from '../js/part-fit.js';

const all = (data.drills.drills || data.drills).filter((d) => d && d.slotRole && d.taxonomy?.mainCategory);
const byId = new Map(all.map((d) => [d.id, d]));
const POOL = all.filter((d) => d.taxonomy.mainCategory === 'technique' && d.poolScope === 'mainCategory' && d.slotRole === 'P1');
const NEW = ['passing', 'receiving-and-first-touch', 'running-with-the-ball', 'shielding-the-ball'];

describe('technique P1 is tied to its own topic at U9–U12', () => {
  it('the four new topic ids are in the menu (technique) and every B7 drill of them is shown', () => {
    const subs = data.taxonomyIndex.categories.find((c) => c.id === 'technique').subIds;
    for (const id of NEW) {
      assert.ok(subs.includes(id), id);
      const rec = data.taxonomyIndex.subCategories.find((x) => x.id === id);
      assert.ok(rec.label.he && rec.label.en, id);
      assert.ok(all.some((d) => d.taxonomy.subCategory === id), `${id} has drills`);
    }
  });
  it('P1 of a plan on a technique topic (U9–U12) is a drill of that topic', () => {
    for (const age of [9, 10, 11, 12]) {
      for (const sub of NEW) {
        const s = buildSessionV2({ ageYears: age, durationMin: 90, players: 14, goalkeepers: 0, taxonomyCategory: 'technique', taxonomySubCategory: sub }, { drillsDoc: data.drills, templatesDoc: data.templates }, { seed: 1 });
        assert.equal(isNoSession(s), false, `${sub} U${age}`);
        const p1 = (s.blocks || []).find((b) => b.id === 'P1');
        assert.equal(byId.get(p1.drillId).taxonomy.subCategory, sub, `${sub} U${age} P1 ${p1.drillId}`);
      }
    }
  });
  it('the shared technique-pool P1 drill is never used for another topic, even when that topic has no P1 of its own', () => {
    assert.ok(POOL.length >= 1, 'a shared technique-pool P1 drill exists');
    const poolSub = new Set(POOL.map((d) => d.taxonomy.subCategory));
    const noOwn = all.filter((d) => !(d.taxonomy.subCategory === 'running-with-the-ball' && d.slotRole === 'P1'));
    for (const age of [9, 10, 11, 12]) {
      const t = resolveV2Topic({ ageYears: age, players: 14, goalkeepers: 0, taxonomyCategory: 'technique', taxonomySubCategory: 'running-with-the-ball' }, noOwn, { wanted: 'running-with-the-ball' });
      assert.ok(!t || t.mode !== 'topic', `U${age}: no own P1 → not a plan on running-with-the-ball`);
      if (t && t.sub && t.sub !== 'running-with-the-ball' && !poolSub.has(t.sub)) {
        // a nearest sibling plan: its P1 must then be that sibling's own drill, not a pool drill of another topic
        const s = buildSessionV2({ ageYears: age, durationMin: 90, players: 14, goalkeepers: 0, taxonomyCategory: 'technique', taxonomySubCategory: 'running-with-the-ball' }, { drillsDoc: { ...data.drills, drills: noOwn }, templatesDoc: data.templates }, { seed: 1 });
        if (!isNoSession(s)) {
          const p1 = (s.blocks || []).find((b) => b.id === 'P1');
          assert.notEqual(byId.get(p1.drillId).poolScope, 'mainCategory', `U${age} P1 from the shared pool: ${p1.drillId}`);
        }
      }
    }
  });
});
