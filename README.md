# work-know

A **document framework** for governed, human-in-the-loop planning (`/work`) and institutional memory (`/know`) in AI coding editors (Claude Code, Cursor).

> Pre-1.0 (`0.x`) — interfaces may change. Installs as an editor plugin or via `npx` into your repo. The skills read `.work-know.yaml` and their bundled guides directly.

**New here? Read [Getting started](docs/getting-started.md)** — install, configure, first knowledge base, first plan end to end, command cheat sheet.

---

## The model

### The work plan is the fundamental unit

Everything the framework does revolves around one thing: a **work plan** — a directory at `docs/work/{scope}/{plan}/` that is the tracked unit of delivery. It has documents, readiness state, and a lifecycle (create → gated stages → deploy to the knowledge base).

### At its core: three documents that require a human in the loop

A plan needs exactly **three primary documents** — one per role, no overlap, minimum viable documentation:

| Document | Owner | Answers | Readiness field |
|--------------------------|-------------|--------------------------|-----------------------------------|
| `product-requirements.md` | Product | **WHAT + WHY** | `product_status`, `design_status` |
| `technical-design.md` | Engineering | **HOW** (architecture, work packages) | `developer_status` |
| `timeline.md` | PM | **WHEN + WHO** (dependencies) | `pm_status` |

These are the **contract between roles** — and between humans and agents. Agents draft, analyze, and scaffold them; **humans gate them**:

- A document counts as done only when a human sets its `*_status: Ready` — meaning "downstream can consume this", never "an AI session ran".
- Downstream stages are blocked until upstream is Ready (technical design waits on requirements; deploy waits on everything).
- Agents **never `git commit`** plan documents — they list changes and a suggested message; a human reviews and commits.

### Everything else is `_artifacts/`

All other documents — design specs, mockups, research, meeting notes, ticket YAML — live under the plan's `_artifacts/` directory. Any role creates them as needed; they support the core three, carry no readiness state, and enforce no gates. Artifacts are supporting material; the core three are the source of truth.

### Above the plan: the agile structure

Plans sit inside a conventional agile hierarchy, and the framework maps each level to a concrete file:

```
AOP / Annual Plan                → fiscal-year roadmap (ROADMAP.md + roadmap.yaml)
  → Initiative (multi-quarter)   → roadmap entry / Gantt bar
    → Work Plan ≈ Epic (quarter) → docs/work/{scope}/{plan}/   ← the unit of delivery
      → User Story               → stories in product-requirements.md
        → Work Package           → WPs in technical-design.md
          → Task                 → implementation steps within a WP
```

`/work create roadmap {scope}` manages the top; `/work backlog …` parks ideas below it; `/work create tickets` exports plans into your tracker (epic → stories → subtasks) when enabled.

### Beside it: the knowledge base

`/know` maintains `docs/know/{scope}/` — the domain context agents load before planning anything. Finished plans are deployed there (`/work deploy` → `docs/know/{scope}/_artifacts/{plan}/`), closing the loop: plans consume knowledge, then become it.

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
/know create app                           # scaffold + author knowledge for scope "app"
/work create requirements app/first-feature   # guided Q&A → product-requirements.md
/work create technical-design app/first-feature  # work packages
/work status                               # readiness grid
/work deploy app/first-feature             # archive plan → docs/know/app/_artifacts/
```

Plans live under `docs/work/{scope}/{plan}/`. Knowledge lives under `docs/know/{scope}/`. Special dirs are underscore-prefixed and consistent across both trees: `_artifacts`, `_archived`, `_backlog`.

Full walkthrough + cheat sheet: [Getting started](docs/getting-started.md).

---

## Documentation map

| Doc | For | Covers |
|-----|-----|--------|
| [Getting started](docs/getting-started.md) | everyone | Install (plugin + vendored), config, concepts, first plan end to end |
| [work-user-guide](skills/work/references/work-user-guide.md) | plan authors | Every `/work` command, guided mode, workflows by role |
| [work-reference](skills/work/references/work-reference.md) | plan authors | Glossary, three-doc core, readiness + prerequisites |
| [work-operations](skills/work/references/work-operations.md) | maintainers | Git workflow, deploy, error handling, roadmap authority |
| [work-tickets](skills/work/references/work-tickets.md) | PM / Jira users | Ticket gates, Jira YAML schemas, push flow |
| [know-reference](skills/know/references/know-reference.md) | knowledge authors | Doc structure, loading, `_artifacts` rules |
| [know-user-guide](skills/know/references/know-user-guide.md) | knowledge authors | `/know create` 6-step flow |
| [docs/agents/README](docs/agents/README.md) | integrators | Swapping agent specs per task |
| [docs/plugin-shape.md](docs/plugin-shape.md) | maintainers | Dual plugin manifests, editor comparison |
| [docs/semver-policy.md](docs/semver-policy.md) | maintainers | Versioning + release rules |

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
