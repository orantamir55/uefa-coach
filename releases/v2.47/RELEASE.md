# v2.47

- Build time: 2026-12-25 23:17:26 Asia/Jerusalem
- standalone.html: 26075706 bytes, sha256 `8b29bdf5bb4b53f12ed9d69da55cd686f8460b708ed07a434b7ed1456a8a37ec`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.47 gates (2026-12-25 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.47-gates.log (started 22:49, finished 23:16), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking; lint:glossary 0; hunspell he_IL OK. 1 drill hidden.
Hidden drills for v2.47 (1): drill-u14-cb-prac-10v10-plus-2gk-the-centre-back-brings-it-into-midfield (existing; coach-v5 M5, 10v10+2GK name kept after fewer-players 20+2 to 12).
Captain fix #1: shooting-technique Hebrew synonyms added (בעיטות, אימון בעיטות, בעיטה לשער, בעיטות לשער, בעיטה מרחוק); all 5 resolve to shooting-technique.
Captain fix #2: buildSessionV2 over the 10 technique subcategories x applicable ages (106 cells): with 2 goalkeepers (16+2 and 20+2) 104/106 cells use only own-subcategory drills; passing-and-receiving U9 and U10 use receiving-and-first-touch drills in all 7 parts. Matrix: /workspace/release-notes/v2.47-technique-matrix.txt.

- npm test 636 tests, 636 pass, 0 fail (count expectations 953 -> 980 shown, 78 -> 79 hidden in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 925/926 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1153 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.47-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 980 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1208 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1472 plans / 0

Changes: Batch 31 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. shooting-technique Hebrew synonyms added. 1 drill hidden.
Result: 953 -> 980 shown, 78 -> 79 hidden.
