---
name: know
description: Load, create, and maintain project knowledge documentation for AI tools and team onboarding
user_invocable: true
trigger_patterns:
  - "create knowledge"
  - "create project docs"
  - "document project"
  - "add knowledge docs"
  - "project documentation"
  - "load knowledge"
  - "load context"
audience:
  - Product Managers
  - Technical Writers
  - Developers
  - AI Tools
arguments:
  - name: action
    description: Action keyword - "create", "list". If omitted, resolved from argument routing rules.
    required: false
  - name: project
    description: Project name(s) (e.g., "acme", "acme,other", "all")
    required: false
---

# Project Knowledge Skill

Load and maintain structured product knowledge at `docs/know/{project}/` for humans and AI tools.

---

## Grammar

| Input | Action |
|-------|--------|
| *(no args)* | **list** — show projects immediately (no menu) |
| `list` | list |
| `all` | load all documented projects |
| `{project}` | load one project |
| `{p1},{p2}` | load multiple |
| `create {name}` | scaffold new project docs |
| `create` | ask for name, then create |

**Validation:** load requires `docs/know/{project}/` exists; create requires it does **not** exist.

---

## Hard rules (agents)

### Git

- **`create`:** clean working tree required — prompt user to commit or stash before proceeding
- **`list` / `load` / `all`:** no git check (read-only)
- **Never** `git commit` — list changed files and suggest a commit message; human reviews and commits

### List (default action)

1. Glob `docs/know/*/` directories
2. Status: **Full docs** if `1_introduction/*.md` has files; **Placeholder** otherwise
3. Present table with load/create suggestions — do not ask what the user wants

### Load

Read all context files in **one parallel batch** (single message, multiple Read calls). Summarize: purpose, domain concepts, architecture, deviations from standard patterns. Append `## References` per [Loading context guide](./references/know-reference.md#loading-context).

**`/know all`:** load only projects with substantive `README.md` content; consolidated summary table.

### Create

Follow the 6-step flow in [Creating docs guide](./references/know-user-guide.md). Template: `./scaffolding/template/`.

### Artifacts (`_artifacts/`)

Source materials only — not auto-loaded on `/know {project}`. **[WARN]** scan for PII and ask before redacting. Treat as immutable historical records; prefer dated append over rewrite. Details: [Artifacts guide](./references/know-reference.md#artifacts).

### Content principles

Reference `docs/architecture/` and `docs/guides/` — do not duplicate shared platform docs. Document only project-specific deviations. Details: [Doc structure guide](./references/know-reference.md#documentation-structure).

---

## Guides (read on demand)

| Topic | Guide |
|-------|-------|
| Structure, loading, artifacts | [Know reference](./references/know-reference.md) |
| Create workflow | [Know user guide](./references/know-user-guide.md) |
| C4 diagram templates | [c4-templates.md](./scaffolding/shared/c4-templates.md) |
| Template scaffold | [Template README](./scaffolding/template/README.md) |
| Example project | `docs/know/acme/` (example in your repo, if scaffolded) |
