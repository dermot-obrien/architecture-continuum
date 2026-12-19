# Architecture ontology module

`architecture.schema.json` is the architecture layer of the layered ontology, identified as
`pkg:generic/dermot-obrien/architecture-continuum/architecture-ontology@3.0.0`. It builds on
the delivery layer of [Delivery Planning](https://github.com/dermot-obrien/delivery-planning),
and reaches the work layer of [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work)
only through it: each framework depends only on the one directly below it, as
[the structuring ontology](../docs/structuring-ontology.md) sets out. `bundle.json` names this
module and the range of the delivery layer it builds on.

| Layer | Module | Holds |
|---|---|---|
| Work | `work-ontology`, AI-Assisted Work | WorkItem, Activity, Task, Initiative, Deliverable, Stakeholder; names nothing above it |
| Delivery | `delivery-ontology`, delivery-planning | Epics, stories, capability increments, capacity, allocation, teams, products, feature requests; passes the work types on |
| Architecture | this module | Every link from work and delivery elements to architecture elements, and the architecture concepts by name |

It holds:

- `ArchitectureWork`, the delivery layer's WorkItem that changes architecture, with the
  outcome measures it advances (`advances_criterion_ids`) and an epic's `platform`,
  `context_ids`, `changes_published_language` and `evidence_control_ids`; and
  `ArchitectureDeliverable`, the delivery layer's Deliverable that names the `artefact_kind`
  it produces and the `artefact_ids` it produced or revised. This is the seam in
  [aaw-work-seam.md](../standards/aaw-work-seam.md): a decision deliverable becomes a Decision
  Record, and the kind of artefact a deliverable produces decides the stage it evidences.
- `ArchitectureActivity`, the delivery layer's Activity with the `capability`,
  `architecture_building_block`, `solution_building_block`, `deployable_unit_ids`,
  `enforcement_control_ids` and `control_ids` it changes. The work layer defined these
  fields until work-ontology 1.4.0 deprecated them; they keep their names here, so no work
  item changes.
- `ArchitectureIncrement`, the delivery layer's CapabilityIncrement with its lane read as a
  capability, its platform as `PL-NNN` and its elements as artefacts, and `DefinitionStage`,
  the ladder's `R0` to `R6`, typing the delivery layer's Stage.
- `Team`, as the delivery layer defines it, and the derived `TeamDependency`.
- The architecture concepts of the base ontology, `standards/ontology/ontology-schema.json`,
  each by `$ref`: Platform, Capability, Component, Interface, Integration, Change, Driver,
  Theme, Transition, Opportunity, UseCase, Decision, Pattern, Standard, QualityAttribute, Risk, Control,
  Viewpoint, View and the reference and dependency domains. One definition, two names.

It is additive. The base ontology is unchanged, and a repository validating against it
validates exactly as before. Initiative, the programme and delivery types, Stakeholder,
ExternalReference and Notes are not named here, because they belong to the work and
delivery layers; they move there with the base ontology's next major version, which needs
its own migration note.

`scripts/test-architecture-ontology.mjs` checks the module against the base ontology's worked
example and against cases it must refuse.
