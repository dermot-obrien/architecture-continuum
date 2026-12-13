---
title: "SBB-001 Git activity lease"
sidebar_label: "SBB-001 Git activity lease"
sidebar_position: 1
status: Draft
version: "0.2"
last_modified: 2026-12-13
author: "Dermot O'Brien"
provenance:
  origin: ai-generated
  review_state: ai-raw
building_block:
  type: SBB
  abstraction: concrete
  short_name: GLS
  category: Dispatch
realises: [ABB-002]
model:
  diagram: components.drawio
  kind: composite-structure
# What the one-pager skill picks from this document (.skills/one-pager). Picks only; no prose here.
one_pager:
  overview_sentences: 3
  points: [1, 2]
---
# SBB-001 Git activity lease

<!-- deck:cover subtitle="Dispatch: parts and integration points" -->

SBB-001 Git activity lease realises ABB-002 Activity lease as a work branch, work/<work item>/<activity>, pushed to the work context's repository by the engine's git lease provider.

<!-- deck:slide label="Summary" -->

## Summary

The git activity lease claims an activity by pushing a work/<work item>/<activity> branch to the context repository; a claim fails when the branch already exists, and push-retry with backoff settles a race between workers. Renewal and release are commits to the work item file on that branch, each stamped with the run and agent. It realises every integration point of ABB-002. It lists expired leases but does not release them, so a dead worker's activity still needs a person (WI-002 F-08).

- The engine's git lease is one of two activity lockers; the work skill's claim branch is the other, and neither locks the target repository (WI-002 F-05).
- Expired leases are reported, not released (WI-002 F-08).

<!-- deck:skip -->
![Git activity lease parts and integration points](./components.svg)
<!-- /deck:skip -->

<!-- deck:image src="./components.svg" title="Git activity lease parts and integration points" header="true" -->

<!-- deck:slide label="Features" pages="1" -->

## Features

| Feature | Description | Measure |
|---|---|---|
| F1 | Exclusive claim: a work branch that already exists on the remote refuses the claim | One branch per activity |
| F2 | Expiry: the lease's expiry is written in the work item file | Default TTL 300 s |
| F3 | Renewal: heartbeat commits a new expiry |  |
| F4 | Release: a commit with the final status |  |
| F5 | Reaping: expired leases are listed, not released | Gap: no release |
| F6 | Activity scope: the branch names the activity only |  |

<!-- deck:slide label="Integration points" pages="1" -->

## Integration Points

| Integration point | Name | Direction | Type | Protocol | Contract | Delegates to | ABB integration point |
|---|---|---|---|---|---|---|---|
| P01 | Claim an activity | offered | request | Python | GitLeaseProvider.acquire(context, work item, activity, worker, ttl) returns ActivityLease or None | 01 Branch Claim | P01 |
| P02 | Renew a lease | offered | request | Python | GitLeaseProvider.heartbeat(lease, ttl) | 02 Heartbeat | P02 |
| P03 | Release a lease | offered | request | Python | GitLeaseProvider.release(lease, final_status) | 01 Branch Claim | P03 |
| P04 | List expired leases | offered | query | Python | GitLeaseProvider.reap_expired(context) returns (work item, activity) pairs | 03 Expiry Scan | P04 |
| P05 | Lease store | needed | request | git | git fetch, ls-remote --heads, commit, push of work/<work item>/<activity> | 04 Work Item File | P05 |

It keeps the integration point ids of ABB-002 Activity lease, P01 to P05; an integration point it adds is numbered after P05, and the ABB integration point column says which of ABB-002's it realises. ABB Traceability, in Additional Information, lists every integration point of the ABB with its coverage.

<!-- deck:slide label="Internals" pages="1" -->

## Internals

The four boxes are the parts of this realisation, each naming the code or configuration that implements it, not separately deployable building blocks. [components.drawio](./components.drawio), shown after the Summary, is the validated view of the integration points above and the parts and internal connections listed here, and the one the scenario, risk and controls overlays are drawn on; it shows one plain boundary, part names and descriptions, numbered integration points on the side of the boundary they face, each with its name, offered integration points dark and needed integration points white, and a key along the bottom. It does not validate delegation, which is stated in the integration points table's Delegates to column. Scenario S1 below walks across these parts and integration points.

