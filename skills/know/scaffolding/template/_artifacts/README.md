# Artifacts

Raw source materials used to build the knowledge documentation for this project.

## What Belongs Here

- Meeting notes and decision records
- Requirements documents (PRDs, specs)
- Confluence or external doc exports
- Technical spike findings
- Stakeholder interview notes
- Any source material referenced when writing docs

## Naming Convention

Prefix files with date for chronological sorting:

```
_artifacts/
├── 2026-01-15_kickoff-notes.md
├── 2026-01-20_prd-v1.md
└── 2026-02-10_stakeholder-review.md
```

## Immutability

**Artifacts capture ideas at a point in time.** They are historical records, not living documents. Changes should only be made with a true understanding of what is being modified and why.

- **Do not casually edit artifacts.** They represent decisions, context, and reasoning as they existed when written.
- **Prefer appending over editing.** If new information supersedes an artifact, add a new dated artifact rather than rewriting the original.
- **Corrections are acceptable** when factual errors are found (e.g., a wrong date or name), but the original intent and context must be preserved.
- **Never silently rewrite history.** If an artifact must be updated, note what changed and why at the top of the file.
