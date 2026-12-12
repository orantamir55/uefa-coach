/** v2.23: coverage matrix = every taxonomy topic x ages 9..18, minus rows that do not exist by definition.
 *  pass-in-dribble-in is a younger-format restart (pass/dribble instead of a throw-in); from U13 the game is 11v11 with throw-ins,
 *  so U13..U18 rows are not applicable. The topic stays in the menu (no hiding); selecting it at U13+ shows the "no such session yet" message. */
export const COVERAGE_AGES = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
/** v2.28 (captain): throw-ins U9-U10 are not applicable either (that format restarts with a pass-in/dribble-in; the throw-in
 *  drills are written for U11-U12). Mirrored at runtime by js/part-fit.js NOT_APPLICABLE_TOPIC_AGE. Denominator 800 -> 792. */
/** v2.29 (captain): +50 rows (32 position/unit U9-U12, 12 MD/recovery U9-U10, 6 heavy MD U11-U12). Denominator 792 -> 742. */
export const NOT_APPLICABLE = {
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
export function isNotApplicable(sub, age) { return !!NOT_APPLICABLE[sub]?.(age); }
