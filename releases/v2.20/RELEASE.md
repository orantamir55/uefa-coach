# v2.20

- Build time: 2026-12-05 10:19:57 Asia/Jerusalem
- standalone.html: 10066350 bytes, sha256 `57c091ceda1656fc9465ea1fb5f2dd1141341d45488871c092234c5b59aca46e`
- Library snapshot: data/session_framework.pinned.json — sha256 `7b38b2ed201d6e9c196994b73a0fabda0b33f1a917aac2643fd6717d9976addf`, source mtime 2026-11-28 14:21:20 Asia/Jerusalem, pinned 2026-11-28 14:21:31 Asia/Jerusalem, validate:v2 0 errors / 0 warnings
- Frozen: this folder is never modified after it is cut (npm run release refuses to overwrite).

## Gates
# v2.20 gates (2026-12-05 10:19 Asia/Jerusalem)

Official `npm run gates`, exit 0.

- npm test 594/594
- validate:v2 0 errors
- print-rtl: 617/617 lines in order, min full-print LCS 98.7%
- lint:hebrew: 0 errors (library spelling 15, report-only); pin md5 47900e93 unchanged
- lint:counts: 168 mismatches, 0 blocking, local 4; report `/workspace/release-notes/v2.20-count-mismatches.md`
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
# v2.20 notes

Base v2.19 (sha cd3b5214…). Pin md5 47900e93 unchanged. 1e untouched. v2.19 standalone not overwritten.

- Version label: every screen header (home, plan, field) shows the build version (e.g. v2.20) in HE and EN, from `data/app-version.json` / `window.__APP_VERSION__` / `version.json` (the build), not a hardcoded string. Small and discreet (`.app-version`). Test: `tests/app-version.test.js`.
- `publish-release.sh` now sets `git config --local user.name/email` in the target repo from `GIT_USER_NAME` / `GIT_USER_EMAIL`, else the global git config, else the repo's existing identity. `bash -n` and `--dry-run` checked; not run for real. No publish.
