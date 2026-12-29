---
id: ABB-011
kind: abb
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "ABB-011 Service Mesh and Connectivity"
sidebar_label: "ABB-011 Service Mesh and Connectivity"
sidebar_position: 11
governance_zone: foundation
category: Infrastructure
short_name: MESH
realises_capabilities:
  - CAP-044
platform: PL-011
part_of: BC-011
domains:
  - application
  - technology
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
    name: "Service connectivity"
    direction: provided
    type: request
    contract: "East-west connectivity between registered services, including mutual TLS and traffic policy."
  - id: P02
    name: "Mesh telemetry"
    direction: required
    type: stream
    contract: "Service-to-service latency, error and certificate telemetry."
  - id: P03
    name: "Workload identity"
    direction: required
    type: request
    contract: "A workload identity assertion used to issue the mesh identity. Identity lifecycle stays with ABB-001."
---

# ABB-011 Service Mesh and Connectivity

## Summary

This building block provides service-to-service connectivity: registration, mutual TLS, traffic policy and the telemetry of that path. Network topology, DNS, ingress and egress stay with ABB-008. This block is the primary realisation of CAP-044.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Service connectivity | offered | request | East-west connectivity between registered services, including mutual TLS and traffic policy. | 01 Mesh Control |
| P02 | Mesh telemetry | needed | stream | Service-to-service latency, error and certificate telemetry. |  |
| P03 | Workload identity | needed | request | A workload identity assertion used to issue the mesh identity. Identity lifecycle stays with ABB-001. |  |

## Internals

components.drawio draws these parts and the integration points. The view is not stamped.

| Part | Description |
|---|---|
| 01 Mesh Control | Issues mesh identity, applies traffic policy and records the service-to-service path. |
| 02 Traffic Policy | Holds the rules for routing, retries and mutual TLS between registered services. |

## Mapping

| Capability ID | Capability Name | Relationship |
|---|---|---|
| [CAP-044](../../../capabilities/CAP-044/) | Service Mesh and Connectivity | primary |
