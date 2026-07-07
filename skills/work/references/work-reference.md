# Work Reference
Consolidated guide. Canonical skill: this skill's [SKILL.md](../SKILL.md).
## Contents
- [Glossary](#glossary)
- [Three-document core](#three-document-core)
- [Prerequisites](#prerequisites)

---

## Glossary

Defines the planning hierarchy, key terms, and how they map to the framework's tooling.

---

## Planning Hierarchy

```
AOP / Annual Plan
  → Initiative (multi-quarter strategic work)
    → Work Plan / Epic (quarter-scoped delivery)
      → User Story (user-facing increment)
        → Work Package (implementable unit)
          → Task (hours/days)
```

---

## Terms

| Term | Definition | Framework Equivalent |
|------|-----------|---------------------|
| AOP (Annual Operating Plan) | Fiscal year strategic goals set top-down by leadership | Fiscal year roadmap (`ROADMAP.md`, `fy{N}-baseline-roadmap.yaml`) |
| Initiative | Large body of work spanning multiple quarters, tied to a business objective | Gantt bar in roadmap; entry in `current-roadmap.md` |
| Epic / Work Plan | Scoped delivery unit, typically fits one quarter | `docs/work/{product}/{plan}/` directory |
| User Story | Single user-facing increment of value; passes INVEST criteria | Stories in `product-requirements.md` |
| Work Package (WP) | Implementable technical unit within a plan; has dependencies and sizing | WPs in `technical-design.md` |
| Task | Atomic unit of effort (hours to days) | Individual implementation steps within a WP |
| Milestone | Time-bound checkpoint with pass/fail criteria; zero effort, not a container | `milestones:` in roadmap YAML; `openMilestoneCount` on dashboard |
| Delivery Phase | Lifecycle stage of a work plan | `delivery_phase`: discovery, planning, execution, adaptation, complete |
| Fiscal Quarter (FQ) | Company fiscal period; primary time unit for roadmap bands | Managed via Work > Admin > Fiscal Quarters |
| Horizon | Strategic time bucket for initiative prioritization | `horizon`: now, next, later |

---

## Key Distinctions

**Milestone vs Initiative:** A milestone is a gate *on* the timeline (date + criteria). An initiative is a *container* of work. An initiative may have multiple milestones marking phase transitions.

**Work Plan vs Initiative:** An initiative may span multiple work plans if the scope is large. A work plan is the unit of tracked delivery — it has readiness fields, documents, and a lifecycle.

**Delivery Phase vs Sprint:** No fixed sprint boundaries. Delivery phases describe maturity (discovery → complete), not time-boxes. Work is pulled continuously.

---

## Readiness Fields

Each work plan tracks scope completion via YAML frontmatter:

| Field | Owner | Meaning when "Ready" |
|-------|-------|---------------------|
| `product_status` | Requirements spec | Requirements complete, stories validated |
| `design_status` | Design spec | UI specs and component blueprints done |
| `developer_status` | Technical-design spec | All work packages implemented, tests passing |
| `pm_status` | Timeline spec | Timeline coordinated, risks assessed |

Values: `n/a` (not needed), `Not Started`, `In Progress`, `Ready`

---

## See Also

- [Work User Guide](work-user-guide.md) — `/work` commands and workflows
- [Roadmap & Timeline Authority](work-operations.md#roadmap-timeline-authority) — Data flow between roadmap, timeline, and plans
- [Three-Doc Core](work-reference.md#three-document-core) — product-requirements, technical-design, timeline structure
- [Workflows by Role](work-user-guide.md#workflows-by-role) — Role-specific process guides


---

## Three-document core

**Principle:** Agile means less docs, better docs. Every work plan needs exactly **3 primary documents** — one per role. Everything else is optional artifacts.

---

## The Core Three

| Document | Owner | Purpose | Mandatory |
|----------|-------|---------|-----------|
| `product-requirements.md` | Product | WHAT + WHY | Yes |
| `technical-design.md` | Engineering | HOW (architecture, implementation) | Yes |
| `timeline.md` | PM | WHEN + WHO + dependencies | Yes |

**Rule:** These 3 docs are the **single source of truth** for the work plan. They coordinate handoffs, track readiness, and define the plan.

**Exception — tech-only plans:** Infra/tooling/engineering plans (`plan_type: tech-only` in `technical-design.md`) have no product or design track and skip `product-requirements.md`; `product_status`/`design_status` resolve to `n/a`. See [Prerequisites](#prerequisites).

---

## Why Only Three?

### Agile Reality

Most documentation rots. Heavy process kills velocity. These 3 docs survive because:

1. **Clear ownership** - one role owns each doc
2. **Different concerns** - no overlap between WHAT/HOW/WHEN
3. **Collaboration points** - handoffs between roles explicit
4. **Lightweight** - minimum viable documentation

### What Happens Without Them

| Missing | Impact |
|---------|--------|
| No requirements | Engineers guess at intent, build wrong thing |
| No technical design | Product doesn't know what's feasible, timeline is fantasy |
| No timeline | Work drifts, dependencies invisible, no coordination |

**You need all 3.** Skip one and the plan breaks.

---

## Role Responsibilities

### Product

**Owns:** `product-requirements.md`

**Contains:**
- Problem statement (WHAT + WHY)
- User roles (context/character/criteria, not demographics)
- User stories with acceptance criteria (INVEST validated)
- Business rules and constraints
- Success metrics
- Out of scope

**Does NOT contain:**
- Technical implementation (that's technical-design.md)
- Timelines or milestones (that's timeline.md)
- Design specs (those are artifacts)

### Engineering

**Owns:** `technical-design.md`

**Contains:**
- Architecture decisions and patterns
- Work packages (implementation units)
- Technical approach (HOW)
- API contracts
- Data models
- Dependencies and risks
- Testing strategy

**Does NOT contain:**
- Business requirements (that's product-requirements.md)
- Timelines or capacity planning (that's timeline.md)
- Tickets (those are artifacts)

### PM

**Owns:** `timeline.md`

**Contains:**
- Milestones with target dates
- Dependencies (intra-plan and cross-plan)
- T-shirt sizing from work packages
- Risk assessment and mitigation
- Team capacity and allocation
- Status updates
- Coordination plan

**Does NOT contain:**
- Requirements (that's product-requirements.md)
- Technical decisions (that's technical-design.md)
- Design specs (those are artifacts)

---

## Everything Else is Artifacts

All other docs live under `_artifacts/` and **support** the core 3. Any role can create artifacts as needed.

### Common Artifacts

| Artifact | Created By | Purpose |
|----------|-----------|---------|
| `_artifacts/design/*` | Designer | Visual specs, component blueprints, flows |
| `_artifacts/tickets.yaml` | PM | Ticket definitions; push to your tracker via `/work push tickets` |
| `_artifacts/prds/*` | Product | Source materials, research |
| `_artifacts/mockups/*` | Designer | Wireframes, prototypes |
| `_artifacts/notes/*` | Any role | Meeting notes, decisions, brainstorming |
| `_artifacts/research/*` | Any role | User research, competitive analysis, spikes |

### Artifacts vs Core Docs

| Aspect | Core Docs | Artifacts |
|--------|-----------|-----------|
| Ownership | Single role per doc | Any role creates as needed |
| Readiness tracking | Via `*_status` YAML fields | No status tracking |
| Prerequisites | Enforced (design needs requirements) | No enforcement |
| Git collaboration | Status in frontmatter, MR handoffs | No special workflow |
| Longevity | Deployed to knowledge base | Archived with plan |

**Artifacts are supporting materials.** Core docs are the **contract** between roles.

---

## Readiness Flow

The 3 docs coordinate via YAML `*_status` fields. Each field lives in exactly one file (single-ownership):

| Field | Owning file |
|-------|-------------|
| `product_status` | `product-requirements.md` |
| `design_status` | `product-requirements.md` |
| `developer_status` | `technical-design.md` |
| `pm_status` | `timeline.md` |

**Readiness means:** "This doc is ready for other roles to consume." Do not add non-owned status fields to a file.

### Prerequisites

| Next Step | Requires |
|-----------|----------|
| Design work | `product_status: Ready` or `n/a` |
| Technical design | `product_status: Ready` or `n/a`; `design_status: Ready` or `n/a` |
| Deploy plan | All non-`n/a` fields: `Ready` |

**PM timeline has no prerequisites** - PM can start coordinating anytime.

**Design is optional** - set `design_status: n/a` when no UI work.

**Tech-only plans** - infra/tooling/engineering work with no product or design track sets `plan_type: tech-only` in `technical-design.md`. Such plans skip `product-requirements.md` entirely; `product_status` and `design_status` resolve to `n/a`, so the technical-design prerequisite is auto-satisfied.

---

## Handoff Pattern

Each role marks their doc **Ready** when done, then notifies next role:

```
1. Product finishes requirements → marks product_status: Ready
   → Shares MR with Designer or Developer

2. Designer finishes specs → marks design_status: Ready
   → Shares MR with Developer

3. Developer finishes implementation → marks developer_status: Ready
   → Shares MR with team

4. PM tracks coordination → marks pm_status: Ready when coordination complete
   → Work plan Ready for deploy
```

**All coordination via git** - status in YAML frontmatter, handoffs via MR sharing (chat tools).

---

## Anti-Patterns

### Too Many Docs

**Bad:** Creating separate docs for architecture, API specs, test plans, deployment plans, runbooks, etc.

**Why bad:** Documentation overhead, unclear ownership, duplicate information, rot risk.

**Fix:** Fold into core 3:
- Architecture → `technical-design.md`
- API specs → `technical-design.md`
- Test strategy → `technical-design.md`
- Deployment plan → `timeline.md`
- Runbooks → Deploy to `docs/know/{product}/` after plan complete

### Unclear Ownership

**Bad:** Multiple roles editing same doc without clear owner.

**Why bad:** Merge conflicts, unclear who resolves questions, no single source of truth.

**Fix:** One role owns each core doc. Other roles can suggest changes via comments/MR review, but owner decides.

### Artifacts as Primary Docs

**Bad:** Treating design specs or tickets as primary documentation, core docs as secondary.

**Why bad:** Breaks prerequisite chain, no clear handoff points, readiness tracking meaningless.

**Fix:** Core 3 are primary. Artifacts support them, not replace them.

### Skipping Core Docs

**Bad:** "We'll just use tickets" or "Design specs are enough."

**Why bad:** Loses role coordination, no clear handoffs, no readiness tracking, prerequisite checks fail.

**Fix:** Always create core 3. Tickets and designs are artifacts that reference the core.

---

## When to Create Artifacts

Create artifacts **when they add value**, not because of process:

| Scenario | Artifact Needed? |
|----------|------------------|
| Complex UI requiring visual specs | Yes - `_artifacts/design/*` |
| Backend-only work, no UI | No - `design_status: n/a` |
| Work tracked in your issue tracker | Yes - `_artifacts/tickets.yaml` (+ keys after push) |
| Research spike before requirements | Yes - `_artifacts/research/*` |
| Simple feature, requirements clear | No - core 3 docs sufficient |

**Rule:** Artifacts justify their existence by making core docs clearer or tracking external systems (issue tracker). If artifact doesn't serve core docs, skip it.

---

## Summary

**3 primary docs:**
1. `product-requirements.md` - WHAT + WHY
2. `technical-design.md` - HOW
3. `timeline.md` - WHEN + WHO

**Everything else** lives under `_artifacts/` and supports the core 3.

**Handoffs** via readiness fields (`*_status`) in YAML frontmatter.

**Agile principle:** Less docs, better docs. These 3 are the minimum viable documentation for a work plan.

---

## Quick Reference

| Command | Doc Created/Updated |
|---------|---------------------|
| `/work create requirements {product}/{plan}` | `product-requirements.md` |
| `/work create technical-design {product}/{plan}` | `technical-design.md` + `work-packages/*` |
| `/work create timeline {product}/{plan}` | `timeline.md` |
| `/work create design {product}/{plan}` | `_artifacts/design/*` (artifact) |
| `/work create tickets {product}/{plan}` | `_artifacts/tickets.yaml` (artifact) |

**Core 3 have status tracking. Artifacts do not.**


---

## Prerequisites

## Clean Git State

**Before executing write actions** (`create`, `update`, `deploy`, `close`), check for uncommitted changes:

1. Run `git status` to check for staged or unstaged changes
2. If there are uncommitted changes, **prompt the user to commit or stash** before proceeding
3. Do not continue until the working tree is clean

**Read-only actions** (`list`, `validate`, `status`, `coordinate`, `inquiry`, loading plan context with `{product}/{plan}`) **skip this check** — they only read files and display information.

**Rationale:** Prevents mixing work plan changes with other uncommitted work. Ensures clean Git history.

## Upstream prerequisites

Downstream **task create** actions require upstream readiness.

### Design

Design requires requirements complete (or not applicable):

```yaml
Required: product_status: Ready (or n/a)
```

**Error when not met:**

```
Cannot start design — requirements must be Ready first.

Current status: product_status: Not Started

Options:
  1. Complete requirements: /work create requirements acme/sample-plan
  2. Set product_status: n/a if not needed (edit product-requirements.md frontmatter)

To check status: /work list   or   /work status acme/sample-plan
```

### Technical design

Technical design requires **requirements** Ready or n/a. **Design is optional:** if there is no UI/design work, set **`design_status: n/a`**. Otherwise **`design_status`** must be Ready or n/a.

```yaml
Required:
  product_status: Ready (or n/a)
  design_status: Ready (or n/a)
```

**Tech-only plans:** Infra, tooling, and pure-engineering plans have no product or design track — and often no `product-requirements.md`. Set **`plan_type: tech-only`** in `technical-design.md` frontmatter; the prerequisite is then auto-satisfied and `product_status` / `design_status` resolve to `n/a`. See [Setting n/a](#setting-na).

**Error when not met:**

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

### Timeline

Timeline has **no prerequisites** — PM can start anytime.

### Ticket creation

See [Tickets management](work-tickets.md#ticket-management):

1. **Only `technical-design.md` exists** (no requirements): **`validate technical-design`** must pass before **`create tickets`**.
2. **Both** requirements and technical design exist: **`validate requirements`** and **`validate technical-design`** must pass before **`create tickets`**.

## Deploy prerequisites

Every non–n/a readiness field must be **Ready** before deploy:

```yaml
Required (all non–n/a):
  product_status: Ready (or n/a)
  design_status: Ready (or n/a)
  developer_status: Ready (or n/a)
  pm_status: Ready (or n/a)
```

**Error when not met:**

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

## Setting n/a

If a track is not needed, edit frontmatter:

```yaml
---
product_status: Ready
design_status: n/a      # No UI work
developer_status: Ready
pm_status: n/a
---
```

Agents skip checks for fields marked `n/a`.

For a **tech-only** plan that has no `product-requirements.md`, you don't author n/a by hand — `plan_type: tech-only` in `technical-design.md` makes agents resolve `product_status` and `design_status` to `n/a`:

```yaml
# technical-design.md
---
plan_type: tech-only
developer_status: In Progress
---
```

## Validation files

### Plan directory exists

When using `update`, `validate`, verify plan directory exists:

```
Plan not found: docs/work/acme/sample-plan/

Available plans in acme:
  - acme/other-plan

Use /work create requirements acme/sample-plan to create this plan.
```

### Plan directory doesn't exist

When using `create`, verify plan directory doesn't already exist:

```
Plan already exists: docs/work/acme/sample-plan/

Use /work update requirements acme/sample-plan to modify.

To start over:
  1. Close: /work close acme/sample-plan
  2. Create: /work create requirements acme/sample-plan
```

## YAML frontmatter validation

Status files should include valid YAML with readiness fields:

```yaml
---
product_status: Not Started | In Progress | Ready | n/a
design_status: Not Started | In Progress | Ready | n/a
developer_status: Not Started | In Progress | Ready | n/a
pm_status: Not Started | In Progress | Ready | n/a
---
```


---
