# AAW Work Seam: decisions, interventions and planning

This document defines how Architecture Continuum (formerly AI-Assisted Architecture, AAA) meets the work that changes architecture: the [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work) (AAW) work-classification standard (`docs/concepts/work-classification.md`), which classifies and runs the work, and [Delivery Planning](https://github.com/dermot-obrien/delivery-planning), whose `quarter-planning` and `stage-grid` skills plan a period of it. This bundle depends on Delivery Planning, which depends on AAW, and reaches AAW only through Delivery Planning; neither names anything of the continuum ([the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md)). This document covers the decision and intervention seams and the vocabulary; how the continuum reads Delivery Planning's lanes, stages, platforms, increments and teams is in [the Delivery Planning seam](delivery-planning-seam.md). The abbreviation AAA is kept below only where an identifier or another bundle still uses it.

## The seam in one line

> Architecturally significant work surfaces on the continuum as artefacts. A decision becomes a decision record; a cross-cutting intervention creates or revises a capability, an ABB or an SBB.

AAW classifies every unit of work (chore · change · intervention · inquiry). Most never
touch architecture. The two that do:

- a **decision** deliverable (produced by any class of work, or by an AAR inquiry), and
- an **intervention** whose blast radius is *cross-cutting* and touches the architecture.

## Decisions → Decision Records (ADRs)

Any AAW work that makes an architecturally significant choice produces a **decision**
deliverable. That decision seams to the continuum as a **Decision Record (`DR-NNN`)**, the
first-class metamodel element for architectural decisions (MADR body and Y-statement
front matter, with `change_type` and `affects_artefacts` relations). Where it settles an open
question, the question is a consideration (`CN-NNN`) and the record is its `resolved_by`.

```
AAW work (any class) → decision deliverable → Decision Record (DR-NNN)
```

The work item records *what was done*; the Decision Record records *what was decided and
why*, and links to the artefacts it affects.

## Cross-cutting interventions → Capability / ABB / SBB

An AAW **intervention** (known and cross-cutting) that changes shared architecture maps onto
the continuum's artefacts, created or revised with the flows of the `architecture` skill. The
`create-*` agents those flows replaced still answer to their old names:

| The intervention changes | Continuum artefact | Flow |
|---------------------------|--------------|-------|
| a business or operational capability | **Capability** (`CAP-NNN`) | `/architecture capability` |
| a technology-neutral responsibility | **Architecture Building Block** (`ABB-NNN`) | `/architecture abb` |
| a concrete technology realisation | **Solution Building Block** (`SBB-NNN`) | `/architecture sbb` |
| a bounded context, platform or service | Context, platform or service | `/architecture context`, `/architecture platform`, `/architecture service` |
| how blocks work together | Architecture pattern (`AP-NNN`) or reference architecture (`RA-NNN`) | The `pattern` skill in architecture-pattern |
| a baseline → target migration | the artefacts' `lifecycle_state` (`baseline`, `target`), moved by **Decision Records** (`DR-NNN`) | The flow for the artefact |
| a shortfall knowingly taken on | **Technical debt** (`TD-NNN`), a consequence of a Decision Record | (recorded with the decision) |

A `chore` or `change` rarely reaches here, because by definition it is not cross-cutting. When
one unexpectedly is, AAW's promotion rule applies: the work is re-triaged up to an
intervention, and the architecture artefacts above come into play.

## Direction of flow

- **AAW to the continuum**: a delivery item that is architecturally significant emits a decision record,
  revises building blocks, or both.
- **The continuum to AAW, through Delivery Planning**: an architecture initiative (for example "introduce capability X") is planned in Delivery Planning, as capability increments carried by epics, and Delivery Planning passes it to AAW, where it runs as an intervention through AAW's work lifecycle with the `architecture` work type and its deliverables. The continuum names nothing in AAW directly.
- **Delivery Planning to the continuum**: a quarter's epics are framed as movements up the definition ladder
  this bundle ships, and read their starting and reached stages from `/architecture stage`
  (below).
- **AAR to the continuum**: a validated research finding (see the inquiry seam in AI-Assisted Research,
  `skills/research/references/inquiry-seam.md`) lands as a decision record here before AAW
  delivers it. `/research sync` records the finding and proposes the re-triage; when the
  finding settles an architectural choice, the record cites the hypothesis node and its work item.

## Planning, deliverables and definition stages

Planning is the third seam. Delivery Planning's `quarter-planning` skill plans work a period at a time, reading epics from AAW work items; the continuum says what that work has made true. The unit that joins them is a definition stage, a stage on the
[definition ladder](capabilities/standard-definition-ladder.md): a piece of architecture work
is framed as moving one capability area's flows from one definition stage to another, and a
planning period opens with the grid of where each area starts and where it is committed to
finish (`stage-grid` draws that grid). A definition stage says how far a capability has been defined and built towards
service; it is not a stage of the delivery lifecycle, which AAW owns. The stages were called
rungs before; the `rung` column and keys are still read.

### Deliverable types map to artefact kinds, and so to definition stages

Each deliverable type in a workspace's deliverable register names the continuum artefact kind it
produces. The artefact kind decides the definition stage the deliverable evidences, so a named product
says which stage it moves toward. A typical mapping:

| Deliverable type | Continuum artefact kind | Definition stage it evidences |
|------------------|-------------------|-------------------|
| Capability definition | Capability (`CAP-NNN`) | R1 Named |
| Building block specification | ABB (`ABB-NNN`) | R2 Bounded |
| Open question | Consideration (`CN-NNN`) | R2 Bounded |
| Decision | Decision Record (`DR-NNN`) | R3 Decided |
| Logical pattern | Pattern, every box an ABB | R3 Decided |
| Product mapping | SBB (`SBB-NNN`) | R4 Buildable |
| Cost model | A `cost-model` reference on the physical pattern | R4 Buildable |
| Physical pattern | Pattern, every box an SBB | R4 Buildable |
| Evaluation received | An `evidence` reference on the physical pattern | R5 Proven |
| Runbook received | A `runbook` reference, and the capability `active` | R6 In service |

The register records the definition stage in its own `stage` column, using the stage identifiers of the
workspace's ladder. The names of the deliverable types belong to the workspace; the artefact
kinds and stages are the continuum's. R5 and R6 are received from implementation, so their deliverables
are links, not documents architecture writes.

### The ladder Delivery Planning reads

`quarter-planning` in Delivery Planning reads a ladder as a CSV with the columns `stage,name,description`, bound as `ladder` under `[suite.quarter-planning]`. The continuum
ships one at `standard/capabilities/definition-ladder.csv`. A workspace that adopts the continuum's
ladder binds that file, or its own governed copy of it, as the planning skill's ladder, so
both bundles name the same stages. `stage-grid` can take its columns from the same file.

### Derived definition stages feed the framing

`/architecture stage` derives each capability's definition stage, per flow, from the artefacts that exist, and names
the artefact that blocks the next stage. Its `--json` output is what planning consumes:

- **Starting stage.** An epic's "from" stage is the derived stage at the start of the period, not
  a claim. A framing whose "from" is above the derived stage is claiming evidence that does not
  exist yet.
- **Products.** The blocker `/architecture stage` names is the first product the epic needs. Each target
  stage should have at least one named product whose deliverable type evidences it.
- **Close.** At the end of the period the stage reached is read again from `/architecture stage`, not
  asserted, and any unfinished movement carries into the next period's grid as its start.

Criteria follow the same rule. An outcome measure has an identifier of the form `OC-NNN-M<n>`
(see the [Strategy Standard](strategy/standard-strategy.md)), and planning cites those
identifiers as `advances_criterion_ids` to say which measures a piece of work moves.

## Fields the neighbours record

These fields are optional. A page that omits them stays valid. The continuum does not copy them onto its own artefacts, except `delivers` on a building block, which names the increments that move that block.

AI-Assisted Work, work skill 3.12.4, as Delivery Planning passes it on:

- An initiative may carry `vision` and `priority`. The vision and its priority live on the initiative. They are not a continuum artefact above the outcome.
- A key result may carry `measure_ref`, an outcome measure identifier `OC-NNN-M<n>`. Planning cites the same identifiers as `advances_criterion_ids`.
- A deliverable may carry `element_ref`, the building block, service or context that deliverable changes.
- The epic and activity fields that name architecture elements (`platform`, `context_ids`, `capability`, `architecture_building_block` and the rest) are deprecated in AAW's work schema since work-ontology 1.4.0. This bundle's ontology module holds them under the same names; see [the Delivery Planning seam](delivery-planning-seam.md#what-the-continuum-types).

Delivery Planning, delivery ontology 1.7.1 (the copy vendored in `scripts/vendor/`):

- A capability increment may carry `element_ids`, the other elements it changes, and `initiative_ids`, the initiatives that carry it. The continuum reads the elements as building blocks, deployable units and contexts beyond its lane's primary architecture building block. The knowledge graph reads a period's plateaus, and `deliveredBy` and `inPlateau`, from the increment when the graph is built. Those readings are not stored on the architecture side. The draw.io overlay is one layer per period, specified in Delivery Planning's roadmap overlay reference. This repository does not generate that layer.
- A team, with its Team Topologies type, is Delivery Planning's. A capability's `team` and a deployable unit's `operated_by` name it.

On a continuum building block, `delivers` and the Delivery table name the capability increments that move the block. Where the block has none, the table says none yet.

## Vocabulary alignment (no drift)

| Concept | AAW and Delivery Planning | Architecture Continuum |
|---------|-----|-----|
| an architectural choice | a `decision` deliverable | Decision Record (`DR-NNN`) |
| cross-cutting change | class `intervention` | Capability / ABB / SBB revision |
| architecture project | work item with `work_type: architecture` | the work that produces continuum artefacts |
| baseline vs target | release / version | `lifecycle_state` on each artefact |
| progress of architecture work | an epic's movement between definition stages, per flow | a definition stage, derived by `/architecture stage` |
| what a product evidences | deliverable type and its `stage` | artefact kind |
| a criterion work advances | `advances_criterion_ids` | an outcome measure id (`OC-NNN-M<n>`) |
| a business vision and its priority | initiative vision and priority | not a continuum artefact |
| a key result's measure | `measure_ref` | an outcome measure id (`OC-NNN-M<n>`) |
| the element a deliverable changes | deliverable `element_ref` | a building block, service or context id |
| the elements an increment changes | capability increment `element_ids` | the same ids, beyond the lane's primary architecture building block |
| which increments move a block | | building block `delivers`, and its Delivery table |
| who owns a capability's people, process and policy, and runs a deployable unit | Delivery Planning's team | capability `team`, service `operated_by` |

The continuum owns the architecture metamodel and artefacts; AAW owns the class definitions and the
delivery lifecycle; Delivery Planning owns the period's budget, epics, framing and teams. The seam is `decision → DR`, `cross-cutting intervention → building
blocks`, and `deliverable type → artefact kind → definition stage`.

See AAW's `docs/concepts/work-classification.md` for the full taxonomy, Delivery Planning's
`docs/references/framing.md` for how an epic is framed against a ladder, and this bundle's
[front matter standard](standard-frontmatter.md) for the artefact definitions (the draft `standard-metamodel.md` will supersede it when accepted).
