/** v2.19: P1 / activation / P4 must be tied to the session topic (Oran). A contrasting sibling cannot fill them.
 *  OPPOSITE_SETS treats set-piece types as contrasting on purpose; a corners drill is not a free-kicks activation.
 *  Batch 5 supplies the topic-specific free-kicks activation.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { buildSessionV2, oppositeTopics } from '../js/generator-v2.js';
import { isNoSession } from '../js/part-fit.js';

const ctx = { drillsDoc: data.drills, templatesDoc: data.templates };
const lib = (data.drills.drills || data.drills).filter((d) => d && d.slotRole && d.taxonomy?.mainCategory);
const POOL = new Set(['activation', 'P1', 'P4']);

function sessionFor(age, sub, players, goalkeepers) {
  return buildSessionV2({
    ageYears: age, durationMin: 90, players, goalkeepers,
    taxonomyCategory: 'set-pieces', taxonomySubCategory: sub,
  }, ctx, { seed: 1 });
}

describe('v2.19: a contrasting sibling cannot fill activation / P1 / P4', () => {
  for (const [age, players, goalkeepers] of [[11, 14, 0], [13, 20, 2], [14, 20, 2], [15, 20, 2]]) {
    it(`attacking free kicks at U${age}: no contrasting sibling in a pool slot`, () => {
      const s = sessionFor(age, 'free-kicks-attacking', players, goalkeepers);
      if (isNoSession(s)) return;
      const items = age <= 12 ? (s.blocks || []) : (s.parts || []);
      for (const p of items.filter((x) => POOL.has(x.id))) {
        const d = lib.find((x) => x.id === p.drillId);
        assert.ok(d, `${p.id} filled`);
        assert.equal(
          oppositeTopics('free-kicks-attacking', d.taxonomy?.subCategory),
          false,
          `${p.id} ${d.id} sub=${d.taxonomy?.subCategory} is a contrasting sibling`,
        );
      }
    });
  }

  it('U13–U15 attacking free kicks close with the topic-specific activation from batch 5', () => {
    for (const age of [13, 14, 15]) {
      const s = sessionFor(age, 'free-kicks-attacking', 20, 2);
      assert.equal(isNoSession(s), false, `U${age} no-session: ${s?.reason || ''}`);
      const act = (s.parts || []).find((p) => p.id === 'activation');
      const d = lib.find((x) => x.id === act?.drillId);
      assert.equal(d?.taxonomy?.subCategory, 'free-kicks-attacking', `U${age} activation ${d?.id}`);
    }
  });
});
