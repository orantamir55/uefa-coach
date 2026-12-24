# v2.44

- Build time: 2026-12-25 00:14:14 Asia/Jerusalem
- standalone.html: 24176311 bytes, sha256 `c1ab660ac6419f3d9686278c03c1fca408171955ef8fdcc485d143895c1523a4`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.44 gates (2026-12-25 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.44-gates.log (started 23:39, finished 00:13), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 45/45 (hidden-drills, v230-drill-card, harsh-requests, coach-v5); hunspell he_IL OK. 3 drills hidden: drill-u14-swi-prac-6v4-plus-gk-diagonal-change-of-side and drill-u17-cmp-act-5v5-plus-gk-shift-together-to-the-ball-side (npm test: harsh-requests topic-c20 / gap-nat-12 silent fallback and the co-named topic test), drill-u14-bu-prac-10v10-plus-2gk-count-the-pressers (npm test: coach-v5 M5 20+2 -> 12 title scaling).
Hidden drills for v2.44 (3).

- npm test 636 tests, 636 pass, 0 fail (count expectations 874 -> 899 shown, 73 -> 76 hidden in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 901/902 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1153 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.44-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 899 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1210 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 28 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 3 drills hidden (not rewritten).
Result: 874 -> 899 shown, 73 -> 76 hidden.
