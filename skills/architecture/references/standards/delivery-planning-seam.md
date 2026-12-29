# Delivery Planning seam: how the continuum builds on Delivery Planning

This bundle depends on [Delivery Planning](https://github.com/dermot-obrien/delivery-planning), and Delivery Planning depends on [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work). Each depends only on the one directly below it, as [the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md) sets out, so this bundle reaches AAW's work items, activities and initiatives only through Delivery Planning, and the binding between the two bundles is this one's to keep. Delivery Planning names nothing of the continuum: a lane, a stage, a platform and an element are referred to there by id in the workspace's own form, and this standard says how the continuum reads them. The decision and intervention seams with AAW's work classes are in [the AAW work seam](aaw-work-seam.md).

## What the continuum types

The ontology module, `standard/ontology/architecture.schema.json`, extends the delivery ontology. It types what Delivery Planning leaves neutral, and holds every link from a work or delivery element to an architecture element:

| Delivery Planning holds | The continuum reads it as | Where |
|---|---|---|
| A capability increment's `lane` | A capability or capability area (`CAP-NNN`, or the area's name) | `ArchitectureIncrement` |
| A stage | A stage of the definition ladder, `R0` to `R6` | `DefinitionStage` |
| A `platform` on an epic or an increment | A platform, `PL-NNN` | `ArchitectureWork`, `ArchitectureIncrement` |
| An increment's `element_ids` | Building blocks, deployable units and contexts | `ArchitectureIncrement` |
| An epic's `context_ids`, `changes_published_language`, `evidence_control_ids` | Bounded contexts, a published-language change and controls | `ArchitectureWork` |
| An activity's `capability`, `architecture_building_block`, `solution_building_block`, `deployable_unit_ids`, `enforcement_control_ids`, `control_ids` | What the activity changes | `ArchitectureActivity` |
| A `Team` | The team that owns a capability's people, process and policy (`team` on the capability) and operates a deployable unit (`operated_by` on the service) | front matter schemas |

The epic and activity fields keep the names AAW's work schema gave them before work-ontology 1.4.0 deprecated them there, so no work item changes when a workspace composes this profile.

## Bind the continuum's ladder

This bundle ships its ladder as `standard/capabilities/definition-ladder.csv`, with the columns `stage, name, description` that `quarter-planning` reads, from `R0` Unrecognised to `R6` In service. Bind that file, or the workspace's governed copy of it, as `ladder`:

```toml
[suite.quarter-planning]
ladder = "../architecture/standards/capabilities/definition-ladder.csv"
```

`stage-grid` can take its columns from the same file. The continuum's ladder carries no `band` or `moved_by`, so set them in the grid's `stages`, which overrides fields of the stage with the same `id`. The ladder's descriptions give the split: architecture moves a capability to `R4` Buildable, and `R5` Proven and `R6` In service are received from implementation.

## Frame each epic from the derived stage

- `lane` is the capability, or the capability area, the epic advances.
- Each entry in `flows` is one of the capability's declared flows. Take `stage_from` from the continuum's derived stage, `python <skills>/architecture/bin/stage.py --json` (the `/architecture stage` flow), not from the stage the capability document records, because a recorded stage can claim more than the evidence.
- `stage_to` is the stage the epic commits to. Section 8 fails one the ladder does not name, or one below `stage_from`.
- At close, `stage_reached` is the derived stage then. A stage the tool did not derive is a claim, not a result.

## Cite outcome measures as criteria

The continuum states each outcome's measures with ids of the form `OC-NNN-Mn`. Put the measures an epic advances in its `advances_criterion_ids`, so a plan line can be read back to the outcome it serves. An empty list is reported, not failed.

## Name the artefact kind in the register

Each deliverable type in the register produces one kind of continuum artefact, and the kind says which stage it can evidence. List those stages in the register's `stages` column:

