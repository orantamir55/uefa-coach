# v2.39

- Build time: 2026-12-24 15:21:33 Asia/Jerusalem
- standalone.html: 21066296 bytes, sha256 `d61a11faedffa59a007bff2f8f35fb5cafd06024a0092eac1faa729758e2303e`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.39 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.39-gates.log (finished 15:20), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run: 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking, lint:glossary 0. No B23 drill needed hiding.

Earlier failure (full B23 merge): tests/v222-technique-p1-topic-tie.test.js failed (receiving-and-first-touch U9-U12 and shielding-the-ball U11-U12 at seed 1 got P1 drill-u9-tec-p1-3v3-open-receive from the shared technique pool; same for the running-with-the-ball nearest-sibling plan at U11-U12). Cause: a generator bug, not drill content. buildSessionV2 called allowFor(...) without the youth flag (default false), so the v2.22 rule "U9-U12 technique P1 only from its own topic" was not applied when picking; the pool drill stayed eligible and the rng jitter (+0..4), whose stream shifts with library size, let it beat the topic's own P1. Fix: pass youth to allowFor in js/generator-v2.js (one argument). The 2 B23 drills hidden by the interrupted run were restored; hiding them fixed the tie test only by shifting the rng and broke tests/coach-v5.test.js M5.
Hidden B23 drills (0).

- npm test 636 tests, 636 pass, 0 fail (count expectations 736 -> 764 shown, hidden 71 unchanged in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 925/926 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.39-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 764 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1216 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 23 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 0 B23 drills hidden. Generator fix: youth passed to allowFor in buildSessionV2.
Result: 736 -> 764 shown, 71 hidden (unchanged).
