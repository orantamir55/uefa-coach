# v2.40

- Build time: 2026-12-24 17:25:54 Asia/Jerusalem
- standalone.html: 21708609 bytes, sha256 `06c854990f11dcbf8c9ef990eed59eec5fc8ce729534967eceda9b88b220b76d`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.40 gates (2026-12-24 Asia/Jerusalem)

Official npm run gates -> /workspace/release-notes/v2.40-gates.log (started 16:52, finished 17:24), GATES_EXIT=0. No source/data file changed after the run.
Fast pre-check before the run (earlier attempt): 48/48 (hidden-drills, v222-technique-p1-topic-tie, harsh-requests, coach-v5, v230-drill-card); lint:counts 0 blocking, lint:glossary 0. No B24 drill needed hiding.

Earlier attempts: attempt 1 and attempt 2 failed in tests/print-one-page.test.js (matrix case coach-http-s2-u13-75-14p1g-s1212076680-planned11, "timeout waiting for window.__SOCCER_TRAINER__ ... state.data" after 25 s); attempt 3 was aborted by the tool. Diagnosis: the first visit registers the service worker, which takes control and reloads the page once; that reload could abort the in-flight fetch of drills.json (24.1 MB after B24), so the data never arrived. Fix (earlier attempt, test-harness/loader only, no drill content or labels changed): js/load.js retries the JSON fetch up to 4 times when the fetch or the body read is aborted (TypeError); HTTP errors are not retried. scripts/print-check-matrix.mjs unchanged (25 s wait). The official run passed print-one-page (123.9 s).
Hidden B24 drills (0).

- npm test 636 tests, 636 pass, 0 fail (count expectations 764 -> 792 shown, hidden 71 unchanged in tests/hidden-drills.test.js and tests/v230-drill-card.test.js)
- validate:v2 0 errors; validate-scaling errors 0
- print-rtl: OK, 922/923 lines in order, min full-print LCS 98.7%
- lint:hebrew: UI 1152 strings, 0 errors, spelling warnings 0
- lint:counts: 168 mismatches, 0 blocking; report /workspace/release-notes/v2.40-count-mismatches.md
- lint:diagram-fit: overflow 0, overlap 0, blocking 0, 792 drills
- lint:glossary: 0
- lint:mobile-overlap OK (0); lint:en-no-hebrew OK (0 hits); lint:token-spacing OK (0 below threshold); lint:viewport-fit OK (0 outside the frame)
- lint:diagram-phases: issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 1216 no-session / 0 violations, coverage 742/742
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 1470 plans / 0

Changes: Batch 24 r1 (EN + HE, 28 drills) merged as-is from pinned data/inputs copies, no content rewrite. 0 B24 drills hidden. Loader fix: js/load.js retries aborted data fetches.
Result: 764 -> 792 shown, 71 hidden (unchanged).
