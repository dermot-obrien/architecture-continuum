---
kind: pattern
title: "Components in use"
sidebar_label: "RA-001 Components in use"
description: "The solution building blocks that exist. Every box is an SBB. Control evidence is assessed here."
pattern_type: reference-architecture
pattern_scope: domain
assessment: WI-002
status: Draft
version: "0.2"
last_modified: 2026-12-13
author: "Dermot O'Brien"
provenance:
  origin: ai-generated
  review_state: ai-raw
model:
  diagram: components.drawio
---

# RA-001 Components in use

<!-- deck:cover subtitle="Only the solution building blocks that exist" -->

<!-- deck:slide label="Summary" -->

## Summary

RA-001 Components in use is the reference architecture of the solution building blocks that exist. Every box is a product: the git activity lease, the GitHub pull request, the work skill record and the assurance registers. It does not implement AP-001 Dispatch, because the engine, the broker, the worker, the integrator, the registry and credential vending have no solution building block yet. An assessment of control evidence reads this pattern and the solution building block pages it contains; the evidence column of Controls and Guardrails is that evidence.

- Only one connection exists, and that absence is part of the evidence.
- The git lease and the work-item claim are separate lockers (R-05).

<!-- deck:slide label="Composition" -->

## Composition

The solution building blocks of this pattern and the connections between them. Each line attaches to the integration point it uses at each end, numbered as on the building block's own page: a filled square is an integration point the block offers, an open one an integration point it needs. Runtime blocks and shared controls are coloured apart; a dashed box is an architecture building block with no solution building block chosen for it here.

![RA-001 components](./components.svg)

<!-- deck:skip -->
The draw.io source is [components.drawio](./components.drawio). It is generated from the tables below by the model skill, with the risks, controls and scenarios on their own layers.
<!-- /deck:skip -->

<!-- deck:slide label="Building blocks" -->

## Building Blocks

| Building Block | Kind | Group | Role in this reference architecture | Realises | Source |
|---|---|---|---|---|---|
| SBB-001 Git activity lease | physical | Runtime | The activity lease held as a git ref | ABB-002 Activity lease | loose |
| SBB-002 GitHub pull request | physical | Runtime | The change vehicle | ABB-005 Integrator | loose |
| SBB-003 Work skill record | physical | Runtime | The work item files | ABB-009 Work record | loose |
| SBB-004 Assurance registers | physical | Shared control | The assessment YAML and its renderer | ABB-008 Assurance catalog | loose |

<!-- deck:slide label="Connections" -->

## Connections

SBB-001 and SBB-004 have no connector. The git lease does not read the work item, and the assurance registers do not call either of the others. That absence is part of the evidence.

Each connection is a consumer using an integration point its provider offers. The integration point columns name the point at each end by the id on that building block's page.

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind | Protocol | Payload | Sync | Errors and retry | NFRs |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IF-01 | SBB-003 Work skill record | P06 | SBB-002 GitHub pull request | P01 | A pull request URL written into the work item |  | files in git | url | Sync | Nothing writes it unless a person or a worker does | not ordered |

## Scenarios

Step through them in the [animated scenario walkthrough](./scenarios.html): each step is numbered on the acting box, the arrow is drawn to its target and the rest of the diagram dims. It opens from disk; arrow keys step and space plays.

<!-- deck:html src="./scenarios.html" title="Scenario walkthrough" header="true" -->

### S1 A pull request URL is written onto the work item

Start: SBB-002 GitHub pull request

Finish: SBB-003 Work skill record

| Step | Actor | Target | Action | Connection |
|---:|---|---|---|---|
| 1 | SBB-002 GitHub pull request | SBB-003 Work skill record | record the pull request URL on the work item | IF-01 |

<!-- deck:image src="./components-risks.svg" title="Risks: where they arise" header="true" list="Risks" -->

<!-- deck:slide label="Risks" -->

## Risks

Each risk is stated as it is expected in this pattern. Source names the risk register entry; Arises at names the building blocks whose pages list it; Controls names the controls below whose Mitigates cell names it.

<!-- deck:skip -->
![Risks: where they arise](./components-risks.svg)
<!-- /deck:skip -->

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | The git lease and the work-item claim are separate, so a lease can be mistaken for exclusive access to the repository | SBB-001 | R-05 | C-08 |
| LR-02 | A dead worker's git lease stays until a person edits it | SBB-001 | R-09 | C-11 |
| LR-03 | Landings are not combination-tested, because the only change vehicle here is the pull request | SBB-002 | R-01 | C-01, C-02 |

<!-- deck:image src="./components-controls.svg" title="Controls: where they are enforced" header="true" list="Controls and Guardrails" -->

<!-- deck:slide label="Controls and Guardrails" -->

## Controls and Guardrails

<!-- deck:skip -->
![Controls: where they are enforced](./components-controls.svg)
<!-- /deck:skip -->

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-08 | One activity locker, separate from landing. One mechanism excludes a second claimant of an activity. That mechanism is not described or used as a lock on the target repository. | SBB-001 | LR-01 | SBB-001 and SBB-003 both exist, and nothing in this pattern makes them one locker |
| C-11 | Expired lease is released. On the configured lease backend, reap_expired releases a lease whose heartbeat has passed its TTL, so another worker can claim the activity. | SBB-001 | LR-02 | SBB-001 lists expired git leases and does not release them |
| C-01 | Combination test before the default branch moves. Each candidate is tested with the target plus everything already accepted to land ahead of it. A failing combination is removed and the tail is rebuilt. | SBB-002 | LR-03 | No block here tests a candidate together with the changes already accepted ahead of it |
| C-02 | One enqueue principal per target repository. One integrator per target repository is the only principal allowed to place a pull request on that repository's merge queue, in the recorded order. | SBB-002 | LR-03 | SBB-002 can be opened without an integrator. No solution building block enqueues landings |

Enforcement point names the building blocks whose pages carry the control. Mitigates follows the control-to-risk register, restricted to the risks this page lists. Evidence is what the assessment found in the products.

## Additional Information

### Context

An assessment of control evidence reads this pattern and the solution building block pages it contains. The design patterns name the controls. They are not assessed.

#### Not yet implemented

These architecture building blocks stay on the design patterns until a product is chosen. They are not boxes here.

| Architecture building block | Why it is absent |
|---|---|
| ABB-001 Dispatch engine | No product runs the worker and broker loops |
| ABB-003 Context broker | No product admits a context |
| ABB-004 Worker | No product executes one leased activity |
| ABB-005 Integrator | No product enqueues landings in order |
| ABB-006 Context registry | No product holds the bound list of repositories |
| ABB-007 Credential vending | No product mints a short-lived credential |

## References

- [SBB-001 Git activity lease](../../sbb/SBB-001/index.md)
- SBB-002 GitHub pull request
- SBB-003 Work skill record
- SBB-004 Assurance registers
- WI-002 assessment
- Risk, control and control-to-risk registers: `docs/architecture/registers/`.

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1 | 2026-12-12 | First draft. |
| 0.2 | 2026-12-13 | Conformed to the pattern exemplar (RA-014 AI Agent Access to Enterprise APIs): Summary with points of note, Composition, building blocks with kind and group, connections attached to the building blocks' integration points, local risks with where they arise and their controls, controls with enforcement points and the risks they mitigate, and a diagram with risks, controls and scenario layers and an animated walkthrough generated by the model skill. |
