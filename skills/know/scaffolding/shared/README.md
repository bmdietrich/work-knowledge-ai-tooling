# Shared Technical Documentation

This directory provides references to existing technical documentation and C4 diagram templates for project context docs.

## Existing Technical Knowledge

Your project may already have comprehensive technical documentation. **Do not duplicate this content** - reference it instead.

### Architecture & Patterns

Point project docs at wherever your team's canonical architecture and patterns live (for example, a `docs/architecture/` directory). These are the primary reference consumed by AI tools and developers alike.

| Topic | Location | Content |
|-------|----------|---------|
| System Architecture | `{path/to/architecture-docs}` | Services, boundaries, communication patterns |
| Frontend Organization | `{path/to/frontend-docs}` | Frontend code organization, sharing hierarchy |

### AI Tool Rules

If your project ships rules for AI tools, reference them here. Locations and topics vary by stack and tooling — list whatever applies to your project.

| Topic | Location |
|-------|----------|
| Architecture / Service Layers | `{path/to/architecture-rules}` |
| Build / Tooling | `{path/to/tooling-rules}` |
| {your frontend stack} | `{path/to/frontend-stack-rules}` |
| {your backend stack} | `{path/to/backend-stack-rules}` |
| Contributing | `{path/to/contributing-rules}` |
| Security | `{path/to/security-rules}` |

> **Note:** Rules may exist for some tools but not others. Treat your canonical architecture docs as the source of truth.

## What This Directory Contains

### C4 Diagrams

| Document | Purpose |
|----------|---------|
| [c4-templates.md](./c4-templates.md) | Reusable C4 Mermaid diagram templates |

### Development Guides

Common development practices that apply to all projects. Reference whatever your team maintains:

| Document | Purpose |
|----------|---------|
| `{path/to/getting-started}` | Prerequisites, local setup, IDE setup |
| `{path/to/contributing}` | Git workflow, commits, MR process |
| `{path/to/testing-frontend}` | Frontend test frameworks, patterns, commands |
| `{path/to/testing-backend}` | Backend test frameworks, patterns, commands |

## How Project Docs Should Reference Shared Knowledge

Instead of documenting standard architecture, project docs should:

```markdown
## Architecture

This project follows the [project architecture]({path/to/architecture-docs}).

**Role:** {what this service does}

### Project-Specific Considerations

{Only document what's unique to this project}
```

## What Belongs in Project-Specific Docs

| Document In | Project-Specific Content |
|-------------|-------------------------|
| Business Context | Mission, users, domain concepts, workflows |
| Technical Docs | Project-specific integrations, data models, APIs |
| Development | Project-specific setup steps, secrets, testing |

## What Does NOT Belong in Project Docs

- Standard tech stack (already in your architecture docs)
- General folder structure (already in architecture)
- Common patterns (already in architecture and rules)
- Contributing guidelines (already in rules)
