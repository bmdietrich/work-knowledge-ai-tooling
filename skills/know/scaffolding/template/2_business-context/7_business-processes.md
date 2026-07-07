# Business Processes

This document describes the core business workflows in {PROJECT_NAME}.

---

## Process Overview

| Process | Trigger | Outcome | Actors |
|---------|---------|---------|--------|
| {Process 1} | {What starts it} | {End result} | {Who is involved} |
| {Process 2} | {What starts it} | {End result} | {Who is involved} |
| {Process 3} | {What starts it} | {End result} | {Who is involved} |

---

## {Process 1 Name}

### Description

{1-2 paragraphs describing this process and its business value}

### Process Flow

```
┌───────────────────────────────────────────────────────────────────────────┐
│                        {PROCESS 1 NAME}                                   │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐              │
│    │ {Step   │    │ {Step   │    │ {Step   │    │ {Step   │              │
│    │   1}    │───▶│   2}    │───▶│   3}    │───▶│   4}    │              │
│    │         │    │         │    │         │    │         │              │
│    └─────────┘    └─────────┘    └─────────┘    └─────────┘              │
│        │              │              │              │                     │
│        ▼              ▼              ▼              ▼                     │
│   {Description}  {Description}  {Description}  {Description}             │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

### Steps

| Step | Actor | Action | System Response |
|------|-------|--------|-----------------|
| 1 | {Who} | {What they do} | {What the system does} |
| 2 | {Who} | {What they do} | {What the system does} |
| 3 | {Who} | {What they do} | {What the system does} |
| 4 | {Who} | {What they do} | {What the system does} |

### Business Rules

- {Rule 1}
- {Rule 2}
- {Rule 3}

### Exception Handling

| Exception | Resolution |
|-----------|------------|
| {Exception 1} | {How to handle} |
| {Exception 2} | {How to handle} |

---

## {Process 2 Name}

### Description

{Description of this process}

### Process Flow

```
{ASCII diagram}
```

### Steps

| Step | Actor | Action | System Response |
|------|-------|--------|-----------------|
| 1 | {Who} | {What they do} | {What the system does} |
| 2 | {Who} | {What they do} | {What the system does} |

---

## Process Dependencies

How processes relate to each other:

```
{Process 1}
     │
     │ triggers
     ▼
{Process 2}
     │
     │ enables
     ▼
{Process 3}
```

---

## Related Documents

- [User Personas](./2_user-personas.md) - Who performs these processes
- [User Journeys](./4_user-journeys.md) - End-to-end user flows
- [UI Pages](./5_ui-pages.md) - Where processes happen
- [Capability Map](../1_introduction/3_capability-map.md) - Business capabilities

---
