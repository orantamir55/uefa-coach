# v2.19

- Build time: 2026-12-05 09:31:10 Asia/Jerusalem
- standalone.html: 10065517 bytes, sha256 `cd3b5214d2927c61abddc3e2222f19bd17a80fb1ccb2963b02f53f9ca66817d1`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.19 gates (2026-12-05 09:30 Asia/Jerusalem)

Official `npm run gates`, exit 0.

- npm test 593/593
- validate:v2 0 errors
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors (library spelling 15, report-only); pin md5 47900e93 unchanged
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.19-count-mismatches.md`
- lint:diagram-fit: overflow 0 · overlap 0 · blocking 0 · 249 drills
- lint:glossary: 0
- lint:mobile-overlap: 249 shown · failing 0
- lint:en-no-hebrew: shown 249, templates 46 · OK 0 hits
- lint:token-spacing: shown=249 measured=249 failing-diagrams=0 · exit 0
- lint:viewport-fit: shown=249 measured=249 failing=0 overflows=0 · exit 0
- lint:diagram-phases: overlay 11, issues 0, blocking 0
- lint:part-fit: templates 0, sweep 4000 / 2728 no-session / 0 violations, uncovered 395 (coverage 365/760)
- lint:11v11-part4: templates 0, sweep 2329 U13+ / 818 plans / 0

## Notes
# v2.19 notes

Base v2.18 (sha f513e077…). Pin md5 47900e93 unchanged. 1e untouched. Contrast relaxation stayed reverted.

- B5 r1 merged only from locked copies: EN `a514c06d1dcbc70c8ca738c40f126e6b`, HE `cfaf5cc6644f4c7b34533edf03c7f14d` (43 drills, 0 unmapped labels).
- Hidden, not rewritten (3): `drill-u13-blk-act-5v5-plus-1-hold-the-middle-zone` (token-spacing 28px < 36px); `drill-u11-1v1d-p4-7v7-pirates-win-the-ball` and `drill-u11-1v1d-t1-1v1-in-seven-lanes` (lint:counts essence 1v1 ≠ 7v7).
- Shown 249 (209 + 43 − 3). Hidden 64. Coverage 365/760 (was 284/760).
- PWA auto-update: network-first for index.html and version.json (cache fallback offline); skipWaiting + clients.claim; cache `iman-mutam-v2.19`; delete old caches on activate; `registration.update()` on load and visibilitychange; one reload on controllerchange (flag + sessionStorage). Manifest scope/start_url `./`. Test `tests/pwa-auto-update.test.js` passed.
- New Pages URL (captain publishes, not this freeze): https://orantamir55.github.io/uefa-coach/. `publish-release.sh --dry-run` prints the steps with no network. Legacy banner at `releases/v2.19/legacy-banner/index.html` (link only; no unregister SW). `--legacy-banner` dry-run targets the old uefa-trainer repo. Do not publish from this freeze.
