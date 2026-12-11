# v2.26

- Build time: 2026-12-12 00:51:53 Asia/Jerusalem
- standalone.html: 13147130 bytes, sha256 `cf7ced43761a89a2111ee81607e510d4d39dcbf75c98929c9c5c7ffe6d332c1c`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.26 gates (2026-12-12 Asia/Jerusalem)

Official `npm run gates` -> /tmp/gates226.log, one run, GATES_EXIT=0.

- npm test 605 tests, 605 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking, local 4; report /workspace/release-notes/v2.26-count-mismatches.md
- lint:diagram-fit: overflow 0 - overlap 0 - blocking 0 - 403 drills
- lint:glossary: 0
- lint:mobile-overlap OK; lint:en-no-hebrew OK (shown 403, templates 46); lint:token-spacing OK; lint:viewport-fit OK
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1771 no-session / 0 violations, uncovered 132 (coverage 662/794)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1372 plans / 0

Test changes: hidden-drills allowlist 378 -> 403; harsh bank: gap-he/en-scanning (U15) now expects a plan (B11 filled it).
