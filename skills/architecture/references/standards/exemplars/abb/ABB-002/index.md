---
title: "ABB-002 Activity lease"
sidebar_label: "ABB-002 Activity lease"
sidebar_position: 2
status: Draft
version: "0.2"
last_modified: 2026-12-13
author: "Dermot O'Brien"
provenance:
  origin: ai-generated
  review_state: ai-raw
building_block:
  type: ABB
  abstraction: abstract
  short_name: LSE
  category: Dispatch
model:
  diagram: components.drawio
  kind: composite-structure
# What the one-pager skill picks from this document (.skills/one-pager). Picks only; no prose here.
one_pager:
  overview_sentences: 3
  points: [1, 2]
---
# ABB-002 Activity lease

<!-- deck:cover subtitle="Dispatch: parts and integration points" -->

An activity lease is an exclusive claim on one activity by one worker, held until the activity ends or the lease expires.

<!-- deck:slide label="Summary" -->

## Summary

The activity lease makes sure two workers never work on the same activity. A worker claims the activity for a time to live, renews the claim while it works, and releases it with the activity's final status; a lease whose holder stops renewing expires and can be reaped so another worker can claim the activity. The lease covers the activity only. It is not a lock on the target repository, which stays the integrator's to order. SBB-001 Git activity lease realises it with a branch in the context repository.

- The lease excludes a second claimant of the activity, not a second writer of the repository (C-08).
- SBB-001 lists expired leases but does not release them, so a dead worker's activity still waits for a person (WI-002).

<!-- deck:skip -->
![Activity lease parts and integration points](./components.svg)
<!-- /deck:skip -->

<!-- deck:image src="./components.svg" title="Activity lease parts and integration points" header="true" -->

<!-- deck:slide label="Features" pages="1" -->

## Features

| Feature | Description | Measure |
|---|---|---|
| F1 | Exclusive claim: at most one unexpired holder per activity | One holder per activity |
| F2 | Expiry: a lease ends at its time to live unless renewed | TTL per lease |
| F3 | Renewal: the holder extends the lease while it works |  |
| F4 | Release: the holder ends the lease with the activity's final status |  |
| F5 | Reaping: expired leases are found so another worker can claim the activity |  |
| F6 | Activity scope: the claim covers the activity, never the target repository |  |

<!-- deck:slide label="Integration points" pages="1" -->

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Claim an activity | offered | request | Claim one activity for one worker with a time to live, and return the lease, or nothing when another holder has it. | 01 Claim |
| P02 | Renew a lease | offered | request | Extend the holder's lease by a time to live; a lease that has expired or changed holder fails. | 02 Renewal |
| P03 | Release a lease | offered | request | End the holder's lease and record the activity's final status. | 01 Claim |
| P04 | List expired leases | offered | query | Return the activities whose lease has passed its time to live. | 03 Reaper |
| P05 | Lease store | needed | request | Read and write the lease record atomically; a conflicting write fails rather than overwriting. | 04 Lease Record |

A worker (ABB-004) and the evaluation harness (ABB-018) call P01 to P04. The store behind P05 is the realisation's choice. An integration point is where the running block is called, or calls out, while it runs; who satisfies a needed integration point is decided by the pattern that composes the block.

<!-- deck:slide label="Internals" pages="1" -->

## Internals

The four boxes are definition parts of the block, not separately deployable building blocks. [components.drawio](./components.drawio), shown after the Summary, is the validated view of the integration points above and the parts and internal connections listed here, and the one the scenario, risk and controls overlays are drawn on; it shows one plain boundary, part names and descriptions, numbered integration points on the side of the boundary they face, each with its name, offered integration points dark and needed integration points white, and a key along the bottom. It does not validate delegation, which is stated in the integration points table's Delegates to column. Scenario S1 below walks across these parts and integration points.

| Part | Description | Feature |
|---|---|---|
| 01 Claim | Grants or refuses a claim, and ends it on release. | F1, F4, F6 |
| 02 Renewal | Extends a live lease and lets an unrenewed one expire. | F2, F3 |
| 03 Reaper | Finds leases past their time to live. | F5 |
| 04 Lease Record | The holder, worker, run and expiry of each activity's lease. | F1 |

<!-- deck:slide label="Internal connections" pages="1" -->

### Internal Connections

The standing connections between the parts and from the parts to the integration points. Kind `request` is a call and its result, `flow` is one way, and `secondary` is a declared binding that steers, grounds or enables a part's work without being called by it.

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | P01 Claim an activity | 01 Claim | claim | request |
| IC-02 | P02 Renew a lease | 02 Renewal | renew | request |
| IC-03 | P03 Release a lease | 01 Claim | release | request |
| IC-04 | P04 List expired leases | 03 Reaper | list expired | request |
| IC-05 | 01 Claim | 04 Lease Record | write holder | request |
| IC-06 | 02 Renewal | 04 Lease Record | extend expiry | request |
| IC-07 | 03 Reaper | 04 Lease Record | find expired | request |
| IC-08 | 04 Lease Record | P05 Lease store | persist | request |

## Scenarios

[Scenario walkthrough](./scenarios.html)

