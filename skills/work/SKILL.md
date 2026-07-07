---
name: work
description: Create, manage, and execute work plans with task-based routing (requirements, design, technical-design, timeline, roadmap, tickets)
user_invocable: true
trigger_patterns:
  - "create plan"
  - "new plan"
  - "deploy plan"
  - "complete plan"
  - "close plan"
  - "cancel plan"
  - "backlog"
  - "punt to backlog"
  - "defer to backlog"
  - "list plans"
  - "show plans"
  - "work plans"
  - "upcoming work"
  - "help with work"
  - "work commands"
audience:
  - Product Managers
  - Designers
  - Developers
  - Project Managers
arguments:
  - name: action
    description: Action — help, list, inquiry, status, deploy, close, create, update, validate (aliases check, verify), push (tickets), coordinate (pm)
    required: false
  - name: task
    description: Task — requirements, design, technical-design, timeline, roadmap, tickets (optional when action implies task)
    required: false
  - name: product
    description: Product key for docs/work path and filtering (e.g. acme) — a "product" is a top-level product line, not the generic English word "project"
    required: false
  - name: plan
    description: Work plan name under that product (e.g. sample-plan)
    required: false
  - name: guided
    description: Enable guided elicitation for create only (default true). Set false or say skip / template-only phrases to scaffold without questions.
    required: false
    default: true
---

# Work Management Skill

Task-first routing for work plans under `docs/work/{product}/{plan}/`. The configured router agent parses commands and delegates to specialist agent specs.

**Vocabulary:** **product** = a top-level product line (not generic "project").

**Agent specs are pluggable:** the router and each specialist are resolved from `agents.specs` in `.work-know.yaml`. Wherever this skill names a task (requirements, design, etc.), the work is performed by the configured spec for that task.

---

## Grammar

| Form | Pattern |
|------|---------|
| Plan-scoped | `/work <action> <task> <product>/<plan>` |
| Roadmap | `/work <action> roadmap <product>` |
| Status | `/work status` · `/work status <product>` · `/work status <product>/<plan>` |

**Action aliases:** `validate` → `check`, `verify`

**Task aliases:** `requirements` → `reqs`, `req`; `technical-design` → `tech-design`

**Examples:**

```bash
/work create requirements acme/sample-plan
/work update technical-design acme/sample-plan
/work validate tickets acme/sample-plan
/work push tickets acme/sample-plan
/work status
/work deploy acme/sample-plan
```

---

## Task → agent

Each task is handled by the configured spec for that task (see `agents.specs` in `.work-know.yaml`).

| Task | Configured spec for task | Main artifacts |
|------|--------------------------|----------------|
| **requirements** | `requirements` | `product-requirements.md` |
| **design** | `design` | `_artifacts/design/` |
| **technical-design** | `technical-design` | `technical-design.md`, `work-packages/` |
| **timeline** | `timeline` | `timeline.md` |
| **roadmap** | `roadmap` + router | `docs/work/{product}/ROADMAP.md` |
| **tickets** | `tickets` | `_artifacts/jira-tickets.yaml` |

---

## Routing table

Parse left-to-right. Task-first grammar only.

| Input | Routes to | Notes |
|-------|-----------|-------|
| *(no args)* | List | Active plans status grid |
| `help` | Help | → [Work user guide](./references/work-user-guide.md) |
| `list` | List | Status grid from merged YAML |
| `inquiry` | Inquiry | Discover existing work before creating |
| `status` | Status | All plans by product |
| `status <product>` | Status | Plans for one product |
| `status <product>/<plan>` | Status | Single plan |
| `create` / `update` / `validate requirements …` | spec for task `requirements` | Create: guided; preflight `/know <product>` |
| `create` / `update` / `validate design …` | spec for task `design` | Create prereq: `product_status` Ready or n/a |
| `create` / `update` / `validate technical-design …` | spec for task `technical-design` | Create prereq: product Ready/n/a; design Ready/n/a or n/a |
| `update technical-design <product>/<plan>` | spec for task `technical-design` | **Implementation** handoff — feature branch first |
| `create` / `update` / `validate timeline …` | spec for task `timeline` | No create prerequisites |
| `create` / `update` / `validate roadmap <product>` | spec for task `roadmap` + router | Product-wide |
| `create` / `update` / `validate` / `push tickets …` | spec for task `tickets` | Ticket gates (below) |
| `deploy` / `complete <product>/<plan>` | Router | Archive when readiness satisfied |
| `close <product>/<plan>` | Router | Remove plan |
| `backlog add` / `list` / `promote` / `close …` | Router | → `docs/work/_backlog/` |
| `<product>` | List | Filter to product |
| `<product>/<plan>` | Load | Plan context |

