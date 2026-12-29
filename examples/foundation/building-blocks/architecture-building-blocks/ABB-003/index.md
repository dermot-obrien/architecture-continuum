---
id: ABB-003
kind: abb
version: "0.2.0"
status: draft
created: "2026-06-06"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "ABB-003 Governance & Policy Enforcement"
sidebar_label: "ABB-003 Governance & Policy Enforcement"
sidebar_position: 3
governance_zone: foundation
category: Compliance
short_name: Gov
realises_capabilities:
  - CAP-007
platform: PL-003
part_of: BC-003
domains:
  - application
mandatory_subabbs:
  - iam
  - observability
  - governance
model:
  diagram: components.drawio
  kind: composite-structure
building_block:
  type: ABB
  abstraction: logical
ports:
  - id: P01
    name: "Decision Req"
    direction: provided
    type: callback
    contract: "Request to evaluate a specific context against a policy set."
  - id: P04
    name: "Sync"
    direction: required
    type: request
    contract: "Request to pull latest policies from the distribution service."
  - id: P08
    name: "Decision Log"
    direction: required
    type: event
    contract: "Streaming of evaluation results for audit."
---

# ABB-003 Governance & Policy Enforcement

## Summary

This building block provides a unified policy-authoring, policy-evaluation, and compliance-reporting capability that every other building block consults before making access, data-handling, and operational decisions. It covers policy definition, conditional access evaluation, data classification, data loss prevention, regulatory compliance mapping, change governance, and audit & compliance reporting. By centralising these concerns, the architecture achieves consistent policy enforcement, auditable compliance evidence, and regulatory readiness across all dependent building blocks.

- Identity & Access. Policy consumers authenticate via workload identity. Policy authoring requires role-based access scoped to policy domain. Compliance reports access-controlled by audience classification.
- Observability. The platform emits telemetry covering policy evaluation throughput, decision latency, and compliance evidence collection status. All policy decisions recorded in append-only audit log.
- Governance & Policy. Self-governed: changes to the governance platform's own policies follow the same change-governance workflows it enforces on other building blocks. Conflict resolution via defined strategy.
- Information Security. All building block actions subject to security policies evaluated before execution. Decisions logged for forensic review.
- Data Protection. Classification labels govern storage, access, retention, and cross-border transfer decisions.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Decision Req | offered | callback | Request to evaluate a specific context against a policy set. |  |
| P04 | Sync | needed | request | Request to pull latest policies from the distribution service. | 01 Policy Decision Point (PDP) |
| P08 | Decision Log | needed | event | Streaming of evaluation results for audit. |  |

## Internals

components.drawio draws these parts and the integration points.

| Part | Description |
|---|---|
| 01 Policy Decision Point (PDP) | Evaluates requests against a set of policies and returns a decision. |
| 02 Policy Distribution | Serves compiled policy sets to distributed decision points. |
| 03 Evidence Collection | Captures structured logs of every policy decision for audit and compliance. |

### Internal Connections

A connection runs from the integration point to the part it delegates to, or from that part out through a needed integration point.

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | 01 Policy Decision Point (PDP) | P04 Sync | Sync | request |

## Additional Information

### Document Control

| Property | Value | Notes |
|----------|-------|-------|
| **ABB ID** | `ABB-003` | Unique identifier. |
| **ABB Name** | Governance & Policy Enforcement | Human-readable name. |
| **Short Name** | Gov | Used in diagrams. |
| **Bounded Context**| [Governance & Policy](../../../contexts/BC-003/) | Owning technical boundary. |
| **Realises Capability**| [CAP-007 Compliance Evidence & Reporting](../../../capabilities/CAP-007/) | Primary business ability. |
| **Version** | `1.0.0` | Semantic versioning. |
| **Status** | `draft`| Current lifecycle status. |
| **Category** | `Compliance` | Logical grouping. |


### 1  Purpose

The **Governance & Policy Enforcement ABB** provides the logical framework for decoupling policy logic from application code. It defines how organisational rules are authored, distributed, and evaluated in real-time to ensure consistent compliance across the architecture.


### 2  Building block

#### 2.1  Component Diagram

The diagram below shows the logical components for policy authoring, distribution, and the Policy Decision Point (PDP).

![ABB-003 Governance & Policy Enforcement Component Diagram](./components.png)

#### 2.2  Fundamental functionality

- **Policy Decision Point (PDP).** Evaluates requests against a set of policies and returns a decision.
- **Policy Distribution.** Serves compiled policy sets to distributed decision points.
- **Evidence Collection.** Captures structured logs of every policy decision for audit and compliance.


### 3  Interfaces

The contracts are the Integration Points above.


### 6. Revision History

| Version | Date | Change Type | Description |
|---------|------|-------------|-------------|
| 1.0 | 2026-03-07 | Initial Draft | ABB-003 Governance & Policy Enforcement ABB created. |
| 0.2.0 | 2026-12-17 | Revision | Declared components.drawio, folded the summary into this page, and recorded the contracts as integration points with the same digits. |
