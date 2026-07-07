# Know User Guide

Step-by-step workflow for `/know create`.

---

Multi-step process that scaffolds directory, collects source materials, analyzes codebase, and generates documentation.

## Step 0: Resolve Name

If `{name}` not provided as argument, ask user for project name. Validate:
- Kebab-case format
- No slashes
- Doesn't already exist

## Step 1: Scaffold

1. **Validate name:** Ensure `docs/know/{name}/` does not exist. If exists, report conflict and suggest `/know {name}` to load.

2. **Copy template:** copy the template directory that ships with this skill (`../scaffolding/template` relative to this guide) into `docs/know/{name}`. Vendored installs:
   ```bash
   cp -r .agents/skills/know/scaffolding/template docs/know/{name}
   ```

3. **Replace `{PROJECT_NAME}` placeholder** in copied files with project name.

## Step 2: Prompt for Artifacts

**Before generating documentation**, ask user to drop source materials into artifacts directory:

```
The project directory has been scaffolded at:
  docs/know/{name}/

Before I generate documentation, drop any source materials into:
  docs/know/{name}/_artifacts/

Examples of useful artifacts:
  - Meeting notes, kickoff notes
  - PRDs, specs, requirements docs
  - Confluence exports
  - Architecture decision records
  - Stakeholder interview notes
  - Screenshots or diagrams

Naming convention: prefix with date (e.g., 2026-02-25_prd-v1.md)

When you're ready (or if you have no artifacts to add), let me know and
I'll proceed with analyzing the codebase and generating docs.
```

**Wait for user confirmation** before proceeding to Step 3. Do not skip or auto-proceed.

## Step 3: Analyze Sources

Once user confirms, gather context from two sources **in parallel**:

### A. Read Artifacts (if added)

- Use Glob to find all files in `docs/know/{name}/_artifacts/` (excluding `README.md`)
- Read all found artifacts in parallel
- Extract key themes:
  - Mission
  - Domain concepts
  - User personas
  - Workflows
  - Terminology

### B. Analyze Codebase

Search for projects related to name using Glob patterns:

| Pattern | Purpose |
|---------|---------|
| `apps/**/{name}*` | Apps matching project name |
| `libs/{name}-*/**` | Domain-specific libraries |

For each discovered project:
1. Inspect project configuration, tags, and build targets
2. Read key source files to identify:
   - Domain models and DTOs (`models/` directories)
   - API endpoints (controllers, routes)
   - Service interactions (HTTP clients, message listeners)
   - Frontend components and features

## Step 4: Generate Documentation

Using combined context from artifacts and code analysis, populate template files.

### Content Source Mapping

| Template File | Primary Source |
|---------------|---------------|
| `1_introduction/1_overview.md` | Artifacts (mission, terminology) + code (project list) |
| `1_introduction/2_application-structure.md` | Code analysis (C4 diagrams from actual structure) |
| `1_introduction/3_capability-map.md` | Artifacts (capabilities) + code (features) |
| `2_business-context/1_mission-and-value.md` | Artifacts (PRDs, stakeholder notes) |
| `2_business-context/2_user-personas.md` | Artifacts (user research, interviews) |
| `2_business-context/3_domain-concepts.md` | Artifacts (terminology) + code (models, DTOs) |
| `2_business-context/4_user-journeys.md` | Artifacts (user stories) + code (UI flows) |
| `2_business-context/7_business-processes.md` | Artifacts (workflows) + code (service interactions) |
| `3_technical-considerations/1_application-interactions.md` | Code (HTTP clients, messaging, cache) |
| `3_technical-considerations/2_technologies-used.md` | Code (dependencies, frameworks) |
| `3_technical-considerations/3_data-overview.md` | Code (domain models, repositories) |
| `4_development/1_getting-started.md` | Code (build targets, serve commands) |

### Generation Rules

- If no artifact provides content for section, leave template placeholder with `<!-- TODO: ... -->` comment noting what's missing
- Reference `docs/architecture/` for standard patterns — do not duplicate shared knowledge
- Use Mermaid C4 syntax for diagrams, based on actual discovered projects
- Rename `3_domain-concepts.md` if better domain-specific name exists (e.g., `3_aro-concepts.md`)

## Step 5: Review and Commit

1. **Summarize what was generated:** List which sections have real content vs TODO placeholders
2. **Ask user to review** generated docs before committing
3. **Agent does NOT commit** - lists files changed and suggests commit message:
   ```
   docs: create {name} project knowledge docs
   ```
4. User reviews and commits manually

## Quick Start

**Recommended:** Use `/know create {name}` command for automated workflow.

**Manual alternative** (if not using AI tools):
```bash
cp -r .agents/skills/know/scaffolding/template docs/know/{project-name}   # vendored install path
# Then replace {PROJECT_NAME} placeholders and fill sections manually
```

## What Belongs in Project Docs

| Section | Content |
|---------|---------|
| README | Overview, navigation, terminology, related projects |
| Business Context | Mission, users, domain concepts, workflows, capabilities |
| Application Structure | C4 diagrams showing project-specific services/components with refs to standard patterns |
| Technical Considerations | Project-specific integrations, APIs, deviations - refs `docs/architecture/` |
| Development | Project-specific setup, secrets, test data - refs `docs/guides/` |

## What Does NOT Belong

Do not duplicate shared documentation:
- Standard tech stack → see `docs/architecture/`
- General patterns → see `docs/architecture/`
- Common folder structure → see architecture docs
- Contributing guidelines → see architecture docs

**Rule:** Reference shared docs, don't repeat them.