<!-- deck:html src="./scenarios.html" title="Scenario walkthrough" header="true" -->

A walkthrough drawn on the parts and integration points above. A step may start or end at a boundary integration point, which stands for the counterpart behind it.

### S1 Claim, renew and release an activity

One worker holds an activity for as long as it works on it, and no longer.

| Step | Actor | Target | Action |
|---:|---|---|---|
| 1 | P01 Claim an activity | 01 Claim | a worker asks to claim the activity |
| 2 | 01 Claim | 04 Lease Record | check there is no unexpired holder and write this worker as holder |
| 3 | 04 Lease Record | P05 Lease store | persist the record; a conflicting write fails and the claim is refused |
| 4 | P02 Renew a lease | 02 Renewal | the worker renews while it works |
| 5 | 02 Renewal | 04 Lease Record | extend the expiry |
| 6 | P03 Release a lease | 01 Claim | the worker releases with the activity's final status |
| 7 | 01 Claim | 04 Lease Record | clear the holder and record the status |

<!-- deck:image src="./components-risks.svg" title="Risks: where they arise" header="true" list="Risks" -->

<!-- deck:slide label="Risks" pages="1" -->

## Risks

The inherent risks of the block, and the parts and integration points that expose them. Each realisation assesses their likelihood, consequence and materiality and evidences its controls; a realisation may scope out the controls of a risk it assesses as not material, with its reason. Source names the risk register entry; Controls names the controls in Controls and Guardrails whose Mitigates cell names the risk.

<!-- deck:skip -->
![Risks: where they arise](./components-risks.svg)
<!-- /deck:skip -->

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | An activity lock is treated as exclusive access to the target repository. Two workers change the same repository while each believes the other is excluded. Their pull requests race, and the activity lock is mistaken for a lock on the repository. | 01 Claim, F6 | R-05 | C-08 |
| LR-02 | A dead worker holds an activity until a person edits the lease by hand. The activity stays locked after the worker is gone. No other worker can claim it, and the work item waits until a person edits the lease. | 03 Reaper, P04 | R-09 | C-11 |

Every risk has at least one control.

<!-- deck:image src="./components-controls.svg" title="Controls: where they are enforced" header="true" list="Controls and Guardrails" -->

<!-- deck:slide label="Controls and Guardrails" pages="1" -->

## Controls and Guardrails

<!-- deck:skip -->
![Controls: where they are enforced](./components-controls.svg)
<!-- /deck:skip -->

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-08 | One activity locker, separate from landing. One mechanism excludes a second claimant of an activity. That mechanism is not described or used as a lock on the target repository. | 01 Claim, F6; target_write | LR-01 |
| C-11 | Expired lease is released. On the configured lease backend, reap_expired releases a lease whose heartbeat has passed its TTL, so another worker can claim the activity. | 03 Reaper, P04; target_write | LR-02 |

Each control is the register's statement. Mitigates follows the control-to-risk register, restricted to the risks this page lists; the gates after each enforcement point are the register's (inspect, target_write, external_mutate). This page names the controls that must be in place; control evidence is assessed on the solution building blocks that realise it.

## Additional Information

### Purpose

The lease is the only mechanism that excludes a second worker from an activity. Keeping it separate from landing means its failure modes stay narrow, an activity held too long, and never become a repository-level lock that would serialise unrelated work.

### Why these risks are expected here

| Risk | Why this page expects it |
|---|---|
| R-05 | The lease can be mistaken for exclusive access to the target repository. |
| R-09 | A dead holder can keep the activity until a person edits the lease. |

### SBB Guidance

| SBB | Coverage | Integration points covered |
|---|---|---|
| SBB-001 Git activity lease | full | P01, P02, P03, P04, P05 |

Every integration point is covered by at least one SBB.

### Mapping to Patterns

| Pattern | Role |
|---|---|
| [AP-001 Dispatch](../../patterns/AP-001-dispatch/index.md) | Exclusive claim on one activity |
| AP-002 Activity execution | The exclusive claim |
| AP-007 Observation and attribution | Starts a run with each claim |
| AP-008 Behavioural evaluation | The real lease, on a simulated clock |

## References

- Risk register, control register and control-to-risk register: `docs/architecture/registers/`.
- WI-002 Control assessment of agent-dispatch.
- [SBB-001 Git activity lease](../../sbb/SBB-001/index.md).
- [AP-001 Dispatch](../../patterns/AP-001-dispatch/index.md).
- AP-002 Activity execution.
- AP-007 Observation and attribution.
- AP-008 Behavioural evaluation.
- ABB-124 AI Agent, the building-block exemplar this page's form follows.

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1.1 | 2026-12-12 | Aligned the page to the building-block document standard. |
| 0.1.2 | 2026-12-12 | Added the component diagram. |
| 0.2 | 2026-12-13 | Conformed to the building-block exemplar (ABB-124 AI Agent): exemplar front matter, Summary with points of note, numbered features, integration points (P01 onward, offered first), Internals with parts and internal connections, scenario S1, risks with where they arise and their controls, controls with enforcement points and the risks they mitigate, and a composite-structure diagram with risks, controls and scenario views generated by the model skill. |