| Deliverable type produces | Stages it can evidence |
|---|---|
| A capability document (`CAP-NNN`) | `R1` |
| ABBs (`ABB-NNN`) and considerations (`CN-NNN`) | `R2` |
| Decision records (`DR-NNN`) and a logical pattern | `R3` |
| SBBs (`SBB-NNN`), a physical pattern and its cost model | `R4` |
| Implementation evidence linked from the pattern | `R5` |
| A runbook and a measure reported against the outcome | `R6` |

The names of the deliverable types stay the workspace's own. With this in place, section 8 warns when a target stage has no product that can evidence it.

## See the building blocks

`knowledge-graph` can draw a class view of only the architecture and solution building blocks and the links between them, which is a quick check that a lane's ABBs are realised before an epic targets `R4`.

## Overlay the capability increment

The capability increment is the construct overlaid on the architecture views. A plateau is what is in service at the end of a period, read from the increments of that period and not stored beside them. Optional `element_ids` on the increment name the building blocks, services and contexts it changes beyond the lane's primary architecture building block. The primary block stays in the catalogue.

The knowledge graph derives `deliveredBy` and `inPlateau` from those increments. The contract a diagram generator reads, one layer per period on the component, platform and capability views, and a roadmap view from the plateaus, is the [roadmap overlay](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/roadmap-overlay.md). Delivery Planning does not generate draw.io.

## Read the platforms a period touches

A period can be read as the platforms its capability increments touch, when an increment or its work item names a platform `PL-NNN`, as the continuum's profile of the increment types it. The knowledge graph writes that reading, and only from data that is present. When no platform is named, the reading is empty. A check warns when one platform's increment depends on a platform ranked higher, against an optional `platformOrder` on the graph map. `platformOrder` is a list from the bottom up, and each entry is either one platform id or an array of platform ids that share a band. A platform may depend on platforms in its own entry or an earlier one. Delivery Planning does not store the order; the continuum supplies one array per band, in band order, each holding that band's platforms in their `order`, and the check is skipped when the order is absent. The check reads the dependencies recorded on increments and work items, which approximate the context map; the continuum's own dependencies flow reads the context map itself. The contract is the [platform roadmap](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/platform-roadmap.md).

## Read an epic's lanes from the use cases it cites

An epic's lanes can be read from the use-case mapping when the work item cites use cases and those use cases name capabilities. Delivery Planning reads a use case's capabilities from the capability fields named in its bindings, and the continuum binds `requires_capabilities`, the field `use-case.schema.json` defines. The mapping is not copied here. When it is absent, the epic's own lane stays as recorded. The contract is [epic lanes](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/epic-lanes.md).

## Canvases generated in the continuum

A use case lean canvas and a capability area canvas are generated from Architecture Continuum's own artefacts. They are not stored in Delivery Planning, which does not generate draw.io. This section says what each canvas reads, so a generator and a reader agree.

Neither canvas reads a value stream. This repository does not define value streams, and the canvases do not require one.

### Use case lean canvas

One canvas per use case. It reads that use case from the continuum:

| Reading | Taken from |
|---|---|
| The use case | its id and name |
| The capabilities it names | `requires_capabilities`, the capability field the continuum binds |
| The building blocks a step needs | `steps[].needs`, each an `ABB-NNN` |

It does not read a second copy of the use-case mapping. The same fields are what an epic's lanes are read from, when a work item cites the use case. See [epic lanes](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/epic-lanes.md).

### Capability area canvas

One canvas per capability area. It reads the area from the continuum:

| Reading | Taken from |
|---|---|
| The area | its id and name |
| The groups in the area | the groups the area names |
| The capabilities | the capabilities in those groups |
| The primary architecture building block | the primary `ABB-NNN` of each capability, from the catalogue |

When a planning period is in view, the canvas also reads that period's delivery readings: the plateau, from [the roadmap overlay](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/roadmap-overlay.md), and the platforms the period touches, from [the platform roadmap](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/references/platform-roadmap.md). Those readings are generated where they are defined. The canvas does not store a second copy of the use-case mapping, the plateau or the platform reading.
