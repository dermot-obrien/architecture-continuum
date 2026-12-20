# /architecture dependencies

Reports a solution architecture with what it depends on below it, by band: its own building blocks, the blocks they require followed to the end of the chain, the platform and band of each, the integration points nothing in the catalogue satisfies, and the capability increments that make each dependency available. Read-only: it never edits a page.

A solution architecture stores no list of its dependencies. The catalogue already holds every link, so they are derived: the reference architectures the solution realises, their solution building blocks, the architecture building blocks those realise, and each block's `requires`. Platform dependencies are read from the context map, as [the structuring ontology](../../structuring-ontology.md) says, not stored.

Use it when you want to know what a solution depends on, which platforms and bands it reaches into, and what is still outside the catalogue.

## Before you start

It uses the stage flow's bindings, and needs Python 3.11 or later.

| Binding | Holds | If unbound |
|---|---|---|
| `patternDir` | Reference architectures and solution architectures | Nothing to report |
| `abbDir`, `sbbDir` | Building blocks | Dependencies have no page |
| `contextDir` | Bounded contexts, with their `part_of` and `relationships` | A dependency has no platform, and no platform dependency is read |
| `platformDir` | Platforms, and the enterprise's bands beside them | A dependency has no band |

## Run it

```bash
python <skills>/architecture/bin/dependencies.py                # every solution architecture
python <skills>/architecture/bin/dependencies.py SA-101         # one
python <skills>/architecture/bin/dependencies.py SA-101 --json  # for tools
```

It exits 1 when a named solution architecture has no pattern document, and 2 when the bindings do not resolve.

## What it warns about

- A dependency in a higher band than the solution's own blocks: a platform depends only on platforms in its own band or a lower one.
- A dependency on a platform that the context map does not record the solution's platform as depending on, directly or through another platform.
- A dependency with no platform, a required block with no page, and a reference architecture with no pattern document.

The flow's reference is [`references/flows/dependencies.md`](../../../skills/architecture/references/flows/dependencies.md).
