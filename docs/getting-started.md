# Getting started with `/work` and `/know`

work-know adds two skills to your AI coding editor (Claude Code, Cursor):

- **`/know`** — institutional memory. Structured product knowledge under `docs/know/{scope}/` that agents load for domain context before doing anything else.
- **`/work`** — governed planning. Work plans under `docs/work/{scope}/{plan}/` that move through gated stages (requirements → design → technical design → implementation → deploy) with explicit readiness tracking.

They work together: every `/work create` loads `/know {scope}` first, and `/work deploy` archives a finished plan back into the knowledge tree.

---

## 1. Install

Three ways to get the skills into your editor. All deliver the same payload.

### A. Claude Code plugin

```
/plugin marketplace add <repo-url-or-local-path>
/plugin install work-know@work-know
```

Skills load from the plugin cache (not your repo tree) and are namespaced: `/work-know:work`, `/work-know:know`. Update with `/plugin update work-know`.

### B. Cursor plugin

- Team marketplace: import this repo's URL (Cursor scans `.cursor-plugin/plugin.json`), then install user- or project-scoped.
- Local dev: `ln -s /path/to/work-know ~/.cursor/plugins/local/work-know`.

### C. Vendored install (copies files into your repo)

```bash
cd /path/to/your-repo
npx github:USER/work-know#v0.1.0 init
```

Copies skills to `.agents/skills/{work,know}` (each self-contained with its guides and templates), agent specs to `docs/agents/`, and symlinks `.claude/skills/*` + `.cursor/skills/*` for discovery. Idempotent; never clobbers existing files. No Node? `./setup.sh /path/to/your-repo` does the same.

> **Plugin installs still need repo files.** The skills read `.work-know.yaml` and write to `docs/work/` + `docs/know/` in *your* repo. After a plugin install, either run the vendored `init` once to scaffold config + directories, or create them by hand (see next section).

---

## 2. Configure

Everything is driven by `.work-know.yaml` at your repo root. The defaults work; four fields are worth setting immediately:

```yaml
layout:
  profile: single-repo        # or: monorepo
  default_scope: app          # used when you omit the scope in commands

vocabulary:
  scope_unit: project         # what you call a scope: product | project | domain | team

git:
  integration_branch: main    # or: develop
```

- **Scope** — the top-level unit plans and knowledge are grouped by (a product, project, or domain). Paths become `docs/work/{scope}/…` and `docs/know/{scope}/…`.
- **Agent specs are pluggable.** `agents.specs` maps each task (requirements, design, …) to a spec file. Bundled generic specs in `docs/agents/` are wired by default; point any entry at your own rule file to swap behavior without touching the skills.
- **Tickets are off by default** (`tickets.provider: none`). See [work-tickets](../skills/work/references/work-tickets.md) when you want Jira export.

---

## 3. Core concepts (2 minutes)

