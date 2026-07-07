# Capability Map

This document describes the business capabilities of {PROJECT_NAME}.

---

## Capability Overview

```
┌───────────────────────────────────────────────────────────────────────────┐
│                     {PROJECT_NAME} CAPABILITIES                           │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │<<capability>>│  │<<capability>>│  │<<capability>>│  │<<capability>>│  │
│  │              │  │              │  │              │  │              │  │
│  │ {Capability  │──▶ {Capability │──▶ {Capability │──▶ {Capability  │  │
│  │     1}       │  │     2}      │  │     3}      │  │     4}       │  │
│  │              │  │              │  │              │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Capability Descriptions

### {Capability 1}

```
┌───────────────────────────────────────────────────────────────────────────┐
│ <<capability>>                                                            │
│ {CAPABILITY 1 NAME}                                                       │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│ Purpose: {What this capability enables}                                   │
│                                                                           │
│ Sub-capabilities:                                                         │
│ ┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐  │
│ │ {Sub-cap 1}         │ │ {Sub-cap 2}         │ │ {Sub-cap 3}         │  │
│ │                     │ │                     │ │                     │  │
│ │ - {Action 1}        │ │ - {Action 1}        │ │ - {Action 1}        │  │
│ │ - {Action 2}        │ │ - {Action 2}        │ │ - {Action 2}        │  │
│ └─────────────────────┘ └─────────────────────┘ └─────────────────────┘  │
│                                                                           │
│ Actors: {Who uses this capability}                                        │
│ Data: {What data is involved}                                             │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

### {Capability 2}

{Repeat the pattern above for each major capability}

---

## Value Stream

```
┌───────────────────────────────────────────────────────────────────────────┐
│                           VALUE STREAM                                    │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│    ┌───────────┐    ┌───────────┐    ┌───────────┐    ┌───────────┐      │
│    │  {Step    │    │  {Step    │    │  {Step    │    │  {Step    │      │
│    │    1}     │───▶│    2}     │───▶│    3}     │───▶│    4}     │      │
│    │           │    │           │    │           │    │           │      │
│    └───────────┘    └───────────┘    └───────────┘    └───────────┘      │
│         │               │                │                │              │
│         ▼               ▼                ▼                ▼              │
│    {Description}   {Description}   {Description}   {Description}         │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Capability-to-Component Mapping

| Capability | Backend Components | Frontend Components |
|------------|-------------------|---------------------|
| {Capability 1} | `{Controller}`, `{Service}` | `{Component}`, `{Page}` |
| {Capability 2} | `{Controller}`, `{Service}` | `{Component}`, `{Page}` |

---

## Capability Maturity

| Capability | Current State | Notes |
|------------|--------------|-------|
| {Capability 1} | {Implemented/Planned/In Progress} | {Any relevant notes} |
| {Capability 2} | {Implemented/Planned/In Progress} | {Any relevant notes} |

---

## Related Documents

- [Mission and Value](../2_business-context/1_mission-and-value.md) - Why {PROJECT_NAME} exists
- [Business Processes](../2_business-context/7_business-processes.md) - Processes that use capabilities
- [Application Structure](./2_application-structure.md) - Components that realize capabilities
- [Overview](./1_overview.md) - Documentation index

---
