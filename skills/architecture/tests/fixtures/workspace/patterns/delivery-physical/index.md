---
title: "PAT-003 Delivery Scheduling"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-005]
references:
  - { type: cost-model, path: "cost/delivery.csv" }
  - { type: evidence, path: "trials/delivery/" }
---

# PAT-003 Delivery Scheduling

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| SBB-002 Delivery Planner | Plans rounds | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | SBB-002 Delivery Planner | P01 | Ask for a delivery round | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | A round is published that no vehicle can run | SBB-002 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-01 | The planner refuses a round it cannot cover | SBB-002 | LR-01 | none yet |
