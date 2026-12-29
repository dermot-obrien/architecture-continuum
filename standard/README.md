# The Architecture Continuum standard

The definition of every element, how each may relate to the others, and the rules for writing it. An agent or an architect follows these when creating or changing an artefact. The [skills](../guidance/skills/README.md) carry a copy of what they read; the [guidance](../guidance/README.md) says how to use it; the [examples](../examples/README.md) show it in use.

## Scope

The continuum covers architecture only: how an architecture is expressed, and how it is checked and assessed. It describes a state of the architecture, whether current, transitional or target. It is one of three frameworks that work together:

| Framework | Covers |
|---|---|
| Architecture Continuum | The target of the work: the architecture itself, element by element |
| [Delivery Planning](https://github.com/dermot-obrien/delivery-planning) | The delivery that moves an architecture from its current state, through its transitional states, to its target: epics, capability increments, capacity and teams |
| [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work) | The work itself: initiatives, work items, activities, tasks and their deliverables |

Delivery Planning and AI-Assisted Work each act on a target, and finished work is a change to that target. Here the target is an architecture expressed in the continuum.

## Definitions

| Page | Holds |
|---|---|
| [Elements](elements/README.md) | One page per element: its definition, source, where we differ, nearest ArchiMate element, fields and relationships. It is the authority when a standard, a schema and a skill disagree |
| [The continuum](continuum.md) | Every element in one picture, in order, with those definitions and every relationship in one table |
| [The structuring ontology](structuring-ontology.md) | The concepts that place an element in a business, with cardinalities |
| [The schema on the continuum](schema.md) | The front matter schemas as one picture, with every relationship field |
| [Mappings to mainstream standards](mappings/README.md) | The same elements in the words of TOGAF, ArchiMate, C4 and others |
| [Standards index](standards-index.md) | What an agent loads, and in which order |

## Directory Structure

| Folder | Layer | Purpose |
| :--- | :--- | :--- |
| `elements/` | **Definitions** | One page per element, the source of its definition everywhere else. |
| `strategy/` | **Strategy & Operational** | Outcomes and Use Cases. |
| `platforms/` | **Ownership** | The enterprise, its bands and organisation units, and platform definitions and ownership. |
| `capabilities/` | **Business** | Capability definitions and mapping. |
| `contexts/` | **Solution** | Bounded Context boundaries and model ownership. |
| `building-blocks/` | **Logical & Physical** | ABBs and SBBs. |
| `runtime/` | **Runtime** | Services and execution units. |
| `ontology/` | **Model** | The architecture ontology module, and the older modernisation ontology it still draws on. |
| `mappings/` | **Mappings** | Each element in the words of the mainstream standards. |
| `agent-native/` | **Operating model** | How the framework operates when most engineers/architects are AI agents (builds on every layer above). |
| `visual-design/` | **Visual** | Colour palette, typography, and diagram styling. |
| `assessment/` | Assessment | The draft architecture assessment and triage standards, the lenses and their schemas, and a page per criterion. |
| `schemas/` | Front matter | The JSON Schemas for every kind's front matter, by version. |
| `workspace/` | Workspace | The `.aaa-config.yaml` template a workspace copies to its root. |

## Key Standards

- **[Platform Standard](./platforms/platform-standard.md)**: The unit of ownership, which sits in one band, has its own layers and holds building blocks.
- **[Product Operating Model Standard](./platforms/standard-product-operating-model.md)**: A product's roles in ten areas, assigned to teams, with one accountable lead, so that the product operates as an independent and coherent unit.
- **[Traceability & Hierarchy Standard](./standard-traceability.md)**: The "Golden Thread" linking all levels, from the enterprise and its bands down.
- **[Building Block Calibration Standard](./building-blocks/standard-building-block-calibration.md)**: The grain of an ABB and an SBB, calibrated against the C4 model. A building block is one container: never a component or code, never a whole system.
- **[Definition Ladder Standard](./capabilities/standard-definition-ladder.md)**: How far a capability has been defined, as a stage from R0 to R6 that is checked against the artefacts that exist.
- **[Frontmatter Standard](./standard-frontmatter.md)**: The universal artefact envelope (machine-validatable via [`schemas/v1.1.0/`](./schemas/v1.1.0/)).
- **[Agent-Native Architecture](./agent-native/README.md)**: The operating model for an AI-majority workforce: principles, the author→verify→reconcile loop, the provenance envelope, executable contracts, and continuous reconciliation.
- **[Visual Design Standard](./visual-design/visual-design-standard.md)**: The core UI/UX rules for diagrams and docs.

## Enforcement

Agents use the `triggers:` section in the YAML front matter of each standard to determine which rules to apply to a specific task.
