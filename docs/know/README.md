# Knowledge

Structured project knowledge for humans and AI tools, one directory per scope.

## Layout

```
docs/know/
└── {scope}/                       # a product / project / domain
    ├── README.md                  # entry point — loaded first by /know
    ├── application-structure.md
    ├── 2_business-context/        # mission, personas, domain concepts, journeys, ...
    ├── technical-considerations.md
    ├── development.md
    └── _artifacts/                # source/deployed material; NOT auto-loaded by /know
```

`/know {scope}` loads the bundle defined in `.work-know.yaml` → `know.load_bundle`. Completed work plans are archived here under `{scope}/_artifacts/{plan}/` on `/work deploy`.

## Commands

`/know {scope}` (load) · `/know create {scope}` (scaffold) · `/know list`

Template: the know skill's `scaffolding/template/` dir (vendored: `.agents/skills/know/scaffolding/template/`). C4 + shared references: `scaffolding/shared/` beside it.
