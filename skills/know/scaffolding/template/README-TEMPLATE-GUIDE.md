# Project Context Documentation Template

This template provides a standardized structure for documenting projects in the monorepo.

## Key Principle: Reference, Don't Duplicate

Your project may have extensive shared documentation. Project docs should:
- **Reference** shared docs for common patterns
- **Document only** what's unique to this project

See [shared/README.md](../shared/README.md) for the full list of existing documentation.

## Quick Start

### 1. Create Project Docs

**Recommended:** Use the AI skill for your tool:

| Tool | Command |
|------|---------|
| **Claude Code** | `/know` or ask "create project docs for {project}" |
| **Cursor** | `/know` or ask "create project docs for {project}" |

**Manual alternative:**
```bash
cp -r .agents/skills/know/scaffolding/template docs/know/{your-project-name}   # vendored install path
```

### 2. Focus Areas by Role

| Role | Primary Focus | Start With |
|------|---------------|------------|
| **Product** | Business context | `2_business-context/1_mission-and-value.md` |
| **Developer** | Technical specifics | `1_introduction/2_application-structure.md` |

### 3. Replace Placeholders

Search for `{` and replace all placeholders:
- `{PROJECT_NAME}` - Your project name
- `{context}` - Your bounded context (e.g., titles, campaigns)
- `{layer}` - Architecture layer (domains, views, workers)

## Template Structure

```
_template/
├── _artifacts/                    # Raw source materials (meeting notes, PRDs, exports)
├── 1_introduction/
│   ├── 1_overview.md              # Terminology, navigation
│   ├── 2_application-structure.md # C4 diagrams (Mermaid)
│   └── 3_capability-map.md        # Business capabilities
├── 2_business-context/            # <- Product focus (can rename for domain)
│   ├── 1_mission-and-value.md     # Why project exists
│   ├── 2_user-personas.md         # User types
│   ├── 3_domain-concepts.md       # Terminology (e.g., 3_aro-concepts.md)
│   ├── 4_user-journeys.md          # User stories & flows (optional, for UI projects)
│   ├── 5_ui-pages.md              # Screen reference (e.g., 5_aro-display-pages.md)
│   ├── 6_data-entry.md            # Forms (e.g., 6_deal-entry-forms.md)
│   ├── 7_business-processes.md    # System-level workflows & state machines
│   └── 8_stakeholders-goals.md    # Motivation
├── 3_technical-considerations/    # References shared + specifics
│   ├── 1_application-interactions.md
│   ├── 2_technologies-used.md
│   ├── 3_data-overview.md
│   └── 4_data-migrations.md
└── 4_development/                 # References shared + specifics
    ├── 1_getting-started.md
    ├── 2_local-setup.md
    ├── 3_contributing.md
    └── 4_testing.md
```

**Note:** Business context files (3-5) can be renamed for domain-specific terminology. Keep the number prefix for ordering.

## Artifacts Directory

The `_artifacts/` directory stores raw source materials used to build the knowledge docs:

- Meeting notes and decision records
- Requirements documents (PRDs, specs)
- Confluence or external doc exports
- Technical spike findings

**Naming convention:** Prefix files with date for sorting (e.g., `2026-01-15_kickoff-notes.md`)

**Immutability:** Artifacts capture ideas at a point in time. They are historical records, not living documents. Prefer adding new dated artifacts over editing existing ones. If an artifact must be corrected, note what changed and why at the top of the file.

## What Goes Where

### Business Context (Product Users)

| Document | Content |
|----------|---------|
| Mission & Value | Why this project exists, problems solved |
| User Personas | Who uses it, their roles and permissions |
| Domain Concepts | Project-specific terminology |
| User Journeys | Goal-oriented user flows with acceptance criteria (optional, for UI projects) |
| Business Processes | System-level workflows and state machines |

### Technical (Developers)

| Document | Content |
|----------|---------|
| Application Structure | C4 diagrams, project classification |
| Technologies Used | **Only non-standard** technologies |
| Data Overview | Project-specific data models |
| Application Interactions | Project-specific APIs and hooks |

### Development

| Document | Content |
|----------|---------|
| Getting Started | Project-specific setup steps |
| Local Setup | Secrets, environment variables |
| Testing | Project-specific test data, scenarios |

## C4 Diagrams

The `2_application-structure.md` template includes Mermaid C4 diagrams:
- System Context
- Container
- Component (Frontend & Backend)

Additional templates: [shared/c4-templates.md](../shared/c4-templates.md)

## Example

See `docs/know/{product}/` for a complete example.

## Validation

Before considering docs complete:

- [ ] All `{placeholders}` replaced
- [ ] Business context filled in (Product)
- [ ] C4 diagrams customized
- [ ] References shared docs (not duplicates)
- [ ] "Deviations from Standard" section completed
