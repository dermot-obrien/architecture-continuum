---
id: SBB-001
kind: sbb
version: "0.2.0"
status: draft
created: "2026-06-06"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "SBB-001 Identity Lifecycle Service (Entra)"
sidebar_label: "SBB-001 Identity Lifecycle Service (Entra)"
sidebar_position: 1
governance_zone: foundation
realises:
  - ABB-001
short_name: Entra IAM
product_mapping:
  - abb_component: Identity Provisioning
    technology: Entra ID Provisioning
    notes: SCIM-based provisioning and Graph API.
  - abb_component: Credential Management
    technology: Entra Workload ID
    notes: Managed identities and federated credentials.
  - abb_component: Identity Decommissioning
    technology: Entra ID Governance
    notes: Automated lifecycle workflows and access reviews.
  - abb_component: Token Issuance
    technology: Entra STS (v2.0)
    notes: OIDC and OAuth 2.0 endpoints.
  - abb_component: Token Validation
    technology: Entra Token Validation
    notes: Middleware-based validation of JWTs.
  - abb_component: Multi-Factor Authentication
    technology: Entra MFA
    notes: Authenticator app, FIDO2, and SMS.
  - abb_component: Policy Evaluation Engine
    technology: Entra Conditional Access
    notes: Signal-based access policy engine.
  - abb_component: Role & Permission Management
    technology: Entra RBAC / App Roles
    notes: Scoped application and directory roles.
  - abb_component: Conditional Access
    technology: Entra CA Policies
    notes: Real-time evaluation of risk and context.
  - abb_component: Identity Federation
    technology: Entra B2B / Federation
    notes: SAML/OIDC federation with external IdPs.
  - abb_component: Workload Identity Federation
    technology: Entra Workload ID FIC
    notes: Federation with K8s and other compute platforms.
  - abb_component: Directory Services
    technology: Entra ID Tenant
    notes: Cloud directory for all principals.
  - abb_component: Observability (cross-cutting)
    technology: Entra Sign-in Logs
    notes: Exported to Azure Monitor/Log Analytics.
  - abb_component: Governance (cross-cutting)
    technology: Entra ID Governance
    notes: Privileged Identity Management (PIM).
technologies:
  - name: Entra ID Provisioning
  - name: Entra Workload ID
  - name: Entra ID Governance
  - name: Entra STS (v2.0)
  - name: Entra Token Validation
  - name: Entra MFA
  - name: Entra Conditional Access
  - name: Entra RBAC / App Roles
  - name: Entra CA Policies
  - name: Entra B2B / Federation
  - name: Entra Workload ID FIC
  - name: Entra ID Tenant
  - name: Entra Sign-in Logs
model:
  diagram: components.drawio
  kind: composite-structure
building_block:
  type: SBB
  abstraction: physical
ports:
  - id: P01
    name: "Token request"
    direction: provided
    type: request
    protocol: "HTTPS"
    contract: "OIDC/OAuth 2.0 token request to Entra STS v2.0 endpoint."
  - id: P02
    name: "Token response"
    direction: required
    type: callback
    protocol: "HTTPS"
    contract: "Issued JWT token containing claims (tid, oid, sub, scp, roles)."
  - id: P03
    name: "Token validation"
    direction: provided
    type: request
    protocol: "HTTPS"
    contract: "Token validation via Entra OpenID Connect metadata and JWKS."
  - id: P04
    name: "Policy evaluation"
    direction: provided
    type: request
    protocol: "Internal"
    contract: "Request evaluation against Entra Conditional Access policy set."
  - id: P05
    name: "Policy decision"
    direction: required
    type: callback
    protocol: "Decision"
    contract: "Real-time allow/block/MFA-step-up signal returned to consumer."
  - id: P06
    name: "Workload identity assertion"
    direction: provided
    type: query
    protocol: "HTTPS"
    contract: "Federated Credential Exchange (FIC) using signed platform assertions."
  - id: P07
    name: "Federation token"
    direction: provided
    type: request
    protocol: "OIDC/SAML"
    contract: "B2B/Federated trust with external identity providers."
  - id: P08
    name: "Event stream"
    direction: required
    type: stream
    protocol: "Diagnostic"
    contract: "Real-time streaming of sign-in and audit logs via Diagnostic Settings."
  - id: P09
    name: "Compliance feed"
    direction: required
    type: event
    protocol: "Compliance"
    contract: "Structured data feeds into Azure Monitor compliance dashboards."
  - id: P10
    name: "Administrative operation"
    direction: provided
    type: request
    protocol: "Graph API"
    contract: "Programmatic or portal-based directory and policy management."
