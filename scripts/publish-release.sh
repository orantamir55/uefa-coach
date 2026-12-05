#!/usr/bin/env bash
# Publish a soccer-trainer release to GitHub Pages.
# Usage: publish-release.sh <version> [--dry-run] [--legacy-banner]
# Default target (v2.19+): orantamir55/uefa-coach → https://orantamir55.github.io/uefa-coach/
#   --dry-run         print the steps; no network, no git write, no gh
#   --legacy-banner   push releases/<ver>/legacy-banner/ to the OLD repo (uefa-trainer)
#
# When not dry-run: create the repo if missing (gh repo create), copy web/ to docs/,
# commit, push, enable Pages from main /docs.
set -euo pipefail

DRY_RUN=0
LEGACY_BANNER=0
VERSION=""
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --legacy-banner) LEGACY_BANNER=1 ;;
    -h|--help)
      echo "Usage: $0 <version> [--dry-run] [--legacy-banner]" >&2
      exit 0
      ;;
    v[0-9]*.[0-9]*) VERSION="$arg" ;;
    *)
      echo "Unknown argument: $arg" >&2
      echo "Usage: $0 <version> [--dry-run] [--legacy-banner]" >&2
      exit 2
      ;;
  esac
done
if [[ ! "$VERSION" =~ ^v[0-9]+\.[0-9]+$ ]]; then
  echo "Usage: $0 <version> [--dry-run] [--legacy-banner]   e.g. $0 v2.19 --dry-run" >&2
  exit 2
fi

SRC="${SRC:-/workspace/soccer-trainer-v2}"
OWNER="${OWNER:-orantamir55}"
# New Pages site. Override with REPO_NAME / PAGES_URL / REPO_DIR if needed.
REPO_NAME="${REPO_NAME:-uefa-coach}"
PAGES_URL="${PAGES_URL:-https://${OWNER}.github.io/${REPO_NAME}/}"
REPO_DIR="${REPO_DIR:-/workspace/${REPO_NAME}-repo}"
# Old site, used only with --legacy-banner.
LEGACY_REPO_NAME="${LEGACY_REPO_NAME:-uefa-trainer}"
LEGACY_REPO_DIR="${LEGACY_REPO_DIR:-/workspace/uefa-trainer-repo}"
LEGACY_PAGES_URL="${LEGACY_PAGES_URL:-https://${OWNER}.github.io/${LEGACY_REPO_NAME}/}"

# Local commit identity in the target repo (captain should not have to set this by hand).
GIT_USER_NAME="${GIT_USER_NAME:-$(git config --global user.name 2>/dev/null || true)}"
GIT_USER_EMAIL="${GIT_USER_EMAIL:-$(git config --global user.email 2>/dev/null || true)}"
if [[ -z "${GIT_USER_NAME}" && -d "${REPO_DIR:-}/.git" ]]; then
  GIT_USER_NAME="$(git -C "$REPO_DIR" config --local user.name 2>/dev/null || true)"
fi
if [[ -z "${GIT_USER_EMAIL}" && -d "${REPO_DIR:-}/.git" ]]; then
  GIT_USER_EMAIL="$(git -C "$REPO_DIR" config --local user.email 2>/dev/null || true)"
fi
set_repo_identity() {
  local dir="$1"
  [[ -d "$dir/.git" ]] || return 0
  if [[ -z "$GIT_USER_NAME" ]]; then
    GIT_USER_NAME="$(git -C "$dir" config --local user.name 2>/dev/null || true)"
  fi
  if [[ -z "$GIT_USER_EMAIL" ]]; then
    GIT_USER_EMAIL="$(git -C "$dir" config --local user.email 2>/dev/null || true)"
  fi
  if [[ -n "$GIT_USER_NAME" ]]; then git -C "$dir" config --local user.name "$GIT_USER_NAME"; fi
  if [[ -n "$GIT_USER_EMAIL" ]]; then git -C "$dir" config --local user.email "$GIT_USER_EMAIL"; fi
  if [[ -z "$GIT_USER_NAME" || -z "$GIT_USER_EMAIL" ]]; then
    echo "git user.name/email still unset for $dir; set GIT_USER_NAME and GIT_USER_EMAIL." >&2
    return 1
  fi
  echo "git identity in $dir: $GIT_USER_NAME <$GIT_USER_EMAIL>"
}
FILE_LIST="${FILE_LIST:-/workspace/team-handoff/${VERSION}-github-files.txt}"
MAX_BYTES=$((50 * 1024 * 1024))
SOFT_REPO_LIMIT=$((100 * 1024 * 1024))

