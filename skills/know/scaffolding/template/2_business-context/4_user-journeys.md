# User Journeys

This document describes end-to-end user journeys through {PROJECT_NAME}, organized by persona and goal. Each journey maps to system-level processes documented in [Business Processes](./7_business-processes.md).

**When to include this file:** Include for projects with interactive user interfaces, multi-step workflows, or multiple user personas with distinct goals. Omit for headless APIs or worker services.

---

## Journey Index

| Persona | Journey | Goal | Related Process |
|---------|---------|------|-----------------|
| {Persona 1} | {Journey Name} | {What the user wants to accomplish} | {Link to business process} |
| {Persona 2} | {Journey Name} | {What the user wants to accomplish} | {Link to business process} |

---

## {Persona 1} Journeys

### {Journey Name}

**User Story:** As a {persona}, I want to {goal} so that {outcome}.

**Preconditions:**
- User has {role/permission}
- {Entity} is in {state}

**Happy Path:**

| Step | User Action | System Response | UI Page |
|------|-------------|-----------------|---------|
| 1 | {What the user does} | {What the system does} | {Page reference} |
| 2 | {What the user does} | {What the system does} | {Page reference} |
| 3 | {What the user does} | {What the system does} | {Page reference} |

**Post-Conditions:**
- {Entity} is in {new state}
- {Notification/audit trail/confirmation}

**Edge Cases:**

| Scenario | System Behavior | User Feedback |
|----------|-----------------|---------------|
| {What can go wrong} | {How system handles it} | {What user sees} |

**State Transitions:** `{FROM_STATE}` -> `{TO_STATE}` (see [Business Processes](./7_business-processes.md))

---

## {Persona 2} Journeys

### {Journey Name}

**User Story:** As a {persona}, I want to {goal} so that {outcome}.

{Follow same pattern as above}

---

## Related Documents

- [User Personas](./2_user-personas.md) - Who performs these journeys
- [UI Pages](./5_ui-pages.md) - Where journeys happen
- [Data Entry](./6_data-entry.md) - Forms used during journeys
- [Business Processes](./7_business-processes.md) - System-level process flows and state machines

---
