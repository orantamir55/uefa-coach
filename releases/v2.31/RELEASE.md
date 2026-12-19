# v2.31

- Build time: 2026-12-18 20:07:18 Asia/Jerusalem
- standalone.html: 16021613 bytes, sha256 `ec94647c597b183ecfbec294d16703cde2b685fee6887a7e53e091a873b33fd4`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.31 gates (2026-12-18 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.31-gates.log (started 19:45), GATES_EXIT=0. Single run, not re-run. No source/data file changed after the run.

- npm test 636 tests, 636 pass, 0 fail (count expectations 531 -> 547 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 851/852 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1150 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.31-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 547 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (547, 0); lint:viewport-fit OK (547, 0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1374 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1378 plans / 0

Changes: Batch 15 r2 (16 drills) merged, 531 -> 547 shown, 64 hidden, none of B15 hidden. B15 Hebrew defensive-cover terminology changed to «חיפוי»/«מחפה» (captain), with the two captain follow-up fixes: «צל הכיסוי» (cover shadow) kept, and «כדי לסגור את מסירת הפיצול». Glossary exception in scripts/lib/glossary.mjs widened for defensive-cover «חיפוי» (prefixed forms included); «צל החיפוי» and cladding/topic cues stay banned. v2.30 card layout unchanged.
