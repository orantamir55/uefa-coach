/** v2.23: ball size follows the selected age group (4 through U13, 5 from U14), never the multi-age drill's own ballSize;
 *  pass-in-dribble-in stays in the menu at U13+ but is not applicable (excluded from the coverage denominator). */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { buildSessionV2 } from '../js/generator-v2.js';
import { isNoSession, isTopicNotApplicable } from '../js/part-fit.js';
import { ballSizeForRequest } from '../js/ages.js';
import { applyAgeBallSize } from '../js/coach-text.js';
import { COVERAGE_AGES, isNotApplicable } from '../scripts/lib/coverage-matrix.mjs';

const lib = { drillsDoc: data.drills, templatesDoc: data.templates };
const mk = (ageYears, sub) => buildSessionV2({ ageYears, durationMin: 90, players: 20, goalkeepers: 2, taxonomyCategory: 'set-pieces', taxonomySubCategory: sub }, lib, { seed: 1 });
const equip = (s) => JSON.stringify((s.parts || s.blocks || []).map((p) => p.equipment));

describe('ballSize derived from the session age group', () => {
  it('the B8 multi-age drills carry ballSize 5 in data', () => {
    const d = data.drills.drills.find((x) => x.id === 'drill-u15-cdf-main-9v9-plus-2gk-defend-and-break-out');
    assert.equal(d.ballSize, 5);
    assert.ok(d.ageBands.includes('U13') && d.ageBands.includes('U17-U19'));
  });
  it('U13 gets size 4, U14+ and U18 get size 5 on the same multi-age drill (session, equipment, app ball)', () => {
    for (const sub of ['corners-defending', 'throw-ins', 'goal-kicks']) {
      for (const [age, size] of [[13, 4], [14, 5], [15, 5], [18, 5]]) {
        const s = mk(age, sub);
        const tag = sub + ' U' + age;
        assert.equal(isNoSession(s), false, tag);
        assert.equal(s.ballSize, size, tag + ' session.ballSize');
        assert.equal(ballSizeForRequest({ ageYears: age, ageCategory: 'U' + age }, data.ages).size, size, tag + ' app ball');
        const eq = equip(s);
        assert.ok(eq.includes('size ' + size + ' ball'), tag + ' equipment has size ' + size);
        assert.ok(!eq.includes('size ' + (size === 4 ? 5 : 4) + ' ball'), tag + ' equipment has no other ball size');
      }
    }
  });
  it('the app text rewrite turns the drill size 5 into 4 for U13 and keeps 5 for U14+', () => {
    assert.match(applyAgeBallSize('Use a size 5 ball.', 4), /size 4 ball/);
    assert.match(applyAgeBallSize('כדור מספר 5', 4), /כדור 4/);
    assert.match(applyAgeBallSize('Use a size 4 ball.', 5), /size 5 ball/);
  });
});

describe('pass-in-dribble-in at U13+', () => {
  it('stays in the menu (not hidden)', () => {
    const sets = data.taxonomyIndex.categories.find((c) => c.id === 'set-pieces').subIds;
    assert.ok(sets.includes('pass-in-dribble-in'));
  });
  it('U13–U18 gives the clear no-such-session-yet result', () => {
    for (let a = 13; a <= 18; a++) {
      const s = mk(a, 'pass-in-dribble-in');
      assert.equal(isNoSession(s), true, 'U' + a);
      assert.ok(s.message?.he && s.message?.en, 'U' + a + ' message');
    }
    // U9–U12 rows stay in the denominator (their coverage is decided by the library, unchanged here)
    for (let a = 9; a <= 12; a++) assert.equal(isNotApplicable('pass-in-dribble-in', a), false, 'U' + a);
  });
  it('the 6 pass-in U13–U18 + 2 throw-ins U9–U10 rows (+50 v2.29 rows) are excluded from the coverage denominator (800 -> 742)', () => {
    const subs = data.taxonomyIndex.categories.flatMap((c) => c.subIds || []);
    let total = 0;
    for (const sub of subs) for (const a of COVERAGE_AGES) if (!isNotApplicable(sub, a)) total++;
    assert.equal(subs.length * COVERAGE_AGES.length, 800);
    assert.equal(total, 742);
    assert.equal(COVERAGE_AGES.filter((a) => isNotApplicable('pass-in-dribble-in', a)).length, 6);
    assert.equal(isNotApplicable('throw-ins', 15), false);
    assert.equal(COVERAGE_AGES.filter((a) => isNotApplicable('throw-ins', a)).length, 2);
  });
});

describe('v2.28: throw-ins at U9–U10 (mirror of pass-in-dribble-in at U13+)', () => {
  it('stays in the menu (not hidden)', () => {
    const sets = data.taxonomyIndex.categories.find((c) => c.id === 'set-pieces').subIds;
    assert.ok(sets.includes('throw-ins'));
  });
  it('U9–U10 gives the clear no-such-session-yet result; U11–U12 and U13+ still build a throw-ins session', () => {
    for (const a of [9, 10]) {
      const s = mk(a, 'throw-ins');
      assert.equal(isNoSession(s), true, 'U' + a);
      assert.ok(s.message?.he && s.message?.en, 'U' + a + ' message');
    }
    for (const a of [11, 12, 13, 15]) assert.equal(isNoSession(mk(a, 'throw-ins')), false, 'U' + a);
  });
  it('no throw-in drill is pulled into any U9–U10 set-pieces session', () => {
    for (const a of [9, 10]) for (const sub of ['corners-attacking', 'goal-kicks', 'pass-in-dribble-in', 'penalties']) {
      for (const seed of [1, 2, 3]) {
        const s = buildSessionV2({ ageYears: a, durationMin: 90, players: 14, goalkeepers: 2, taxonomyCategory: 'set-pieces', taxonomySubCategory: sub }, lib, { seed });
        if (isNoSession(s)) continue;
        const ids = JSON.stringify(s.parts || s.blocks || []);
        assert.ok(!/drill-u11-thr-/.test(ids), sub + ' U' + a + ' seed ' + seed + ' pulled a throw-in drill');
      }
    }
  });
  it('runtime rule mirrors the coverage matrix exactly', () => {
    for (const sub of ['throw-ins', 'pass-in-dribble-in', 'corners-attacking']) for (const a of COVERAGE_AGES) {
      assert.equal(isTopicNotApplicable(sub, a), isNotApplicable(sub, a), sub + ' U' + a);
    }
  });
});
