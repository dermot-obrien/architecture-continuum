---
id: ABB-001
kind: abb
version: "0.2.0"
status: draft
created: "2026-06-06"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "ABB-001 Identity & Access Management"
sidebar_label: "ABB-001 Identity & Access Management"
sidebar_position: 1
governance_zone: foundation
category: Security
short_name: IAM
realises_capabilities:
  - CAP-004
part_of: BC-001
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
    name: "Token request"
    direction: provided
    type: request
    contract: "Authentication request from a building block's identity (human or non-human) to obtain a security token."
  - id: P02
    name: "Token response"
    direction: required
    type: callback
    contract: "Issued security token carrying identity claims, roles, and scopes."
  - id: P03
    name: "Token validation"
    direction: provided
    type: request
    contract: "Request to verify a presented token's integrity, expiry, audience, and claims."
  - id: P04
    name: "Policy evaluation"
    direction: provided
    type: request
    contract: "Request to evaluate whether an identity may perform a specific action on a specific resource."
  - id: P05
    name: "Policy decision"
    direction: required
    type: callback
    contract: "Permit, deny, or step-up decision returned to the requesting building block."
  - id: P06
    name: "Workload identity assertion"
    direction: provided
    type: query
    contract: "Platform-native assertion (compute metadata, signed claim) exchanged for a security token without stored secrets."
  - id: P07
    name: "Federation token"
    direction: provided
    type: request
    contract: "Inbound federated authentication from an external identity provider or partner organisation."
  - id: P08
    name: "Event stream"
    direction: required
    type: stream
    contract: "Authentication events, policy decisions, identity lifecycle events, and privilege-escalation alerts."
  - id: P09
    name: "Compliance feed"
    direction: required
    type: event
    contract: "Sign-in logs, conditional access logs, and governance data for regulatory reporting."
  - id: P10
    name: "Administrative operation"
    direction: provided
    type: request
    contract: "Identity creation, role assignment, policy modification, and federation trust configuration."
---

# ABB-001 Identity & Access Management

## Summary

This building block provides the shared, reusable capability for establishing, verifying, and governing identities across all enterprise building blocks. It covers the full lifecycle of identity (provisioning, authentication, authorisation, federation, credential management, and decommissioning) for both human users and non-human workloads. By centralising these concerns, the architecture achieves consistent least-privilege enforcement, auditable access decisions, and credential-less workload identity.

- Identity & Access. The IAM platform authenticates its own access using credential-less patterns. Administrative operations require privileged-access management with just-in-time elevation.
- Observability. Every authentication attempt, policy evaluation, identity lifecycle event, and privilege escalation is logged in an append-only, tamper-evident audit trail.
- Governance & Policy. Conditional access policies enforce permit/deny/step-up on every request. Policy changes managed through version-controlled workflows with mandatory review.
- Information Security. All access authenticated, authorised, and auditable; non-human identities under least privilege.
- Zero Trust. Every request verified regardless of network location; no implicit trust.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Token request | offered | request | Authentication request from a building block's identity (human or non-human) to obtain a security token. |  |
| P02 | Token response | needed | callback | Issued security token carrying identity claims, roles, and scopes. |  |
| P03 | Token validation | offered | request | Request to verify a presented token's integrity, expiry, audience, and claims. | 05 Token Validation |
| P04 | Policy evaluation | offered | request | Request to evaluate whether an identity may perform a specific action on a specific resource. | 07 Policy Evaluation Engine |
| P05 | Policy decision | needed | callback | Permit, deny, or step-up decision returned to the requesting building block. |  |
| P06 | Workload identity assertion | offered | query | Platform-native assertion (compute metadata, signed claim) exchanged for a security token without stored secrets. |  |
| P07 | Federation token | offered | request | Inbound federated authentication from an external identity provider or partner organisation. |  |
| P08 | Event stream | needed | stream | Authentication events, policy decisions, identity lifecycle events, and privilege-escalation alerts. |  |
| P09 | Compliance feed | needed | event | Sign-in logs, conditional access logs, and governance data for regulatory reporting. |  |
| P10 | Administrative operation | offered | request | Identity creation, role assignment, policy modification, and federation trust configuration. |  |

## Internals