`/work status` is a readiness **overview** command — distinct from YAML `*_status` fields on individual documents.

---

## Hard rules (agents)

### Guided mode (`create` only)

Default: 1–5 targeted questions before scaffolding. Opt out: `--guided=false` or "skip". **`update`:** no default Q&A — apply requested edits directly.

Details: [Work user guide — Guided mode](./references/work-user-guide.md#guided-mode-create-flows)

### Git: human-only commits

**Never** run `git commit` for `/work` write outcomes (`create`, `update`, `deploy` / `complete`, `close`). List changed paths and suggested commit messages; the human reviews and commits.

**Feature branch first** before writes — not `develop` / `main`. **`/work update technical-design`** is an implementation handoff: branch before work-package / code changes.

Details: [Git workflow](./references/work-operations.md#git-workflow)

### YAML readiness (`*_status`)

- **Single-ownership:** `product_status` / `design_status` in `product-requirements.md`; `developer_status` in `technical-design.md`; `pm_status` in `timeline.md`
- **Allowed values:** `n/a`, `Not Started`, `In Progress`, `Ready` — any other value → error
- **Missing file or key:** `Not Started`, never Ready
- **`plan_type: tech-only`** in `technical-design.md` → resolve `product_status` / `design_status` to `n/a` (only exception to missing-file rule)
- **Malformed YAML:** do not guess — ask the human to fix the `---` block

`*_status` means the document is ready for downstream consumption, not that an AI session ran. Humans may edit files directly anytime.

Details: [Work reference](./references/work-reference.md)

### Ticket gates

- **`create tickets`:** `validate technical-design` must pass; if `product-requirements.md` exists, `validate requirements` must pass too
- **`push tickets`:** `validate tickets` must pass first; merge `docs/work/shared/shared-jira-config.yaml` + `docs/work/{product}/jira-config.yaml`
- **Work plan → Jira only** (no Jira → repo sync in v1)
- **PROJ:** epic / parent linkage and required ticket fields are config-driven from the merged Jira config. When `stories[]` is non-empty, the configured epic must resolve (`mode: skip` fails); push order: epic → stories → subtasks

Details: [Work tickets](./references/work-tickets.md)

### Knowledge integration

All **`create`** flows load `/know {product}` for domain context before scaffolding.

Details: [Knowledge integration](./references/work-operations.md#knowledge-integration)

### Roadmap post-write

After any create or update to `roadmap.yaml`, run:

```bash
node tools/scripts/misc/generate-roadmap-gantt.mjs {product}
```

Details: [Roadmap timeline authority](./references/work-operations.md#roadmap-timeline-authority)

### Validation

- **create:** plan directory must not exist (roadmap path rules excepted)
- **update** / **validate:** plan directory must exist
- **Writes:** prefer clean working tree — [Error handling](./references/work-operations.md#error-handling)

---

## Actions (brief)

| Action | Behavior |
|--------|----------|
| **Inquiry** | Search `docs/work/**`, `docs/know/*`; suggest `{product}/{plan}` |
| **List** | Glob `docs/work/{product}/` plan folders; merge YAML; render grid (✓ ⚙ ○ -) |
| **Deploy** | Prerequisites satisfied → guide knowledge updates → `git mv` to `docs/know/{product}/_artifacts/{plan}/` |
| **Backlog** | Items in `docs/work/_backlog/{product}/` — see `docs/work/_backlog/README.md` (your repo) |

**Templates:** `./scaffolding/` · **Plan layout:** `docs/work/README.md` (your repo)

---

## Guides (read on demand)

| Topic | Guide |
|-------|-------|
| Examples, workflows, best practices | [Work user guide](./references/work-user-guide.md) |
| Glossary, three-doc model, prerequisites | [Work reference](./references/work-reference.md) |
| Git, errors, knowledge integration, roadmap | [Work operations](./references/work-operations.md) |
| Tickets and Jira YAML | [Work tickets](./references/work-tickets.md) |
| Knowledge loading | the `/know` skill ([SKILL.md](../know/SKILL.md)) |
| Agent specs | Pluggable via `agents.specs` in `.work-know.yaml` |
