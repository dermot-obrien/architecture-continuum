# Architecture ontology module

`architecture.schema.json` holds the architecture elements as data types, identified as `pkg:generic/dermot-obrien/architecture-continuum/architecture-ontology@4.0.0`. It extends no other ontology. A planning or work ontology that refers to an architecture extends this one.

It holds:

- The identifier types, one per kind, that another ontology uses to name an element here: `StateId` and `ChangeId` among them.
- `ArchitectureState` and `ArchitectureChange`, the states an architecture passes through and what differs between them, as the [Architecture State Standard](../states/standard-architecture-state.md) sets out.
- `DefinitionStage`, the ladder's `R0` to `R6`.
- `Team`, with its Team Topologies type, and the derived `TeamDependency`.
- `Role` and `RoleAssignment`, from the [Product Operating Model Standard](../platforms/standard-product-operating-model.md).
- The architecture concepts of the base ontology, `standard/ontology/ontology-schema.json`,
  each by `$ref`: Platform, Capability, Component, Interface, Integration, Change, Driver,
  Theme, Transition, UseCase, Decision, Pattern, Standard, QualityAttribute, Risk, Control,
  Viewpoint, View and the reference and dependency domains. One definition, two names.

It is additive. The base ontology is unchanged, and a repository validating against it validates exactly as before.

Version 4.0.0 removed the four profiles that typed another framework's work: `ArchitectureWork`, `ArchitectureActivity`, `ArchitectureDeliverable` and `ArchitectureIncrement`. A plan or a work item that names architecture elements is that framework's type, and holds the link itself.

`scripts/test-architecture-ontology.mjs` checks the module against the base ontology's worked
example and against cases it must refuse.