components.drawio draws these parts and the integration points.

| Part | Description |
|---|---|
| 01 Identity Provisioning | Creates and manages identity objects for human users, non-human workloads, and service principals. Assigns identity type, owner, sponsor, and lifecycle metadata. |
| 02 Credential Management | Issues, rotates, and revokes credentials. Supports certificate-based, token-based, and credential-less (federated) authentication flows. Enforces no-stored-secrets policies for workload identities. |
| 03 Identity Decommissioning | Disables and removes identities at end of lifecycle. Ensures orphaned identities are detected and revoked through automated expiry and attestation reviews. |
| 04 Token Issuance | Issues short-lived security tokens after successful authentication. Tokens carry claims (identity, roles, scopes) consumed by downstream authorisation decisions. |
| 05 Token Validation | Verifies token integrity, issuer trust, expiry, audience, and claim content on every request. Rejects expired, tampered, or improperly scoped tokens. |
| 06 Multi-Factor Authentication | Provides step-up authentication when risk signals or policy require a higher assurance level. Supports multiple factor types (possession, biometric, knowledge). |
| 07 Policy Evaluation Engine | Evaluates access requests against a policy set combining role assignments, attribute conditions, risk signals, and contextual factors (location, device, time). Returns permit, deny, or step-up decisions. |
| 08 Role & Permission Management | Defines and assigns roles with scoped permissions. Supports role-based access control (RBAC) and attribute-based access control (ABAC). Enforces separation of duties and least privilege. |
| 09 Conditional Access | Applies real-time policy decisions that evaluate session risk, device compliance, location, and identity risk score. Can block, allow, or require step-up authentication. |
| 10 Identity Federation | Establishes trust relationships with external identity providers, partner organisations, and cloud platform identity services. Enables cross-boundary authentication without credential sharing. |
| 11 Workload Identity Federation | Enables non-human workloads to obtain tokens from a trusted identity provider using platform-native assertions (e.g. compute metadata, signed runtime claims) without stored secrets. |
| 12 Directory Services | Provides a centralised identity store (users, groups, roles, service principals) that all authentication and authorisation components query. Supports group-based and attribute-based lookups. |

### Internal Connections

A connection runs from the integration point to the part it delegates to, or from that part out through a needed integration point.

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | P03 Token validation | 05 Token Validation | Token validation | request |
| IC-02 | P04 Policy evaluation | 07 Policy Evaluation Engine | Policy evaluation | request |

## Additional Information

### Document Control

| Property | Value | Notes |
|----------|-------|-------|
| **ABB ID** | `ABB-001` | Unique identifier. Sequential numbering, zero-padded to 3 digits. |
| **ABB Name** | Identity & Access Management | Human-readable name of the building block. |
| **Short Name** | IAM | Used in diagrams and cross-references. |
| **Version** | `1.0.0` | Semantic versioning. |
| **Status** | `draft`| Current lifecycle status. |
| **Category** | `Security` | Logical grouping. |
| **Parent Bounded Context** | [BC-001 Identity & Access](../../../contexts/BC-001/) | Domain boundary for identity and access concerns. |
| **Parent Capability** | [CAP-004 Identity Lifecycle Management](../../../capabilities/CAP-004/) | Primary capability realised by this ABB. |

Defines the technology-agnostic capabilities, interfaces, and functional requirements for establishing trustworthy identity and enforcing access decisions for every human and non-human actor in the architecture, following Zero Trust principles (NIST SP 800-207).


### 1  Purpose

Every building block in the architecture requires a trustworthy answer to two questions: *who is making this request?* and *are they allowed to do it?* This ABB exists to provide those answers as a shared, reusable capability rather than leaving each building block to solve identity and access independently. It covers the full lifecycle of identity (provisioning, authentication, authorisation, federation, credential management, and decommissioning) for both human users and non-human workloads such as AI agents, services, and automation pipelines. 


### 2  Building block

#### 2.1  Component Diagram

The diagram below shows the full scope boundary of the Identity & Access Management ABB. The central Identity Lifecycle group contains provisioning, credential management, and decommissioning. The Authentication group handles token issuance and validation. The Authorisation group evaluates access policies. The Federation group enables trust across organisational and cloud boundaries. Two cross-cutting sub-ABBs (Observability and Governance & Policy) span the bottom and right of the diagram.

