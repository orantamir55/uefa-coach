/** v2.29: 50 more not-applicable topic x age rows (denominator 792 -> 742; topics stay in the menu with a clear message),
 *  and Oran's pressure-cover-balance label / synonyms (חיפוי, יסודות הגנה). */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { buildSessionV2 } from '../js/generator-v2.js';
import { isNoSession, isTopicNotApplicable, NOT_APPLICABLE_MSG } from '../js/part-fit.js';
import { COVERAGE_AGES, isNotApplicable } from '../scripts/lib/coverage-matrix.mjs';
import { runPipeline } from './harsh/pipeline.mjs';

const lib = { drillsDoc: data.drills, templatesDoc: data.templates };
const POS = ['defensive-line', 'midfield-unit', 'front-line', 'by-position-centre-back', 'by-position-full-back', 'by-position-central-midfield', 'by-position-winger', 'by-position-striker'];
const MD_ALL = ['md-minus-4', 'md-minus-3', 'md-minus-2', 'md-minus-1', 'md-plus-1', 'recovery'];
const MD_HEAVY = ['md-minus-4', 'md-minus-3', 'md-minus-2'];
const rows = [
  ...POS.flatMap((s) => [9, 10, 11, 12].map((a) => [s, a])),
  ...MD_ALL.flatMap((s) => [9, 10].map((a) => [s, a])),
  ...MD_HEAVY.flatMap((s) => [11, 12].map((a) => [s, a])),
];
const catOf = (sub) => data.taxonomyIndex.subCategories.find((s) => s.id === sub)?.categoryId;

describe('v2.29: 50 not-applicable rows', () => {
  it('all 14 slugs exist in the taxonomy and stay in the menu', () => {
    const menu = new Set(data.taxonomyIndex.categories.flatMap((c) => c.subIds || []));
    for (const s of [...POS, ...MD_ALL]) assert.ok(menu.has(s), s);
    assert.equal(rows.length, 50);
  });
  it('coverage denominator 800 -> 742; runtime rule mirrors the matrix for every topic x age', () => {
    const subs = data.taxonomyIndex.categories.flatMap((c) => c.subIds || []);
    let total = 0;
    for (const sub of subs) for (const a of COVERAGE_AGES) {
      if (!isNotApplicable(sub, a)) total++;
      assert.equal(isTopicNotApplicable(sub, a), isNotApplicable(sub, a), sub + ' U' + a);
    }
    assert.equal(total, 742);
    for (const [s, a] of rows) assert.ok(isNotApplicable(s, a), s + ' U' + a);
    for (const s of ['md-minus-1', 'md-plus-1', 'recovery']) for (const a of [11, 12]) assert.equal(isNotApplicable(s, a), false, s + ' U' + a);
    for (const s of [...POS, ...MD_ALL]) assert.equal(isNotApplicable(s, 13), false, s + ' U13');
  });
  it('every excluded row returns the clear HE/EN not-applicable message and pulls no drill', () => {
    for (const [sub, a] of rows) {
      const s = buildSessionV2({ ageYears: a, durationMin: 90, players: 14, goalkeepers: 2, taxonomyCategory: catOf(sub), taxonomySubCategory: sub }, lib, { seed: 1 });
      assert.equal(isNoSession(s), true, sub + ' U' + a);
      assert.equal(s.reason, 'not-applicable', sub + ' U' + a);
      assert.deepEqual(s.message, NOT_APPLICABLE_MSG, sub + ' U' + a);
      assert.ok(!(s.blocks || s.parts || []).length, sub + ' U' + a);
    }
  });
  it('B14 fills md-minus-1, md-plus-1 and recovery at U11-U12 (plans on the topic)', () => {
    for (const sub of ['md-minus-1', 'md-plus-1', 'recovery']) for (const a of [11, 12]) {
      const s = buildSessionV2({ ageYears: a, durationMin: 75, players: 14, goalkeepers: 2, taxonomyCategory: catOf(sub), taxonomySubCategory: sub }, lib, { seed: 1 });
      assert.equal(isNoSession(s), false, sub + ' U' + a);
    }
  });
});

describe('v2.29: pressure-cover-balance label and synonyms (Oran)', () => {
  const rec = data.taxonomyIndex.subCategories.find((s) => s.id === 'pressure-cover-balance');
  it('Hebrew label', () => {
    assert.equal(rec.label.he, 'לחץ, חיפוי ואיזון (יסודות הגנה)');
  });
  it('synonyms in taxonomy and parser lexicon', () => {
    for (const w of ['חיפוי', 'לחץ וחיפוי', 'חיפוי ואיזון', 'יסודות הגנה', 'יסודות ההגנה']) {
      assert.ok(rec.synonyms.he.includes(w), w);
      assert.ok(data.lexicon.topicSynonyms['pressure-cover-balance'].includes(w), 'lexicon ' + w);
    }
  });
  it('חיפוי and יסודות הגנה resolve to pressure-cover-balance', () => {
    for (const t of ['חיפוי U10', 'יסודות הגנה U10', 'אימון חיפוי ואיזון U12', 'לחץ וחיפוי U15']) {
      assert.equal(runPipeline(t).request.taxonomySubCategory, 'pressure-cover-balance', t);
    }
  });
});

describe('v2.29: excluded rows through the full app pipeline', () => {
  it('free-text requests for excluded rows give the clear not-applicable message (no nearest/pool plan)', () => {
    for (const t of ['קו הגנה U11, 14 שחקנים', 'winger session U12', 'MD-4 U11 14 players', 'אימון התאוששות U10', 'throw-ins session U10, 12 players']) {
      const { session: s } = runPipeline(t);
      assert.ok(!s.v2 && s.noSessionYet && s.topicGap?.notApplicable, t);
      assert.deepEqual(s.topicGap.message, { he: NOT_APPLICABLE_MSG.he, en: NOT_APPLICABLE_MSG.en }, t);
    }
  });
});
