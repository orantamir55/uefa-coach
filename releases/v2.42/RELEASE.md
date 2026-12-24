# v2.42

- Build time: 2026-12-24 20:39:21 Asia/Jerusalem
- standalone.html: 22966083 bytes, sha256 `7886bd13c20469a7fec40f2aef3f84f4f71bde9fbb2085665095d3f08acf5417`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.42 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.42-gates.log (started 20:05, finished 20:38), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking, lint:glossary 0. 1 B26 drill hidden: drill-u15-swi-prac-6v4-plus-gk-draw-them-in-and-switch-to-the-far-side (npm test: harsh-requests silent-fallback / missing gap notice, coach-v5 M5).
Hidden B26 drills (1).

- npm test 636 tests, 636 pass, 0 fail (count expectations 820 -> 847 shown, 71 -> 72 hidden in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 922/923 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.42-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 847 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1210 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 26 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 1 B26 drill hidden (not rewritten).
Result: 820 -> 847 shown, 71 -> 72 hidden.
