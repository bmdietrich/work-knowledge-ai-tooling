# Work Operations
Consolidated guide. Canonical skill: this skill's [SKILL.md](../SKILL.md).
## Contents
- [Git workflow](#git-workflow)
- [Error handling](#error-handling)
- [Knowledge integration](#knowledge-integration)
- [Roadmap and timeline authority](#roadmap-timeline-authority)

---

## Git workflow

## Feature Branch First

**Rule:** Do not commit `/work` changes directly to your default branch (e.g. `develop` or `main`). Create a **feature branch** before committing plan or implementation updates tied to a plan.

**Agents must:** Before write actions (`create`, `update`, `update technical-design`, `deploy`, `close`), prompt the human to be on a feature branch if git context shows the default branch (see Work Skill — Git: human-only commits). Agents still do not run `git commit`; humans create the branch, then commit.

**Suggested naming:** `feature/{plan}-{short-purpose}` or `feature/{ticket}-{plan}`.

```bash
git fetch origin && git checkout develop && git pull
git checkout -b feature/my-plan-scope
```

---

## Human-Only Commits

**Critical Rule:** Agents do **not** run `git commit` for any `/work` outcome.

This applies to all work actions:
- `create` (any task)
- `update` (any task)
- **`update technical-design`** (implementation session)
- `deploy` / `complete` (archive to knowledge)
- `close` (remove plan)

**Even when changes are already staged** (e.g., after `git mv` or `git rm`), agents do NOT commit.

## Agent Handoff Pattern

After creating or changing plan files, agents:

1. **List every path touched** under `docs/work/` or `docs/know/` (as applicable)
2. **Suggest commit message(s)** the human can copy
3. **Tell human to review** (`git diff`, IDE) then `git add` and `git commit` when ready

**Rationale:** `/work` flow finishes when artifacts written and human has what they need to commit — not when commit runs.

## Review Before Commit

Human should always review changes before committing:

```bash
# See what changed
git diff docs/work/acme/sample-plan/

# Or use IDE diff view
```

Check:
- No PII or sensitive data in plan files
- YAML frontmatter is valid
- Placeholder text filled in (if guided mode)
- File organization correct (root vs _artifacts/)

## Commit Message Format

Agents suggest messages following Conventional Commits:

| Action | Format | Example |
|--------|--------|---------|
| Create | `docs: create {plan} {task} for {product}` | `docs: create sample-plan requirements for acme` |
| Update | `docs: update {plan} {task} for {product}` | `docs: update sample-plan design for acme` |
| Technical-design session | `docs: mark {work-package} in progress for {product}/{plan}` | `docs: mark WP-1 in progress for acme/sample-plan` |
| Deploy | `docs: deploy {plan} to knowledge base for {product}` | `docs: deploy sample-plan to knowledge base for acme` |
| Close | `docs: close {plan} work plan for {product}` | `docs: close sample-plan work plan for acme` |

## Commit Workflow

After agent finishes — **on your feature branch** (create it first if you are still on the default branch):

```bash
# Ensure feature branch (example)
git checkout -b feature/acme-sample-plan-product

# Review changes
git status
git diff docs/work/acme/sample-plan/

# Stage changes
git add docs/work/acme/sample-plan/

# Commit with suggested message (copy from agent)
git commit -m "docs: create sample-plan requirements for acme"

# Push if ready
git push -u origin HEAD
```

## Deploy Workflow (Special Case)

`/work deploy` moves files with `git mv`:

```bash
# Agent runs:
git mv docs/work/acme/sample-plan docs/know/acme/_artifacts/sample-plan

# Files are staged but NOT committed
# Human reviews and commits:
git status  # See the staged moves
git commit -m "docs: deploy sample-plan to knowledge base for acme"
```

## Why Human Commits?

| Reason | Explanation |
|--------|-------------|
| **Review control** | Human verifies no PII, mistakes, or placeholder content |
| **Git history ownership** | Human authorship clear, not automated commits |
| **Flexibility** | Can amend, split commits, or adjust before pushing |
| **Safety** | Can abort if something wrong before committing |


---

## Error handling

Examples use **`{product}`** / **`{plan}`** (e.g. `acme`, `sample-plan`). Use task-first command forms throughout.

## Missing prerequisites

### Design before requirements ready

```
Cannot start design — requirements must be Ready first.

Current status: product_status: Not Started

Options:
  1. Complete requirements: /work create requirements acme/sample-plan
  2. Set product_status: n/a if not needed (edit product-requirements.md frontmatter)

To check status: /work list   or   /work status acme/sample-plan
```

### Technical design before upstream ready

```
Cannot start technical-design — upstream readiness not met.

Current status:
  product_status: Ready          ✓
  design_status: In Progress     ✗

Options:
  1. Complete design: /work validate design acme/sample-plan
  2. Set design_status: n/a if no UI work

To check status: /work list
```

## Missing files

### Plan does not exist (update / validate)

```
Plan not found: docs/work/acme/sample-plan/

Available plans in acme:
  - acme/other-plan

Use /work create requirements acme/sample-plan to create this plan.
```

### Upstream doc missing (warning)

```
Warning: product-requirements.md not found for acme/sample-plan

Recommendation: Create requirements first for better grounding.

Proceed anyway? (yes/no)
```

## File already exists

### Plan already exists (create)

```
Plan already exists: docs/work/acme/sample-plan/

Use /work update requirements acme/sample-plan to modify.

To start over:
  1. /work close acme/sample-plan
  2. /work create requirements acme/sample-plan
```

## Malformed YAML frontmatter

### Parse error

```
Error: Unable to parse status from product-requirements.md

Expected format:
---
product_status: Not Started
design_status: Not Started
developer_status: Not Started
pm_status: Not Started
---

Fix the frontmatter and try again.
```

**Fallback:** If status cannot be read, default to **`Not Started`** and warn.

### Invalid status value

```
Error: Invalid status value in product-requirements.md

Found: product_status: Done

Valid values:
  - Not Started
  - In Progress
  - Ready
  - n/a
```

## Deploy errors

### Readiness not Ready

```
Cannot deploy — not all readiness fields are Ready.

Current status:
  product_status: Ready       ✓
  design_status: n/a          ✓
  developer_status: In Progress  ✗
  pm_status: Ready            ✓

Continue implementation:
  /work update technical-design acme/sample-plan
```

## Invalid arguments

### Unknown task

```
Unknown task 'foo'. Tasks: requirements, design, technical-design, timeline, roadmap, tickets


Run /work help
```

### Missing product/plan

```
Usage: /work create requirements {product}/{plan}

Example: /work create requirements acme/sample-plan

Run /work help for all commands.
```

## Git state errors

### Uncommitted changes

```
Cannot proceed — uncommitted changes detected.

Commit or stash:
  git commit -am "your message"
  # or
  git stash

Then try again.
```

## PII detection (warning)

```
Warning: Email addresses detected in plan files:

  - user@example.com (2 occurrences)

Obfuscate with [REDACTED_EMAIL]? (yes/no)
```


---

## Knowledge integration

## Overview

When **`docs/know/{product}/`** exists, it is the source of truth for domain, architecture, users, processes, and technical constraints. Load it to inform planning and implementation.

## Automatic preflight

**`create`** tasks automatically load **`/know {product}`** before scaffolding so that:

- Requirements use correct terminology (Ubiquitous Language)
- User roles match documented personas
- Technical designs align with documented architecture
- Work packages reference correct models and services

Happens automatically for example:

- **`/work create requirements {product}/{plan}`**
- **`/work create design {product}/{plan}`**
- **`/work create technical-design {product}/{plan}`**
- **`/work create timeline {product}/{plan}`**

(No separate command needed for that preflight.)

## When knowledge loads

| Action | Loads `/know {product}`? | Why |
|--------|---------------------------|-----|
| **`create`** (tasks above) | ✓ Yes | Ground plans in real architecture and language |
| **`update`** | ✓ Yes (typical) | Align edits with standards |
| **`update technical-design`** | ✓ Yes | Implementation matches documented patterns |
| **`validate`** | ✓ Yes (typical) | Check completeness vs documented roles/processes |
| **`list`**, **`inquiry`**, **`status`** | ✗ No | Read-only discovery |

## How context is applied

### Personas / roles

Use documented roles; do not invent types unless the requirement introduces them explicitly.

### Domain terminology

Reuse Ubiquitous Language from **`docs/know/{product}/`** (e.g. **`2_business-context/`**).

### Architecture

Respect **`application-structure.md`**, **`technical-considerations.md`**, and shared **`docs/architecture/`** references.

### Business processes

Align stories and designs with documented workflows where applicable.

### Data models

Reference documented schemas and collections in technical design and work packages.

### Testing

Follow **`development.md`** and project testing notes when specifying verification in work packages.

## Knowledge layout

See [Documentation structure](../../know/references/know-reference.md#documentation-structure) for the canonical tree under **`docs/know/{product}/`**.

## Missing knowledge docs

```
Warning: No knowledge docs found for {product}

Create documentation first: /know create {product}

Proceed without knowledge context? (yes/no)
```

Prefer creating knowledge before large plans.

## Updating knowledge after delivery

During **`/work deploy {product}/{plan}`**, capture updates that belong in **`docs/know/{product}/`** (not only in the archived plan under **`_artifacts/`**).

Final work packages often include explicit knowledge-update tasks pointing at concrete paths.


---

## Roadmap and timeline authority

This document defines how **estimates**, **timelines**, **roadmap artifacts**, and **fiscal-year lifecycle** relate, and how **roadmap Gantt charts** should reconcile **what is happening** with **what was planned**.

For the three core plan documents (requirements, technical design, timeline), see [Three-document core](work-reference.md#three-document-core).

> **Status (current vs target).** The `_artifacts/` model described below (`current-roadmap.md` + `_artifacts/{fy*-baseline,current}-roadmap.yaml`) is the **target contract**, not yet backed by tooling. **Today's supported convention is `docs/work/{product}/roadmap.yaml` + generated `ROADMAP.md` at the product root** — that is what the `/work` skill, the `tools/scripts/misc/generate-roadmap-gantt.mjs` generator, and the scaffolding templates produce, and what every product currently uses. **Do not migrate existing roadmaps to the `_artifacts/` layout until the tooling in [Tooling note](#tooling-note-seed-and-generator) ships.** Use this document to design that tooling, not to reorganize plans prematurely.

---

## Product roadmap files (where things live)

All **structured** roadmap YAML for a product under `docs/work/{product}/` lives in **`_artifacts/`**. The **rolling narrative** for the active year lives at the product root as **`current-roadmap.md`**.

| Location | File | Purpose |
|----------|------|---------|
| `docs/work/{PRODUCT}/_artifacts/` | **`fy{N}-baseline-roadmap.yaml`** e.g. `fy26-baseline-roadmap.yaml` | **Original** fiscal-year roadmap: initiatives and targets **frozen** when FY planning closes (baseline for “what we planned”). |
| `docs/work/{PRODUCT}/_artifacts/` | **`current-roadmap.yaml`** | **Machine-readable current roadmap** for tools (roadmap Gantt, etc.). **Generated** from initiative definitions in **`current-roadmap.md`** plus **per-plan `timeline.md`** data (dates, status signals, milestones). Teams do not hand-edit this file except via agreed automation or rare overrides documented in git. |
| `docs/work/{PRODUCT}/` | **`current-roadmap.md`** | **Where the product team works day to day** during the fiscal year: narrative, reprioritization, initiative list, notes as reality shifts. Edits here drive what initiatives exist; sync fills **`_artifacts/current-roadmap.yaml`** from **`timeline.md`** for each linked work plan. |

The current root layout (`roadmap.yaml` + `ROADMAP.md` at the product root) remains the **supported standard** until the `_artifacts/` tooling ships (see [Tooling note](#tooling-note-seed-and-generator)). When that tooling lands, products migrate per product; **do not migrate ahead of the tooling.**

---

## 1. Lowest unit of work estimate: work-packages → `timeline.md`

| Layer | Role |
|-------|------|
| **Lowest unit of estimate** | **Work packages** under a work plan (defined in `technical-design.md` and/or the `work-packages/` tree, depending on how the plan is authored). |
| **Time frames in the plan** | Those packages (and their sizes, dependencies, and sequencing) **feed** **`timeline.md`** — milestones, target windows, and scheduling narrative. |
| **No technical design yet** | If work-packages do not exist, `timeline.md` may still carry **provisional** dates using **AI-assisted speculation** or best-guess ranges. |

**Requirement for speculative timelines:** Any AI-driven or otherwise **non-agreed** timeframe in `timeline.md` must be **explicitly labeled** in the doc (for example a short callout or section) so readers know it is a **guess**, not committed or team-approved work. Once technical design and work-packages exist, the timeline should be grounded in those estimates and the speculative note retired or narrowed.

---

## 2. How `current-roadmap.yaml` is produced

| Step | Rule |
|------|------|
| **Initiative set** | Comes from **`current-roadmap.md`** (which initiatives are in flight, names, themes, plan slugs, dependencies as expressed there). A sync job or `/work` skill reads that doc and builds the initiative list. |
| **Schedule and status (“current reality”)** | For each initiative linked to a work plan, values (targets, milestones, phase alignment, etc.) are **filled from that plan’s** **`docs/work/{product}/{plan}/timeline.md`** (and optionally work-packages where relevant). |
| **Baseline (“what we planned”)** | Comes from **`_artifacts/fy{N}-baseline-roadmap.yaml`**, not regenerated from timelines. |

So: **markdown owns the set and intent**; **timelines own execution truth**; **baseline YAML owns the FY snapshot**.

---

## 3. Fiscal-year rollover and knowledge archive

When the fiscal year is **ending** (or closed out):

| Action | Detail |
|--------|--------|
| **Archive** | Move (or copy for audit) the work product’s roadmap artifacts into **`docs/know/{PRODUCT}/_artifacts/`**, with filenames **prefixed by the execution / FY year** (for example `fy2026-baseline-roadmap.yaml`, `fy2026-current-roadmap-final.yaml` — exact names are team convention as long as the year prefix is unambiguous). |
| **Promote next FY** | Product team **creates** the new **`fy{N+1}-baseline-roadmap.yaml`** in `docs/work/{PRODUCT}/_artifacts/` and a fresh **`current-roadmap.md`** / **`current-roadmap.yaml`** cycle for the new year. |
| **Know** | Archived copies in **`docs/know/`** preserve what shipped and what was planned for long-lived product context; **`docs/work/`** stays the **active** planning workspace. |

---

## 4. Roadmap Gantt — actual vs planned

**Gantt charts** should use:

| Layer | Source |
|-------|--------|
| **Planned (FY baseline)** | **`docs/work/{product}/_artifacts/fy{N}-baseline-roadmap.yaml`** |
| **Current (execution)** | **`docs/work/{product}/_artifacts/current-roadmap.yaml`** (driven by **initiatives from `current-roadmap.md`** and **timelines** from work plans) |

Visually, compare **baseline** to **current** (for example muted vs solid bars), not only a single initiative list.

---

## Relationship summary

```text
current-roadmap.md (initiative set + PO adjustments through FY)
        │
        ├── defines which plans/initiatives matter
        │
        ▼
Per plan: timeline.md ← work-packages (estimate unit); speculative iff labeled
        │
        ▼
_artifacts/current-roadmap.yaml (sync: MD initiatives + timeline-derived fields)

_artifacts/fy{N}-baseline-roadmap.yaml (FY freeze; not timeline-driven)

FY end → archive to docs/know/{PRODUCT}/_artifacts/ (year-prefixed) → new FY baseline + current
```

---

## Tooling note (seed and generator)

Today, many environments still read **`docs/work/{product}/roadmap.yaml`**. **Target behavior:** read **`docs/work/{product}/_artifacts/current-roadmap.yaml`** for current Gantt data and **`docs/work/{product}/_artifacts/fy*-baseline-roadmap.yaml`** (or configured path) for baseline. Implement: extend **work-plans seed**, **roadmap parser** paths, **product view** copy, and **portfolio** sources to the `_artifacts` layout; add a **sync** step that builds `current-roadmap.yaml` from **`current-roadmap.md`** + **`timeline.md`**. Until that ships, treat this document as the **contract** products should follow in git.


---