| Part | Description | Realises | Technology | Code |
|---|---|---|---|---|
| 01 Branch Claim | Pushes the work branch; an existing branch refuses the claim. | ABB-002 01 Claim | git | `src/agent_dispatch/leases/git_lease.py GitLeaseProvider.acquire, release` |
| 02 Heartbeat | Commits a later expiry while the worker runs. | ABB-002 02 Renewal | git | `src/agent_dispatch/leases/git_lease.py GitLeaseProvider.heartbeat` |
| 03 Expiry Scan | Lists work branches whose expiry has passed. | ABB-002 03 Reaper | git | `src/agent_dispatch/leases/git_lease.py GitLeaseProvider.reap_expired` |
| 04 Work Item File | change/work-items/<id>/work-item.yaml on the work branch, holding holder and expiry. | ABB-002 04 Lease Record | YAML in git | `change/work-items/<id>/work-item.yaml` |

<!-- deck:slide label="Internal connections" pages="1" -->

### Internal Connections

The standing connections between the parts and from the parts to the integration points. Kind `request` is a call and its result, `flow` is one way, and `secondary` is a declared binding that steers, grounds or enables a part's work without being called by it.

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | P01 Claim an activity | 01 Branch Claim | claim | request |
| IC-02 | P02 Renew a lease | 02 Heartbeat | renew | request |
| IC-03 | P03 Release a lease | 01 Branch Claim | release | request |
| IC-04 | P04 List expired leases | 03 Expiry Scan | list expired | request |
| IC-05 | 01 Branch Claim | 04 Work Item File | write holder | request |
| IC-06 | 02 Heartbeat | 04 Work Item File | write expiry | request |
| IC-07 | 03 Expiry Scan | 04 Work Item File | read expiry | request |
| IC-08 | 04 Work Item File | P05 Lease store | push | request |

## Scenarios

[Scenario walkthrough](./scenarios.html)

<!-- deck:html src="./scenarios.html" title="Scenario walkthrough" header="true" -->

A walkthrough drawn on the parts and integration points above. A step may start or end at a boundary integration point, which stands for the counterpart behind it.

### S1 Two workers race for one activity

The first push wins; the second worker finds the branch and backs off.

| Step | Actor | Target | Action |
|---:|---|---|---|
| 1 | P01 Claim an activity | 01 Branch Claim | worker A asks to claim the activity |
| 2 | 01 Branch Claim | P05 Lease store | fetch main and find no work branch on the remote |
| 3 | 01 Branch Claim | 04 Work Item File | write A as holder on a new work branch |
| 4 | 04 Work Item File | P05 Lease store | push the branch |
| 5 | P01 Claim an activity | 01 Branch Claim | worker B asks to claim the same activity |
| 6 | 01 Branch Claim | P05 Lease store | find the work branch already on the remote; B's claim returns None |

<!-- deck:image src="./components-risks.svg" title="Risks: where they arise" header="true" list="Risks" -->

<!-- deck:slide label="Risks" pages="1" -->

## Risks

The risks of ABB-002, as they arise in this realisation. Likelihood and Evidence are the WI-002 assessment's findings, where it rated the risk; Consequence is the register's tier. A risk WI-002 did not rate is marked not assessed.

<!-- deck:skip -->
![Risks: where they arise](./components-risks.svg)
<!-- /deck:skip -->

| Risk | Description | Arises at | Source | Likelihood | Consequence | Evidence | Controls |
|---|---|---|---|---|---|---|---|
| LR-01 | An activity lock is treated as exclusive access to the target repository. Two workers change the same repository while each believes the other is excluded. Their pull requests race, and the activity lock is mistaken for a lock on the repository. | 01 Branch Claim, F6 | R-05 | possible | high | F-05 | C-08 |
| LR-02 | A dead worker holds an activity until a person edits the lease by hand. The activity stays locked after the worker is gone. No other worker can claim it, and the work item waits until a person edits the lease. | 03 Expiry Scan, P04 | R-09 | likely | low | F-08 | C-11 |

