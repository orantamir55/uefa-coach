/**
 * v2.30 — Oran's sharp drill card (HE + EN, all shown drills): «מהלך התרגיל» next to the diagram, compact chips,
 * 2–3 «ניקוד וחוקים» bullets, «דגשי אימון», collapsed «פרטים נוספים» with every boilerplate sentence (nothing lost).
 * Deterministic extraction in js/render-v2.js (drillCardModel); data/drills.json is untouched.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { shownDrills, itemFromDrill } from './helpers-v230.js';
import { drillCardModel, dcClassify, dcIsSetup, renderV2Plan, makeV2Face } from '../js/render-v2.js';
import { buildSessionV2 } from '../js/generator-v2.js';
import { loadV2Ctx } from '../scripts/sweep-v2.mjs';
import { organisationForSession } from '../js/coach-text.js';

const HEB = /[\u0590-\u05FF]/;
const LANGS = ['he', 'en'];
// Library data gap (professor-owned, not rewritten here): this drill has Hebrew-only coaching points, so EN shows none.
const EN_NO_POINTS = new Set(['drill-u9-body-p1-3v3-plus-1n-stop-get-side']);
const END = /[.!?…:)"'»”]$/;

describe('v2.30 drill card model: every shown drill, HE + EN', () => {
  it('covers all 574 shown drills (547 + 27 of 28 new B16 r1; 1 B16 drill hidden)', () => assert.equal(shownDrills.length, 574));
  for (const lang of LANGS) {
    it(`${lang}: «מהלך התרגיל» is 1–3 whole live sentences with no setup/boilerplate`, () => {
      let two = 0;
      for (const d of shownDrills) {
        const m = drillCardModel(itemFromDrill(d), lang);
        assert.ok(m.flow.length >= 1 && m.flow.length <= 3, `${d.id} ${lang}: ${m.flow.length} flow sentences`);
        if (m.flow.length >= 2) two++;
        for (const s of m.flow) {
          assert.ok(s.length > 3, `${d.id} ${lang}: empty sentence`);
          assert.ok(END.test(s.trim()), `${d.id} ${lang}: flow sentence cut «${s}»`);
          assert.ok(!s.includes('…'), `${d.id} ${lang}: truncated «${s}»`);
          assert.ok(!dcIsSetup(s, lang), `${d.id} ${lang}: setup/boilerplate in flow «${s}»`);
          assert.equal(dcClassify(s, lang), '', `${d.id} ${lang}: boilerplate in flow «${s}»`);
        }
        assert.ok(m.flow.join(' ').length <= 520, `${d.id} ${lang}: flow too long`);
        if (lang === 'he') assert.ok(m.flow.every((s) => HEB.test(s)), `${d.id}: HE flow without Hebrew`);
      }
      assert.ok(two / shownDrills.length >= 0.95, `${lang}: only ${two} drills have 2–3 flow sentences`);
    });
    it(`${lang}: compact chips (pitch, format, stations, work/rest, equipment) are populated`, () => {
      for (const d of shownDrills) {
        const m = drillCardModel(itemFromDrill(d), lang);
        const keys = m.chips.map((c) => c.key);
        for (const k of ['pitch', 'format', 'stations', 'workrest', 'equipment']) assert.ok(keys.includes(k), `${d.id} ${lang}: chip ${k} missing`);
        for (const c of m.chips) assert.ok(c.text && c.text.length <= 90 && !/undefined|NaN|null/.test(c.text), `${d.id} ${lang}: chip «${c.text}»`);
      }
    });
    it(`${lang}: «ניקוד וחוקים» has 1–3 sharp bullets; boilerplate moved to «פרטים נוספים»; nothing lost`, () => {
      let moved = 0;
      for (const d of shownDrills) {
        const m = drillCardModel(itemFromDrill(d), lang);
        assert.ok(m.rules.length >= 1 && m.rules.length <= 3, `${d.id} ${lang}: ${m.rules.length} rule bullets`);
        const hasReal = m.allRules.some((s) => !dcClassify(s, lang));
        if (hasReal) for (const s of m.rules) { const c = dcClassify(s, lang); assert.ok(!c || c === 'safety', `${d.id} ${lang}: boilerplate (${c}) in main rules «${s}»`); }
        const kept = new Set([...m.rules, ...m.details.flatMap((g) => g.items)]);
        for (const s of m.allRules) assert.ok(kept.has(s), `${d.id} ${lang}: rule sentence lost «${s}»`);
        // safety / solo-coach / scaling / tie / timing sentences are all kept (visible safety bullet or a details group)
        for (const s of m.allRules) { const c = dcClassify(s, lang); if (c && c !== 'safety') { moved++; assert.ok(m.details.some((g) => g.key === c && g.items.includes(s)), `${d.id} ${lang}: ${c} not in details`); } }
      }
      assert.ok(moved > 2000, `${lang}: only ${moved} boilerplate sentences moved`);
    });
    it(`${lang}: «דגשי אימון» are present, trimmed and deduplicated`, () => {
      for (const d of shownDrills) {
        const m = drillCardModel(itemFromDrill(d), lang);
        if (lang === 'en' && EN_NO_POINTS.has(d.id)) continue;
        assert.ok(m.points.length >= 1 && m.points.length <= 5, `${d.id} ${lang}: ${m.points.length} points`);
        assert.equal(new Set(m.points).size, m.points.length);
        for (const p of m.points) assert.equal(p, p.trim());
      }
    });
  }
  it('en: zero Hebrew characters in the EN card model', () => {
    for (const d of shownDrills) {
      const m = drillCardModel(itemFromDrill(d), 'en');
      for (const s of [...m.flow, ...m.rules, ...m.points, ...m.chips.map((c) => c.text), ...m.details.flatMap((g) => [g.label, ...g.items])]) assert.ok(!HEB.test(s), `${d.id}: Hebrew in EN «${s}»`);
    }
  });
});

describe('v2.30 drill card HTML (real generated plans)', () => {
  const ctx = loadV2Ctx();
  const reqs = [
    { ageYears: 11, taxonomyCategory: 'in-possession', players: 16, goalkeepers: 2, durationMin: 75 },
    { ageYears: 10, taxonomyCategory: 'finishing', taxonomySubCategory: 'box-finishing', players: 13, goalkeepers: 1, durationMin: 60 },
    { ageYears: 15, taxonomyCategory: 'out-of-possession', players: 18, goalkeepers: 2, durationMin: 90 },
    { ageYears: 25, taxonomyCategory: 'finishing', players: 20, goalkeepers: 2, durationMin: 90 },
  ];
  const faceFor = (req, lang) => makeV2Face((v) => organisationForSession(v == null ? '' : typeof v === 'string' ? v : (v[lang] || ''), { lang, players: req.players, goalkeepers: req.goalkeepers }), lang);
  for (const req of reqs) for (const lang of LANGS) {
    it(`U${req.ageYears} ${req.taxonomyCategory} ${lang}: card order, chips, rules, collapsed details`, () => {
      const s = buildSessionV2(req, ctx, { seed: 7 });
      const items = s.blocks || s.parts || [];
      assert.ok(items.length >= 4);
      const html = renderV2Plan(s, { lang, face: faceFor(req, lang), renderDiagram: () => '<svg></svg>' });
      for (const it of items) {
        const id = it.id;
        const card = html.slice(html.indexOf(`data-testid="phase-${id}"`), html.indexOf('</article>', html.indexOf(`data-testid="phase-${id}"`)));
        const at = (t) => card.indexOf(`data-testid="${t}"`);
        for (const t of [`diagram-${id}`, `drill-flow-${id}`, `chips-${id}`, `scoring-${id}`, `drill-points-${id}`, `more-${id}`]) assert.ok(at(t) > 0, `${id} ${lang}: ${t} missing`);
        assert.ok(at(`card-top-${id}`) < at(`diagram-${id}`) && at(`diagram-${id}`) < at(`drill-flow-${id}`), 'flow sits next to (after) the diagram in one row');
        assert.ok(at(`drill-flow-${id}`) < at(`chips-${id}`) && at(`chips-${id}`) < at(`scoring-${id}`) && at(`scoring-${id}`) < at(`drill-points-${id}`) && at(`drill-points-${id}`) < at(`more-${id}`));
        const nRules = (card.match(/data-testid="rules-main-[^"]+">(.*?)<\/ul>/s)?.[1].match(/<li>/g) || []).length;
        assert.ok(nRules >= 1 && nRules <= 3, `${id} ${lang}: ${nRules} rule bullets`);
        assert.match(card, new RegExp(`data-v2more="${id}" aria-expanded="false" aria-controls="more-body-${id}"`));
        assert.match(card, new RegExp(`id="more-body-${id}" data-testid="more-body-${id}" hidden>`));
        for (const t of [`drill-groups-${id}`, `allocation-${id}`, `drill-equipment-${id}`]) assert.ok(at(t) > at(`more-body-${id}`), `${t} in «פרטים נוספים»`);
        assert.ok(card.includes(lang === 'he' ? 'מהלך התרגיל' : 'Drill flow') && card.includes(lang === 'he' ? 'ניקוד וחוקים' : 'Scoring &amp; rules') && card.includes(lang === 'he' ? 'דגשי אימון' : 'Coaching points') && card.includes(lang === 'he' ? 'פרטים נוספים' : 'More details'));
        if (lang === 'en') { const text = card.replace(/<[^>]+>/g, ' '); assert.ok(!HEB.test(text), `${id}: Hebrew in EN card «${(text.match(/\S*[\u0590-\u05FF]\S*/) || [''])[0]}»`); }
      }
    });
  }
});