step() { echo "STEP: $*"; }

if [[ ! -d "$SRC" ]]; then
  echo "Source not found: $SRC" >&2
  exit 1
fi

if [[ "$LEGACY_BANNER" -eq 1 ]]; then
  step "legacy-banner: copy $SRC/releases/$VERSION/legacy-banner/ → ${LEGACY_REPO_DIR}/docs/ (old site ${LEGACY_PAGES_URL})"
  step "legacy-banner: commit, push ${OWNER}/${LEGACY_REPO_NAME}, enable Pages from main /docs"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "DRY-RUN: no network. Would push the legacy banner to ${LEGACY_PAGES_URL}"
    exit 0
  fi
  if [[ ! -f "$SRC/releases/$VERSION/legacy-banner/index.html" ]]; then
    echo "legacy-banner missing: $SRC/releases/$VERSION/legacy-banner/index.html" >&2
    exit 1
  fi
  if [[ ! -d "$LEGACY_REPO_DIR/.git" ]]; then
    echo "Old repo not cloned at $LEGACY_REPO_DIR" >&2
    exit 1
  fi
  echo "ERROR: --legacy-banner apply path is not implemented in this dry-run-only edit; use the captain's run after the freeze." >&2
  # Fall through is avoided: the live copy is implemented below only for the new repo path.
  exit 1
fi

step "target ${OWNER}/${REPO_NAME}  Pages ${PAGES_URL}"
step "create repo ${OWNER}/${REPO_NAME} if it does not exist (gh repo create --public --confirm)"
step "clone or use REPO_DIR=${REPO_DIR}"
step "copy $SRC (filtered) + releases/${VERSION} into the repo"
step "copy releases/${VERSION}/web/ → ${REPO_DIR}/docs/"
step "update README.md with ${PAGES_URL}"
step "set git user.name / user.email locally in ${REPO_DIR} (GIT_USER_NAME/GIT_USER_EMAIL, else global git config, else the repo's existing identity)"
step "commit ${VERSION}, push origin main"
step "enable GitHub Pages from main /docs"
step "wait for Pages build, site ${PAGES_URL}"

if [[ "$DRY_RUN" -eq 1 ]]; then
  echo "DRY-RUN: no network, no git write, no gh. Default URL ${PAGES_URL}"
  echo "DRY-RUN: would set git --local user.name=\"${GIT_USER_NAME:-<unset>}\" user.email=\"${GIT_USER_EMAIL:-<unset>}\" in ${REPO_DIR}"
  if [[ ! -d "$SRC/releases/$VERSION" ]]; then
    echo "NOTE: release folder not yet present: $SRC/releases/$VERSION"
  elif [[ ! -f "$SRC/releases/$VERSION/web/index.html" ]]; then
    echo "NOTE: PWA not yet present: $SRC/releases/$VERSION/web/index.html"
  else
    echo "PWA present: $SRC/releases/$VERSION/web/index.html"
  fi
  exit 0
fi

if [[ ! -d "$SRC/releases/$VERSION" ]]; then
  echo "Release folder not found: $SRC/releases/$VERSION" >&2
  exit 1
fi
if [[ ! -f "$SRC/releases/$VERSION/web/index.html" ]]; then
  echo "PWA missing: $SRC/releases/$VERSION/web/index.html" >&2
  exit 1
fi

# Create the Pages repo if it is missing, then clone it when REPO_DIR is empty.
if ! gh repo view "${OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
  echo "Creating ${OWNER}/${REPO_NAME}"
  gh repo create "${OWNER}/${REPO_NAME}" --public --confirm
fi
if [[ ! -d "$REPO_DIR/.git" ]]; then
  echo "Cloning ${OWNER}/${REPO_NAME} to $REPO_DIR"
  gh repo clone "${OWNER}/${REPO_NAME}" "$REPO_DIR"
fi

export PAGES_URL
python3 - "$SRC" "$REPO_DIR" "$VERSION" "$FILE_LIST" "$MAX_BYTES" << 'PY'
import json, os, shutil, sys
from pathlib import Path

src = Path(sys.argv[1])
dest = Path(sys.argv[2])
version = sys.argv[3]
file_list = Path(sys.argv[4])
max_bytes = int(sys.argv[5])

EXCLUDE_DIR = {
    "node_modules", "backups", ".cache", "dist", "coverage", "target",
    "holdout", "print-check", "screenshots", "screens", "browser-cdp",
}
EXCLUDE_SUFFIX = {".zip", ".tgz"}
RENDER_SUFFIX = {".png", ".pdf", ".jpg", ".jpeg", ".webp", ".gif"}