---

# SBB-001 Identity Lifecycle Service (Entra)

## Summary

Realises the IAM ABB (ABB-001) using Microsoft Entra ID as the central identity provider. It provides credential-less authentication via Entra Workload ID and FIC, ensuring secure, secrets-free communication for AI agents and cloud-native services.

- **Identity & Access.** Entra ID with MFA and Workload ID. No long-lived static secrets.
- **Observability.** Entra Sign-in and Audit logs exported via Diagnostic Settings.
- **Governance & Policy.** Entra PIM for JIT elevation and Conditional Access for signal-based enforcement.
- **Federated Credentials Only.** Elimination of client secrets for non-human workloads.
- **Just-In-Time Elevation.** Administrative roles are governed by Entra PIM.

## Integration Points

| Integration point | Name | Direction | Type | Protocol | Contract | Delegates to |
|---|---|---|---|---|---|---|
| P01 | Token request | offered | request | HTTPS | OIDC/OAuth 2.0 token request to Entra STS v2.0 endpoint. |  |
| P02 | Token response | needed | callback | HTTPS | Issued JWT token containing claims (tid, oid, sub, scp, roles). |  |
| P03 | Token validation | offered | request | HTTPS | Token validation via Entra OpenID Connect metadata and JWKS. | 05 Token Validation |
| P04 | Policy evaluation | offered | request | Internal | Request evaluation against Entra Conditional Access policy set. | 07 Policy Evaluation Engine |
| P05 | Policy decision | needed | callback | Decision | Real-time allow/block/MFA-step-up signal returned to consumer. |  |
| P06 | Workload identity assertion | offered | query | HTTPS | Federated Credential Exchange (FIC) using signed platform assertions. |  |
| P07 | Federation token | offered | request | OIDC/SAML | B2B/Federated trust with external identity providers. |  |
| P08 | Event stream | needed | stream | Diagnostic | Real-time streaming of sign-in and audit logs via Diagnostic Settings. |  |
| P09 | Compliance feed | needed | event | Compliance | Structured data feeds into Azure Monitor compliance dashboards. |  |
| P10 | Administrative operation | offered | request | Graph API | Programmatic or portal-based directory and policy management. |  |

## Internals

components.drawio draws these parts and the integration points.

| Part | Description |
|---|---|
| 01 Identity Provisioning | Entra ID Provisioning. SCIM-based provisioning and Graph API. |
| 02 Credential Management | Entra Workload ID. Managed identities and federated credentials. |
| 03 Identity Decommissioning | Entra ID Governance. Automated lifecycle workflows and access reviews. |
| 04 Token Issuance | Entra STS (v2.0). OIDC and OAuth 2.0 endpoints. |
| 05 Token Validation | Entra Token Validation. Middleware-based validation of JWTs. |
| 06 Multi-Factor Authentication | Entra MFA. Authenticator app, FIDO2, and SMS. |
| 07 Policy Evaluation Engine | Entra Conditional Access. Signal-based access policy engine. |
| 08 Role & Permission Management | Entra RBAC / App Roles. Scoped application and directory roles. |
| 09 Conditional Access | Entra CA Policies. Real-time evaluation of risk and context. |
| 10 Identity Federation | Entra B2B / Federation. SAML/OIDC federation with external IdPs. |
| 11 Workload Identity Federation | Entra Workload ID FIC. Federation with K8s and other compute platforms. |
| 12 Directory Services | Entra ID Tenant. Cloud directory for all principals. |
| 13 Observability (cross-cutting) | Entra Sign-in Logs. Exported to Azure Monitor/Log Analytics. |
| 14 Governance (cross-cutting) | Entra ID Governance. Privileged Identity Management (PIM). |

