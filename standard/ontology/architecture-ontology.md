# Architecture ontology

`architecture.schema.json` holds the types another tool needs to refer to an architecture, identified as `pkg:generic/dermot-obrien/architecture-continuum/architecture-ontology@4.0.0`. It extends no other ontology and refers to nothing outside this repository. A planning or work ontology that refers to an architecture extends this one.

The elements themselves are pages, checked by [the front matter schemas](../standard-frontmatter.md). This ontology does not repeat them. It holds:

- The identifier types, one per kind, that another ontology uses to name an element here: `StateId` and `ChangeId` among them.
- `ArchitectureState` and `ArchitectureChange`, the states an architecture passes through and what differs between them, as the [Architecture State Standard](../states/standard-architecture-state.md) sets out.
- `DefinitionStage`, the ladder's `R0` to `R6`.
- `Team`, with its Team Topologies type, and the derived `TeamDependency`.
- `Role` and `RoleAssignment`, from the [Product Operating Model Standard](../platforms/standard-product-operating-model.md).

`scripts/test-architecture-ontology.mjs` checks it against cases it must accept and cases it must refuse.

## What version 4.0.0 removed

Two things went, so that each element has one definition.

The four profiles that typed another framework's work: `ArchitectureWork`, `ArchitectureActivity`, `ArchitectureDeliverable` and `ArchitectureIncrement`. A plan or a work item that names architecture elements is that framework's type, and holds the link itself.

The modernisation ontology, a second and older model of the same architecture kept as YAML or JSON, with its scripts and the types this module took from it. Its last release is the one before 4.0.0, and data written to it stays valid against that release. To move the data to the continuum:

| Modernisation ontology | On the continuum |
|---|---|
| Platform, Capability, UseCase | The [platform](../elements/platform.md), [capability](../elements/capability.md) and [use case](../elements/use-case.md) pages |
| Component | An [architecture building block](../elements/abb.md), a [solution building block](../elements/sbb.md) or a [service](../elements/service.md), as its `building_block_type` and `component_type` say |
| Interface, Integration | Ports on the building block or product, and a row in the register of contracts |
| Change, Transition, and a Milestone's target | An [architecture state](../elements/architecture-state.md) and its changes |
| Driver, Theme | The rationale of the [outcome](../elements/outcome.md) they led to |
| Decision | A [decision record](../elements/decision-record.md) |
| Pattern | An [architecture pattern](../elements/architecture-pattern.md) |
| Standard of type `platform_guardrail`, Risk, Control | A row in the [register of risks and controls](../standard-risk-control.md) |
| QualityAttribute | The quality attributes of the building block |
| Viewpoint, View | A view page |
| Initiative, Programme, Commitment, Slip and the other records of delivery | Outside the continuum. [Delivery Planning](https://github.com/dermot-obrien/delivery-planning) covers delivery |
