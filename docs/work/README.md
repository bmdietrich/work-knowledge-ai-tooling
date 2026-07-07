# Work Plans

Governed work plans, one directory per plan, organized by scope.

## Layout

```
docs/work/
├── _backlog/                  # deferred / not-yet-started items
├── _archived/                 # closed or cancelled plans
└── {scope}/                   # a product / project / domain (per .work-know.yaml vocabulary)
    ├── _archived/             # closed plans for this scope
    └── {plan}/                # a single work plan
        ├── product-requirements.md   # WHAT / WHY  (product_status, design_status)
        ├── technical-design.md       # HOW + work packages (developer_status)
        ├── timeline.md               # WHEN / WHO (pm_status)
        ├── work-packages/            # per-package specs (from technical-design)
        └── _artifacts/               # supporting material (design, tickets.yaml, etc.)
```

## Readiness

Each core document owns one `*_status` field in its frontmatter. Allowed values: `n/a`, `Not Started`, `In Progress`, `Ready`. Gates between tasks are checked against these — see the work skill's `references/` guides (vendored: `.agents/skills/work/references/`).

## Commands

`/work create requirements {scope}/{plan}` · `/work status` · `/work deploy {scope}/{plan}`

Templates: the work skill's `scaffolding/` dir (vendored: `.agents/skills/work/scaffolding/`).
