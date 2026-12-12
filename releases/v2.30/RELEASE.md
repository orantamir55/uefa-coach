# v2.30

- Build time: 2026-12-12 11:11:33 Asia/Jerusalem
- standalone.html: 15644065 bytes, sha256 `f6772b0f1e36803a91105e09fa478cbc998db55cebd66c43867a52124ddd353d`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.30 gates (2026-12-12 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.30-gates.log (started 10:49, background), GATES_EXIT=0. Single run, not re-run. No source/data file changed after the run started.

- npm test 636 tests, 636 pass, 0 fail (618 + 18 new in tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 857/858 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1150 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.30-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 531 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (531, 0); lint:viewport-fit OK (531, 0)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1380 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1372 plans / 0

Changes: Oran's sharp drill card (HE+EN): «מהלך התרגיל» next to the diagram, chips, 2–3 «ניקוד וחוקים» bullets, «דגשי אימון», collapsed «פרטים נוספים». Deterministic extractor in js/render-v2.js (drillCardModel), data/drills.json untouched. Field-sheet print hides chips and «פרטים נוספים» (one page 104/104).
