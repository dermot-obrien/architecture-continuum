---
kind: pattern
title: "Dispatch"
sidebar_label: "AP-001 Dispatch"
description: "The core blocks of agent-dispatch and the dependencies between them, with no technology chosen."
pattern_type: architecture-pattern
pattern_scope: domain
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

# AP-001 Dispatch

<!-- deck:cover subtitle="Core blocks of agent-dispatch, no technology chosen" -->

<!-- deck:slide label="Summary" -->

## Summary

AP-001 Dispatch is the top-level architecture pattern of agent-dispatch. Several workers can be active in one repository, and the combined tree stays intact only when one principal lands changes in order, each worker holds only the activity it was given, and a write happens only after admission. It composes the dispatch engine, the activity lease, the worker, the integrator, the context broker, the context registry, credential vending, the assurance catalog and the work record, every one an architecture building block. RA-001 Components in use names the products chosen so far; it does not implement this pattern, and control evidence is assessed there, not here.

- Only the integrator enqueues a landing, and the worker never opens the pull request (C-02).
- No write credential exists until the context broker has admitted the context (C-14).
- The engine, broker, worker, integrator, registry and credential vending have no solution building block yet.

<!-- deck:slide label="Composition" -->

## Composition

The architecture building blocks of this pattern and the connections between them. Each line attaches to the integration point it uses at each end, numbered as on the building block's own page: a filled square is an integration point the block offers, an open one an integration point it needs. Runtime blocks and shared controls are coloured apart; a dashed box is an architecture building block with no solution building block chosen for it here.

![AP-001 components](./components.svg)

<!-- deck:skip -->
The draw.io source is [components.drawio](./components.drawio). It is generated from the tables below by the model skill, with the risks, controls and scenarios on their own layers.
<!-- /deck:skip -->

<!-- deck:slide label="Patterns applied" -->

## Patterns Applied

| Pattern | Role in this pattern |
|---|---|
| AP-002 Activity execution | A worker claims one activity, does it, and records it |
| AP-003 Repository landing | Finished work reaches one repository in order |
| AP-004 Admission | A worker is allowed into a context and given a credential |
| AP-005 Assurance | Risks, controls, and the assessment that reads them |
| AP-007 Observation and attribution | Every run of every agent is observed and recorded with the work |
| AP-008 Behavioural evaluation | Behaviour is graded from events against invariants |
| AP-006 Intake and oversight | Beside dispatch: a request becomes a work item with a clear scope, and people watch it |

<!-- deck:slide label="Building blocks" -->

## Building Blocks

| Building Block | Kind | Group | Role in this pattern | Source |
|---|---|---|---|---|
| ABB-001 Dispatch engine | logical | Runtime | Finds eligible work and runs the worker and broker loops | loose |
| ABB-002 Activity lease | logical | Runtime | Exclusive claim on one activity | AP-002 |
| ABB-003 Context broker | logical | Shared control | Decides whether a worker may read or change a context | AP-004 |
| ABB-004 Worker | logical | Runtime | Executes one leased activity and does not land it | AP-002 |
| ABB-005 Integrator | logical | Runtime | The only principal that enqueues landings for one repository | AP-003 |
| ABB-006 Context registry | logical | Shared control | The bound list of real target repositories and the policy on each | AP-004 |
| ABB-007 Credential vending | logical | Shared control | A short-lived credential for one admitted action | AP-004 |
| ABB-008 Assurance catalog | logical | Shared control | Risks, controls, and the assessment that is their context | AP-005 |
| ABB-009 Work record | logical | Runtime | The work item, its activities, and its tasks | AP-002 |

<!-- deck:slide label="Connections" -->

## Connections

Each connection is a consumer using an integration point its provider offers. The integration point columns name the point at each end by the id on that building block's page.

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind | Protocol | Payload | Sync | Errors and retry | NFRs |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IF-01 | ABB-004 Worker | P04 | ABB-001 Dispatch engine | P01 | Assign one eligible activity |  | not chosen | activity id | Sync | No assignment when none is eligible | one activity at a time |
| IF-02 | ABB-004 Worker | P05 | ABB-002 Activity lease | P01 | Claim that activity until it ends or the lease expires |  | not chosen | lease | Sync | A second claim fails | exclusive |
| IF-03 | ABB-005 Integrator | P02 | ABB-004 Worker | P01 | Hand over the finished branch. The worker does not open the pull request |  | not chosen | branch ref | Sync | Reject a handoff with no lease | ordered behind earlier landings |
| IF-04 | ABB-005 Integrator | P03 | ABB-006 Context registry | P01 | The target repository and the governance it requires |  | not chosen | policy | Sync | Unknown repository is refused | bound list only |
| IF-05 | ABB-003 Context broker | P02 | ABB-006 Context registry | P01 | The same policy, read before admission |  | not chosen | policy | Sync | Unknown repository is refused | bound list only |
| IF-06 | ABB-007 Credential vending | P02 | ABB-003 Context broker | P01 | Admission for one action, or a refusal |  | not chosen | decision | Sync | Fail closed | no credential without admission |
| IF-07 | ABB-004 Worker | P07 | ABB-007 Credential vending | P01 | A short-lived credential for the admitted action |  | not chosen | credential | Sync | No credential when admission is missing | expires |
| IF-08 | ABB-001 Dispatch engine | P02 | ABB-009 Work record | P01 | Which activities are ready |  | not chosen | activity list | Sync | Unreadable record stalls scheduling | git is the record |
| IF-09 | ABB-003 Context broker | P03 | ABB-008 Assurance catalog | P01 | The controls that must already be operating before a write is admitted |  | not chosen | control ids | Sync | Missing control refuses the write | the assessment is the context |
| IF-10 | ABB-009 Work record | P06 | ABB-005 Integrator | P01 | The landing that was applied, and where it sits in the order |  | not chosen | landing record | Sync | A landing that was not applied is not recorded as landed | one recorder |

