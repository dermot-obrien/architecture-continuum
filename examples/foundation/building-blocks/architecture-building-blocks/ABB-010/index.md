---
id: ABB-010
kind: abb
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "ABB-010 Policy-Based Access Control"
sidebar_label: "ABB-010 Policy-Based Access Control"
sidebar_position: 10
governance_zone: foundation
category: Security
short_name: PBAC
realises_capabilities:
  - CAP-005
platform: PL-001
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
    name: "Policy evaluation"
    direction: provided
    type: request
    contract: "Request to evaluate whether an identity may perform a specific action on a specific resource."
  - id: P02
    name: "Policy decision"
    direction: required
    type: callback
    contract: "Permit, deny, or step-up decision returned to the requesting building block."
  - id: P03
    name: "Policy administration"
    direction: provided
    type: request
    contract: "Authoring and distribution of the policy set this block evaluates."
---

# ABB-010 Policy-Based Access Control

## Summary

This building block decides whether an already authenticated identity may perform a specific action on a specific resource. Identity lifecycle, token issuance and federation stay with ABB-001. This block is the primary realisation of CAP-005.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Policy evaluation | offered | request | Request to evaluate whether an identity may perform a specific action on a specific resource. | 01 Policy Evaluation |
| P02 | Policy decision | needed | callback | Permit, deny, or step-up decision returned to the requesting building block. |  |
| P03 | Policy administration | offered | request | Authoring and distribution of the policy set this block evaluates. | 02 Policy Administration |

## Internals

components.drawio draws these parts and the integration points. The view is not stamped.

| Part | Description |
|---|---|
| 01 Policy Evaluation | Evaluates an access request against the current policy set and returns permit, deny, or step-up. |
| 02 Policy Administration | Holds the policy set and the change path that publishes it to evaluation. |

## Mapping

| Capability ID | Capability Name | Relationship |
|---|---|---|
| [CAP-005](../../../capabilities/CAP-005/) | Policy-Based Access Control | primary |
