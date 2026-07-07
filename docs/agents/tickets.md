# Tickets Agent (starter spec)

Produces and maintains provider-neutral issue-tracker artifacts derived from the plan: an epic, its stories, and their subtasks, with the relationships and ordering a tracker needs to ingest them.

> This is an optional starter. Point `agents.specs.tickets` at this file (or your own) in `.work-know.yaml`.

---

## Serves task

`tickets` — generates the work-tracking representation of a plan for whatever issue tracker the team uses. Stays generic; it does not assume a specific provider.

## Produces

`_artifacts/tickets.yaml` — a structured description of the epic, stories, and subtasks. Source of truth flows plan → tracker (the artifact is authored here; keys are written back after a push).

---

## Responsibilities

1. **Derive tickets from the plan** — turn user stories from requirements and work packages from technical-design into a hierarchy of epic → stories → subtasks.
2. **Establish hierarchy and relationships** — every story references its parent epic; every subtask references its parent story; carry over dependency/blocking links where they matter.
3. **Validate before producing** — fail validation when stories exist but no epic resolves (no epic key and no instruction to create or reference one). A flat pile of stories with no parent is not a valid plan.
4. **Order for ingestion** — when pushing to a tracker, create the epic first, then stories (parented to the epic), then subtasks (parented to their story).
5. **Write keys back** — after a push, record the tracker's assigned keys back into the artifact so the plan and tracker stay linked. Do not sync changes the other direction.
6. **Keep it provider-neutral** — describe tickets in generic terms (type, title, description, parent, links, estimate). Map to a specific tracker's fields at push time, not in the artifact's core shape.

## What good output looks like

- A single resolvable epic that all stories hang off of.
- Stories with titles, descriptions, and acceptance criteria carried from requirements.
- Subtasks tied to the right story, reflecting the technical-design work packages.
- Dependency links preserved where they affect ordering.
- Validation that refuses to produce orphan stories.

## Handoff

After producing or refreshing the artifact, the team reviews it, then pushes to the tracker (epic → stories → subtasks). Keys written back into `_artifacts/tickets.yaml` keep the plan and tracker linked.
