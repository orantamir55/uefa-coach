/** v2.23: coverage matrix = every taxonomy topic x ages 9..18, minus rows that do not exist by definition.
 *  pass-in-dribble-in is a younger-format restart (pass/dribble instead of a throw-in); from U13 the game is 11v11 with throw-ins,
 *  so U13..U18 rows are not applicable. The topic stays in the menu (no hiding); selecting it at U13+ shows the "no such session yet" message. */
export const COVERAGE_AGES = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
/** v2.28 (captain): throw-ins U9-U10 are not applicable either (that format restarts with a pass-in/dribble-in; the throw-in
 *  drills are written for U11-U12). Mirrored at runtime by js/part-fit.js NOT_APPLICABLE_TOPIC_AGE. Denominator 800 -> 792. */
export const NOT_APPLICABLE = { 'pass-in-dribble-in': (age) => age >= 13, 'throw-ins': (age) => age <= 10 };
export function isNotApplicable(sub, age) { return !!NOT_APPLICABLE[sub]?.(age); }
