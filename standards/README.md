# Architecture Continuum Standards

This directory contains the canonical standards for all architectural layers in the framework. All AI agents and architects MUST follow these standards when creating or modifying artefacts.

## Directory Structure

| Folder | Layer | Purpose |
| :--- | :--- | :--- |
| `strategy/` | **Strategy & Operational** | Outcomes and Use Cases. |
| `platforms/` | **Ownership** | The enterprise, its bands and organisation units, and platform definitions and ownership. |
| `capabilities/` | **Business** | Capability definitions and mapping. |
| `contexts/` | **Solution** | Bounded Context boundaries and model ownership. |
| `building-blocks/` | **Logical & Physical** | ABBs and SBBs. |
| `runtime/` | **Runtime** | Services and execution units. |
| `ontology/` | **Model** | The modernisation ontology (entities, schema, CLI tooling). |
| `agent-native/` | **Operating model** | How the framework operates when most engineers/architects are AI agents (builds on every layer above). |
| `visual-design/` | **Visual** | Colour palette, typography, and diagram styling. |
| `assessment/` | Assessment | The draft architecture assessment and triage standards, the lenses and their schemas, and worked examples. |
| `exemplars/` | Exemplars | Worked pages (an ABB, an SBB, an architecture pattern and a reference architecture) and solution diagrams that show the standards applied in full. |
| `schemas/` | Front matter | The JSON Schemas for every kind's front matter, by version. |
| `workspace/` | Workspace | The `.aaa-config.yaml` template a workspace copies to its root. |

## Key Standards

- **[Platform Standard](./platforms/platform-standard.md)**: The unit of ownership, which sits in one band, has its own layers and contains one or more bounded contexts.
- **[Product Operating Model Standard](./platforms/standard-product-operating-model.md)**: A product's roles in ten areas, assigned to teams, with one accountable lead, so that the product operates as an independent and coherent unit.
- **[Traceability & Hierarchy Standard](./standard-traceability.md)**: The "Golden Thread" linking all levels, from the enterprise and its bands down.
- **[Building Block Calibration Standard](./building-blocks/standard-building-block-calibration.md)**: The grain of an ABB and an SBB, calibrated against the C4 model. A building block is one container: never a component or code, never a whole system.
- **[Definition Ladder Standard](./capabilities/standard-definition-ladder.md)**: How far a capability has been defined, as a stage from R0 to R6 that is checked against the artefacts that exist.
- **[Frontmatter Standard](./standard-frontmatter.md)**: The universal artefact envelope (machine-validatable via [`schemas/v1.1.0/`](./schemas/v1.1.0/)).
- **[Agent-Native Architecture](./agent-native/README.md)**: The operating model for an AI-majority workforce — principles, the author→verify→reconcile loop, the provenance envelope, executable contracts, and continuous reconciliation.
- **[Visual Design Standard](./visual-design/visual-design-standard.md)**: The core UI/UX rules for diagrams and docs.

## Enforcement

Agents use the `triggers:` section in the YAML front matter of each standard to determine which rules to apply to a specific task.