## Scenarios

Step through them in the [animated scenario walkthrough](./scenarios.html): each step is numbered on the acting box, the arrow is drawn to its target and the rest of the diagram dims. It opens from disk; arrow keys step and space plays.

<!-- deck:html src="./scenarios.html" title="Scenario walkthrough" header="true" -->

### S1 A finished activity is landed by the integrator

The worker finishes one activity and hands the branch to the integrator. The worker does not open the pull request.

Start: ABB-001 Dispatch engine

Finish: ABB-009 Work record

| Step | Actor | Target | Action | Connection |
|---:|---|---|---|---|
| 1 | ABB-001 Dispatch engine | ABB-004 Worker | assign one eligible activity | IF-01 |
| 2 | ABB-004 Worker | ABB-002 Activity lease | claim the activity | IF-02 |
| 3 | ABB-004 Worker | ABB-007 Credential vending | take the credential for the checkout | IF-07 |
| 4 | ABB-004 Worker | ABB-005 Integrator | hand over the branch | IF-03 |
| 5 | ABB-005 Integrator | ABB-006 Context registry | read the target's governance | IF-04 |
| 6 | ABB-005 Integrator | ABB-009 Work record | record the landing | IF-10 |

<!-- deck:image src="./components-risks.svg" title="Risks: where they arise" header="true" list="Risks" -->

<!-- deck:slide label="Risks" -->

## Risks

Each risk is stated as it is expected in this pattern. Source names the risk register entry; Arises at names the building blocks whose pages list it; Controls names the controls below whose Mitigates cell names it.

<!-- deck:skip -->
![Risks: where they arise](./components-risks.svg)
<!-- /deck:skip -->

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | Two changes that each pass on their own can still break the tree when they land together | ABB-004, ABB-005 | R-01 | C-01, C-02 |
| LR-02 | Delivery can run outside any path the engine enforces, so each worker chooses its own order | ABB-001, ABB-004 | R-02 | C-04, C-14 |
| LR-03 | A worker can change a repository that was not on its approved list | ABB-003, ABB-006, ABB-007 | R-13 | C-14 |

<!-- deck:image src="./components-controls.svg" title="Controls: where they are enforced" header="true" list="Controls and Guardrails" -->

<!-- deck:slide label="Controls and Guardrails" -->

## Controls and Guardrails

<!-- deck:skip -->
![Controls: where they are enforced](./components-controls.svg)
<!-- /deck:skip -->

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-01 | Combination test before the default branch moves. A candidate is tested with everything already accepted to land ahead of it. | ABB-005 | LR-01 |
| C-02 | One enqueue principal per target repository. One integrator per target repository is the only principal that enqueues a landing. | ABB-005 | LR-01 |
| C-04 | Worker delivery loop. Delivery runs through the engine's worker loop. | ABB-001, ABB-004 | LR-02 |
| C-14 | Default deny for live write. No write credential is issued until the context is admitted. | ABB-003, ABB-007 | LR-02, LR-03 |

Enforcement point names the building blocks whose pages carry the control. Mitigates follows the control-to-risk register, restricted to the risks this page lists. Control evidence is read on the solution building blocks.

## Additional Information

### Context

Several workers can be active in one repository. The combined tree stays intact only when one principal lands changes in order, each worker holds only the activity it was given, and a write happens only after admission.

#### Non-goals

- Not a choice of git host, lease store, or secret store. Those appear in the reference architecture that implements this pattern.
- Not the demand side of the continuum. No platform, capability, or bounded context is declared.

## References

- ABB-001 Dispatch engine
- [ABB-002 Activity lease](../../abb/ABB-002/index.md)
- ABB-003 Context broker
- ABB-004 Worker
- ABB-005 Integrator
- ABB-006 Context registry
- ABB-007 Credential vending
- ABB-008 Assurance catalog
- ABB-009 Work record
- WI-002 assessment
- Risk, control and control-to-risk registers: `docs/architecture/registers/`.

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1 | 2026-12-12 | First draft. |
| 0.2 | 2026-12-13 | Conformed to the pattern exemplar (RA-014 AI Agent Access to Enterprise APIs): Summary with points of note, Composition, building blocks with kind and group, connections attached to the building blocks' integration points, local risks with where they arise and their controls, controls with enforcement points and the risks they mitigate, and a diagram with risks, controls and scenario layers and an animated walkthrough generated by the model skill. |
