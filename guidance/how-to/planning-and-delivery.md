# Planning and delivering an architecture

The continuum describes an architecture: what is there now, where it is going and what differs. It does not say who does the work, when, or how much of it fits in a quarter. This page is for whoever plans or runs that work, with any tool. It says what the continuum offers a plan, and what finished work leaves behind.

The dependency runs one way. A plan names elements, states and changes here. No page here names a plan, a period or a piece of work, so a plan can move without the architecture changing, and a repository can use the continuum with no planning tool at all.

[Delivery Planning](https://github.com/dermot-obrien/delivery-planning) is one planning tool built on the continuum. It keeps its own guide to the fields it uses, [Planning with Architecture Continuum](https://github.com/dermot-obrien/delivery-planning/blob/main/docs/architecture-continuum.md).

## What a plan can read

| A plan needs | The continuum holds | Named by |
|---|---|---|
| What has to change | The changes in each [architecture state](../../standard/states/standard-architecture-state.md) after the current one | `AST-NNN-C<n>` |
| What must come first | `after` on a change | The changes it lists |
| Where it is heading | The target state, and the transitional states on the way | `AST-NNN` |
| What a change touches | The element a change names, at any level | `PRD-NNN`, `CAP-NNN`, `ABB-NNN` and the rest |
| How far a capability has got | Its stage on the [definition ladder](../../standard/capabilities/standard-definition-ladder.md), derived from the artefacts that exist | `R0` to `R6` |
| Why it matters | The outcome's measures | `OC-NNN-M<n>` |
| Who owns it | A capability's `team`, a deployable unit's `operated_by`, a product's `team` | The team's name or identifier |
| Which platforms are touched, and in what order they stack | The platform of each building block, and that platform's `band` and `order` | `PL-NNN`, `BD-NNN` |

`/architecture stage --json` prints each capability's stage, per flow, with the artefact that blocks the next one. A piece of work starts from the stage derived now and commits to a later one; at its end the stage is derived again, never asserted. The stages are also a CSV, `standard/capabilities/definition-ladder.csv`, with the columns `stage,name,description`.

## What finished work leaves behind

Work that changes architecture changes a page here, in the same pull request as the code or before it.

| The work | What it leaves | Flow |
|---|---|---|
| Makes an architecturally significant choice | A decision record (`DR-NNN`), resolving a consideration (`CN-NNN`) where one was open | Recorded with the decision |
| Adds or changes something the business must be able to do | A capability (`CAP-NNN`) | `/architecture capability` |
| Adds or changes a technology-neutral responsibility | An architecture building block (`ABB-NNN`) | `/architecture abb` |
| Realises one with named technology | A solution building block (`SBB-NNN`) | `/architecture sbb` |
| Changes what runs | A service, and its nodes and stores | `/architecture service` |
| Reaches a transitional or target state | That state's `position` becomes `baseline`, and its elements' `lifecycle_state` with it | `/architecture state` |
| Knowingly takes on a shortfall | Technical debt (`TD-NNN`), a consequence of a decision record | Recorded with the decision |

Most work touches none of these. A fix that keeps to the pages as they stand changes nothing here.

## Which stage a deliverable can evidence

A plan that names its deliverables can read the stage each one supports from the kind of artefact it produces.

| Artefact produced | Stage it can evidence |
|---|---|
| Capability (`CAP-NNN`) | R1 Named |
| Architecture building block (`ABB-NNN`), consideration (`CN-NNN`) | R2 Bounded |
| Decision record (`DR-NNN`), architecture pattern (`AP-NNN`) | R3 Decided |
| Solution building block (`SBB-NNN`), reference architecture (`RA-NNN`) and its cost model | R4 Buildable |
| An `evidence` reference on the reference architecture | R5 Proven |
| A `runbook` reference, and the capability `active` | R6 In service |

R5 and R6 come back from implementation, so their deliverables are links, not documents architecture writes.

## Two canvases read from the pages

A use case lean canvas and a capability area canvas can be generated from the continuum's own pages. Neither needs anything stored for it.

| Canvas | Reads |
|---|---|
| Use case, one per use case | Its id and name; the capabilities in `requires_capabilities`; the building blocks its realising pattern's steps need, `steps[].needs` |
| Capability area, one per area | Its id and name; the capability groups in it; the capabilities in those groups; the architecture building block that realises each capability |

A planning tool can add what it knows about a period to either one.
