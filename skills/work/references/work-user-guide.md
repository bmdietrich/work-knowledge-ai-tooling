# `/work` User Guide (task-first)

Work plans live under **`docs/work/{product}/{plan}/`**. **Product** is the first path segment — a top-level area such as a product line or program (avoid overloading the English word “project”). Use generic samples like `acme` in examples.

The **`/work`** skill routes by **task** (artifact/workflow). The router agent delegates to the configured specs for requirements, design, technical-design, timeline, and tickets. Specs are pluggable via `agents.specs` in your config. Canonical reference: this skill's [SKILL.md](../SKILL.md).

---

## Tasks (canonical)

| Task | Aliases | Primary artifacts |
|------|---------|---------------------|
| **requirements** | `reqs`, `req` | `product-requirements.md` |
| **design** | — | `_artifacts/design/` |
| **technical-design** | `tech-design` | `technical-design.md`, `work-packages/` |
| **timeline** | — | `timeline.md` |
| **roadmap** | — | `docs/work/{product}/ROADMAP.md` |
| **tickets** | — | `_artifacts/tickets.yaml`, optional ticket table in `timeline.md` |

### Action aliases

| Canonical | Also accepted |
|-----------|----------------|
| `validate` | `check`, `verify` |

---

## Grammar

**Plan-scoped:** `/work <action> <task> {product}/{plan}`

**Roadmap (product-wide):** `/work <action> roadmap {product}`

**Readiness overview:** `/work status` · `/work status {product}` · `/work status {product}/{plan}`

---

## Global commands

| Command | Purpose |
|---------|---------|
| `/work` | List active plans (same as `/work list`) |
| `/work list` | Status grid from merged YAML |
| `/work help` | Usage |
| `/work status` | Every plan, grouped by **product** |
| `/work status {product}` | All plans for one product |
| `/work status {product}/{plan}` | One plan |
| `/work deploy {product}/{plan}` | Archive when readiness satisfied |
| `/work complete {product}/{plan}` | Same as **deploy** |
| `/work close {product}/{plan}` | Remove cancelled plan |
| `/work inquiry` | Discover plans before creating work |

---

## Commands by task

Patterns use **`{product}`** and **`{plan}`**.

### Requirements

```bash
/work create requirements {product}/{plan}
/work update requirements {product}/{plan}
/work validate requirements {product}/{plan}
```

### Design

Requires **`product_status: Ready`** or **`n/a`** before **create**.

```bash
/work create design {product}/{plan}
/work update design {product}/{plan}
/work validate design {product}/{plan}
```

### Technical design

**Create** requires **`product_status: Ready`** or **`n/a`**; **`design_status`** must be **Ready** or **`n/a`** (no UI → set **n/a**).

```bash
/work create technical-design {product}/{plan}
/work update technical-design {product}/{plan}    # implementation session (branch, WPs)
/work validate technical-design {product}/{plan}
```

### Timeline

```bash
/work create timeline {product}/{plan}
/work update timeline {product}/{plan}
/work validate timeline {product}/{plan}
```

### Roadmap

```bash
/work create roadmap {product}
/work update roadmap {product}
/work validate roadmap {product}
```

### Tickets

