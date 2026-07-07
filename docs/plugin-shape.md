# Plugin shape (2026-07-02)

Status: **restructure DONE (same day).** Skills are self-contained at `skills/{work,know}/` — SKILL.md + `references/` (guides) + `scaffolding/` (templates), all links skill-relative. `skills/` at repo root is the default discovery dir for BOTH editors, so the manifests carry no custom paths. Vendored `init` copies each skill dir to `.agents/skills/<name>` — identical payload, two delivery modes. Remaining before the plugin shells count as functional: live install test in each editor (see verification items).

## What exists

| File | Editor | Verified against |
|--------------------------------|-------------|-----------------------------------------------|
| `.claude-plugin/plugin.json` | Claude Code | code.claude.com/docs/en/plugins-reference |
| `.claude-plugin/marketplace.json` | Claude Code | code.claude.com/docs/en/plugin-marketplaces |
| `.cursor-plugin/plugin.json` | Cursor | cursor.com/docs/plugins + github.com/cursor/plugins |

Cursor `marketplace.json` intentionally absent — only needed for multi-plugin repos; this repo is a single plugin.

## One payload, two thin manifests

Both editors auto-discover skills from an installed plugin. Same repo carries both manifest dirs; each editor reads only its own.

| Aspect | Claude Code | Cursor |
|-------------------|------------------------------------------------|-----------------------------------------------|
| Manifest | `.claude-plugin/plugin.json` (optional; `name` derived from dir if absent) | `.cursor-plugin/plugin.json` (required; only `name` mandatory) |
| Default skills dir | `skills/` at plugin root | `skills/` at plugin root |
| Custom skills path | `"skills"` field (string or array) — ADDS to default scan; verified | Custom paths exist per docs; field names UNVERIFIED |
| Marketplace file | `.claude-plugin/marketplace.json` (`name`, `owner`, `plugins[]` required) | `.cursor-plugin/marketplace.json` (multi-plugin repos only) |
| Single-plugin repo | Marketplace root as plugin: `"source": "./"` | plugin.json alone suffices |
| Install | `/plugin marketplace add <repo>` then `/plugin install work-know@work-know` | Marketplace or team marketplace (import Git repo URL) |
| Skill namespacing | `/work-know:work`, `/work-know:know` | (unverified) |
| Cache location | `~/.claude/plugins/cache/` (user) or `.claude/plugins/cache/` (project) | `~/.cursor/plugins/local/` for local dev; marketplace installs cache-managed |
| Versioning | `version` in plugin.json (semver) or git SHA fallback; `/plugin update` | Team marketplace Auto Refresh (branch push) or manual Refresh |

## Decisions this sketch surfaces (not yet taken)

1. **Skills location — RESOLVED.** Skills moved to `skills/{work,know}/` at repo root; both editors auto-discover with zero manifest config. The Claude manifest's custom `skills` field was removed.
2. **Doc references — RESOLVED.** Guides moved into each skill's `references/`, templates into `scaffolding/`; every internal link rewritten skill-relative (`./references/…`, `./scaffolding/…`, cross-skill `../../know/references/…`). Consumer-owned paths (`docs/work/…`, `docs/know/…`) are plain inline code, not links.
3. **Consumer-owned files.** `.work-know.yaml`, `docs/work/*`, `docs/know/*` can never ship inside the plugin — they live in the consumer repo. Plugin path still needs a light `init` (scaffold config + dirs) or a first-run skill flow that creates them.
4. **Agent override model.** Keep `agents.specs` config indirection as the canonical, editor-portable override (works vendored AND plugin, both editors); treat editor-native same-name agent shadowing as a bonus, not the contract.
5. **Placeholders.** `author`, `repository` are TBD pending deferred decisions (repo host, package name, OSS-vs-internal).

## Open verification items (before building for real)

- Cursor: custom skills-path manifest key; whether skill text can reference sibling docs relatively at runtime (assumed yes); subagent dir name/format; GitLab team-marketplace import specifics.
- Claude: `claude plugin validate` run against this repo once skills/doc layout is final.
