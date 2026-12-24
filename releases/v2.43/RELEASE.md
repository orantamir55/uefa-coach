# v2.43

- Build time: 2026-12-24 22:00:30 Asia/Jerusalem
- standalone.html: 23597430 bytes, sha256 `cfe80fb1d94a11fd4aff4c6f302bb3af8c8310b306f385b7231d6f475927df28`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.43 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.43-gates.log (started 21:26, finished 21:55), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking, lint:glossary 0. 1 B27 drill hidden: drill-u15-pcb-fg-11v11-press-with-cover-behind (npm test: harsh-requests gap-nat-1 silent-fallback / missing gap notice).
Hidden B27 drills (1).

- npm test 636 tests, 636 pass, 0 fail (count expectations 847 -> 874 shown, 72 -> 73 hidden in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 922/923 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1153 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.43-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 874 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1210 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 27 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 1 B27 drill hidden (not rewritten).
Result: 847 -> 874 shown, 72 -> 73 hidden.
