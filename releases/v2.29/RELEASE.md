# v2.29

- Build time: 2026-12-12 10:10:42 Asia/Jerusalem
- standalone.html: 15623300 bytes, sha256 `b8db197dc872331435915e55a15a2fea9465d85b17ac1a5540a5a9e02b30dc15`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.29 gates (2026-12-12 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.29-gates.log (started 09:49 by the previous run, finished 10:09), GATES_EXIT=0. Single run, not re-run. No source/data file changed after the run started.

- npm test 618 tests, 618 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking, local 4; report /workspace/release-notes/v2.29-count-mismatches.md
- lint:diagram-fit: overflow 0 - overlap 0 - blocking 0 - 531 drills
- lint:glossary: 0
- lint:mobile-overlap OK; lint:en-no-hebrew OK (shown 531, templates 46); lint:token-spacing OK; lint:viewport-fit OK
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1380 no-session / 0 violations, uncovered 0 (coverage 742/742, excl. pass-in-dribble-in U13-U18, throw-ins U9-U10, position/unit U9-U12, MD/recovery U9-U10, MD-4..MD-2 U11-U12)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1372 plans / 0

Test changes: hidden-drills allowlist 510 -> 531 (B14 r1: +21, none hidden). Coverage denominator 792 -> 742 (50 not-applicable U9-U12 rows removed, captain decision). New tests/v229-exclusions-pcb.test.js (8 tests: 50 exclusions + runtime guard, pressure-cover-balance HE label & synonyms).