See [Tickets management](work-tickets.md#ticket-management) for **creation gates**.

```bash
/work create tickets {product}/{plan}
/work update tickets {product}/{plan}
/work validate tickets {product}/{plan}
/work push tickets {product}/{plan}
```

### PM coordination (optional)

```bash
/work coordinate timeline {product}/{plan}
```

---

## Guided mode (create flows)

By default, agents use **guided elicitation** on **`create`** — they ask targeted questions (often 1–5) before drafting the main artifact. That improves completeness and alignment with `/know` context.

### Default (guided)

When you run **`/work create <task> {product}/{plan}`** without opting out, the agent typically:

1. Loads knowledge via **`/know {product}`** (preflight)
2. Asks targeted questions about problem, audience, success criteria, constraints
3. Waits for your answers before drafting the primary file(s)
4. Fills the work doc from your replies plus knowledge context

**Applies to create** for requirements, design, technical-design, timeline (and similar create flows). **`update`** does **not** run a default Q&A round unless you ask for brainstorming help.

### Opting out (template-only)

Skip prompts and scaffold templates using **any** of:

| Signal | Example |
|--------|---------|
| `--guided=false` | `/work create requirements acme/sample-plan --guided=false` |
| Say **skip** | “skip”, “skip the questions” |
| Template phrases | “template only”, “scaffold only”, “no questions” |

If you opt out after questions started, the agent switches to template-only for the rest.

### When to use template-only

- You already have material to paste into the template
- Multiple authors will fill sections manually
- You prefer editing in the IDE over chat
- You want placeholders quickly without elicitation

### Template-only behavior

Agents still load **`/know {product}`**, scaffold YAML and sections, pre-fill what they can from knowledge docs, and leave **`[TODO: …]`** where needed. **Agents do not run `git commit`** — you review, then commit on a feature branch ([Git workflow](work-operations.md#git-workflow)).

### Ambiguous intent

If guided vs template-only is unclear, the agent may ask once:

```
Guided questions first, or scaffold template only?
1. Guided   2. Template only
```

### Examples

**Guided (default):**

```bash
/work create requirements acme/sample-plan
# Agent loads /know acme, asks questions, then writes product-requirements.md
```

**Template-only:**

```bash
/work create requirements acme/sample-plan --guided=false
# Agent scaffolds product-requirements.md; you edit locally
```

---

## Flags

| Flag | Default | Behavior |
|------|---------|----------|
| `--guided=true` | yes | Interactive questions on **create** flows |
| `--guided=false` | — | Scaffold templates |

---

## Readiness tracking (YAML)

`*_status` fields indicate whether **that document is ready for others to consume**. Each field lives in exactly one file (single-ownership):

```yaml
# product-requirements.md owns:
product_status: Not Started | In Progress | Ready | n/a
design_status: Not Started | In Progress | Ready | n/a

# technical-design.md owns:
developer_status: Not Started | In Progress | Ready | n/a

# timeline.md owns:
pm_status: Not Started | In Progress | Ready | n/a
delivery_phase: discovery | planning | execution | adaptation | complete
```

Do not add non-owned status fields to a file. See [Work reference](work-reference.md) (YAML section).

**Icons on `/work list`:** ✓ Ready · ⚙ In Progress · ○ Not Started · `-` n/a

---

## Automatic behaviors

| Behavior | What happens |
|----------|----------------|
| **Preflight** | `/know {product}` before relevant **create** flows |
| **Feature branch** | No plan edits on `develop`/`main`; use a feature branch ([Git workflow](work-operations.md#git-workflow)) |
| **Prerequisites** | Design waits on requirements **Ready**; technical design waits on requirements **Ready** and design **Ready or n/a** |
| **Deploy gate** | `/work deploy` requires every non–**n/a** readiness field **Ready** |
| **`update`** | Starts an **assisted** session; humans may still edit files manually |

---

## End-to-end example

1. **`/work create requirements acme/sample-plan`** → MR → `product_status: Ready`.
2. If UI: **`/work create design …`** → `design_status: Ready`; else **`design_status: n/a`**.
3. **`/work create technical-design …`** → work packages; implementation via **`/work update technical-design …`** → `developer_status: Ready`.
4. **`/work create timeline …`** in parallel as needed.
5. **`/work create tickets …`** when validation gates pass (see tickets guide).
6. **`/work deploy acme/sample-plan`** → knowledge updates → archive under **`docs/know/{product}/_artifacts/`**.

---

## Best practices

### Task-first workflow

Recommended order for new initiatives:

1. **Requirements first:** `/work create requirements …` → validate → suggest next task
2. **Design second** (if UI needed): `/work create design …` → validate; else set `design_status: n/a`
3. **Technical design:** `/work create technical-design …` → work packages → **`/work update technical-design …`** for implementation
4. **PM throughout:** `/work create timeline …` · **`/work status`** for rollups · **`/work create tickets …`** when gates pass

For detailed role-specific workflows with diagrams and decision tables, see [Workflows by Role](work-user-guide.md#workflows-by-role).

## Hierarchical Planning

### High-Level (Requirements & Design)

Focus on business value and user outcomes:

- **product-requirements.md:** User stories, acceptance criteria, business rules
- **technical-design.md:** Architecture decisions, data models, integration points
- **timeline.md:** Phases, milestones, dependencies, risks

### Work Packages (Implementation Detail)

Focus on technical implementation:

- **Organize by technical component**, not user story (e.g., "file-upload-api" vs "user-can-upload-files")
- **Allow many-to-many mapping:** Work packages can span multiple user stories when technically appropriate
- **Optimize for shared functionality:** If multiple stories need same API/model/component, create one work package
- **Size for single-agent completion:** Each work package completable in 1-3 days
- **Self-contained context:** Include all necessary architecture refs, data model refs, dependencies

### Reference, Don't Repeat

- Link to existing docs (architecture, conventions) instead of repeating content
- Use `@-includes` in project context files for shared context
- Work packages should be independently executable by agents with minimal external lookup

## Work Package Organization

### YAML Frontmatter (Enables Automation)

```yaml
---
package_id: 1
name: implement-auth
type: Backend
supports_stories: [1, 2, 3]
depends_on: []
blocks: [2, 3]
can_run_parallel_with: [4, 5]
recommended_agents: [Backend, Security]
complexity: High
estimated_tokens: 15000
estimated_duration: 2-3 days
---
```

The orchestrating agent reads this for:
- Auto-assignment to appropriate agents
- Parallelization opportunities
- Token budget planning
- Dependency resolution

### Parallelization Strategy

- Use `can_run_parallel_with` field for simultaneous execution
- Packages with no file/directory overlap → assign to different agents
- Respect `depends_on` to ensure blocking dependencies complete first
- Frontend + Backend work packages often parallelizable

## Branch Strategy (Trunk-Based)

1. **Always start from fresh `develop`:**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/sample-plan-auth
   ```

2. **One feature branch per work package**

3. **Merge to develop when work package complete:**
   ```bash
   # After PR approved
   git checkout develop
   git merge --no-ff feature/sample-plan-auth
   git push origin develop
   ```

4. **Mark work package complete (☑) in technical-design.md after merge**

5. **Delete branch after merge:**
   ```bash
   git branch -d feature/sample-plan-auth
   ```

## Collaborative Editing

### timeline.md (Explicitly Collaborative)

- All roles can update timeline.md
- Git merge conflicts are **expected and acceptable**
- Resolve conflicts using standard Git workflow
- Update Status Updates section regularly

### Other Docs (Single-Owner Updates)

- product-requirements.md: Product Owner edits
- technical-design.md: Developer edits
- Design artifacts: Designer edits

Typically no merge conflicts - different roles work in different files.

## Documentation Maintenance

### Source of Truth

**technical-design.md is source of truth for implementation progress:**

- Mark work packages complete (☑) as they're merged
- User story status auto-updates when all work packages for that story complete
- Keep Dependencies section current as implementation reveals new blockers

### Artifact Collection

Add artifacts as you learn things:
- `_artifacts/notes/` - Meeting notes, decisions
- `_artifacts/research/` - Research findings, competitive analysis
- `_artifacts/prds/` - Product specs from stakeholders
- `_artifacts/design/` - Mockups, wireframes, component specs

### Knowledge Doc Updates

Final work package always includes updating knowledge docs:

```yaml
---
package_id: 10
name: update-knowledge-docs
type: Documentation
supports_stories: [all]
depends_on: [1, 2, 3, 4, 5, 6, 7, 8, 9]
complexity: Low
estimated_duration: 1 day
---
```

Update paths under **`docs/know/{product}/`** per [Documentation structure](../../know/references/know-reference.md#documentation-structure) (e.g. business context, technical considerations, development).

## PII Obfuscation

**[WARN]** When reading plan files or supporting materials:

1. Scan for email addresses and other PII
2. If found, **notify user** and ask if they'd like them obfuscated with `[REDACTED_EMAIL]`
3. Do not obfuscate automatically - user may have reason to keep them


---

## Workflows by role

How different roles use **`/know`** and **`/work`** in daily work. Paths use **`{product}`** (the top-level area) and **`{plan}`** (work initiative folder).

**Mermaid diagrams below** use **`<product>`** and **`<plan>`** inside chart labels only — Mermaid treats `{…}` as special flowchart syntax, so the usual `{product}` / `{plan}` placeholders cannot appear inside diagram text.

## Quick reference

| Skill | Purpose | When to use | Where files live |
|-------|---------|-------------|------------------|
| `/know` | Load **product** context | Before planning or implementing | `docs/know/{product}/` (permanent) |
| `/work` | Plan and track delivery | Features needing planning, phases, coordination | `docs/work/{product}/{plan}/` (temporary until deploy) |

**Distinction:**

| Aspect | `/know` (knowledge) | `/work` (plans) |
|--------|---------------------|-----------------|
| **Lifespan** | Permanent | Temporary → archived after **`/work deploy`** |
| **Purpose** | “What is this system?” | “What are we building?” |
| **Loaded by** | **`/know {product}`** before deep work | Plan paths under **`docs/work/{product}/{plan}/`** |

---

## Product Owner workflow

### Responsibilities

- Define requirements via **`/work create requirements {product}/{plan}`**
- Track progress with **`/work list`** or **`/work status`**
- Update knowledge under **`docs/know/{product}/`** when the business picture changes

### Diagram

```mermaid
flowchart TD
    Start([Task assigned]) --> Type{Task type?}

    Type -->|New feature| Know1{{"🔧 /know <product>"}}:::skillNode
    Know1 --> Research1[Review personas, domain concepts, capabilities]
    Research1 --> CreateReqs{{"🔧 /work create requirements <product>/<plan>"}}:::skillNode
    CreateReqs --> AddReqs[Stories, acceptance criteria, rules]
    AddReqs --> ValidateReqs{{"🔧 /work validate requirements <product>/<plan>"}}:::skillNode
    ValidateReqs --> Handoff([Hand off to design or technical-design])

    Type -->|Requirement change| Know2{{"🔧 /know <product>"}}:::skillNode
    Know2 --> UpdateReqs{{"🔧 /work update requirements <product>/<plan>"}}:::skillNode
    UpdateReqs --> CommitReqs[Review and commit]
    CommitReqs --> NotifyTeam([Notify team])

    Type -->|Check progress| TrackList{{"🔧 /work list"}}:::skillNode
    TrackList --> CheckStatus[Status grid / readiness]
    CheckStatus --> FollowUp{Action needed?}
    FollowUp -->|Yes| UpdateReqs
    FollowUp -->|No| Done1([Monitoring])

    Type -->|Knowledge update| KnowUpdate{{"🔧 /know <product>"}}:::skillNode
    KnowUpdate --> ReviewDocs[Review knowledge docs]
    ReviewDocs --> UpdateDocs["Edit docs/know/<product>/"]
    UpdateDocs --> Done2([Done])

    classDef skillNode fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
```

### Tips

- Run **`/know {product}`** before requirements work.
- Use **`/work inquiry`** to avoid duplicating plans.
- Link tickets to **`docs/work/{product}/{plan}/`**.

---

## Developer workflow

### Responsibilities

- **`/work create technical-design {product}/{plan}`** (after upstream readiness)
- Implement using **`/work update technical-design {product}/{plan}`** (feature branch, work packages)
- Archive with **`/work deploy {product}/{plan}`** and update **`docs/know/{product}/`**

### Diagram

```mermaid
flowchart TD
    Start([Task assigned]) --> TaskType{Task type?}

    TaskType -->|Small fix| DirectImpl[Implement, test, MR]
    DirectImpl --> Done0([Done])

    TaskType -->|Large / coordinated| NeedsPlan{Plan exists?}
    NeedsPlan -->|No| Inquiry{{"🔧 /work inquiry"}}:::skillNode
    Inquiry --> CheckExisting[Search existing plans]
    CheckExisting --> Exists{Exists?}
    Exists -->|Yes| Join([Join existing plan])
    Exists -->|No| CreateTD{{"🔧 /work create technical-design <product>/<plan>"}}:::skillNode
    CreateTD --> GenWP[technical-design.md + work-packages/]
    GenWP --> UpdateTD{{"🔧 /work update technical-design <product>/<plan>"}}:::skillNode

    NeedsPlan -->|Yes| UpdateTD
    UpdateTD --> SelectPkg[Pick work package]
    SelectPkg --> ImplPkg[Implement, test, MR]
    ImplPkg --> MorePkg{More WPs?}
    MorePkg -->|Yes| UpdateTD
    MorePkg -->|No| DeployPlan{{"🔧 /work deploy <product>/<plan>"}}:::skillNode
    DeployPlan --> Done1([Plan archived])

    classDef skillNode fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
```

### Tips

- Prefer **`/work inquiry`** before spinning up a new plan.
- Skip **`/work`** for tiny fixes if the team agrees.
- After deploy, plans live under **`docs/know/{product}/_artifacts/`**.

---

## Designer workflow

### Responsibilities

- **`/work create design {product}/{plan}`** after **`product_status: Ready`** (or upstream satisfied)

### Diagram

```mermaid
flowchart TD
    Start([Task assigned]) --> Know{{"🔧 /know <product>"}}:::skillNode
    Know --> CheckR{Requirements Ready?}
    CheckR -->|No| Wait([Wait])
    CheckR -->|Yes| CreateD{{"🔧 /work create design <product>/<plan>"}}:::skillNode
    CreateD --> Spec[Specs, layouts, tokens, a11y]
    Spec --> ValidateD{{"🔧 /work validate design <product>/<plan>"}}:::skillNode
    ValidateD --> Handoff([Hand off to technical-design])

    classDef skillNode fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
```

### Tips

- Use **`_artifacts/design/`** for deliverables.
- If no UI work: team sets **`design_status: n/a`** — developers proceed without a design track.

---

## Project Manager workflow

### Responsibilities

- **`/work create timeline {product}/{plan}`**
- Ticket artifacts: **`/work create tickets …`** (after validation gates — see [Tickets management](work-tickets.md#ticket-management))
- Rollups: **`/work status`**, **`/work status {product}`**, **`/work status {product}/{plan}`**
- Coordinate: **`/work coordinate timeline {product}/{plan}`** (optional)

### Diagram

```mermaid
flowchart TD
    Start([Plan initiated]) --> CreateTL{{"🔧 /work create timeline <product>/<plan>"}}:::skillNode
    CreateTL --> Milestones[Milestones, sizing, risks]
    Milestones --> Status{{"🔧 /work status <product>/<plan>"}}:::skillNode
    Status --> Blockers{Blockers?}
    Blockers -->|Yes| Coord{{"🔧 /work coordinate timeline <product>/<plan>"}}:::skillNode
    Coord --> UpdateTL{{"🔧 /work update timeline <product>/<plan>"}}:::skillNode
    UpdateTL --> Status
    Blockers -->|No| AllReady{All readiness Ready?}
    AllReady -->|Yes| Done([Ready for deploy])
    AllReady -->|No| Status

    classDef skillNode fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
```

### Tips

- PM timeline has **no prerequisites** for **create**.
- **`timeline.md`** is collaborative across roles.

---

## Decision tables

### When to create or use work plans

| Scenario | Requirements | Technical design |
|----------|----------------|------------------|
| **New feature** | ✅ **`/work create requirements`** | ✅ **`/work create technical-design`** when multi-day / multi-dev / complex |
| **Small feature** | ✅ Typically yes | ⚠️ Only if coordination needed |
| **Requirement change** | **`/work update requirements`** | **`/work update technical-design`** |
| **Bug fix** | ❌ Usually tickets only | ❌ Implement directly |
| **Knowledge-only change** | ❌ Edit **`docs/know/{product}/`** | ❌ Same |

### When to use `/know`

| Scenario | Use `/know {product}` |
|----------|----------------------|
| Starting planned work | ✅ |
| **`/work create …`** | ✅ Automatic preflight for creates |
| Investigation / review | ✅ |

---

## Handoff points

| From | To | Signal |
|------|-----|--------|
| Requirements | Design | `product_status: Ready`; Designer runs **`/work create design`** |
| Requirements | Technical design (no UI) | `design_status: n/a`; **`/work create technical-design`** |
| Design | Technical design | `design_status: Ready`; **`/work create technical-design`** |
| Implementation | Team | **`developer_status: Ready`**; then **`/work deploy`** |

---


---

## Further reading

- [Work reference](work-reference.md)
- [Work operations](work-operations.md)
- [Work tickets](work-tickets.md)
- `docs/work/README.md` (your repo)