def is_excluded(rel: Path) -> str | None:
    parts = rel.parts
    if any(p in EXCLUDE_DIR for p in parts):
        return "excluded-dir"
    if rel.suffix.lower() in EXCLUDE_SUFFIX:
        return "archive"
    name = rel.name.lower()
    s = str(rel).lower()
    if rel.suffix.lower() in RENDER_SUFFIX and (
        "screenshot" in s
        or "print-check" in s
        or "diagram-v2" in s
        or (parts and parts[0] == "qa")
        or "results" in parts
        or "render" in s
        or parts[:2] == ("docs", "smoke")
        or parts[:2] == ("docs", "screens")
    ):
        return "screenshot-or-render"
    # Older release binaries stay out to keep the repo under ~100MB.
    # Keep their RELEASE.md / SHA256SUMS. Always keep the named version in full
    # (except we still drop files over max_bytes).
    if parts and parts[0] == "releases" and len(parts) >= 2 and parts[1] != version:
        if rel.name == "standalone.html" or (len(parts) >= 3 and parts[2] == "web"):
            return "older-release-binary"
    return None

candidates = []
if file_list.is_file():
    for line in file_list.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        candidates.append(Path(line))
else:
    for p in src.rglob("*"):
        if p.is_file():
            try:
                candidates.append(p.relative_to(src))
            except ValueError:
                pass

copied, skipped = [], []
bytes_copied = 0
for rel in candidates:
    src_path = src / rel
    if not src_path.is_file():
        skipped.append((str(rel), "missing"))
        continue
    why = is_excluded(rel)
    if why:
        skipped.append((str(rel), why))
        continue
    size = src_path.stat().st_size
    if size > max_bytes:
        skipped.append((str(rel), f"over-{max_bytes}"))
        continue
    # Keep Pages docs/ reserved for the PWA. Project docs go to documentation/.
    dest_rel = rel
    if rel.parts and rel.parts[0] == "docs":
        dest_rel = Path("documentation").joinpath(*rel.parts[1:])
    dest_path = dest / dest_rel
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src_path, dest_path)
    copied.append((str(dest_rel), size, str(rel)))
    bytes_copied += size

# Always include the named release artifacts (standalone, notes, sums, pinned, web).
release_dir = src / "releases" / version
for p in release_dir.rglob("*"):
    if not p.is_file():
        continue
    rel = p.relative_to(src)
    why = is_excluded(rel)
    # Do not skip this version's own artifacts unless over size / archive.
    if why in {"older-release-binary", "screenshot-or-render", "excluded-dir"}:
        # still allow this version
        if rel.parts[:2] == ("releases", version) and p.stat().st_size <= max_bytes:
            pass
        else:
            skipped.append((str(rel), why))
            continue
    if p.stat().st_size > max_bytes or p.suffix.lower() in EXCLUDE_SUFFIX:
        skipped.append((str(rel), "over-or-archive"))
        continue
    dest_path = dest / rel
    if dest_path.exists() and dest_path.stat().st_size == p.stat().st_size:
        continue
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(p, dest_path)
    copied.append((str(rel), p.stat().st_size, str(rel)))
    bytes_copied += p.stat().st_size

# PWA → docs/ at repo root (GitHub Pages source).
docs = dest / "docs"
if docs.exists():
    # Remove previous Pages payload only, keep nothing stale in docs/.
    for child in docs.iterdir():
        if child.name == ".git":
            continue
        if child.is_dir():
            shutil.rmtree(child)
        else:
            child.unlink()
docs.mkdir(parents=True, exist_ok=True)
web = release_dir / "web"
for p in web.iterdir():
    if p.is_file():
        shutil.copyfile(p, docs / p.name)
        copied.append((f"docs/{p.name}", p.stat().st_size, f"releases/{version}/web/{p.name}"))
        bytes_copied += p.stat().st_size

# Drill count for the README.
shown = None
hidden = src / "data" / "hidden-drills.json"
if hidden.is_file():
    try:
        data = json.loads(hidden.read_text())
        so = data.get("shownOnly")
        if isinstance(so, list):
            shown = len(so)
    except Exception:
        shown = None
notes = release_dir / "RELEASE.md"
if shown is None and notes.is_file():
    import re
    m = re.search(r"(\d+)\s*תרגילים מוצגים", notes.read_text())
    if m:
        shown = int(m.group(1))
