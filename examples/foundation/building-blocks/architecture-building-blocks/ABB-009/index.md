---
id: ABB-009
kind: abb
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "ABB-009 Generic AI Service"
sidebar_label: "ABB-009 Generic AI Service"
sidebar_position: 9
governance_zone: foundation
category: Integration
short_name: AIS
realises_capabilities:
  - CAP-045
platform: PL-010
part_of: BC-013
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
    name: "API"
    direction: provided
    type: request
    contract: "A caller asks the service to use a foundation model and receives the answer."
  - id: P02
    name: "MCP"
    direction: provided
    type: request
    contract: "A caller uses the model context protocol to ask the service to use a foundation model and receives the answer."
  - id: P03
    name: "Model inference"
    direction: required
    type: request
    contract: "The service asks an external model host to run inference. The host, including Amazon Bedrock, is outside this block."
---

# ABB-009 Generic AI Service

## Summary

This building block is the logical service a caller uses when it wants a foundation model to answer a prompt. It offers an API and the model context protocol. It needs model inference from a host that sits outside the block. It is the primary realisation of CAP-045.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | API | offered | request | A caller asks the service to use a foundation model and receives the answer. | 01 Service implementation |
| P02 | MCP | offered | request | A caller uses the model context protocol to ask the service to use a foundation model and receives the answer. | 01 Service implementation |
| P03 | Model inference | needed | request | The service asks an external model host to run inference. The host, including Amazon Bedrock, is outside this block. |  |

## Internals

components.drawio draws this part and the integration points. The view is not stamped.

| Part | Description |
|---|---|
| 01 Service implementation | The component that accepts a prompt on the API or the model context protocol, calls model inference, and returns the answer. |

## Risks

| Risk | Description | Arises at | Source |
|---|---|---|---|
| LR-01 | A caller receives an answer with no record of the model that produced it. | 01 Service implementation | R-001 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-055 | The service records the model identifier with the answer it returns. | 01 Service implementation | LR-01 |

## Mapping

| Capability ID | Capability Name | Relationship |
|---|---|---|
| [CAP-045](../../../capabilities/CAP-045/) | Use a Foundation Model | primary |