### Internal Connections

A connection runs from the integration point to the part it delegates to, or from that part out through a needed integration point.

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | P03 Token validation | 05 Token Validation | Token validation | request |
| IC-02 | P04 Policy evaluation | 07 Policy Evaluation Engine | Policy evaluation | request |

## Additional Information

### 1  Purpose

This SBB realises the logical [ABB-001 Identity & Access Management](../../architecture-building-blocks/ABB-001/) using Microsoft Entra ID. It provides the core mechanism for assigning and managing identities for AI agents, services, and human users within the cloud-native ecosystem.

### 2  Building block

#### 2.1  Component Diagram

The diagram below shows the physical realisation of the IAM ABB using Entra ID services. The Entra ID Tenant serves as the central directory store. Workload identities are managed via Entra Workload ID using Federated Credential Exchange (FIC). Administrative access is governed by Entra PIM.

![SBB-001 Identity Lifecycle Service (Entra) Component Diagram](./components.png)

#### 2.2  Product mapping (ABB → SBB)

| ABB Component | SBB Product / Service | Notes |
|---------------|----------------------|-------|
| Identity Provisioning | Entra ID Provisioning | SCIM-based provisioning and Graph API. |
| Credential Management | Entra Workload ID | Managed identities and federated credentials. |
| Identity Decommissioning | Entra ID Governance | Automated lifecycle workflows and access reviews. |
| Token Issuance | Entra STS (v2.0) | OIDC and OAuth 2.0 endpoints. |
| Token Validation | Entra Token Validation | Middleware-based validation of JWTs. |
| Multi-Factor Authentication | Entra MFA | Authenticator app, FIDO2, and SMS. |
| Policy Evaluation Engine | Entra Conditional Access | Signal-based access policy engine. |
| Role & Permission Management | Entra RBAC / App Roles | Scoped application and directory roles. |
| Conditional Access | Entra CA Policies | Real-time evaluation of risk and context. |
| Identity Federation | Entra B2B / Federation | SAML/OIDC federation with external IdPs. |
| Workload Identity Federation | Entra Workload ID FIC | Federation with K8s and other compute platforms. |
| Directory Services | Entra ID Tenant | Cloud directory for all principals. |
| **Observability (cross-cutting)** | Entra Sign-in Logs | Exported to Azure Monitor/Log Analytics. |
| **Governance (cross-cutting)** | Entra ID Governance | Privileged Identity Management (PIM). |

#### 2.3  Key design decisions

- **Federated credentials only.** No static secrets (client secrets or passwords) are permitted for workload-to-workload communication.
- **Just-in-time (JIT) admin.** Administrative roles are not permanently assigned; they require Entra PIM elevation with approval.
- **Modern auth only.** Legacy protocols (NTLM, Basic Auth) are disabled at the tenant level.

#### 2.4  Message flow

1. **Assertion.** A workload (e.g. K8s pod) generates a platform-native identity assertion.
2. **Exchange.** The workload sends the assertion to the Entra STS endpoint.
3. **Verification.** Entra STS verifies the assertion against the configured trust relationship.
4. **Issuance.** Entra STS issues a short-lived OIDC/OAuth JWT token.
5. **Consumption.** The workload presents the token to a target building block.

#### 2.5  Identity & Access Management

- **Microsoft Entra ID.** The tenant is the identity provider for all human and workload principals; OIDC and OAuth 2.0 are the standard authentication protocols.
- **Entra Workload ID (Federated Identity Credentials).** Workloads authenticate without stored secrets by exchanging platform-native assertions for tokens.
- **Phishing-resistant MFA.** FIDO2 security keys and passkeys are required for privileged and high-risk operations.
- **Entra Privileged Identity Management (PIM).** Administrative access is just-in-time, approval-gated, and time-bound.

