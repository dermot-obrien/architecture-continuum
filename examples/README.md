# Examples

Worked examples that ship with this repository, and what each one shows. Paths are relative to the repository root. The standards' examples a skill compares against are also in that skill's `references/standards/`.

## Start here: from an outcome to a running service

[examples/thread/](thread/README.md) is one small architecture followed all the way down, from a business outcome to the service that meets it, with the business around it: four bands of platforms, three products, its decisions and the states before and after. Every element of the standard has an instance here, and each element's page takes its example from it. It passes the architecture check.

## Artefacts written to the standards

Each standard carries a worked example the skills compare their output against.

| Example | Shows | Used by |
|---|---|---|
| `examples/elements/abb/example/` | A complete ABB: `index.md`, `summary.md`, the components and summary draw.io diagrams and their PNG exports | [/architecture abb](../guidance/skills/architecture/abb.md) |
| `examples/elements/abb/example-requires/` | Five ABBs (`ABB-010` to `ABB-014`) whose `requires` lists form a dependency graph, for gap analysis | [/architecture abb](../guidance/skills/architecture/abb.md), [/architecture stage](../guidance/skills/architecture/stage.md) |
| `examples/elements/sbb/example/` | A simple SBB mapping each ABB component to a product, with its diagrams | [/architecture sbb](../guidance/skills/architecture/sbb.md) |
| `examples/elements/sbb/example-composite/` | A composite SBB with parts, ports and connectors (`index.md`), and the C4 System Context view of the same system from outside (`c4-context.md`) | [/architecture sbb](../guidance/skills/architecture/sbb.md) |
| `examples/elements/` | Finished pages in the current form, each folder with its draw.io diagram, SVG, risks and controls views and scenario walkthrough: ABB-952 Activity lease, SBB-951 Branch activity lease (which realises it), AP-951 Dispatch and RA-951 Components in use, from an invented task dispatcher, with the bindings and the neutral palette they are drawn in | [/architecture abb](../guidance/skills/architecture/abb.md), [/architecture sbb](../guidance/skills/architecture/sbb.md) |
| `examples/elements/solutions/` | Three layered pictures of one solution, from a notional business outcome down to the technology: the inference pattern, a generic AI service (ABB-009 and SBB-004), and a summarisation solution with its dependencies, lowest band last. Illustrative, and not the building-block page form. The summarisation picture's identifiers, other than ABB-009 and SBB-004, are not the foundation catalogue's | this page |

## The foundation seed

`examples/foundation/` is a complete, generic platform-as-product model you can seed into a workspace
([Concepts](../guidance/getting-started/concepts.md#the-foundation-seed)) or read as a larger example of every artefact
kind:

| Folder | Holds |
|---|---|
| `examples/foundation/strategy/outcomes/`, `use-cases/` | 13 outcomes (`OC-NNN`) and 5 use cases (`UC-NNN`) |
| `examples/foundation/platforms/` | 12 platforms (`PL-NNN`) |
| `examples/foundation/capabilities/` | 45 capabilities across L1, L2 and L3, with `capability-model.md` and its two CSVs |
| `examples/foundation/contexts/` | 6 bounded contexts (`BC-NNN`), one wherever a building block needs its own language |
| `examples/foundation/building-blocks/` | 11 ABBs and 4 SBBs, each with its components diagram |
| `examples/foundation/profiles/` | The `core`, `integration` and `infrastructure` profiles the seeder copies |

To see what the profiles would copy into your workspace without writing anything, run this from the workspace root, with `<continuum>` a clone of this repository:

```bash
node <continuum>/scripts/seed-foundation.mjs --profile all --dry-run
```

## A workspace at every stage

`skills/architecture/tests/fixtures/workspace/` is a small order-handling workspace built for the
`/architecture stage` tests. It has one capability at each stage from R1 to R6, one held back by an open
consideration, one whose decision was superseded, one with two flows at different stages, and
one named only by a pattern. It carries its own `skill-bindings.toml`, so you can run the
skill against it directly from a clone of this repository:

```bash
python skills/architecture/bin/stage.py --bindings skills/architecture/tests/fixtures/workspace/skill-bindings.toml
```

```text
Capability  Flow           Stage            Recorded    Blocking the next stage
----------  -------------  ---------------  ----------  ----------------------
CAP-001     -              R1 Named                     CAP-001 names no ABB in realised_by_abbs (+1 more)
CAP-002     -              R2 Bounded                   no pattern realises CAP-002: add realises: [CAP-002] to a logical pattern
CAP-003     -              R3 Decided                   no SBB realises ABB-002 (+1 more)
...
CAP-006     -              R6 In service                top of the ladder
...
```

Read its documents side by side with the report to see which front matter earns each stage.
[Configuration](../guidance/getting-started/configuration.md#front-matter-read-by-the-stage-flow) lists the fields.

## The quick start

The [quick start](../guidance/getting-started/quick-start.md) builds a small example of its own: a capability
`CAP-100 Order Notifications` with one flow, taken from R1 to R2 by adding an ABB.
