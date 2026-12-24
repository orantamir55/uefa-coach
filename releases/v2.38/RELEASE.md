# v2.38

- Build time: 2026-12-24 12:46:55 Asia/Jerusalem
- standalone.html: 20433001 bytes, sha256 `229917238fd3f7539466799eb132c0d50b72b9a9aa36dd1aea0f34cc724a5d39`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.38 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.38-gates.log (started 12:15), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 30/30 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5); lint:counts 0 blocking, lint:glossary 0. No B22 drill needed hiding.
Hidden B22 drills (0).

- npm test 636 tests, 636 pass, 0 fail (count expectations 708 -> 736 shown, hidden 71 unchanged in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 925/926 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.38-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 736 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0); lint:viewport-fit OK (0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1216 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 22 (EN r2 + HE r1, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 0 B22 drills hidden.
Result: 708 -> 736 shown, 71 hidden (unchanged).