![ABB-001 Identity & Access Management Component Diagram](./components.png)

#### 2.2  Fundamental functionality

- **Identity Provisioning.** Creates and manages identity objects for human users, non-human workloads, and service principals. Assigns identity type, owner, sponsor, and lifecycle metadata.
- **Credential Management.** Issues, rotates, and revokes credentials. Supports certificate-based, token-based, and credential-less (federated) authentication flows. Enforces no-stored-secrets policies for workload identities.
- **Identity Decommissioning.** Disables and removes identities at end of lifecycle. Ensures orphaned identities are detected and revoked through automated expiry and attestation reviews.
- **Token Issuance.** Issues short-lived security tokens after successful authentication. Tokens carry claims (identity, roles, scopes) consumed by downstream authorisation decisions.
- **Token Validation.** Verifies token integrity, issuer trust, expiry, audience, and claim content on every request. Rejects expired, tampered, or improperly scoped tokens.
- **Multi-Factor Authentication.** Provides step-up authentication when risk signals or policy require a higher assurance level. Supports multiple factor types (possession, biometric, knowledge).
- **Policy Evaluation Engine.** Evaluates access requests against a policy set combining role assignments, attribute conditions, risk signals, and contextual factors (location, device, time). Returns permit, deny, or step-up decisions.
- **Role & Permission Management.** Defines and assigns roles with scoped permissions. Supports role-based access control (RBAC) and attribute-based access control (ABAC). Enforces separation of duties and least privilege.
- **Conditional Access.** Applies real-time policy decisions that evaluate session risk, device compliance, location, and identity risk score. Can block, allow, or require step-up authentication.
- **Identity Federation.** Establishes trust relationships with external identity providers, partner organisations, and cloud platform identity services. Enables cross-boundary authentication without credential sharing.
- **Workload Identity Federation.** Enables non-human workloads to obtain tokens from a trusted identity provider using platform-native assertions (e.g. compute metadata, signed runtime claims) without stored secrets.
- **Directory Services.** Provides a centralised identity store (users, groups, roles, service principals) that all authentication and authorisation components query. Supports group-based and attribute-based lookups.

#### 2.3  Attributes

- **Assurance.** Supports tiered identity and authentication assurance levels, including phishing-resistant multi-factor authentication (FIDO2/WebAuthn, passkeys) for high-risk operations.
- **Availability.** Authentication and token validation are on the critical path for every other building block, so the ABB is designed for high availability with no single point of failure.
- **Low latency.** Token validation and policy decisions are evaluated in-line on each request and must add minimal overhead.
- **Consistency.** Identity, role, and policy state is applied uniformly across all consuming building blocks regardless of platform or location.
- **Auditability.** Every authentication, authorisation, and lifecycle event is recorded immutably for security and compliance review.

#### 2.4  Semantic

"Identity & Access Management" is the architectural trust anchor for the platform. It does not own business logic; it answers *who is making this request* and *are they allowed to do it* on behalf of every other building block, so that identity and access are solved once as a shared capability rather than re-implemented per service. It treats human users and non-human workloads (services, AI agents, automation) as first-class identities under a single policy model.

#### 2.5  Identity & Access Management

- Administrative operations on the IAM platform itself (identity creation, role assignment, policy and federation changes) require least-privilege, just-in-time, and audited privileged access — the IAM ABB holds itself to the same controls it provides to others.
- No implicit trust is granted by network location; every request, including internal and administrative ones, is authenticated and authorised per session (Zero Trust).
- Workload identities authenticate without stored secrets via workload identity federation; standing credentials are avoided in favour of short-lived tokens.

#### 2.6  Observability

- Emit authentication outcomes, token issuance/validation events, policy decisions, and identity lifecycle events as structured telemetry (interface I8).
- Surface privilege-escalation, anomalous sign-in, and impossible-travel signals for security operations and continuous access evaluation.
- Provide dashboards for sign-in success/failure rates, MFA coverage, conditional-access decisions, and orphaned-identity counts.

#### 2.7  Governance & Policy Enforcement

