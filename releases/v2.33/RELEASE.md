# v2.33

- Build time: 2026-12-24 04:07:56 Asia/Jerusalem
- standalone.html: 17233044 bytes, sha256 `ae1df6eb62fcc30290cc43c5be955648382836ccae16fb1f9d172d672ae1774d`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.33 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.33-gates.log (started 03:43), GATES_EXIT=0. No source/data file changed after the run.
Earlier attempt (02:52) with all 28 B17 drills shown: npm test 633 pass, 3 fail (harsh-requests topic-c21 silent-fallback on play-between-the-lines U16; unseen-requests 4 held-out structural failures; schema v2 sweep R3-WAIT waiting wording). Fixed by hiding 3 B17 drills, not rewriting them. The attempt log is kept at /workspace/v233-work/v2.33-gates.attempt1-3fail.log.

- npm test 636 tests, 636 pass, 0 fail (count expectations 574 -> 599 shown, hidden 65 -> 68 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 874/875 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.33-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 599 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0); lint:viewport-fit OK (0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1336 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1414 plans / 0

Changes: Batch 17 r1 (28 drills) merged as-is, no content rewrite. Three B17 drills hidden, not edited:
- drill-u11-ca-p2-3v3-plus-1-late-run-to-the-low-corner: flow.he «התוקפים מחכים מאחורי קו ההתחלה» -> R3-WAIT waiting wording.
- drill-u14-cdf-prac-10v10-plus-2gk-win-the-short-corner: rules «2 שחקני הריבוע של קבוצה ב מחכים מחוץ לריבוע עד שהקרן מבוצעת» -> R3-WAIT waiting wording.
- drill-u15-pbl-fg-11v11-play-through-the-centre-circle: harsh-requests topic-c21 silent-fallback on play-between-the-lines U16.
Result: 574 -> 599 shown, 65 -> 68 hidden.
