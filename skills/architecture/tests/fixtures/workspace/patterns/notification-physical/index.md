---
title: "PAT-004 Customer Notification"
document_type: pattern
pattern_scope: capability-area
status: Draft
model:
  diagram: components.drawio
realises: [CAP-006]
references:
  - { type: cost-model, path: "cost/notify.csv" }
  - { type: evidence, path: "trials/notify/" }
---

# PAT-004 Customer Notification

## Summary

Illustrative.

## Building Blocks

<!-- guidance comment with | a | fake | row | -->

| Building Block | Role in this pattern | Source |
|---|---|---|
| SBB-003 Notification Dispatcher | Sends messages | loose |

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | caller | P01 | SBB-003 Notification Dispatcher | P01 | Ask for a message to be sent | request |

## Risks

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | A message is sent to a recipient who was not addressed | SBB-003 | R-01 | C-01 |

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-01 | The dispatcher sends only to the address on the request | SBB-003 | LR-01 | none yet |