**The work plan is the fundamental unit** — a directory `docs/work/{scope}/{plan}/` with documents, readiness state, and a lifecycle. Above it sits the agile hierarchy (annual roadmap → initiative → **work plan ≈ epic** → story → work package → task); the [README's model section](../README.md#the-model) maps each level to its file.

**Three-doc core.** A plan is primarily three human-gated documents, each owned by a role:

| Document | Owns readiness field | Written by task |
|-------------------------|----------------------|-----------------------|
| `product-requirements.md` | `product_status`, `design_status` | `requirements`, `design` |
| `technical-design.md` | `developer_status` | `technical-design` |
| `timeline.md` | `pm_status` | `timeline` |

**Readiness YAML.** Each `*_status` takes `n/a | Not Started | In Progress | Ready`. `Ready` means "downstream can consume this", not "an AI session ran". Tech-only plans (`plan_type: tech-only`) auto-resolve product/design to `n/a`.

**Gates.** Downstream tasks check upstream readiness: `design` needs product Ready/n/a; `technical-design` needs product + design Ready/n/a; `deploy` needs every non-n/a status Ready. Tickets need a passing `validate technical-design`.

**Everything else is `_artifacts/`.** Design specs, mockups, research, notes, ticket YAML — supporting material any role creates, no readiness tracking, no gates. The core three are the contract; artifacts back them up.

**Guided create.** Every `create` asks 1–5 targeted questions before writing. Say "skip" (or pass `--guided=false`) to scaffold from templates immediately.

**Humans commit.** Agents never `git commit` plan or knowledge changes — they list changed files and a suggested message; you review and commit on a feature branch.

---

## 4. First knowledge base

Agents plan better when they know your product. Start here:

```
/know                      # list documented scopes (none yet)
/know create acme          # scaffold docs/know/acme/ from the template, guided
```

The create flow scaffolds the knowledge tree (mission, personas, domain concepts, capability map, technical considerations, development setup), asks for any source artifacts you want analyzed, then pre-fills what it can from your codebase and leaves `[TODO]` markers elsewhere.

From then on:

```
/know acme                 # load the scope's knowledge into context
/know all                  # load every documented scope
```

---

## 5. First plan, end to end

```
/work create requirements acme/search-v2     # guided Q&A → product-requirements.md
/work create design acme/search-v2           # (optional) design artifacts; needs product Ready
/work create technical-design acme/search-v2 # work packages; needs product+design Ready/n-a
/work update technical-design acme/search-v2 # implementation session — branch first, execute WPs
/work validate technical-design acme/search-v2
/work status acme/search-v2                  # readiness drill-down
/work deploy acme/search-v2                  # all Ready → archive to docs/know/acme/_artifacts/
```

Along the way:

- Mark a document Ready by setting its `*_status` in the YAML frontmatter (you or the agent, on your instruction).
- `/work status` at any time shows the readiness grid — all plans, one scope, or one plan.
- Skipping product/design? Create the plan tech-only: put `plan_type: tech-only` in `technical-design.md` frontmatter.

## 6. Command cheat sheet

| Intent | Command |
|----------------------------------|--------------------------------------------|
| List plans / readiness grid | `/work` or `/work status` |
| Find existing work before creating | `/work inquiry <topic>` |
| Create / edit / check a document | `/work create\|update\|validate <task> <scope>/<plan>` |
| Tasks | `requirements` · `design` · `technical-design` · `timeline` · `roadmap` · `tickets` |
| Implementation session | `/work update technical-design <scope>/<plan>` |
| Product roadmap | `/work create roadmap <scope>` |
| Jira export (when enabled) | `/work create tickets …` → `/work push tickets …` |
| Archive a finished plan | `/work deploy <scope>/<plan>` |
| Park an idea | `/work backlog add …` |
| Load / create knowledge | `/know <scope>` · `/know create <scope>` |

(Plugin installs: prefix with the namespace, e.g. `/work-know:work status`.)

---

## 7. Where files land

```
docs/
├── work/
│   ├── _backlog/                  # parked ideas
│   ├── _archived/                 # closed/cancelled plans
│   └── {scope}/
│       ├── ROADMAP.md             # product roadmap (+ roadmap.yaml)
│       └── {plan}/
│           ├── product-requirements.md
│           ├── technical-design.md
│           ├── timeline.md
│           ├── work-packages/     # implementation units
│           └── _artifacts/        # design exports, jira-tickets.yaml, …
└── know/
    └── {scope}/
        ├── README.md, application-structure.md, …
        ├── 2_business-context/    # mission, personas, domain concepts, capability map
        └── _artifacts/            # deployed plans + source material (not auto-loaded)
```

---

## 8. Going deeper

| Topic | Guide |
|--------------------------------------------|-------|
| Full `/work` command reference + role workflows | [work-user-guide](../skills/work/references/work-user-guide.md) |
| Glossary, three-doc core, prerequisites | [work-reference](../skills/work/references/work-reference.md) |
| Git workflow, deploy, errors, roadmap authority | [work-operations](../skills/work/references/work-operations.md) |
| Jira YAML schemas + ticket gates | [work-tickets](../skills/work/references/work-tickets.md) |
| Knowledge structure, loading, artifacts | [know-reference](../skills/know/references/know-reference.md) |
| Knowledge create workflow | [know-user-guide](../skills/know/references/know-user-guide.md) |
| Swapping agent specs | [docs/agents/README](agents/README.md) |
