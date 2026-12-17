---
title: "PAT-008 Credit Notes Draft"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-009]
flows: [credit-note]
---

# PAT-008 Credit Notes Draft

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| ABB-008 Invoice Composer | Composes credits | loose |
| 07 Dispute Inbox | A role not yet catalogued | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | 07 Dispute Inbox | P01 | ABB-008 Invoice Composer | P01 | Ask for a credit note | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | A credit is raised for a dispute that was not recorded | ABB-008, 07 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-01 | A credit is composed only from a recorded dispute | ABB-008 | LR-01 |