#### 2.6  Observability

- **Entra sign-in and audit logs.** Streamed via Diagnostic Settings to Azure Monitor / Log Analytics for retention and query.
- **Azure Monitor Workbooks.** Dashboards for sign-in success/failure, MFA coverage, and Conditional Access outcomes.
- **Microsoft Entra ID Protection.** Surfaces risk detections (leaked credentials, impossible travel) to drive continuous access evaluation.

#### 2.7  Governance & Policy Enforcement

- **Entra Conditional Access.** Central enforcement of Zero Trust access policy on every sign-in based on risk, device, and location signals.
- **Entra ID Governance (Access Reviews & Entitlement Management).** Periodic attestation of access and automated joiner/mover/leaver lifecycle.
- **Privileged Identity Management.** Audited, time-bound elevation with retained evidence for regulatory compliance.

### 3  Interfaces

#### 3.1  Overview

The contracts are the Integration Points above.

#### 3.2  Dependent building blocks

| SBB Dependency | Product / Service | Interface |
|----------------|------------------|-----------|
| Consumer SBBs → SBB-001 | Entra STS token issuance and validation | I1, I2, I3 |
| SBB-001 → [SBB-002](../SBB-002/) Observability | Azure Monitor / Log Analytics log sink | I8, I9 |
| SBB-001 → [SBB-003](../SBB-003/) Policy Decision | Governance and policy evidence | I9 |

### 4  Mapping

#### 4.1  Entity mapping

- **Workload** → Azure Container Apps / AKS Service Account.
- **Identity Provider** → Microsoft Entra ID Tenant.

#### 4.2  Policy mapping

- **Zero Trust Policy.** Enforced via Entra Conditional Access and Federated Identity Credentials.

### 5. ABB Traceability

This SBB realises [ABB-001 Identity & Access Management](../../architecture-building-blocks/ABB-001/). Every component in the parent ABB's Section 2.2, including the mandatory cross-cutting concerns, is accounted for by an Entra product or service.

| ABB Capability | SBB Realisation |
|----------------|-----------------|
| Identity Provisioning | Entra ID Provisioning (SCIM and Graph API). |
| Credential Management | Entra Workload ID (managed identities and federated credentials). |
| Identity Decommissioning | Entra ID Governance (automated lifecycle workflows and access reviews). |
| Token Issuance | Entra STS v2.0 (OIDC and OAuth 2.0 endpoints). |
| Token Validation | Entra token validation (JWT validation via OIDC metadata and JWKS). |
| Multi-Factor Authentication | Entra MFA (Authenticator, FIDO2, passkeys). |
| Policy Evaluation Engine | Entra Conditional Access (signal-based policy engine). |
| Role & Permission Management | Entra RBAC / App Roles (scoped application and directory roles). |
| Conditional Access | Entra CA Policies (real-time risk and context evaluation). |
| Identity Federation | Entra B2B / Federation (SAML/OIDC with external IdPs). |
| Workload Identity Federation | Entra Workload ID FIC (federation with Kubernetes and other compute platforms). |
| Directory Services | Entra ID Tenant (cloud directory for all principals). |
| Observability (cross-cutting) | Entra sign-in logs exported to Azure Monitor / Log Analytics. |
| Governance (cross-cutting) | Entra ID Governance and Privileged Identity Management (PIM). |

### 6. Revision History

| Version | Date | Change Type | Description |
|---------|------|-------------|-------------|
| 1.0 | 2026-03-07 | Initial Draft | Retrospective standardisation of SBB-001. |
| 1.1 | 2026-06-08 | Guidance | Conformed to the SBB document standard: removed the Document Control table and horizontal rules, added §2.5–2.7 cross-cutting sections, §3.2 dependent building blocks, and §5 ABB traceability. |
| 0.2.0 | 2026-12-17 | Revision | Declared components.drawio, folded the summary into this page, and recorded the contracts as integration points with the same digits. |
