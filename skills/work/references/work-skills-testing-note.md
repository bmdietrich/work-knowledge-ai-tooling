# Testing and Validation for `/work` Skills and Agents

---

## Current state (automated + manual)

**Automated (if your repo has a docs/tooling validation script):**
- Agent doc `@` includes resolve
- Skill symlinks (harness skills directories → `.agents/skills`)
- Agent rule parity check
- Consolidated work-and-know guides present; no links to deleted guide files
- Task-first `/work` skill (no legacy routing prose)
- Ticket config YAML validation (shared + product config only; not per-plan ticket files)

A CI validation job runs the same full suite on relevant changes.

**Not yet automated:** full `/work` routing smoke tests with real AI (local skills test runner).

**Also validate manually when changing behavior:**

1. **Skill routing** — Read the work skill's [SKILL.md](../SKILL.md): task-first grammar, routing table, `/work status`, ticket gates, Git workflow (feature branch first).
2. **Documentation Agent** — Read the documentation agent rule: routing, delegation; depth in consolidated guides (`work-reference.md`, `work-operations.md`).
3. **Scope agents** — Spot-check the requirements, design, orchestration, and timeline agents for role-specific sections (shared rules live in guides).
4. **Editor parity** — Mirrored agent rules should match canonical sources (re-run your repo's sync/validation tooling after edits).

---

## Future (automated)

When the skills test harness lands:

- Local: real-AI skills test runner with git worktree isolation.
- CI: structure-only skill routing tests without AI execution.

Track the agent-tooling work packages for the skills test runner and agent version changelogs.

---

## Related

- [Work user guide](work-user-guide.md)
- [Work operations — Error handling](work-operations.md#error-handling)
