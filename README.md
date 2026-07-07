# work-know (harness — manual test build)

A **document framework** for governed planning (`/work`) and institutional memory (`/know`), extracted from a host monorepo and **sanitized** of all org/product-specific identifiers. Drop this into a repo to try the workflow before any npm package or repo decisions are made.

> Pre-1.0 (`0.x`) — interfaces may change. Installs via `npx` off a public Git repo (or, once published, the npm registry). The skills read `.work-know.yaml` and the guides directly.

---

## What's in here

```
.work-know.yaml                         # config — pre-wired to the bundled agent specs
skills/work/                            # /work skill — self-contained
│  ├── SKILL.md                         #   router (logic lives in references/)
│  ├── references/                      #   5 guides: routing, gates, deploy, tickets
│  └── scaffolding/                     #   plan templates + jira schemas
skills/know/                            # /know skill — self-contained
│  ├── SKILL.md
│  ├── references/                      #   2 guides
│  └── scaffolding/                     #   knowledge template + C4 shared refs
.claude-plugin/  .cursor-plugin/        # plugin manifests (skills/ auto-discovered by both editors)
docs/agents/                            # agent specs — one per /work task (wired by default, editable)
tools/scripts/misc/generate-roadmap-gantt.mjs   # roadmap Gantt generator (runs with node)
tools/sync/                             # maintainer-only: upstream drift tracking (not installed)
docs/work/                              # empty — your plans land here
docs/know/                              # empty — your knowledge bundles land here
```

Each skill dir is **self-contained** — SKILL.md references its guides and templates by relative path (`./references/…`, `./scaffolding/…`), so the same payload works vendored into a repo or installed as an editor plugin (cached outside your repo).

Everything is **stack-neutral**: no product names, no `SONE`/Jira-org specifics, no Kotlin/Nx/React/MUI. The agent specs describe roles generically (5 Whys, INVEST, work-package dependency graphs) so they fit any stack.

---

## Install

Run `init` from your repo root. It copies the skill dirs to `.agents/skills/{work,know}` (each with its `references/` + `scaffolding/`), plus `docs/agents/`, `tools/scripts/`, and `.work-know.yaml`; scaffolds `docs/work` / `docs/know`; and creates **per-skill** symlinks (`.claude/skills/work`, `.cursor/skills/know`, …) that compose with skills your repo already has. Idempotent; halts rather than clobber a real dir named `work`/`know`.

**From the public Git repo (pin a tag):**

```bash
cd /path/to/your-repo
npx github:USER/work-know#v0.1.0 init      # pinned, reproducible
```

| Form | Command | Notes |
|------|---------|-------|
| Pinned tag (recommended) | `npx github:USER/work-know#v0.1.0 init` | Reproducible; pin point is the Git tag |
| Latest (default branch)  | `npx github:USER/work-know init`        | Unpinned — avoid for real installs |
| npm registry (post-publish) | `npx work-know@0.1.0 init`           | Same `init`, once a name + registry are chosen |

Target defaults to the current directory; pass a path to install elsewhere: `npx … init /path/to/repo`.
Replace a foreign skill symlink with `WORK_KNOW_FORCE=1 npx … init`.

**Offline / no-network fallback — the bash bootstrap (equivalent behavior):**

```bash
./setup.sh /path/to/your-repo
```

**Then adjust `.work-know.yaml`:**
- `layout.profile` (`single-repo` for a personal project),
- `layout.default_scope`, `vocabulary.scope_unit`,
- `git.integration_branch` (`main` or `develop`).

The config already points `agents.specs.*` at the bundled `docs/agents/` specs, so `/work` routes out of the box.

---

## Try it

```bash
/know app                                  # load knowledge bundle for scope "app" (once authored)
/work create requirements app/first-feature   # guided Q&A → product-requirements.md
/work create technical-design app/first-feature  # work packages
/work status                               # readiness grid
/work deploy app/first-feature             # archive plan → docs/know/app/_artifacts/
```

Plans live under `docs/work/{scope}/{plan}/`. Knowledge lives under `docs/know/{scope}/`. Special dirs are underscore-prefixed and consistent across both trees: `_artifacts`, `_archived`, `_backlog`.

---

## The contract (what you can swap)

| Harness owns (stable) | You own (pluggable) |
|-----------------------|---------------------|
| `/work` + `/know` grammar, gates, doc schemas | Which agent runs each task (`agents.specs`) |
| Templates, readiness fields, deploy semantics | Orchestration style (single agent / router / human) |
| Path + vocabulary config | Ticket provider (off by default) |

Point `agents.specs.<task>` at your own rule files anytime; the bundled `docs/agents/` specs are functional defaults — edit in place, or repoint to your own.

---

## Notes / known gaps in this test build

- **`init` works; `doctor`/`validate` don't yet** — only the `init` subcommand is implemented. Config + skills + guides are functional now.
- **Tickets off** (`tickets.provider: none`). Flip to `jira` and fill `docs/work/shared/shared-jira-config.yaml` to test ticket flow.
- **roadmap-gantt.mjs** hardcodes `docs/work`; runs with `node tools/scripts/misc/generate-roadmap-gantt.mjs <scope>`.
- Sanitized from a host monorepo; if you spot any leftover org/product token, it's a bug — strip it.
