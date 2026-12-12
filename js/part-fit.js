/** Hard part-fit: each session part is filled only from drills tagged for that part. */
import { isElevenGameDrill } from './drill-ids.js';

export const PTP_PARTS = ['P1', 'P2', 'T1', 'T2', 'T3', 'P3', 'P4'];
export const ELEVEN_PARTS = ['activation', 'practice', 'mainTraining', 'finalGame'];

export const NO_SESSION_YET = {
  he: 'עדיין אין אימון כזה. אפשר לבחור נושא אחר או גיל אחר.',
  en: 'There is no such session yet. Please pick another topic or another age.',
};

let tagsDoc = null;
let tagMap = new Map();

export function setPartTags(doc) {
  tagsDoc = doc || null;
  tagMap = new Map((tagsDoc?.drills || []).map((r) => [r.id, r]));
  return tagsDoc;
}

export function ensurePartTags() {
  if (tagsDoc) return tagsDoc;
  try {
    if (globalThis.__INLINE_DATA__?.partTags) return setPartTags(globalThis.__INLINE_DATA__.partTags);
  } catch {}
  return tagsDoc;
}

export function getPartTags() {
  return ensurePartTags();
}

export function isFullPitchEleven(drill) {
  if (!drill) return false;
  const area = drill.areaM || drill.area || {};
  const len = Number(area.length ?? area.lengthM ?? 0);
  const wid = Number(area.width ?? area.widthM ?? 0);
  return isElevenGameDrill(drill) && len >= 100 && wid >= 60;
}

/** Derive fits for a drill that is not in the official tag list (fields only, never the id string). */
export function deriveFits(drill) {
  const fitsPTP = [];
  const fits11v11 = [];
  const role = drill?.slotRole || drill?.declaredSlotRole;
  if (role && PTP_PARTS.includes(role)) fitsPTP.push(role);
  if (role && ELEVEN_PARTS.includes(role)) fits11v11.push(role);
  // part-criteria F1: a full-pitch 11v11 conditioned game belongs in part 4
  if (isFullPitchEleven(drill) && !fits11v11.includes('finalGame')) fits11v11.push('finalGame');
  return { fitsPTP, fits11v11 };
}

export function tagRecord(drillOrId) {
  const id = typeof drillOrId === 'string' ? drillOrId : drillOrId?.id;
  return (id && tagMap.get(id)) || null;
}

export function fitsFor(drill, youth) {
  const rec = tagRecord(drill);
  if (rec) return youth ? (rec.fitsPTP || []) : (rec.fits11v11 || []);
  const d = deriveFits(drill);
  return youth ? d.fitsPTP : d.fits11v11;
}

export function drillFitsPart(drill, part, { youth } = {}) {
  if (!drill || !part) return false;
  ensurePartTags();
  return fitsFor(drill, youth).includes(part);
}

export function filterByPart(drills, part, { youth } = {}) {
  return (drills || []).filter((d) => drillFitsPart(d, part, { youth }));
}

/** v2.28: topic x age rows that do not exist by definition (mirror of scripts/lib/coverage-matrix.mjs NOT_APPLICABLE).
 *  The topic stays in the menu; a request at such an age gets the "no such session yet" message and the topic's drills
 *  are never pulled for that age. pass-in-dribble-in: U13+ (11v11 has throw-ins). throw-ins: U9-U10 (pass-in/dribble-in format). */
/** v2.29: +50 rows, same list as the coverage matrix (position/unit U9-U12, MD/recovery U9-U10, MD-4..MD-2 U11-U12). */
export const NOT_APPLICABLE_TOPIC_AGE = {
  'pass-in-dribble-in': (age) => age >= 13,
  'throw-ins': (age) => age <= 10,
  // v2.29 (captain, UEFA): position/unit topics are not trained as such at U9-U12 (32 rows)
  'defensive-line': (age) => age <= 12,
  'midfield-unit': (age) => age <= 12,
  'front-line': (age) => age <= 12,
  'by-position-centre-back': (age) => age <= 12,
  'by-position-full-back': (age) => age <= 12,
  'by-position-central-midfield': (age) => age <= 12,
  'by-position-winger': (age) => age <= 12,
  'by-position-striker': (age) => age <= 12,
  // v2.29: match-day load cycle - none at U9-U10 (12 rows); the heavy MD-4..MD-2 days not at U11-U12 (6 rows)
  'md-minus-4': (age) => age <= 12,
  'md-minus-3': (age) => age <= 12,
  'md-minus-2': (age) => age <= 12,
  'md-minus-1': (age) => age <= 10,
  'md-plus-1': (age) => age <= 10,
  'recovery': (age) => age <= 10,
};
/** v2.29: the clear message for a topic that is not trained at this age (the topic stays in the menu). */
export const NOT_APPLICABLE_MSG = {
  he: 'הנושא הזה לא מתאים לגיל הזה, ולכן אין לו אימון. אפשר לבחור נושא אחר או גיל אחר.',
  en: 'This topic is not trained at this age, so there is no session for it. Please pick another topic or another age.',
};
export function isTopicNotApplicable(sub, ageYears) { return !!(sub && NOT_APPLICABLE_TOPIC_AGE[sub]?.(Number(ageYears))); }

export function noSessionResult(reason = 'part-fit') {
  return { noSession: true, reason, message: { ...(reason === 'not-applicable' ? NOT_APPLICABLE_MSG : NO_SESSION_YET) } };
}

export function isNoSession(s) {
  return !s || s.noSession === true;
}
