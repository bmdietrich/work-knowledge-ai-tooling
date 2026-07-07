# Versioning policy

The work-know harness uses **Semantic Versioning** (`MAJOR.MINOR.PATCH`) with a **single version** for the whole package. The config schema version is not independent — it mirrors the package **MAJOR**.

## Why "breaking" is broader here

This is a **document framework**, not just code. A release is breaking if a consumer must **edit their files**, **re-learn a command**, or **re-file existing plans** to upgrade. That spans several surfaces:

| Surface | Example | Breaking? |
|---------|---------|-----------|
| Config schema (`.work-know.yaml`) | rename/remove a key; change its meaning | **yes** |
| Skill grammar (`/work`, `/know`) | rename a task; change routing/action words | **yes** |
| Path / dir conventions | `artifacts/` → `_artifacts/`; `docs/knowledge` → `docs/know` | **yes** |
| Readiness contract | rename a `*_status` field or allowed value | **yes** |
| Templates / guides | reword, add a section, new optional template | no |
| CLI / scripts | bugfix, new optional flag | no |

## What bumps what

| Bump | Triggers |
|------|----------|
| **MAJOR** | Any breaking change above — config schema, skill grammar, path conventions, readiness contract; removing a task/skill/CLI command. Requires the config `version` bump + a migration note in CHANGELOG. |
| **MINOR** | Backward-compatible additions — new optional `/work` task, new validator, new config key with a safe default, new bundled agent spec, new template. Existing configs keep working untouched. |
| **PATCH** | No consumer action — guide/doc wording, script bugfix, sanitization fix, internal refactor. |

## Config `version` field

`.work-know.yaml` carries `version:` (and a mirrored `validation.schema_version:`). Both equal the **package MAJOR**.

- Package `0.x.y` → config `version: 0`
- Package `1.x.y` → config `version: 1`
- A MAJOR bump (`1.x` → `2.0.0`) requires consumers to set `version: 2` after migrating.

`work-know doctor` (future) compares the consumer's `version` to the package's supported MAJOR and prints migration hints on mismatch.

## Pre-1.0 (current)

Per SemVer, **`0.x` makes no stability promise** — anything may change between `0.x` releases. The harness is at `0.1.0` (extraction + hand-testing). Use this freedom: do not pretend the schema or grammar is frozen before the first pilot validates the design.

**`1.0.0`** is declared when the config schema *and* skill grammar are frozen — the Phase 4 "schema v1 frozen" gate. At that point breaking changes start costing a MAJOR.

## Release mechanics

**Deferred.** Repo host and package name are still open decisions, so no publish pipeline is wired yet. Until then:

- Bump `package.json` `version` + config `version` (on MAJOR) together.
- Record every release in `CHANGELOG.md` (Keep a Changelog format), with a **Migration** subsection for any MAJOR.
- When host/name are decided (see decision log), wire tag-triggered CI publish per WP-12.

## Migration notes

When cutting a MAJOR, CHANGELOG must list each breaking change and the exact edit a consumer makes (old → new). A future `work-know migrate-config` command may automate config rewrites; until then, migration is manual and documented.