if shown is None:
    shown = "—"

readme = dest / "README.md"
readme.write_text(
    f"""# מאמן UEFA

אתר למאמנים לבניית אימוני כדורגל: בחירת תרגילים, בניית סשן, שרטוטים והדפסה.

פותחים את הקישור בטלפון, ואפשר להוסיף למסך הבית (עובד באנדרואיד ובאייפון, גם בלי אינטרנט אחרי הטעינה הראשונה).

**האתר:** {os.environ.get("PAGES_URL") or "https://orantamir55.github.io/uefa-trainer/"}

הגרסה הנוכחית היא **{version}**, ובה {shown} תרגילים.

## UEFA Trainer

A session planner for football coaches: drills, diagrams, and print-ready sessions. Open the link on a phone and add it to the home screen.

Current release: **{version}** ({shown} drills).

Pages: {os.environ.get("PAGES_URL") or "https://orantamir55.github.io/uefa-trainer/"}
"""
    ,
    encoding="utf-8",
)

gitignore = dest / ".gitignore"
gitignore.write_text(
    """# Dependencies and caches
node_modules/
.cache/
.npm/
.DS_Store

# Build and backup artifacts
dist/
build/
out/
coverage/
target/
backups/
holdout/
*.zip
*.tgz
*.log

# Test screenshots and print renders (not part of the published tree)
docs/print-check/
docs/screenshots/
docs/screens/
documentation/print-check/
documentation/screenshots/
documentation/screens/
documentation/diagram-v2/
qa/**/results/
""",
    encoding="utf-8",
)

# Write a copy report next to the script if possible.
report_dir = Path("/tmp")
(report_dir / f"publish-{version}-copied.txt").write_text(
    "\n".join(f"{sz}\t{d}\t{s}" for d, sz, s in copied) + "\n"
)
(report_dir / f"publish-{version}-skipped.txt").write_text(
    "\n".join(f"{why}\t{rel}" for rel, why in skipped) + "\n"
)
print(f"copied {len(copied)} files, {bytes_copied} bytes")
print(f"skipped {len(skipped)} files")
print(f"shown_drills {shown}")
PY

# Size check before commit
REPO_SIZE=$(du -sb "$REPO_DIR" --exclude="$REPO_DIR/.git" | awk '{print $1}')
echo "Working tree size (without .git): $REPO_SIZE bytes"
if (( REPO_SIZE > SOFT_REPO_LIMIT )); then
  echo "Warning: working tree is over ~100MB ($REPO_SIZE bytes). Review skipped files before pushing." >&2
fi

cd "$REPO_DIR"
set_repo_identity "$REPO_DIR"
# Use the already-logged-in gh CLI for git push (repo-local only).
git config --local --unset-all credential.helper || true
git config --local --add credential.helper '!gh auth git-credential'
git add -A
if git diff --cached --quiet; then
  echo "No changes to commit."
else
  git commit -m "$VERSION"
fi
git push origin HEAD:main

# Enable GitHub Pages from main /docs
enable_pages() {
  local out rc
  set +e
  out=$(gh api -X POST "repos/${OWNER}/${REPO_NAME}/pages" \
    -f "source[branch]=main" -f "source[path]=/docs" 2>&1)
  rc=$?
  set -e
  if [[ $rc -eq 0 ]]; then
    echo "Pages created."
    return 0
  fi
  if echo "$out" | grep -qiE 'already exists|already enabled|409'; then
    echo "Pages already exist, updating source with PUT."
    gh api -X PUT "repos/${OWNER}/${REPO_NAME}/pages" \
      -f "source[branch]=main" -f "source[path]=/docs"
    return 0
  fi
  echo "$out" >&2
  return $rc
}
enable_pages

echo "Waiting for Pages build..."
# Poll sparingly (about every 45s). Give up after ~8 minutes.
for i in 1 2 3 4 5 6 7 8 9 10; do
  set +e
  build=$(gh api "repos/${OWNER}/${REPO_NAME}/pages/builds/latest" 2>&1)
  rc=$?
  set -e
  if [[ $rc -ne 0 ]]; then
    echo "Build status not ready yet (attempt $i)."
  else
    status=$(printf '%s' "$build" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("status",""))')
    echo "Pages build status: $status"
    if [[ "$status" == "built" ]]; then
      break
    fi
    if [[ "$status" == "errored" ]]; then
      echo "$build" >&2
      exit 1
    fi
  fi
  if [[ $i -lt 10 ]]; then
    sleep 45
  fi
done
