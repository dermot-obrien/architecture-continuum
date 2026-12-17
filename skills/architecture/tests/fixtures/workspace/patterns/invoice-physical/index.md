---
title: "PAT-007 Invoice Issue"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-009]
flows: [issue-invoice]
references:
  - { type: cost-model, path: "cost/invoice.csv" }
---

# PAT-007 Invoice Issue

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| SBB-005 Invoice Composer | Composes invoices | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | SBB-005 Invoice Composer | P01 | Ask for an invoice | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | An invoice is issued for an amount the order does not support | SBB-005 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-01 | The composer totals only the lines on the order | SBB-005 | LR-01 | none yet |
