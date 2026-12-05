# v2.21

- Build time: 2026-12-05 11:30:10 Asia/Jerusalem
- standalone.html: 10363050 bytes, sha256 `4a3ba190e665d8062bb0b00896ffce2a97ad98ab5de044aec248f7cc71d6e95a`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.21 gates (2026-12-05 Asia/Jerusalem)

Official `npm run gates`, exit 0.

- npm test 596/596
- validate:v2 0 errors
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors (library spelling 15, report-only); pin md5 47900e93 unchanged
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.21-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 265 drills
- lint:glossary: 0
- lint:mobile-overlap: 265 shown · failing 0
- lint:en-no-hebrew: shown 265, templates 46 · OK 0 hits
- lint:token-spacing: shown=265 measured=265 failing-diagrams=0 · exit 0
- lint:viewport-fit: shown=265 measured=265 failing=0 overflows=0 · exit 0
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 2552 no-session / 0 violations, uncovered 341 (coverage 419/760)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 884 plans / 0

## Notes
# v2.21 notes

Base v2.20 (sha 57c091ce…). Pin md5 47900e93 unchanged. 1e untouched. v2.20 standalone not overwritten. No publish.

- Batch 6 r1 merged only from locked copies in data/inputs: EN `batch-b6-en-7c6dfc0a9c3d4c9b5c5e6d9d1f91b918.json` (md5 7c6dfc0a9c3d4c9b5c5e6d9d1f91b918), HE `batch-b6-he-a39a423331b0a86c0bfca7c571bf9dba.json` (md5 a39a423331b0a86c0bfca7c571bf9dba). 17 drills, 0 unmapped labels. Companion tags file in team-handoff/b6-work was not used as a merge source (no approved md5); part-fit uses deriveFits from slotRole.
- Hidden, not rewritten: `drill-u14-dl-act-5v5-plus-gk-step-up-together` (lint:counts blocking: name «1 מול 5» / «a back four plus one against five attackers» ≠ organisation/diagram 5v5+GK on two stations). 16 B6 drills shown. Shown 265 / 46 templates / 65 hidden. Coverage 419/760.
- Age field two-way sync: picking a group writes the years field value (U13→13; ranges use the upper edge; adults empty). Typing an age still selects the matching group via the existing mapping. Cause: `placeholder="12"` plus the chip path clearing `homeAgeYears`, so a selected U13 showed an empty field with a grey 12. Test: `tests/home-age-years-sync.test.js`. PTP/11v11 boundaries unchanged.
