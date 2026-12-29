---
id: CAP-045
kind: capability
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "CAP-045 Use a Foundation Model"
sidebar_label: "CAP-045 Use a Foundation Model"
sidebar_position: 45
governance_zone: foundation
level: L3
parent: CAP-008
provided_by_platform: PL-010
components:
  organisation: Platform Integration Team
  people:
    - Integration Architects
    - Service Engineers
  processes:
    - Prompt Handling
    - Answer Return
  technology: Generic AI service, Spring AI ChatClient, Amazon Bedrock provider
maturity:
  current: 1
  target: 3
  assessment_date: "2026-12-17"
  assessor: Architecture Team
realised_by_abbs:
  - ABB-009
---

# CAP-045 Use a Foundation Model

## Summary

A caller can ask a service to use a foundation model and receive an answer. The capability sits in Integration Services because the service offers an API and the model context protocol. ABB-009 is its primary architecture building block.

## 4  ABB Realisation

### 4.2  ABB Mapping

| ABB ID | ABB Name | Relationship | Coverage | Notes |
|--------|----------|-------------|----------|-------|
| [ABB-009](../../building-blocks/architecture-building-blocks/ABB-009/) | Generic AI Service | `primary` | `full` | Offers the API and the model context protocol, and needs model inference from a host outside the block. |
