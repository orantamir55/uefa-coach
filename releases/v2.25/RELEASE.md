# v2.25

- Build time: 2026-12-11 23:36:06 Asia/Jerusalem
- standalone.html: 12603935 bytes, sha256 `65668a027a4ce258cbe85a785e6848b6cbe87e577c799d54e7a1a83befdb149f`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.25 gates (2026-12-11 Asia/Jerusalem)

Official `npm run gates` → /tmp/gates225.log. First run: 2 test failures (fixed, see below). Re-run: GATES_EXIT=0.

- npm test 605 tests, 605 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.25-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 378 drills
- lint:glossary: 0
- lint:mobile-overlap: failing 0, overlap-pairs 0
- lint:en-no-hebrew: shown 378, templates 46 · OK 0 hits
- lint:token-spacing: shown=378 measured=378 failing-diagrams=0 · OK
- lint:viewport-fit: shown=378 measured=378 failing=0 overflows=0 · OK
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1902 no-session / 0 violations, uncovered 158 (coverage 636/794, excl. not-applicable pass-in-dribble-in U13–U18)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1241 plans / 0

## First-run failures and fixes
- tests/coach-v5 ball-size sweep, "U13 seed 2026 leaked size 5": false positive. The B10 drill name ends in "…על הכדור" and the next line is "5v5 plus a goalkeeper…", so `כדור\s*5` matched across the line break. No real size-5 mention. The size-5 leak regex now ignores a following "v" / "נגד".
- tests/harsh-requests: gap-he/en-speed-repeated-sprint-with-ball and gap-he/en-md-minus-1 now return plans on the requested topic built from B10 drills, so their bank expectation changed from gap to plan.
