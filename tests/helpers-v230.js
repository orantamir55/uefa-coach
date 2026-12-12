/** v2.30: a card item built straight from a library drill (same fields buildItem passes to renderV2Card). */
import { readFileSync } from 'node:fs';
export const v230Doc = JSON.parse(readFileSync(new URL('../data/drills.json', import.meta.url), 'utf8'));
const hidden = JSON.parse(readFileSync(new URL('../data/hidden-drills.json', import.meta.url), 'utf8'));
const allow = new Set(hidden.shownOnly || []);
export const shownDrills = v230Doc.drills.filter((d) => !allow.size || allow.has(d.id));
const loc = (v) => (typeof v === 'string' && v ? { he: v, en: v } : v && (v.he || v.en) ? { he: v.he || v.en, en: v.en || v.he } : undefined);
export function itemFromDrill(d) {
  const nr = d.numericalRatio || {};
  const st = Number(d.stations?.count) || 1;
  const fmtHe = nr.attack != null ? `${nr.attack} נגד ${nr.defense}` : '';
  const fmtEn = nr.attack != null ? `${nr.attack}v${nr.defense}` : '';
  const sc = d.scoring?.text ? d.scoring : (d.scoring && (d.scoring.he || d.scoring.en) ? { text: loc(d.scoring) } : { text: loc(d.rules) });
  return {
    id: 'T1', drillId: d.id, name: loc(d.name), essence: loc(d.essence), objective: loc(d.objectives),
    flow: loc(d.flow) || loc(d.howItWorks) || loc(d.description) || { he: 'משחק אמיתי לפי החוקים של החלק הזה.', en: 'A live game under the block rules.' },
    authoredOrganisation: loc(d.organisation), authoredRules: loc(d.rules), scoring: sc,
    coachingPoints: d.coachingPoints, workRest: d.workRest || d.timings, areaM: d.areaM,
    equipment: { he: '', en: '', counts: d.equipmentCounts || {} },
    playerAllocation: { formatLabel: fmtHe ? { he: fmtHe, en: fmtEn } : undefined, perArea: Array.from({ length: st }, () => ({ players: nr.totalOnPitch || 0 })) },
  };
}
