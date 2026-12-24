# v2.35

- Build time: 2026-12-24 07:19:15 Asia/Jerusalem
- standalone.html: 18542085 bytes, sha256 `4e79083ddd5a63e3016a612914cfd53773a7ada24dd47af095abe3e6c8b06c4a`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.35 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.35-gates.log (started 06:55), GATES_EXIT=0. No source/data file changed after the run.
Attempt 1 (started 06:44) stopped at npm test, 635/636: tests/print-one-page.test.js failed on one matrix case (coach-http-s2-u13-75-14p1g-s1212076680-planned11) with a browser load timeout ("timeout waiting for window.__SOCCER_TRAINER__"), not a page-count or content failure. The same test alone then passed 104/104. Log kept at /workspace/v235-work/v2.35-gates.attempt1-print-timeout.log.
Pre-check before the run (tests/hidden-drills.test.js, tests/v222-technique-p1-topic-tie.test.js, tests/harsh-requests.test.js): 20/20 pass, log /workspace/v235-work/precheck.log. No B19 drill needed hiding.

- npm test 636 tests, 636 pass, 0 fail (count expectations 627 -> 655 shown, hidden stays 68 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 894/895 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.35-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 655 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0); lint:viewport-fit OK (0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1287 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1452 plans / 0

Changes: Batch 19 r1 (28 drills) merged as-is by scripts/apply-v235-b19.mjs from pinned data/inputs copies, no content rewrite. No B19 drill hidden.
Result: 627 -> 655 shown, 68 hidden (unchanged).
