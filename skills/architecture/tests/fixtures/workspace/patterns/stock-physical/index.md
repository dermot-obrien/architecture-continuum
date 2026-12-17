---
title: "PAT-002 Stock Reservation"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-004]
references:
  - { type: cost-model, path: "cost/stock.csv" }
---

# PAT-002 Stock Reservation

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Kind |
|---|---|---|
| SBB-001 Inventory Ledger | Holds reservations |  |
| Payment provider | Outside the pattern | external |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | SBB-001 Inventory Ledger | P01 | Payment provider | P01 | Ask whether a reservation may be held | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | Stock is promised when the ledger cannot hold it | SBB-001 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-01 | A reservation is written only after the ledger accepts it | SBB-001 | LR-01 | none yet |
