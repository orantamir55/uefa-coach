# v2.22

- Build time: 2026-12-11 19:27:45 Asia/Jerusalem
- standalone.html: 11397292 bytes, sha256 `e1f902197d274ce163ee6af5d19da327491ff62eb189b417a6e051ea7c56c816`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.22 gates (2026-12-11 Asia/Jerusalem)

Official `npm run gates`: npm test … print-rtl from /tmp/b7g/official-gates2.log (0 failures), lint:hebrew … lint:11v11-part4 re-run after installing hunspell/hunspell-he, all exit 0.

- npm test 599 tests, 597 pass, 0 fail, 2 skipped (incl. technique P1 topic-tie suite, all pass)
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors, 0 spelling warnings
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.22-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 320 drills
- lint:glossary: 0
- lint:mobile-overlap: 320 shown · failing 0
- lint:en-no-hebrew: shown 320, templates 46 · OK 0 hits
- lint:token-spacing: shown=320 measured=320 failing-diagrams=0 · OK
- lint:viewport-fit: shown=320 measured=320 failing=0 overflows=0 · OK
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 2445 no-session / 0 violations, uncovered 291 (coverage 509/800)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 982 plans / 0
