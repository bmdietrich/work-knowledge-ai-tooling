# Technical Considerations: {PROJECT_NAME}

> **Note:** For general architecture patterns, link to your architecture docs here, e.g.:
> - {Link to your architecture overview}
> - {Link to your frontend code organization guide}
> - {Link to your service-to-service communication guide}
> - {Link to your domain relationships / data model guide}

---

## Application Interactions

**{PROJECT_NAME}-specific integrations:**

### External Services

| Service | Purpose | Protocol | Data Flow |
|---------|---------|----------|-----------|
| {External System 1} | {What we use it for} | {REST / messaging / gRPC} | {What flows} |
| {External System 2} | {What we use it for} | {REST / messaging / gRPC} | {What flows} |

### Messaging / Events

> Fill in if this project uses an event bus or message broker ({message broker}). Otherwise remove this section.

**Listens to:**
- `{topic.or.queue.pattern}` - {What we do when this event fires}

**Publishes:**
- `{topic.or.queue.pattern}` - {When we publish this event}

> **Standard patterns:** {Link to your messaging / service-to-service communication guide}

### Frontend API Hooks

> **Standard patterns:** All frontends use {data-fetching library}. {Link to your frontend code organization guide}

**{PROJECT_NAME}-specific hooks:**

| Hook | Purpose | Cache Key |
|------|---------|-----------|
| `use{Entity}List()` | Fetch list | `['{entities}', filters]` |
| `use{Entity}ById(id)` | Fetch single | `['{entity}', id]` |

---

## Technologies Used

**Follows standard project stack** ({Link to your architecture overview})

### {PROJECT_NAME}-specific deviations:

| Technology | Version | Purpose | Why Non-Standard |
|------------|---------|---------|------------------|
| {Library} | {version} | {Purpose} | {Why this project needs it} |

### Infrastructure

| Component | Details |
|-----------|---------|
| Database | {database} collections/tables: `{collection1}`, `{collection2}` |
| Message Queues | {message broker} queues/topics: `{queue-name}` |
| Cache | {cache} keys: `{key-pattern}` |

---

## Data Overview

### Domain Model

```
{Draw an entity relationship diagram}

Example:
┌─────────────────┐         ┌─────────────────┐
│    {Entity1}    │────────▶│    {Entity2}    │
│                 │   1:N   │                 │
│  - id           │         │  - id           │
│  - name         │         │  - entity1Id    │
└─────────────────┘         └─────────────────┘
```

### Collections / Tables

> **Standard patterns:** {Link to your domain relationships / data model guide}

#### {Collection 1}

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Yes | Primary key |
| `{field1}` | String | Yes | {Description} |
| `{field2}` | Date | Yes | {Description} |
| `createdAt` | DateTime | Yes | Audit field |
| `updatedAt` | DateTime | Yes | Audit field |

**Indexes:**
- `id` (Primary)
- `{field1}` (Secondary)

#### {Collection 2}

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Yes | Primary key |
| `{parentId}` | UUID | Yes | Foreign key to {Parent} |

### Data Relationships

| Parent | Child | Relationship | Description |
|--------|-------|--------------|-------------|
| {Entity1} | {Entity2} | One-to-Many | {Description} |

### Enumerations

#### {Enum 1}

| Value | Description |
|-------|-------------|
| `{VALUE_1}` | {When to use} |
| `{VALUE_2}` | {When to use} |

---

## Data Migrations

### Migration History

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| {YYYY-MM-DD} | {1.0.0} | Initial schema | {Name} |
| {YYYY-MM-DD} | {1.1.0} | {Change description} | {Name} |

### {Version 1.1.0} - {Migration Name}

**Date:** {YYYY-MM-DD}

**Changes:**
- Added field `{fieldName}` to `{collection}`
- Created index on `{collection}.{field}`

**Migration Script:**
```
{Migration script in your data store's syntax — add field, create index, etc.}
```

**Rollback:**
```
{Rollback script in your data store's syntax — undo the change above}
```

---

## Related Documents

- [Application Structure](./application-structure.md) - C4 diagrams showing services and components
- [Domain Concepts](./2_business-context/3_domain-concepts.md) - Business definitions and terminology
- [Development](./development.md) - Local setup including database migrations

---