- Enforce joiner/mover/leaver and non-human-identity lifecycle policy, including periodic access attestation and automated revocation of orphaned identities.
- Enforce separation-of-duties and least-privilege constraints at role-assignment and policy-evaluation time.
- Feed sign-in logs, conditional-access logs, and access-review evidence to the Governance ABB for regulatory reporting (interface I9).


### 3  Interfaces

#### 3.1  Overview

The contracts are the Integration Points above.

#### 3.2  Interoperability

Tokens and claims follow open standards (OAuth 2.1, OpenID Connect, SAML for legacy federation) so any consuming building block can validate identity without bespoke coupling to a specific IAM product. Federation trust is established with external identity providers and cloud platform identity services, allowing cross-boundary authentication without credential sharing. Workload identity federation lets workloads on any compliant platform exchange a native assertion for a token.

#### 3.3  Dependent building blocks

| ABB | Required functionality | Named interface |
|-----|----------------------|-----------------|
| Consumer ABBs → ABB-001 IAM | Token issuance, validation, and policy decisions | I1, I2, I3, I4, I5 |
| Workload ABBs → ABB-001 IAM | Secret-less workload identity via federation | I6 |
| External IdP → ABB-001 IAM | Inbound federated authentication | I7 |
| ABB-001 IAM → ABB-002 Observability | Authentication, decision, and lifecycle telemetry | I8 |
| ABB-001 IAM → ABB-003 Governance | Compliance evidence and access-review feed | I9 |


### 4  Mapping

#### 4.1  Mapping to business/organisational entities

- **Identity Provisioning** → Enterprise HR onboarding and offboarding processes.
- **Authentication** → Enterprise single sign-on and multi-factor authentication services.
- **Authorisation** → Enterprise role and permission governance.

#### 4.2  Mapping to business/organisational policies

- **Zero Trust Policy.** Every request is verified regardless of network location. No implicit trust is granted based on network perimeter or previous authentication.
- **Information Security Policy.** Access to all resources is authenticated, authorised, least-privilege, and auditable.
- **Access Review Policy.** Entitlements are periodically attested; orphaned and excessive access is detected and revoked.
- **Credential Policy.** Phishing-resistant factors are required for privileged operations; workload identities use short-lived, secret-less credentials.

#### 4.3  Mapping to capabilities

| Capability ID | Capability Name | Relationship |
|---------------|-----------------|-------------|
| [CAP-004](../../../capabilities/CAP-004/) | Identity Lifecycle Management | `primary` |
| [CAP-005](../../../capabilities/CAP-005/) | Policy-Based Access Control | `primary` |


### 5. Solution Building Block (SBB) Guidance

#### 5.1  Structural Pattern for IAM SBBs

Each IAM SBB should map this ABB to concrete identity products and include:

- Identity store and directory model (users, groups, roles, service principals, workload identities).
- Authentication model covering token issuance/validation, MFA, and conditional access.
- Authorisation model covering RBAC/ABAC policy evaluation and decision points.
- Federation model for external identity providers and workload identity federation.

#### 5.2  Shared Patterns

- Standards-based tokens (OAuth 2.1 / OpenID Connect) rather than proprietary session schemes.
- Phishing-resistant MFA (FIDO2/WebAuthn, passkeys) for privileged and high-risk access.
- Secret-less workload identity via federation in preference to stored credentials.
- Continuous access evaluation that revokes or steps up sessions on risk change.

#### 5.3  Platform-Specific Constraints

Each SBB should define supported authentication protocols, token formats and lifetimes, directory scale limits, federation protocol support, conditional-access signal sources, and operational cost model.


### 6. Revision History

| Version | Date | Change Type | Description |
|---------|------|-------------|-------------|
| 1.0 | 2026-03-07 | Initial Draft | ABB-001 Identity & Access Management ABB created. |
| 1.1 | 2026-06-08 | Completion | Added mandatory sections to conform to the ABB document standard: §2.3 Attributes, §2.4 Semantic, §2.5–2.7 cross-cutting concerns, §3.2 Interoperability, §3.3 Dependent building blocks, §4.3 Capability mapping, and §5 SBB Guidance. |
| 0.2.0 | 2026-12-17 | Revision | Declared components.drawio, folded the summary into this page, and recorded the contracts as integration points with the same digits. |
