---
id: SBB-004
kind: sbb
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "SBB-004 Generic AI Service (Spring AI)"
sidebar_label: "SBB-004 Generic AI Service (Spring AI)"
sidebar_position: 4
governance_zone: foundation
realises:
  - ABB-009
short_name: Spring AI
technologies:
  - name: Spring Boot 4.2
  - name: Spring AI 2.1.0
  - name: Amazon Bedrock provider
product_mapping:
  - abb_component: Service implementation
    technology: Spring AI 2.1.0 ChatClient on Spring Boot 4.2
    notes: The component. ChatClient accepts the prompt. The Amazon Bedrock provider calls model inference. Bedrock itself is outside this block.
model:
  diagram: components.drawio
  kind: composite-structure
building_block:
  type: SBB
  abstraction: physical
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
    contract: "The Amazon Bedrock provider asks Bedrock to run inference. Bedrock is outside this block."
---

# SBB-004 Generic AI Service (Spring AI)

## Summary

This block realises ABB-009 with Spring AI 2.1.0 on Spring Boot 4.2. ChatClient is the implementation component. The Amazon Bedrock provider is how that component calls model inference. Amazon Bedrock is outside the block.

## Integration Points

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | API | offered | request | A caller asks the service to use a foundation model and receives the answer. | 01 Service implementation |
| P02 | MCP | offered | request | A caller uses the model context protocol to ask the service to use a foundation model and receives the answer. | 01 Service implementation |
| P03 | Model inference | needed | request | The Amazon Bedrock provider asks Bedrock to run inference. Bedrock is outside this block. |  |

## Internals

components.drawio draws this part and the integration points. The view is not stamped.

| Part | Description |
|---|---|
| 01 Service implementation | Spring Boot 4.2 component. Spring AI 2.1.0 ChatClient accepts the prompt on the API or the model context protocol and calls the Amazon Bedrock provider. |

## Risks

| Risk | Description | Arises at | Source |
|---|---|---|---|
| LR-01 | A caller receives an answer with no record of the model that produced it. | 01 Service implementation | R-001 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | How it is met | Evidence |
|---|---|---|---|---|---|
| C-055 | The service records the model identifier with the answer it returns. | 01 Service implementation | LR-01 | ChatClient records the model identifier on the answer before it is returned. | none yet |
