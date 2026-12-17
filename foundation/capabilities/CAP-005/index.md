---
id: CAP-005
kind: capability
version: "0.1.0"
status: draft
created: "2026-06-06"
last_modified: "2026-06-06"
owner: "dermot.obrien@patternode.com"
title: "CAP-005 Policy-Based Access Control"
sidebar_label: "CAP-005 Policy-Based Access Control"
sidebar_position: 5
governance_zone: foundation
level: L3
parent: CAP-002
provided_by_platform: PL-001
required_by_outcomes:
  - OC-001
components:
  organisation: Security Architecture Team, Policy Authors, Business Application Owners
  people:
    - Policy Engineers
    - Security Analysts
    - Application Architects
  processes:
    - Policy Authoring
    - Access Decision Monitoring
    - Separation of Duties Review
    - Policy Impact Analysis
  technology: Policy Evaluation Engine, Role & Permission Store, Conditional Access Service, Policy Distribution Service
maturity:
  current: 1
  target: 3
  assessment_date: "2026-03-07"
  assessor: Architecture Team
realised_by_abbs:
  - ABB-010
  - ABB-003
  - ABB-002
  - ABB-001
---

# CAP-005 Policy-Based Access Control

| Property | Value | Notes |
|----------|-------|-------|
| **Capability ID** | `CAP-005` | Unique identifier. |
| **Capability Name** | Policy-Based Access Control | Human-readable name. |
| **Realises Outcome**| [OC-001 Zero Trust Workload Posture](../../strategy/outcomes/OC-001/) | Primary strategic goal. |
| **Enables Use Case**| [UC-003 Real-time Policy Decision Evaluation](../../strategy/use-cases/UC-003/) | Primary operational scenario. |
| **Level** | `L3` | Specific capability. |
| **Parent** | `CAP-002` | Identity & Access. |
| **Version** | `1.0.0` | Semantic versioning. |
| **Status** | `draft`| Current lifecycle status. |
| **Platform** | [PL-001 Security](../../platforms/PL-001/) | Parent platform. |

The organisation must be able to make and enforce access decisions based on policies that evaluate identity attributes, resource classification, risk signals, and contextual factors — ensuring that every action is authorised before execution, consistently across all building blocks.


## 1  Purpose

Static role assignments alone cannot address the access-control requirements of a modern platform. This capability ensures that access decisions consider context (device posture, location, time, risk score) alongside identity and role, and that policy changes take effect across all enforcement points without code changes. It bridges the IAM ABB (which evaluates policies and manages roles) and the Governance ABB (which authors and distributes the policies themselves), illustrating how a single business capability can draw on multiple architectural components.


## 2  Capability Definition

### 2.1  Organisation

- **Security Architecture Team.** Defines the access control model (RBAC, ABAC, or hybrid) and the contextual signals included in policy evaluation.
- **Policy Authors.** Write and maintain access policies in collaboration with business owners, translating business rules into machine-evaluable policy definitions.
- **Business Application Owners.** Define resource sensitivity and access requirements that feed into policy definitions.

### 2.2  People

- **Policy Engineers.** Implement and test access policies in the policy evaluation engine. Conduct policy impact analysis before activation.
- **Security Analysts.** Monitor access decision patterns, investigate anomalies, and recommend policy adjustments.
- **Application Architects.** Integrate building blocks with the policy evaluation interface, implementing the enforcement adapter pattern.

### 2.3  Processes

- **Policy Authoring.** Draft, review, test, approve, and activate access policies through version-controlled workflows.
- **Access Decision Monitoring.** Continuous monitoring of permit/deny rates, step-up triggers, and policy evaluation latency to detect anomalies and misconfigurations.
- **Separation of Duties Review.** Periodic review of role combinations to ensure no single identity holds conflicting privileges.
- **Policy Impact Analysis.** Pre-activation assessment of policy changes to predict the effect on access patterns and identify unintended denials.

### 2.4  Technology

- **Policy Evaluation Engine.** Real-time evaluation of access requests against contextual policies. Must support role-based, attribute-based, and risk-based conditions in a single decision.
- **Role & Permission Store.** Structured repository of role definitions, permission assignments, and scope boundaries.
- **Conditional Access Service.** Evaluation of session risk, device compliance, and environmental factors to produce contextual access decisions (permit, deny, step-up).
- **Policy Distribution Service.** Distribution of policy bundles to enforcement points with version synchronisation guarantees.

## 3  Maturity

### 3.1  Maturity Model

| Level | Name | Description |
|-------|------|-------------|
| **0** | None | Capability does not exist. |
| **1** | Initial | Ad-hoc, manual, inconsistent. |
| **2** | Developing | Some automation, documented processes, repeatable. |
| **3** | Defined | Standardised, consistent, proactive. |
| **4** | Managed | Quantitatively managed, SLAs tracked, measured. |
| **5** | Optimising | Continuous improvement, data-driven optimisation, innovation. |

### 3.2  Current Assessment

| Property | Value |
|----------|-------|
| **Current Maturity** | 1 |
| **Target Maturity** | 3 |
| **Assessment Date** | 2026-03-07 |
| **Assessor** | Architecture Team |

Basic role-based access control is in place, but conditional access policies are not consistently applied across all building blocks. Policy authoring is manual and not version-controlled. Some building blocks implement their own access logic rather than calling the centralised policy evaluation engine.

### 3.3  Maturity Roadmap

- **1 → 2.** Centralise policy evaluation so all building blocks call the shared policy decision point. Implement version-controlled policy authoring with review gates.
- **2 → 3.** Add contextual signals (device posture, risk score, location) to policy evaluation. Achieve 100% building block adoption of the enforcement adapter pattern. Implement continuous access decision monitoring.


## 4  ABB Realisation

### 4.1  Relationship Model

ABB-010 is the primary realisation of this capability. It evaluates policy and returns the decision. ABB-001 provides the identity the decision is about, and is cross-cutting here. ABB-003 provides policy authoring and distribution, and is supporting.

### 4.2  ABB Mapping

| ABB ID | ABB Name | Relationship | Coverage | Notes |
|--------|----------|-------------|----------|-------|
| [ABB-010](../../building-blocks/architecture-building-blocks/ABB-010/) | Policy-Based Access Control | `primary` | `full` | Evaluates whether an identity may perform an action, and returns permit, deny, or step-up. |
| [ABB-001](../../building-blocks/architecture-building-blocks/ABB-001/) | Identity & Access Management | `cross-cutting` | `full` | Provides the identity the decision is about. Policy evaluation is no longer part of this block. |
| [ABB-003](../../building-blocks/architecture-building-blocks/ABB-003/) | Governance & Policy Enforcement | `supporting` | `partial` | Provides policy authoring, policy repository, and policy distribution. Does not provide the real-time evaluation engine or role management. |
| [ABB-002](../../building-blocks/architecture-building-blocks/ABB-002/) | Observability | `cross-cutting` | `full` | Receives access decision telemetry, policy evaluation metrics, and denial event alerts. |

### 4.3  Gaps

Policy evaluation is realised by ABB-010. Identity lifecycle stays with ABB-001.


## 6  Revision History

| Version | Date | Change Type | Description |
|---------|------|-------------|-------------|
| 1.0 | 2026-03-07 | Initial Draft | CAP-005 Policy-Based Access Control capability created. |

