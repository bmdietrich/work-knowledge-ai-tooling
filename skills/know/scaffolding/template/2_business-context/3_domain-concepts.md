# Domain Concepts

This document defines the core domain terminology and concepts used in {PROJECT_NAME}.

---

## Core Entities

### {Entity 1}

**Definition:** {Clear, concise definition}

**Attributes:**
| Attribute | Type | Description |
|-----------|------|-------------|
| {attribute1} | {type} | {description} |
| {attribute2} | {type} | {description} |

**Relationships:**
- Has many {related entity}
- Belongs to {parent entity}

**Example:**
{Concrete example of this entity}

---

### {Entity 2}

**Definition:** {Clear, concise definition}

**Attributes:**
| Attribute | Type | Description |
|-----------|------|-------------|
| {attribute1} | {type} | {description} |
| {attribute2} | {type} | {description} |

**Relationships:**
- Has many {related entity}
- Belongs to {parent entity}

**Example:**
{Concrete example of this entity}

---

## Entity Relationships

```
{Draw a simple diagram showing how entities relate}

Example:
┌─────────────┐         ┌─────────────┐
│  {Entity 1} │─────────│  {Entity 2} │
│             │   1:N   │             │
└─────────────┘         └─────────────┘
       │
       │ 1:N
       ▼
┌─────────────┐
│  {Entity 3} │
│             │
└─────────────┘
```

---

## Status Definitions

If entities have statuses or states:

| Status | Definition | Allowed Transitions |
|--------|------------|---------------------|
| {Status 1} | {What this status means} | Can transition to: {Status 2} |
| {Status 2} | {What this status means} | Can transition to: {Status 3} |
| {Status 3} | {What this status means} | Final state |

---

## Business Rules

Key rules that govern how entities behave:

1. **{Rule 1}**: {Description of the rule}
2. **{Rule 2}**: {Description of the rule}
3. **{Rule 3}**: {Description of the rule}

---

## Glossary

Quick reference for terms used throughout the documentation:

| Term | Definition |
|------|------------|
| **{Term 1}** | {Definition} |
| **{Term 2}** | {Definition} |
| **{Term 3}** | {Definition} |
| **{Term 4}** | {Definition} |

---

## Related Documents

- [Overview](../1_introduction/1_overview.md) - Extended terminology
- [Data Overview](../3_technical-considerations/3_data-overview.md) - Technical data models
- [User Journeys](./4_user-journeys.md) - End-to-end user flows
- [Business Processes](./7_business-processes.md) - How entities are used in workflows

---
