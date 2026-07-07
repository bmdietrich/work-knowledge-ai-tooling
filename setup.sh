#!/usr/bin/env bash
# work-know — manual bootstrap (test build, NOT the future `work-know init` CLI)
#
# Copies this package into a target repo, wires editor skill symlinks, and
# scaffolds the docs/work + docs/know trees. Idempotent; never clobbers an
# existing .work-know.yaml.
#
# Usage:
#   ./setup.sh /path/to/your-repo
#   ./setup.sh                       # defaults to current directory
#
set -euo pipefail

# --- resolve source (this package) and target ------------------------------
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${1:-$PWD}"

if [ "$SRC" = "$TARGET" ]; then
  echo "ERROR: target is the package dir itself. Pass your repo path:" >&2
  echo "  ./setup.sh /path/to/your-repo" >&2
  exit 1
fi
if [ ! -d "$TARGET" ]; then
  echo "ERROR: target not a directory: $TARGET" >&2
  exit 1
fi

echo "work-know bootstrap"
echo "  source: $SRC"
echo "  target: $TARGET"
echo

# --- 1. copy package content (merge trees) ---------------------------------
# Skip setup.sh itself and the package README (it's about the package, not your repo).
# copy_tree <src-rel> [dest-rel]  (dest defaults to src)
copy_tree() {
  local rel="$1" dest="${2:-$1}"
  if [ -e "$SRC/$rel" ]; then
    mkdir -p "$TARGET/$(dirname "$dest")"
    cp -R "$SRC/$rel" "$TARGET/$(dirname "$dest")/$(basename "$dest")"
    if [ "$rel" = "$dest" ]; then echo "  + $rel"; else echo "  + $rel -> $dest"; fi
  fi
}

# Skills are self-contained (SKILL.md + references/ + scaffolding/); they land
# under .agents/skills/. tools/sync is maintainer-only — not copied.
echo "Copying package files:"
copy_tree "skills/work" ".agents/skills/work"
copy_tree "skills/know" ".agents/skills/know"
copy_tree "docs/agents"
copy_tree "tools/scripts"
copy_tree "docs/work/README.md"
copy_tree "docs/know/README.md"

# --- 2. config (do not clobber) --------------------------------------------
if [ -f "$TARGET/.work-know.yaml" ]; then
  echo "  = .work-know.yaml exists — left untouched"
else
  cp "$SRC/.work-know.yaml" "$TARGET/.work-know.yaml"
  echo "  + .work-know.yaml"
fi

# --- 3. scaffold work/know dirs --------------------------------------------
echo "Scaffolding dirs:"
for d in docs/work/_backlog docs/work/_archived docs/know; do
  if [ ! -d "$TARGET/$d" ]; then
    mkdir -p "$TARGET/$d"
    # keep empty dirs in git
    touch "$TARGET/$d/.gitkeep"
    echo "  + $d/"
  else
    echo "  = $d/ exists"
  fi
done

# --- 4. editor skill symlinks (per-skill, composes with existing setups) ----
# Canonical source is .agents/skills. Each editor's skills/ dir gets a PER-SKILL
# symlink into it — never a whole-dir link — so we merge alongside skills the
# repo already has (the common case in a configured repo).
#
# Conflict policy:
#   - link already points at our canonical skill  -> skip (idempotent)
#   - link points elsewhere (foreign)             -> warn + skip (use --force to replace)
#   - a REAL dir/file with that name exists        -> HALT (never clobber user content)
SKILLS="work know"
EDITORS=".claude .cursor"        # default scope: Claude + Cursor
FORCE="${WORK_KNOW_FORCE:-0}"    # set WORK_KNOW_FORCE=1 to replace foreign symlinks
COLLISION=0

link_one_skill() {
  local editor_dir="$1" skill="$2"
  local skills_dir="$TARGET/$editor_dir/skills"
  local link="$skills_dir/$skill"
  # relative target: from .{editor}/skills/ up to repo root is ../../
  local rel="../../.agents/skills/$skill"
  local canonical="$TARGET/.agents/skills/$skill"

  mkdir -p "$skills_dir"

  if [ -L "$link" ]; then
    # existing symlink — does it resolve to our canonical skill?
    local cur; cur="$(cd "$skills_dir" && readlink "$skill")"
    if [ "$cur" = "$rel" ] || [ "$(cd "$skills_dir" && cd "$(dirname "$cur")" && pwd)/$(basename "$cur")" = "$canonical" ]; then
      echo "  = $editor_dir/skills/$skill -> already linked"
    elif [ "$FORCE" = "1" ]; then
      ( cd "$skills_dir" && ln -sfn "$rel" "$skill" )
      echo "  ~ $editor_dir/skills/$skill -> relinked (was foreign: $cur)"
    else
      echo "  ! $editor_dir/skills/$skill -> foreign symlink ($cur); skipped (WORK_KNOW_FORCE=1 to replace)"
    fi
  elif [ -e "$link" ]; then
    # real dir/file with our skill's name — do NOT clobber
    echo "  ✗ $editor_dir/skills/$skill EXISTS as a real $( [ -d "$link" ] && echo dir || echo file ) — name collision, NOT touched"
    COLLISION=1
  else
    ( cd "$skills_dir" && ln -s "$rel" "$skill" )
    echo "  + $editor_dir/skills/$skill -> $rel"
  fi
}

echo "Wiring editor skill discovery (per-skill):"
for ed in $EDITORS; do
  for sk in $SKILLS; do
    link_one_skill "$ed" "$sk"
  done
done
if [ "$COLLISION" = "1" ]; then
  echo
  echo "  NOTE: one or more skills collided with an existing real dir/file."
  echo "  Resolve manually (rename theirs, or point agents.specs at a different name),"
  echo "  then re-run. Nothing was overwritten."
fi

# --- done ------------------------------------------------------------------
cat <<EOF

Done. Next:
  1. Open .work-know.yaml and set:
       layout.profile        (single-repo for a personal project)
       layout.default_scope  (e.g. your app name)
       vocabulary.scope_unit (product | project | domain)
       git.integration_branch (main | develop)
  2. Try it in your editor:
       /know <scope>
       /work create requirements <scope>/<plan>
       /work status

Notes:
  - Agents are pre-wired to docs/agents/ (generic specs). Swap to your
    own specs via agents.specs in .work-know.yaml when ready.
  - No CLI/validators yet — this is a manual test build.
  - Roadmap: node tools/scripts/misc/generate-roadmap-gantt.mjs <scope>
EOF
