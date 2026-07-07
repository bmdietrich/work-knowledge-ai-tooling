# Know Reference
Consolidated guide. Canonical skill: this skill's [SKILL.md](../SKILL.md).
## Contents
- [Documentation structure](#documentation-structure)
- [Loading context](#loading-context)
- [Artifacts](#artifacts)

---

## Documentation structure

All project knowledge docs live in **`docs/know/{product}/`** (e.g. `acme`, …):

```
docs/know/{product}/
├── _artifacts/                    # Raw source materials (meeting notes, PRDs, exports)
├── README.md                      # Overview, navigation, terminology
├── application-structure.md       # C4 diagrams with refs to docs/architecture/
├── 2_business-context/            # <- Product user focus
│   ├── 1_mission-and-value.md     # Why it exists
│   ├── 2_user-personas.md         # Who uses it
│   ├── 3_domain-concepts.md       # Domain terminology (includes glossary)
│   ├── 4_user-journeys.md         # User stories & flows (optional, for UI projects)
│   ├── 5_ui-pages.md              # Screen reference
│   ├── 6_data-entry.md            # Forms documentation
│   ├── 7_business-processes.md    # System-level workflows & state machines
│   ├── 8_stakeholders-goals.md    # Motivation model
│   └── 9_capability-map.md        # Business capabilities
├── technical-considerations.md    # ONE FILE - refs docs/architecture/ + project-specific integrations
└── development.md                 # ONE FILE - refs docs/guides/ + project-specific setup
```

## Key Design Decisions

### Consolidated Structure (11 files vs 20)

**Previous structure had 4 directories:**
- `1_introduction/` (3 files)
- `2_business-context/` (9 files)
- `3_technical-considerations/` (4 files)
- `4_development/` (4 files)

**New structure consolidates:**
- Eliminated `1_introduction/` — content moved to `README.md` and business-context
- Moved `capability-map` to business-context (business capabilities, not technical)
- Consolidated sections 3 & 4 into single files that reference shared docs + document project-specific deviations only

**Result:** Reduces duplication with shared documentation, makes navigation simpler.

## File Purposes

### README.md

- Project overview
- Navigation guide
- Key terminology
- Related projects

**Audience:** Quick orientation for new team members and AI tools.

### application-structure.md

- C4 context diagram (system boundary)
- C4 container diagram (services, databases, frontends)
- C4 component diagram (internal structure)
- References to `docs/architecture/` for standard patterns

**Audience:** Technical staff, architects, developers.

### 2_business-context/

Product-focused documentation:

| File | Content |
|------|---------|
| `1_mission-and-value.md` | Why project exists, business goals |
| `2_user-personas.md` | Who uses it (roles, not demographics) |
| `3_domain-concepts.md` | Domain terminology, Ubiquitous Language |
| `4_user-journeys.md` | User stories, workflows (optional for UI) |
| `5_ui-pages.md` | Screen reference (optional for UI) |
| `6_data-entry.md` | Forms documentation (optional for UI) |
| `7_business-processes.md` | System workflows, state machines |
| `8_stakeholders-goals.md` | Stakeholder motivation model |
| `9_capability-map.md` | Business capabilities delivered |

**Audience:** Product managers, designers, business stakeholders.

### technical-considerations.md

**Single file** documenting project-specific technical details:

- Application interactions (HTTP, messaging, cache, external APIs)
- Technologies used (deviations from standard stack)
- Data overview (collections, models, relationships)

**Rule:** Reference `docs/architecture/` for standard patterns. Only document deviations or project-specific integrations.

**Audience:** Developers, architects.

### development.md

**Single file** for local development setup:

- Getting started (prerequisites, installation)
- Running locally (build commands, dev servers)
- Test data (fixtures, mock users, test scenarios)
- Debugging (common issues, troubleshooting)

**Rule:** Reference `docs/guides/` for general patterns. Only document project-specific setup.

**Audience:** Developers onboarding to project.

## C4 Diagrams

Use Mermaid C4 syntax. Templates available at:
- `../scaffolding/shared/c4-templates.md`

**Diagram levels:**

| Level | Shows | Audience |
|-------|-------|----------|
| Context | System boundary, external actors | Everyone |
| Container | Services, databases, frontends | Technical |
| Component | Internal structure of containers | Developers |

## Validation Checklist

- [ ] References `docs/architecture/` (not tool-specific paths)
- [ ] Business context is complete (Product focus)
- [ ] C4 diagrams are project-specific (not duplicating shared patterns)
- [ ] Only project-specific deviations documented
- [ ] No placeholder text remaining (`<!-- TODO -->` addressed)


---

## Loading context

How `/know` loads and presents project documentation.

## Load Commands

| Command | Behavior |
|---------|----------|
| `/know {product}` | Load single product docs (e.g., `/know acme`) |
| `/know {product1},{product2}` | Load multiple products (e.g., `/know acme,beta`) |
| `/know all` | Load all documented projects |

## Files Loaded

When loading project, read **all files in parallel** (issue all Read calls in single message):

| File | Content |
|------|---------|
| `README.md` | Overview, terminology, navigation |
| `application-structure.md` | C4 diagrams, project-specific architecture |
| `2_business-context/1_mission-and-value.md` | Why it exists |
| `2_business-context/3_domain-concepts.md` | Domain terminology (may have custom name like `3_aro-concepts.md`) |
| `2_business-context/9_capability-map.md` | Business capabilities |
| `technical-considerations.md` | Project-specific integrations and deviations |
| `development.md` | Project-specific setup and test data |

**Location:** `docs/know/{product}/`

**Performance:** Issue all Read calls for project in one parallel batch. For multiple projects, read all files across all projects in single batch.

## Output Format

After loading, summarize key context:

```markdown
## Project: acme

**Purpose:** Talent rights and ARO management system

**Key Domain Concepts:**
- ARO (Agreement Rights & Obligations)
- Talent relationships
- Rights clearance workflows

**Architecture:**
- Backend service: acme-aro-api
- Frontend: acme-aro-web

**Deviations from Standard:**
- Uses a legacy relational DB alongside the primary data store
- Custom SOAP integration with external HR systems
```

## References Section (APA 7 Adapted)

**After every load summary**, append `## References` section citing every file successfully read.

### Format

Adapted APA 7 for internal repository documents:

```
Author. (Year). Title. `repo-relative/path/to/file.md`
```

### Rules

| Element | Pattern |
|---------|---------|
| **Author** | Configurable via `know.citation.author` (default: `{org}`, or omit if unset) |
| **Year** | Current year (e.g., `2026`) |
| **Title** | Derived from filename - strip numeric prefixes (`1_`), strip `.md`, convert hyphens/underscores to spaces, sentence case |
| **Path** | Repo-relative in backticks |
| **Ordering** | Alphabetically by title |
| **Failed reads** | Omit from references (don't cite files not actually read) |
| **Multi-project** | Single combined `## References` section with all files |

### Title Derivation Examples

| Filename | Derived Title |
|----------|---------------|
| `README.md` | `README` |
| `application-structure.md` | `Application structure` |
| `3_aro-concepts.md` | `ARO concepts` |
| `technical-considerations.md` | `Technical considerations` |
| `development.md` | `Development` |

### Example Output

```markdown
## References

{org}. (2026). Application structure. `docs/know/acme/application-structure.md`

{org}. (2026). ARO concepts. `docs/know/acme/2_business-context/3_aro-concepts.md`

{org}. (2026). Capability map. `docs/know/acme/2_business-context/9_capability-map.md`

{org}. (2026). Development. `docs/know/acme/development.md`

{org}. (2026). Mission and value. `docs/know/acme/2_business-context/1_mission-and-value.md`

{org}. (2026). README. `docs/know/acme/README.md`

{org}. (2026). Technical considerations. `docs/know/acme/technical-considerations.md`
```

## Loading All Projects (`/know all`)

When `all` specified:

1. **Discover projects:** List directories in `docs/know/` (all are actual projects)
2. **Filter documented:** Only load projects with actual documentation (not just `.gitkeep`)
   - Check for existence of `README.md` with content
3. **Load each project:** Read key files for each documented project
4. **Summarize:** Consolidated summary table of all projects

### Output Format

```markdown
## Projects Loaded

| Project | Purpose | Architecture | Status |
|---------|---------|--------------|--------|
| acme | Talent rights & ARO management | Legacy monolith + microservices | Full docs |
| beta | Promotion approval system | Microservices | Full docs |
| gamma | Rights inventory | Single service | Full docs |
```

Then provide detailed context for each documented project with individual References sections.

## Validation

### Product docs exist

When `{product}` is provided for load:
1. Verify `docs/know/{product}/` exists
2. If not, report error and run list action to show available projects:
   ```
   Project 'foo' not found.

   Available projects:
   - acme
   - beta
   - gamma

   Use /know create foo to create new project docs.
   ```

### Project Has Documentation

Check if project has content:
- `README.md` exists and has content (not just `.gitkeep`)
- Files in `2_business-context/` exist

If placeholder-only (no real docs):
```
Project 'delta' has no documentation yet.

Use /know create delta to generate docs from codebase and artifacts.
```

## Performance Optimization

**Parallel file reads:**
- Single project: Issue all file reads in one message
- Multiple projects: Batch all file reads across all projects in single message
- Reduces round-trips, faster load times

**Example batch for `/know acme,beta`:**
```
Read in parallel:
- docs/know/acme/README.md
- docs/know/acme/application-structure.md
- docs/know/acme/2_business-context/1_mission-and-value.md
- ... (all acme files)
- docs/know/beta/README.md
- docs/know/beta/application-structure.md
- ... (all beta files)
```


---

## Artifacts

Each project has `_artifacts/` directory for raw source materials used to generate documentation.

## Location

`docs/know/{product}/_artifacts/`

## Purpose

Store source materials that inform documentation generation:

- Meeting notes and decision records
- Requirements documents (PRDs, specs)
- Confluence or external doc exports
- Technical spike findings
- Stakeholder interview notes
- Screenshots or diagrams

**Not loaded automatically** when running **`/know {product}`** — artifacts are source materials, not primary documentation.

## Naming Convention

Prefix files with date for chronological sorting:

| Pattern | Example |
|---------|---------|
| `YYYY-MM-DD_description.md` | `2026-02-25_prd-v1.md` |
| `YYYY-MM-DD_description.pdf` | `2026-01-15_kickoff-notes.pdf` |

**Rationale:** Date prefix enables:
- Chronological organization
- Easy identification of latest version
- Historical context preservation

## PII Obfuscation

**[WARN] When reading artifact content, scan for email addresses and other PII.**

### Detection

Check for:
- Email addresses
- Phone numbers
- Employee IDs linked to names
- Physical addresses

### Process

1. **Detect PII** during artifact reading
2. **Notify user** with specific findings:
   ```
   Warning: Email addresses detected in artifacts:

     - john.doe@example.com (3 occurrences)
     - jane.smith@example.com (1 occurrence)

   Obfuscate with [REDACTED_EMAIL]? (yes/no)
   ```
3. **Wait for confirmation** - do not obfuscate automatically
4. If yes, replace PII with redaction markers

**Applies when:**
- Loading artifacts during `/know create`
- Reviewing artifacts
- Ingesting new artifact content

## Artifact Immutability

**[WARN] Artifacts capture ideas at a point in time.** They are historical records, not living documents.

### Principles

| Principle | Explanation |
|-----------|-------------|
| **Do not casually edit** | Artifacts represent decisions, context, reasoning as they existed when written |
| **Prefer appending** | If new info supersedes artifact, add new dated artifact instead of rewriting original |
| **Corrections acceptable** | Fix factual errors (wrong date/name), but preserve original intent and context |
| **Never silently rewrite** | If artifact must be updated, note what changed and why at top of file |

### For AI Agents

When asked to "update" or "clean up" artifact:
1. **Confirm with user** what specifically should change and why
2. **Preserve original** unless explicit instruction to replace
3. **Document changes** if edits made

**Rationale:** Artifacts preserve historical context and decision-making rationale. Overwriting them loses valuable information about how thinking evolved.

## Usage in `/know create`

During Step 2 of project doc creation, user adds artifacts:

```
Before I generate documentation, drop source materials into:
  docs/know/{name}/_artifacts/

When ready, let me know and I'll analyze artifacts + codebase.
```

Step 3 reads artifacts in parallel with codebase analysis to extract:
- Mission statements
- Domain concepts
- User personas
- Business processes
- Terminology

## Artifact README

Each `_artifacts/` directory has `README.md`:

```markdown
# Artifacts

Source materials used to generate project documentation.

## Contents

- `2026-01-15_kickoff-notes.md` - Initial project kickoff
- `2026-02-10_prd-v1.pdf` - Product requirements v1
- `2026-02-25_stakeholder-interviews.md` - User research findings

## Adding Artifacts

1. Prefix with date: `YYYY-MM-DD_description.ext`
2. Add entry to this README
3. Do not edit existing artifacts (append instead)
```


---
