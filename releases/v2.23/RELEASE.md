# v2.23

- Build time: 2026-12-11 21:22:29 Asia/Jerusalem
- standalone.html: 11677837 bytes, sha256 `5407811c9600ffb5c9625cbd5c05514dc77fa01e8fd647117b224eb65ad214cb`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.23 gates (2026-12-11 Asia/Jerusalem)

Official `npm run gates` → /tmp/gates223c.log. The run was killed during lint:part-fit without printing GATES_EXIT (every gate before it had passed). lint:part-fit and lint:11v11-part4 were then re-run on their own; both exited 0.

- npm test 605 tests, 605 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors (library spelling 15, report only)
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.23-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 332 drills
- lint:glossary: 0
- lint:mobile-overlap: 332 shown · failing 0
- lint:en-no-hebrew: shown 332, templates 46 · OK 0 hits
- lint:token-spacing: shown=332 measured=332 failing-diagrams=0 · OK
- lint:viewport-fit: shown=332 measured=332 failing=0 overflows=0 · OK
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit (re-run, exit 0): templates 0, sweep 4000 / 2406 no-session / 0 violations, uncovered 267 (coverage 527/794, excl. not-applicable pass-in-dribble-in U13–U18)
- lint:11v11-part4 (exit 0): templates 0, sweep 2329 U13+ / 1021 plans / 0
