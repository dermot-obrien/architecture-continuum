# Dependencies

A solution architecture stores no list of the lower layers it depends on. The catalogue already holds every link, so this flow reads them and reports the solution by layer: its own blocks, the blocks below it that it uses but does not own, and what is outside the catalogue. It never writes.

## Step 0, before anything else

It uses the stage flow's bindings. Resolve them and use only the paths printed:

```bash
python <skills>/architecture/bin/stage.py --doctor
```

It reads `patternDir`, `abbDir`, `sbbDir`, `contextDir` and `platformDir`. The platform landscape (`kind: landscape`, `LS-NNN`) is read from `platformDir` too. The landscape is deprecated in favour of an enterprise and its bands, with platform dependencies read from the context map ([the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/docs/structuring-ontology.md)); this flow still reads a landscape and a platform's `layer`, and does not yet read `band` and `order`. An unbound directory is read as empty, and what it costs shows as a warning: with no `contextDir` or `platformDir`, a dependency has no platform or layer.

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
| Context, platform and layer | The block's `part_of`, that context's `part_of`, and that platform's `layer`, as the stage flow reads them for a use case step |
| Platform dependencies | The landscape's `dependencies`, from the solution's own platforms down |
| Outside | A `needed` row of a block's Integration Points table that no connection in the reference architectures satisfies, and whose row names no block the solution has |
| Available from | The block's `delivers`, and that of the blocks that realise it |

## What it warns about

- A dependency in a higher layer than the solution's own blocks. A platform consumes only the layers below it.
- A dependency on a platform the landscape does not record the solution's platform as consuming, directly or through another platform.
- A dependency with no platform, a required block with no page, and a reference architecture with no pattern document.

Report the warnings with the solution. Each names the artefact to change; this flow changes none of them.

## Drawing it

The model skill draws the result as a layer on the solution architecture's diagram: the own blocks inside the solution, each dependency in the band of its layer, and outside points dashed. Until that layer is drawn, the table this flow prints is the view.
