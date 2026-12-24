# v2.37

- Build time: 2026-12-24 11:08:08 Asia/Jerusalem
- standalone.html: 19775068 bytes, sha256 `5915381dd9aa367f02b81ad17a9e69758738466a2bd553b44e814b0bb66c932c`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.37 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.37-gates.log (started 10:40), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: first pass 29/30, tests/coach-v5.test.js M5 failed because the B21 drill drill-u14-bu-prac-10v10-plus-2gk-drop-between-the-centre-backs was placed in a whole phase of the U13 20+2 in-possession plan (seed 42) and kept its 10v10+2GK name after fewer-players 20+2 to 12. The drill was hidden (not rewritten) and the pre-check re-run passed 30/30; lint:counts 0 blocking, lint:glossary 0.
Hidden B21 r1 drills (1, hidden not rewritten): drill-u14-bu-prac-10v10-plus-2gk-drop-between-the-centre-backs (npm test coach-v5 M5).

- npm test 636 tests, 636 pass, 0 fail (count expectations 681 -> 708 shown, hidden 70 -> 71 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 910/911 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.37-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 708 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0); lint:viewport-fit OK (0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1287 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1452 plans / 0

Changes: Batch 21 r1 (28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 1 B21 drill hidden.
Result: 681 -> 708 shown, 70 -> 71 hidden.