Every risk has at least one control.

<!-- deck:image src="./components-controls.svg" title="Controls: where they are enforced" header="true" list="Controls and Guardrails" -->

<!-- deck:slide label="Controls and Guardrails" pages="1" -->

## Controls and Guardrails

<!-- deck:skip -->
![Controls: where they are enforced](./components-controls.svg)
<!-- /deck:skip -->

| Control | Description | Enforcement point | Mitigates | How it is met |
|---|---|---|---|---|
| C-08 | One activity locker, separate from landing. One mechanism excludes a second claimant of an activity. That mechanism is not described or used as a lock on the target repository. | 01 Branch Claim; target_write | LR-01 | One locker for the activity, separate from landing. This is the engine's git lease only. The work skill can still claim the same activity on its own branch. The two lockers are not one. |
| C-11 | Expired lease is released. On the configured lease backend, reap_expired releases a lease whose heartbeat has passed its TTL, so another worker can claim the activity. | 03 Expiry Scan, P04; target_write | LR-02 | An expired lease is released. The git provider lists expired leases and does not release them. A person still edits the lease by hand. |

Each control is the register's statement. Mitigates follows the control-to-risk register, restricted to the risks this page lists; the gates after each enforcement point are the register's (inspect, target_write, external_mutate). How it is met says what this realisation does, and where it does not yet meet the control.

## Additional Information

### Technologies

Python standard library and the git command line. Every lease commit carries the Agent-Dispatch trailers of SBB-012, so git log attributes it.

Code and configuration: `src/agent_dispatch/leases/git_lease.py`, `src/agent_dispatch/leases/base.py`.

### Why these risks are expected here

| Risk | Why this page expects it |
|---|---|
| R-05 | Not stated before this version. The register maps C-08, which this block enforces, to it, so it is listed for that control to mitigate. |
| R-09 | Not stated before this version. The register maps C-11, which this block enforces, to it, so it is listed for that control to mitigate. |

### ABB Traceability

| ABB | Coverage | Integration points covered |
|---|---|---|
| ABB-002 Activity lease | full | P01, P02, P03, P04, P05 |

| ABB integration point | Realised by | Coverage | Notes |
|---|---|---|---|
| ABB-002 P01 Claim an activity | P01 | full |  |
| ABB-002 P02 Renew a lease | P02 | full |  |
| ABB-002 P03 Release a lease | P03 | full |  |
| ABB-002 P04 List expired leases | P04 | full |  |
| ABB-002 P05 Lease store | P05 | full |  |

### Assessment

The WI-002 assessment is the context for this page's risks and controls; its findings are cited in the Risks table's Evidence column.

### Mapping to Patterns

| Pattern | Role |
|---|---|
| [RA-001 Components in use](../../patterns/RA-001-components-in-use/index.md) | The activity lease held as a git ref. Realises ABB-002 |

## References

- Risk register, control register and control-to-risk register: `docs/architecture/registers/`.
- WI-002 Control assessment of agent-dispatch.
- [ABB-002 Activity lease](../../abb/ABB-002/index.md), the architecture building block this realises.
- [RA-001 Components in use](../../patterns/RA-001-components-in-use/index.md).
- ABB-124 AI Agent, the building-block exemplar this page's form follows.

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1.1 | 2026-12-12 | Aligned the page to the building-block document standard. |
| 0.1.2 | 2026-12-12 | Derived the integration points from the implementation and added the component diagram. |
| 0.2 | 2026-12-13 | Conformed to the building-block exemplar (ABB-124 AI Agent): exemplar front matter, Summary with points of note, numbered features, integration points keeping ABB-002's integration point ids, with ABB traceability, Internals with parts and internal connections, scenario S1, risks with where they arise and their controls, controls with enforcement points and the risks they mitigate, and a composite-structure diagram with risks, controls and scenario views generated by the model skill. |
