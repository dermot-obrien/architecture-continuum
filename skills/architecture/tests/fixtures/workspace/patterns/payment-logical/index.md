---
title: "PAT-001 Payment Handling"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-003]
---

# PAT-001 Payment Handling

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| ABB-002 Payment Gateway | Authorises payments | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | ABB-002 Payment Gateway | P01 | Authorise a payment | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | A payment is taken without a recorded authorisation | ABB-002 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-01 | The gateway records the authorisation decision before funds move | ABB-002 | LR-01 |
