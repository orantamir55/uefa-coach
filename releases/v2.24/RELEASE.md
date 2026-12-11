# v2.24

- Build time: 2026-12-11 22:28:50 Asia/Jerusalem
- standalone.html: 12238945 bytes, sha256 `dd6753d0d21b619394245fe8e570ec4be1adebaaf8ae7b6e7a870d59ee8a774e`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.24 gates (2026-12-11 Asia/Jerusalem)

Official `npm run gates` → /tmp/gates224.log, one run, GATES_EXIT=0.

- npm test 605 tests, 605 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors (library spelling 15, report only)
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.24-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 361 drills
- lint:glossary: 0
- lint:mobile-overlap: 361 shown · failing 0
- lint:en-no-hebrew: shown 361, templates 46 · OK 0 hits
- lint:token-spacing: shown=361 measured=361 failing-diagrams=0 · OK
- lint:viewport-fit: shown=361 measured=361 failing=0 overflows=0 · OK
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 2196 no-session / 0 violations, uncovered 240 (coverage 554/794, excl. not-applicable pass-in-dribble-in U13–U18)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1046 plans / 0
