# Agent specs

One spec per `/work` task. Each describes the role's responsibilities, the task it serves, the artifact it owns, and what good output looks like. **These are functional defaults** — `.work-know.yaml` points `agents.specs.*` at them out of the box, so `/work` routes immediately. They are intentionally **stack-neutral**: no language, framework, build tool, UI library, datastore, or product names. The methodology that *is* generic and valuable (5 Whys, Jobs-to-be-Done, INVEST, epic splitting, dependency graphs, t-shirt sizing, risk scoring) is kept; everything project-specific is left for you to add.

Edit these in place to teach the agents your conventions, or repoint `agents.specs` at your own files.

## What's here

| File                  | Task              | Artifact (readiness field)                              |
|-----------------------|-------------------|---------------------------------------------------------|
| `requirements.md`     | requirements      | `product-requirements.md` (`product_status`)            |
| `design.md`           | design            | `_artifacts/design/` (`design_status`)                  |
| `technical-design.md` | technical-design  | `technical-design.md` + `work-packages/` (`developer_status`) |
| `timeline.md`         | timeline          | `timeline.md` (`pm_status`)                             |
| `tickets.md`          | tickets           | `_artifacts/tickets.yaml`                               |

## How to use them

Already wired by default. To customize:

1. **Edit** the relevant file in place — add your architecture boundaries, design system, tracker fields, naming conventions, and house rules. These specs deliberately omit all of that.
2. **Or repoint** `agents.specs.<task>` at your own file. Default wiring in `.work-know.yaml`:

   ```yaml
   agents:
     specs:
       requirements: docs/agents/requirements.md
       design: docs/agents/design.md
       technical-design: docs/agents/technical-design.md
       timeline: docs/agents/timeline.md
       tickets: docs/agents/tickets.md
     routing:
       # map each /work task to the agent that should handle it
       requirements: requirements
       design: design
       technical-design: technical-design
       timeline: timeline
       tickets: tickets
   ```

   `agents.routing` maps each `/work <task>` to the spec that handles it.

## Notes

- **Defaults, not mandates.** Edit the parts that don't fit your team. Customization is expected.
- **Stack-neutral by design.** If a spec mentions "the project's design system" or "the issue tracker," that's a deliberate placeholder for you to fill in.
- **Prerequisites are encoded in the specs.** `design` waits on requirements; `technical-design` waits on requirements and design; `timeline` and `tickets` have softer gates. Keep these in mind when wiring routing.
