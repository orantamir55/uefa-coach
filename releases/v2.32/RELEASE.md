# v2.32

- Build time: 2026-12-24 01:49:10 Asia/Jerusalem
- standalone.html: 16652988 bytes, sha256 `30c4c1b8334e295ce1533fac4f399c75b53555c9a001b6c24c5e8746add5cda0`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.32 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.32-gates.log (started 01:26), GATES_EXIT=0. No source/data file changed after the run.
Earlier attempt at 01:15 stopped at lint:hebrew with exit 2 because hunspell was not on PATH after the box refresh (npm test 634 pass, 0 fail, 2 hunspell tests skipped). hunspell was restored from the existing local install /home/box/.local/hs (on PATH/DICPATH), then the full suite was run again. The attempt log is kept at /workspace/v232-work/v2.32-gates.attempt1-no-hunspell.log.

- npm test 636 tests, 636 pass, 0 fail (count expectations 547 -> 574 shown, hidden 64 -> 65 in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 851/852 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1150 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.32-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 574 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (574, 0); lint:viewport-fit OK (574, 0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1354 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1396 plans / 0

Changes: Batch 16 r1 (28 drills) merged as-is, no content rewrite. One B16 drill hidden, not edited: drill-u11-rec-p1-5v2-first-touch-over-the-line (U11-U12). With it shown, U9-U10 receiving-and-first-touch plans took the shared technique-pool P1 drill-u9-tec-p1-3v3-open-receive (passing-and-receiving), and tests/v222-technique-p1-topic-tie.test.js failed. Result: 547 -> 574 shown, 64 -> 65 hidden.
