# Work Tickets and Jira
Consolidated guide. Canonical skill: this skill's [SKILL.md](../SKILL.md).
## Contents
- [Ticket management](#ticket-management)
- [Jira YAML schemas](#jira-yaml-schemas)

---

## Ticket management

Generate and push Jira tickets from work plans via **`/work … tickets …`**. The documentation router routes ticket workflows to the configured PM-style agent (agents are pluggable via `agents.specs`).

**Direction:** Work plan → Jira only (v1). No `sync tickets` (Jira status does not flow back into the repo).

**Schema reference:** [Jira YAML schemas](work-tickets.md#jira-yaml-schemas)

Jira is the **optional** tickets provider. If you do not use Jira, ticket commands are simply unused; the rest of the `/work` flow is unaffected.

---

## Artifacts

| Artifact | Path | Role |
|----------|------|------|
| Shared Jira config | `docs/work/shared/shared-jira-config.yaml` | Cloud ID, project key, priority, issue types (all products) |
| Product overrides | `docs/work/{product}/jira-config.yaml` | `inherits: shared/shared-jira-config.yaml`, `defaults.component` |
| Plan tickets | `docs/work/{product}/{plan}/_artifacts/jira-tickets.yaml` | Epic, stories, subtasks, keys after push |
| Timeline | `timeline.md` | Coordination and **work-package progress** (developers update during implementation) |

Legacy `_artifacts/jira-tickets.md` (wiki markup) is deprecated — regenerate as YAML on touch.

---

## Commands

| Command | Behavior |
|---------|----------|
| `/work create tickets {product}/{plan}` | Generate `jira-tickets.yaml` from PRD / tech design / work packages |
| `/work update tickets {product}/{plan}` | Regenerate YAML after source changes |
| `/work validate tickets {product}/{plan}` | Schema + traceability vs sources |
| `/work push tickets {product}/{plan}` | Create issues in Jira; write keys into YAML |

Canonical form: `/work create tickets {product}/{plan}`.

**Push load order:** `shared/shared-jira-config.yaml` → `{product}/jira-config.yaml` → `_artifacts/jira-tickets.yaml`.

---

## Creation gates

Before **`create tickets`:**

1. **Only `technical-design.md`** (no PRD): **`/work validate technical-design`** must pass.
2. **Both** PRD and tech design: **`validate requirements`** and **`validate technical-design`** must both pass.

Before **`push tickets`:** **`validate tickets`** must pass.

---

## Workflow

### 1. Create ticket YAML (local)

```bash
/work create tickets acme/sample-plan
```

Produces `_artifacts/jira-tickets.yaml` with epic, stories, optional subtasks. Descriptions use **markdown** strings, not wiki `{panel}` markup or custom fields for user story / AC.

Optionally add a ticket summary table to `timeline.md` for human coordination.

### 2. Validate

```bash
/work validate tickets acme/sample-plan
```

### 3. Push to Jira

```bash
/work push tickets acme/sample-plan
```

**Push does:**

- Create epic (if `epic.mode: create`) → stories → sub-tasks (Atlassian MCP when available)
- Write issue keys into `jira-tickets.yaml`
- Optionally fill Jira Key column in `timeline.md` ticket table

**Push does not:**

- Pull status from Jira into `timeline.md`
- Replace sprint management in Jira

**Creation order:** Epic (create or resolve) → Stories (`parent` = epic key) → Sub-tasks (`parent` = story key). Never create stories before the epic key exists.

**MCP unavailable:** Emit dry-run payloads and a manual checklist; human creates in UI and pastes keys into YAML.

### Required fields on push (config-driven)

Jira sites can enforce screen-specific fields at create time. Which fields are required, and their custom-field IDs, are **config-driven** — declare them in `shared-jira-config.yaml` (`push_defaults`, custom field map) rather than hardcoding. The defaults below are illustrative; adjust to your site's screen configuration.

| Issue type | Field | Custom field (example) | Required | Default on push |
|------------|-------|------------------------|----------|-----------------|
| Story, Task | Task Category | `customfield_XXXXX` (if configured) | Site-dependent | `Planned` |
| Story | Parent Epic | `parent` | Yes | Epic key from plan (create or `existing_key` / `epic_ref`) |
| Story | Acceptance Criteria | acceptance-criteria field (config-driven, if a native field is configured) | No | From `description.acceptance_criteria`, one `-` bullet per line — native textarea field, not the description |
| Epic | Task Category | — | No | Do not set if the Epic screen rejects it |
| Epic | Parent linkage | `parent` | No | From `epic.parent_key` / `parent_ref` (program or product `initiatives`); avoids orphaned epics |
| Sub-task | Parent Story | `parent` | Yes | Story key from prior push step |
| All types | Components | `components` | No | `[{ name: <defaults.component> }]` from product `jira-config.yaml`, if a component field is configured — routes onto the team board |

**Common push failure:** `"You must choose a Parent Epic"` — story created before epic, or `epic.mode: skip` with non-empty `stories`. Fix: resolve epic first (`mode: existing` + `existing_key`, or `mode: create`), then set each story's `parent` to the epic key.

### 4. Implementation tracking

Developers update **`timeline.md`** and work-package status as implementation proceeds (`/work update technical-design`). That is separate from Jira board state.

---

## Two-phase tickets (stories then subtasks)

| Phase | When | Command |
|-------|------|---------|
| Stories | After validation gates | `/work create tickets` |
| Subtasks | After tech design WPs exist | `/work update tickets` or append subtasks in YAML |

Subtasks reference parent **story id** in YAML; push creates them under story keys.

---

## Source selection (`create tickets`)

1. **`product-requirements.md`** exists → stories from user stories + AC.
2. **No PRD, tech design only** → prompt: generate from work packages? (tech debt / tooling).
3. **Both exist** → PRD drives stories; WPs map to subtasks.

---

## Product Jira config

Each product needs **`docs/work/{product}/jira-config.yaml`** with at least:

```yaml
inherits: shared/shared-jira-config.yaml
product: acme
updated: "YYYY-MM-DD"
defaults:
  component: Acme
```

Optional blocks (`summary`, `epics`) are for `create tickets` helpers only — not required for push. See [Jira YAML schemas](#jira-yaml-schemas).

---

## Deployment

On `/work deploy`, `_artifacts/jira-tickets.yaml` moves with the plan to `docs/know/{product}/_artifacts/{plan}/`.

---


---

## Jira YAML schemas

**Machine validation (canonical):** JSON Schema in `../scaffolding/schemas/`:

| Schema | File |
|--------|------|
| `jira-config-shared.schema.json` | `docs/work/shared/shared-jira-config.yaml` |
| `jira-config-product.schema.json` | `docs/work/{product}/jira-config.yaml` |
| `jira-tickets.schema.json` | `docs/work/{product}/{plan}/_artifacts/jira-tickets.yaml` |

```bash
/validate-ai-tooling jira
# CI / default: shared-jira-config.yaml + per-product jira-config.yaml only

# On demand before push (not scanned in CI):
/validate-ai-tooling tickets {product}/{plan}
```

Default scan validates long-lived Jira **config** files only. Plan `_artifacts/jira-tickets.yaml` is ephemeral push input — validate explicitly via `/work validate tickets` or a path argument. The script enforces schema shape plus business rules (plan path, epic gates, subtask parents, sources on disk). Prose below documents field semantics for authors and `/work push tickets`.

**Work plan → Jira only** (no Jira status sync into the repo in v1).

**Templates:** `../scaffolding/shared-jira-config.yaml`, `../scaffolding/jira-config.yaml`, `../scaffolding/_artifacts/jira-tickets.yaml`

**Shared config:** `docs/work/shared/shared-jira-config.yaml`

**Pilot product overrides:** `docs/work/{product}/jira-config.yaml`

---

## Shared Jira project (all products)

All `docs/work/{product}/` spaces can share the **same** Jira project. Canonical values are config-driven — set them once in the shared config:

| Property | Value (placeholder) |
|----------|---------------------|
| Site | `https://your-org.atlassian.net` |
| Project | `PROJ` (sample / config-driven key) |
| Cloud ID | `<cloud-id>` |
| Descriptions | Markdown (`content_format: markdown`), not wiki markup |
| Default priority | `"2"` (Medium) |
| Custom fields | An **Acceptance Criteria** field may be configured on Story; Story points exist but are typically **not used** |

**What varies by product:** Jira **component** name (e.g. `Acme`), optional **board** URL for the team’s sprint view, summary naming conventions, and optional epic registries.

**Board:** A team board (e.g. `PROJ` board) shows issues for the project; issues appear when the component matches and the board filter includes them.

Canonical shared values live in **`docs/work/shared/shared-jira-config.yaml`**. Do not copy `cloud_id`, `project_key`, `issue_types`, or default priority into every product file.

---

## Issue hierarchy (Program → Sub-task)

A common setup uses a five-level hierarchy. Issue type IDs live on `shared-jira-config.yaml` (`program`, `initiative`, `epic`, `story`, `sub_task`).

| Level | Issue type | Hierarchy | Typical repo mapping |
|-------|------------|-----------|----------------------|
| 3 | **Program** | Top | Optional — one per product **or** one per `{product}/{program}/` folder |
| 2 | **Initiative** | Under Program | Registered in `jira-config.yaml` (product or program scope) |
| 1 | **Epic** | Under Initiative | One per work **plan** (`jira-tickets.yaml` epic block) |
| 0 | **Story** | Under Epic | `jira-tickets.yaml` `stories[]` |
| -1 | **Sub-task** | Under Story | `jira-tickets.yaml` `subtasks[]` |

**Field reference:** Custom fields and required create-time fields are config-driven; document them in your shared Jira config and any site-specific field reference under `docs/know/shared/_artifacts/jira-integration/`.

### Repo layout vs Jira Program (optional program tier)

Work plan paths under `docs/work/` use **two patterns**. The **program tier in Jira config is optional** — it does not require a nested folder.

| Layout | Example path | Program in config |
|--------|--------------|-------------------|
| **Flat** (most products) | `acme/sample-plan` | `default_program` on product `jira-config.yaml` — one Program for all of the product's work |
| **Nested** (multi-program products) | `acme/program-a/feature-1` | `programs.program-a` when the plan path includes a program segment |
| **Mixed** | `acme/program-b/phase-1-...` | Falls back to `default_program` when no matching `programs.{segment}` entry |

Products that use a **single fixed Program** in Jira typically have **no** `{product}/{program}/` folder. Register that Program once via `default_program`; keep `initiatives` and `epics` at product level.

Products with **multiple programs** can use nested folders. Register each under `programs.{folder-slug}`; plans under that folder inherit program-scoped `initiatives` / `epics` maps.

### Parent chain on push (v1)

Push creates **Epic → Story → Sub-task** from plan YAML. **Program** and **Initiative** are **existing-key only** in v1 (too many required fields to create Initiatives via API safely).

| Step | Jira action | Config source |
|------|-------------|---------------|
| 1 | Resolve **Program** (context) | `programs.{slug}` from plan path, else `default_program`, else omit |
| 2 | Resolve **Initiative** (epic `parent`) | `parent_key` or `parent_ref` → initiative map (program scope first, then product) |
| 3 | Create or resolve **Epic** | `jira-tickets.yaml` epic block |
| 4 | Create **Stories** | `parent` = epic key; Task Category field (if configured) = `Planned` |
| 5 | Create **Sub-tasks** | `parent` = story key |

**Important:** Epic `parent` in Jira is the **Initiative** key (level 2), not the Program. The Initiative’s own `parent` in Jira is the Program — that link already exists on the Initiative issue in Jira.

### Program / initiative resolution algorithm

When validating or pushing `_artifacts/jira-tickets.yaml` for plan `{product}/…`:

1. Split `plan` into segments (`acme/foo` → 2 parts; `acme/program-a/foo` → 3+ parts).
2. **Program context:**
   - If segment 2 matches `programs.{slug}` → use that program entry.
   - Else if `default_program` exists → use it.
   - Else → no program context (product-level maps only).
3. **`program_ref` on epic (optional):** Explicit slug in `programs`; overrides path inference.
4. **`parent_ref` / `epic_ref` lookup order** (first match wins):
   - Program-scoped `programs.{slug}.initiatives` / `.epics` when program context resolved.
   - Product-level `initiatives` / `epics` (backward compatible).

Flat product configs without `default_program` or `programs` continue to work exactly as today.

---

## File locations

| File | Path | Owner |
|------|------|-------|
| Shared Jira baseline | `docs/work/shared/shared-jira-config.yaml` | Platform / shared (one file) |
| Product overrides | `docs/work/{product}/jira-config.yaml` | Product / PM |
| Plan tickets | `docs/work/{product}/…/{plan}/_artifacts/jira-tickets.yaml` | PM (`create tickets`); keys updated on `push tickets` |

Plan path may be `{product}/{plan}` (flat) or `{product}/{program}/{plan}` (nested). See [Issue hierarchy](#issue-hierarchy-program--sub-task).

**Push load order:** merge `shared/shared-jira-config.yaml` → `docs/work/{product}/jira-config.yaml` (product overrides shared) → `_artifacts/jira-tickets.yaml`.

---

## `jira-config.yaml` (per product)

### Required fields

| Field | Type | Description |
|-------|------|-------------|
| `inherits` | string | Path under `docs/work/` to shared file (default: `shared/shared-jira-config.yaml`) |
| `product` | string | Product key matching `docs/work/{product}/` (e.g. `acme`) |
| `updated` | string | ISO date `YYYY-MM-DD` when product overrides were last reviewed |
| `defaults.component` | string | Jira component **name** for this product — use name, not id, in API |

Shared file supplies `jira.*`, default `priority`, `labels`, `issue_types`, and optional `push_defaults` (e.g. Task Category on Story/Task, if configured).

### `defaults` on product file

| Field | Type | Description |
|-------|------|-------------|
| `defaults.component` | string | **Required on product file** — e.g. `Acme` |
| `defaults.priority` | string | Usually inherited from shared config (`"2"`) |
| `defaults.labels` | string[] | Usually inherited; override only if product needs default labels |

### Optional blocks (omit entire block if unused)

Not required for `push tickets`. Push reads summaries and epic keys from `jira-tickets.yaml`.

#### `board` — optional, human reference only

| Field | Type | Description |
|-------|------|-------------|
| `board.url` | string | Team sprint board URL |
| `board.id` | integer | Board id from URL |

Push creates issues in **project** `PROJ`; board is where the team tracks work. Not sent to Jira API.

#### `summary` — optional, `create tickets` naming helpers only

| Field | Type | Description |
|-------|------|-------------|
| `summary.epic_prefix` | string | Optional prefix for generated epic summaries (e.g. `Acme`) |
| `summary.story_pattern` | string | Optional pattern with `{area}`, `{title}` placeholders |

#### `default_program` — optional, single Program for flat layouts

Use when the product **always shares one Jira Program** and plans live at `{product}/{plan}` with **no** program folder.

```yaml
default_program:
  key: PROJ-123
  summary: "Acme"   # human reference; not sent on epic create
```

Plans under `acme/…` use this Program for context. Initiative and epic registries stay at product level unless overridden under `programs`.

#### `programs` — optional, multi-program products

Use when a product has **multiple Jira Programs** aligned with nested folders.

```yaml
programs:
  program-a:
    key: PROJ-123
    summary: "Program A"
    initiatives:
      fy26q3: PROJ-456
    epics:
      campaigns: PROJ-789
      calendar: PROJ-790
```

Slug **`program-a`** should match the folder segment in plan paths (`acme/program-a/…`). Plans under other folders use `default_program` when set, else product-level maps only.

#### `epics` — optional epic registry (product scope)

Map of **slug → existing epic key**. Used when `epic.mode: existing` and `epic.epic_ref` points to a slug. Prefer `epic.existing_key` on the plan file instead.

Lookup order: program-scoped `programs.{slug}.epics` first (when program context resolves), then product `epics`.

```yaml
epics:
  fy26q3_misc: PROJ-100
  read_only_view: PROJ-101
```

#### `initiatives` — optional Initiative registry (product scope)

Map of **slug → existing Initiative key** (hierarchy level 2). Used when `epic.parent_ref` points to a slug so a newly created epic links to its parent Initiative and is not orphaned. Initiatives are **existing-key only** on push in v1.

Lookup order: program-scoped `programs.{slug}.initiatives` first, then product `initiatives`.

```yaml
initiatives:
  fy26q3: PROJ-200   # FY26Q3 (Initiative)
```

Push resolves `epic.parent_ref: fy26q3` → epic Jira `parent` = `PROJ-200` (Initiative key).

#### Example: flat product

```yaml
product: acme
defaults:
  component: Acme
default_program:
  key: PROJ-123
  summary: Acme
initiatives:
  fy26q3: PROJ-200
epics:
  support_hub: PROJ-300
```

Plan `acme/sample-plan` — no program folder; uses `default_program` + product `initiatives` / `epics`.

#### Example: nested product

```yaml
product: acme
defaults:
  component: Acme
default_program:
  key: PROJ-123
  summary: Acme (general)
programs:
  program-a:
    key: PROJ-124
    summary: Program A
    initiatives:
      fy26q3: PROJ-201
    epics:
      campaigns: PROJ-301
initiatives:
  fy26q3: PROJ-201   # optional duplicate for backward compat; prefer program scope
```

Plan `acme/program-a/feature-1` resolves program `program-a`; plan `acme/other-folder/…` uses `default_program`.

#### `issue_types` — on shared config

Issue type IDs live on `shared-jira-config.yaml` (same for all products). Optional MCP reference for push.

---

## `jira-tickets.yaml`

### Top level

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `version` | integer | yes | Schema version; currently `1` |
| `plan` | string | yes | `{product}/{plan}` path under `docs/work/` |
| `sources` | string[] | yes | Source files used to generate tickets |
| `generated` | string | yes | ISO date `YYYY-MM-DD` |
| `epic` | object | yes | Epic definition (see below) |
| `stories` | array | yes | Story definitions (may be empty for tech-only subtask-only plans) |
| `subtasks` | array | no | Sub-task definitions (often added in a second pass) |
| `push` | object | yes | Push metadata |

### `epic`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `mode` | string | yes | `create` \| `existing` \| `skip` |
| `key` | string \| null | yes | Jira key after push when `mode: create` |
| `existing_key` | string \| null | no | Explicit epic key when `mode: existing` |
| `epic_ref` | string \| null | no | Slug in program or product `epics` map when `mode: existing` |
| `program_ref` | string \| null | no | Slug in `jira-config.programs`; overrides program inferred from plan path |
| `parent_ref` | string \| null | no | Slug in program or product `initiatives` → epic's parent **Initiative** (avoids orphaned epics) |
| `parent_key` | string \| null | no | Explicit Initiative key; overrides `parent_ref` |
| `summary` | string | yes* | Epic summary (*omit meaning when using only `existing_key`) |
| `description` | string \| null | no | Markdown; epics often null or one line |

**Epic resolution for push:**

1. `mode: existing` — use `existing_key`, or resolve `epic_ref` from product `jira-config.yaml` `epics` map.
2. `mode: create` — create epic on push, then set `key` from API response. Stories parent to that key.
3. `mode: skip` — **invalid when `stories[]` is non-empty** (every Story requires a parent Epic).

**Epic parent (Initiative):** When `mode: create`, set the new epic's Jira `parent` to `parent_key`, or resolve `parent_ref` against program-scoped then product `initiatives` maps. Optional but recommended; if the site accepts a `parent` link at Initiative level (level 2), use it. Program context (`default_program` / `programs`) is for registry scoping — the epic's direct parent is always the Initiative key.

**Parent-Epic rule (config-driven):** Many Jira sites reject Stories without a parent Epic (`"You must choose a Parent Epic"`). When enforced, `push tickets` must create or resolve the epic **before** any story; each story's Jira `parent` is the epic key.

### `stories[]`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Stable id (e.g. `story_1`) referenced by subtasks |
| `key` | string \| null | yes | Jira key after push |
| `summary` | string | yes | Issue summary line |
| `labels` | string[] | no | Merged with `defaults.labels`; common: `FE`, `BE` |
| `description` | object | yes | Structured content (assembled to markdown on push) |
| `work_packages` | string[] | no | WP ids or filenames for traceability |

### `description` (story)

| Field | Type | Description |
|-------|------|-------------|
| `user_story` | string | Markdown paragraph(s) |
| `acceptance_criteria` | string[] | Pushed to the native acceptance-criteria field (if configured), one bullet per item — **not** in the description |
| `out_of_scope` | string[] | Optional bullet list |
| `references` | string[] | Paths or URLs |

**Push assembles story description** (AC is omitted here — it goes to the acceptance-criteria field when configured):

```markdown
## User Story

{user_story}

## Out of Scope

* {item}

## References

* {reference}
```

**Acceptance Criteria → native field:** if a native acceptance-criteria field is configured, push sets it from `description.acceptance_criteria`, joined one bullet per line:

```
- {criterion 1}
- {criterion 2}
```

The field is a plain textarea (no checkbox rendering), so use `-` bullets, not `- [ ]`.

Do not use Jira wiki markup (`h3.`, `{panel}`). AC uses the native acceptance-criteria field (above) when configured, not the description body.

### `subtasks[]`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Stable id |
| `key` | string \| null | yes | Jira key after push |
| `parent` | string | yes | Parent **story id** (not epic key) |
| `summary` | string | yes | Sub-task summary |
| `labels` | string[] | no | Often `FE` or `BE` |
| `lane` | string | no | `FE` \| `BE` \| `BE/FE` — documentation lane |
| `work_package` | string | no | WP filename under `work-packages/` |
| `depends_on` | string[] | no | Other WP ids or subtask ids |
| `description` | string | no | Markdown body |

Sub-tasks must be created **after** parent story keys exist.

### `push`

| Field | Type | Description |
|-------|------|-------------|
| `last_pushed` | string \| null | ISO date or timestamp after successful push |
| `site` | string | Optional — Jira site hostname recorded at push time |
| `project` | string | Optional — project key recorded at push time |

---

## Push order

```
1. Epic (if mode: create) — set parent from parent_key / parent_ref when present
2. Stories (parent = epic key) — parallel OK
3. Sub-tasks (parent = story key) — sequential per story
```

**Component on every created issue (if configured):** push sets `components: [{ name: <defaults.component> }]` on epic, story, task, and sub-task from the product `jira-config.yaml` `defaults.component`. This routes issues onto the product board (a board that filters on `component = <name>`). Component is not a required Jira field, but omitting it leaves issues off the board.

After push: write keys to this file; optionally fill Jira Key column in `timeline.md`. **Do not** update `timeline.md` Status from Jira.

---

## Validation (`/work validate tickets`)

Run **`/validate-ai-tooling tickets <product>/<plan>`** (not included in `/validate-ai-tooling` default / CI) — implements:

1. YAML parses cleanly (schema + business rules).
2. `plan` matches directory path.
3. Every `subtasks[].parent` references a `stories[].id`.
4. **`epic.mode: existing`** has `existing_key` or resolvable `epic_ref` in product `jira-config.yaml` `epics`.
5. **Every `stories[]` entry resolves to a parent Epic** (when the parent-Epic rule is enabled in config). When `stories` is non-empty:
   - `epic.mode: create` — pass (push creates epic first, then stories parent to it).
   - `epic.mode: existing` — pass only if rule 4 passes.
   - `epic.mode: skip` — **fail** with message: *A parent Epic is required on every Story.*
6. No `key` collisions across epic, stories, and subtasks.
7. Story `description.acceptance_criteria` non-empty for product-driven stories.
8. Sources listed in `sources` exist on disk (relative to plan root).

**Push gate (after validate):** Items already in Jira (`mode: existing` with known key, or re-push) should have `key` set. New items stay `key: null` until push returns keys.

---


---
