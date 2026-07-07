# {PROJECT_NAME} Documentation

## Overview

{Write 2-3 sentences describing what this system does. Example: "The {PROJECT_NAME} is a comprehensive system for [primary function]. It enables [user types] to [key actions] and [key outcomes]."}

---

## Terminology

Define domain-specific terms that readers need to understand. Be specific and use examples.

| Term | Definition |
|------|------------|
| **{Term 1}** | {Clear definition with example if helpful} |
| **{Term 2}** | {Clear definition with example if helpful} |
| **{Term 3}** | {Clear definition with example if helpful} |

> **Note:** For detailed domain concepts, see [Domain Concepts](./2_business-context/3_domain-concepts.md)

---

## Documentation Navigation

### Business Context

| Document | Description |
|----------|-------------|
| [Mission and Value](./2_business-context/1_mission-and-value.md) | Why {PROJECT_NAME} exists and problems solved |
| [User Personas](./2_business-context/2_user-personas.md) | User types and permissions |
| [Domain Concepts](./2_business-context/3_domain-concepts.md) | Core terminology and definitions |
| [User Journeys](./2_business-context/4_user-journeys.md) | End-to-end user flows |
| [UI Pages](./2_business-context/5_ui-pages.md) | Key screens reference |
| [Data Entry](./2_business-context/6_data-entry.md) | Forms and data capture |
| [Business Processes](./2_business-context/7_business-processes.md) | Core workflows |
| [Stakeholders and Goals](./2_business-context/8_stakeholders-goals.md) | Who cares and why |
| [Capability Map](./2_business-context/9_capability-map.md) | Business capabilities |

### Technical Reference

| Document | Description |
|----------|-------------|
| [Application Structure](./application-structure.md) | C4 diagrams and architecture |
| [Technical Considerations](./technical-considerations.md) | Integrations, tech stack, data models |
| [Development](./development.md) | Local setup, testing, contributing |

### Shared Documentation

For standard project patterns and conventions, see:

| Topic | Location |
|-------|----------|
| Architecture Patterns | [arch-context.md](../../architecture/arch-context.md) |
| Frontend Code Organization | [frontend-shared-code-org-context.md](../../architecture/frontend-shared-code-org-context.md) |
| Backend Style Guide | [backend.md](../../guides/backend.md) |
| Frontend Style Guide | [frontend.md](../../guides/frontend.md) |
| Security Architecture | [security-architecture.md](../../architecture/security-architecture.md) |

---

## Documentation by Audience

### For New Team Members

Start here to understand the system:

1. [Mission and Value](./2_business-context/1_mission-and-value.md) - Why {PROJECT_NAME} exists
2. Terminology (above) - Core concepts
3. [User Personas](./2_business-context/2_user-personas.md) - Who uses it
4. [Capability Map](./2_business-context/9_capability-map.md) - What it does

### For Developers

Focus on implementation details:

1. [Development](./development.md) - Prerequisites and local setup
2. [Application Structure](./application-structure.md) - How it's built
3. [Technical Considerations](./technical-considerations.md) - Integrations and data flows
4. [Backend Style Guide](../../guides/backend.md) - Standard patterns
5. [Frontend Style Guide](../../guides/frontend.md) - Standard patterns

### For Product/Business

Review business context:

1. [Mission and Value](./2_business-context/1_mission-and-value.md) - Problems solved
2. [User Journeys](./2_business-context/4_user-journeys.md) - End-to-end user flows
3. [Business Processes](./2_business-context/7_business-processes.md) - System-level workflows
4. [Stakeholders and Goals](./2_business-context/8_stakeholders-goals.md) - Motivation model
5. [Capability Map](./2_business-context/9_capability-map.md) - Business capabilities

---

## Related Projects

| Project | Description | Location |
|---------|-------------|----------|
| `{backend-app}` | Backend service | `apps/{layer}/{app-name}/` |
| `{frontend-app}` | Frontend application | `apps/presentations/{app-name}/` |
| `{shared-lib}` | Shared components | `libs/{context}-fe/components/` |

---
