# v2.36

- Build time: 2026-12-24 09:36:03 Asia/Jerusalem
- standalone.html: 19153909 bytes, sha256 `ca5ed619af9dc175e1324421005600ed49631a0b0377e867e00cf7bed247c024`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.36 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.36-gates.log (started 09:10), GATES_EXIT=0. No source/data file changed after the run.
Earlier attempts: attempt 1 stopped at npm test on tests/coach-v5.test.js M5 (log kept at /workspace/v236-work/v2.36-gates.attempt1-coach-v5.log); attempt 2 stopped at lint:counts (/workspace/v236-work/v2.36-gates.attempt2-lint-counts.log); attempt 3 stopped on a print-one-page browser timeout (/workspace/v236-work/v2.36-gates.attempt3-print-timeout.log). A later run (started 09:03) was interrupted by a wall-clock limit with tests/v2-schema-sweep.test.js cancelled, 618 pass / 0 fail (log kept at /workspace/v236-work/v2.36-gates.interrupted-0903.log).
Hidden B20 r1 drills (2, hidden not rewritten): drill-u9-ca-p4-6v6-plus-2gk-a-friend-at-the-corner (lint:counts, essence says «2 נגד 1» vs 6v6+2GK) and drill-u14-gkd-prac-10v10-plus-2gk-the-goalkeeper-plays-out-in-two-touches (npm test coach-v5 M5; hidden together with the corner drill, the pair passes M5).

- npm test 636 tests, 636 pass, 0 fail (count expectations 655 -> 681 shown, hidden 68 -> 70 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 910/911 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.36-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 681 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0); lint:viewport-fit OK (0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1287 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1452 plans / 0

Changes: Batch 20 r1 (28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 2 B20 drills hidden.
Result: 655 -> 681 shown, 68 -> 70 hidden.
