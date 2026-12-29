# Dependencies

A solution architecture stores no list of what it depends on below it. The catalogue already holds every link, so this flow reads them and reports the solution by band: its own blocks, the blocks below it that it uses but does not own, and what is outside the catalogue. It never writes.

## Step 0, before anything else

It uses the stage flow's bindings. Resolve them and use only the paths printed:

```bash
python <skills>/architecture/bin/stage.py --doctor
```

It reads `patternDir`, `abbDir`, `sbbDir`, `contextDir` and `platformDir`. The enterprise's bands (`kind: band`, `BD-NNN`) are read from `platformDir` beside the platforms, and so is any deprecated landscape (`kind: landscape`, `LS-NNN`), which is still read for a platform that names no band. Platform dependencies come from what blocks on different platforms require, and from any context map, as [the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md) says. An unbound directory is read as empty, and what it costs shows as a warning: with no `platformDir`, a dependency has no band, and with no `contextDir`, a block in the earlier form, which names a context and no platform, has no platform.

## Derive

```bash
python <skills>/architecture/bin/dependencies.py                # every solution architecture
python <skills>/architecture/bin/dependencies.py SA-101         # one
python <skills>/architecture/bin/dependencies.py SA-101 --json  # for tools
```

It exits 1 when a named solution architecture has no pattern document, and 2 when the bindings do not resolve.

## How each part is read

| Part | Read from |
|---|---|
| Reference architectures | The solution's `realises_ras`, and any reference architecture each of those `composes`, followed to the end |
| Own blocks | The solution building blocks the reference architectures `composes`, and the architecture building blocks they `realises` |
| Dependencies | Each own architecture building block's `requires`, followed to the end of the chain. A required block the solution already realises is not a dependency. Each dependency lists the solution building blocks that realise it, the block that required it, and its `mandatory_subabbs` |
| Context, platform and band | The block's `platform`, or in the earlier form the platform of the context its `part_of` names, and that platform's `band`, whose `order` ranks it, as the stage flow reads them for a use case step. A platform with no band is read from its deprecated `layer` |
| Platform dependencies | `requires` between architecture building blocks on different platforms, from the solution's own platforms down, and the context map where contexts are used: a context that is downstream of, or a customer of, another makes its platform depend on the other's. A deprecated landscape's `dependencies` are read too |
| Outside | A `needed` row of a block's Integration Points table that no connection in the reference architectures satisfies, and whose row names no block the solution has |
| Available from | The block's deprecated `delivers`, and that of the blocks that realise it, where a page still has one. When a dependency becomes available is the plan's to say |

## What it warns about

- A dependency in a higher band than the solution's own blocks. A platform depends only on platforms in its own band or a lower one.
- A dependency with no platform, a required block with no page, and a reference architecture with no pattern document.

Report the warnings with the solution. Each names the artefact to change; this flow changes none of them.

## Drawing it

The model skill draws the result as a layer on the solution architecture's diagram: the own blocks inside the solution, each dependency in its band, and outside points dashed. Until that layer is drawn, the table this flow prints is the view.
