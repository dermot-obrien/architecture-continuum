---
title: "PAT-005 Returns"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-007]
references:
  - { type: cost-model, path: "cost/returns.csv" }
---

# PAT-005 Returns

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| SBB-004 Returns Desk | Handles returns | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | SBB-004 Returns Desk | P01 | Open a return | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | A return is accepted for an order that was not sold | SBB-004 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-01 | The desk accepts a return only against a recorded order | SBB-004 | LR-01 | none yet |
