# Changelog

All notable changes to the work-know harness. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning follows
[Semantic Versioning](https://semver.org/) per [docs/semver-policy.md](docs/semver-policy.md).

Pre-1.0: `0.x` releases make no stability guarantee — config schema, skill
grammar, and path conventions may change between releases without a migration path.

## [0.1.0] — unreleased

First extracted, sanitized build. Hand-test only; not published.

### Changed (plugin-ready restructure, 2026-07-02)
- **Self-contained skill dirs at `skills/{work,know}/`** — each carries `SKILL.md` + `references/` (its guides) + `scaffolding/` (its templates). All internal links are skill-relative, so the identical payload works vendored (`.agents/skills/`) or installed as an editor plugin (cached outside the consumer repo).
- Plugin manifests added: `.claude-plugin/{plugin,marketplace}.json`, `.cursor-plugin/plugin.json`. `skills/` at repo root is the default discovery dir for both editors — zero manifest path config.
- `docs/guides/work-and-know-skills/` and `tools/work-know-scaffolding/` dissolved into the per-skill `references/` and `scaffolding/` dirs; `.work-know.yaml` `paths.guides` / `paths.scaffolding` removed.
- Installers (`bin/work-know.mjs`, `setup.sh`) copy `skills/<name>` → `.agents/skills/<name>`; `tools/sync/` (maintainer drift tracking vs the source monorepo) is not installed into consumers.

### Added
- `/work` and `/know` skills (routers) + 7 guides (now in each skill's `references/`).
- Bundled, stack-neutral agent specs under `docs/agents/` (requirements, design, technical-design, timeline, tickets) wired by default via `agents.specs`.
- Scaffolding templates (now in each skill's `scaffolding/`: work plans + jira schemas; know template + C4 shared refs).
- `tools/sync/upstream-sync.mjs` — maintainer drift detector: hash-baselines the upstream monorepo sources (`status` / `accept` / `diff`).
- `generate-roadmap-gantt.mjs` roadmap generator.
- `.work-know.yaml` config contract.
- `bin/work-know.mjs` — cross-platform Node installer (`work-know init`); per-skill symlinks (copy fallback on Windows), no-clobber config, scaffold, collision-halt, `WORK_KNOW_FORCE=1`.
- `setup.sh` — bash bootstrap kept as offline / no-Node fallback (equivalent behavior).
- Install via `npx github:USER/work-know#vX.Y.Z init` (Git-tag pinned); npm publish deferred until repo host + name chosen.
- `package.json` (`work-know`, `bin` → `work-know`, `engines.node >=18`, name/registry TBD).

### Conventions established
- Knowledge tree is `docs/know` (parallels `docs/work`, matches `/know` skill).
- Underscore-prefixed special dirs across both trees: `_artifacts`, `_archived`, `_backlog`.
- Config `version` / `schema_version` = package MAJOR (single-version model). Currently `0`.
- Agent specs are functional defaults under `docs/agents/` (not "examples"); config value `plugin: bundled`.

### Sanitization
- Zero org/product identifiers (SONE, StudioONE, Disney, product keys, `@sm/`).
- Stack-neutralized C4/templates (no Kotlin/Spring/Mongo/Nx/React/4-layer); two backend-only reference docs removed.
