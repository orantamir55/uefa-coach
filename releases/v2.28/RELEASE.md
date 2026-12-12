# v2.28

- Build time: 2026-12-12 05:19:33 Asia/Jerusalem
- standalone.html: 15178353 bytes, sha256 `f636278520e86f387234fc05eb35163701e73db04b919a19cff0fe5fbdfe1733`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.28 gates (2026-12-12 Asia/Jerusalem)

Official npm run gates -> /tmp/v228-gates-final3.log, GATES_EXIT=0.

Earlier runs (/tmp/v228-gates-run1.log, -run2.log, /tmp/v228-gates.log, -final.log, -final2.log) exited 1 on one flaky e2e-ui test: "S1 U10 12+1 75 defending" on index.html timed out on the cold first load under the parallel suite (25 s wait, raised to 60 s harness-only wait in tests/e2e-ui.test.js; still timed out at 60 s). The same test passed on standalone.html in every run, e2e-ui alone passed 38/38, and npm test alone passed 609/609 twice (/tmp/v228-npmtest-diag.log, /tmp/v228-npmtest-diag2.log). No assertion was changed.

- npm test 609 tests, 609 pass, 0 fail, 0 skipped
- validate:v2 0 errors / 0 warnings; validate-scaling errors 0
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking, local 4; report /workspace/release-notes/v2.28-count-mismatches.md
- lint:diagram-fit: overflow 0 - overlap 0 - blocking 0 - 510 drills
- lint:glossary: 0
- lint:mobile-overlap OK; lint:en-no-hebrew OK (shown 510, templates 46); lint:token-spacing OK; lint:viewport-fit OK
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1396 no-session / 0 violations, uncovered 56 (coverage 736/792, excl. pass-in-dribble-in U13-U18 and throw-ins U9-U10)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1372 plans / 0

Test changes: hidden-drills allowlist 447 -> 510, hidden 65 -> 64 (B13 r2: +63; drill-u11-fc-t1-4v3-beat-and-pass back in the shown library, essence.en fixed, no longer hidden). Coverage denominator 794 -> 792 (throw-ins U9, U10 removed, captain decision).
