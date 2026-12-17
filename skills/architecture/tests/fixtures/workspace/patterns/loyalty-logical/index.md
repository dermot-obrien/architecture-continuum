---
title: "PAT-006 Loyalty Points"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-008]
---

# PAT-006 Loyalty Points

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| ABB-007 Points Ledger | Holds balances | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | ABB-007 Points Ledger | P01 | Post a points movement | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | Points are posted twice for one purchase | ABB-007 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-01 | The ledger posts a movement only once for a purchase | ABB-007 | LR-01 |
