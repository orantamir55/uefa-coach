# v2.46

- Build time: 2026-12-25 03:15:16 Asia/Jerusalem
- standalone.html: 25456357 bytes, sha256 `6cc4113fb0f1e8ed022e2a534bced77ff134bcf4b06b6b0bffc668c272c90e2f`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.46 gates (2026-12-25 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.46-gates.log (started 02:47, finished 03:14), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking; lint:glossary 0; hunspell he_IL OK. 2 drills hidden.
Hidden drills for v2.46 (2): drill-u15-pbl-fg-11v11-find-the-free-player-between-the-lines (B30 r1; harsh-requests topic-c21 silent-fallback, gap-message-missing-label); drill-u14-sw-prac-10v10-plus-2gk-the-long-pass-to-the-far-side (existing; coach-v5 M5, 10v10+2GK name kept after fewer-players 20+2 to 12).

- npm test 636 tests, 636 pass, 0 fail (count expectations 927 -> 953 shown, 76 -> 78 hidden in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 925/926 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1153 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.46-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 953 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1208 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1472 plans / 0

Changes: Batch 30 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 2 drills hidden.
Result: 927 -> 953 shown, 76 -> 78 hidden.
