---
# One template for an architecture pattern, a reference architecture or a solution architecture.
# The Building Block Document Standard, section 8, says which file owns what.
# Front matter holds identity and the diagram declaration. The tables own what exists.
# Integration point ids are P and two digits, P01 onward. Do not use I1.
kind: pattern
title: "<AP-NNN | RA-NNN | SA-NNN> <Name>"
sidebar_label: "<id> <Name>"
pattern_type: "<architecture-pattern | reference-architecture | solution-architecture>"
pattern_scope: "<problem | domain | capability-area | platform | application | epic>"
status: Draft
version: "0.1"
last_modified: "2026-12-17"
author: "<author>"
provenance:
  origin: ai-generated
  review_state: ai-raw
model:
  diagram: components.drawio
---

# <id> <Name>

## Summary

<!--
One opening section, after the heading: what the pattern is, the problem it answers,
what it composes, and at most five points of note. No tables, no list of components,
no headings and no images. A decision pack prints this section in place of the document.
-->

<Two or three sentences.>

## Composition

<!--
The picture of the Building Blocks and Connections tables. Text first, then the view.
components.drawio owns layout only. Change the tables, then sync, validate, render and stamp.
There is no summary.md and no second diagram of the same structure.
-->

<One sentence on what the component view shows.>

![<id> components](./components.svg)

The draw.io source is [components.drawio](./components.drawio).

## Building Blocks

<!--
Every box. An architecture pattern uses architecture building blocks, architecture patterns
and local roles, drawn dashed while logical. A reference or solution architecture uses
solution building blocks, reference architectures and local roles, drawn solid.
Kind is logical, physical or external. An external row is outside the pattern.
-->

| Building Block | Kind | Group | Role in this pattern | Source |
|---|---|---|---|---|
| ABB-NNN <Name> | logical | Runtime | <role> | loose |

## Connections

<!--
Each line joins a needed integration point to an offered one. The ids are P01, P02,
and so on, the ids on the building block's own page. Do not write I1.
-->

| Connection | Consumer | Consumer integration point | Provider | Provider integration point | Purpose | Kind |
|---|---|---|---|---|---|---|
| IF-01 | <consumer> | P01 | <provider> | P01 | <purpose> | request |

## Risks

<!--
Why the controls exist. Risk ids are local, LR-01. Arises at names the blocks.
Every listed risk has a control whose Mitigates cell names it, or is an accepted gap.
-->

| Risk | Description | Arises at | Source | Controls |
|---|---|---|---|---|
| LR-01 | <what can go wrong> | <block> | <register id> | C-01 |

## Controls and Guardrails

<!--
An architecture pattern designs its controls and has no Evidence column.
A reference architecture or a solution architecture adds Evidence: the finding,
test, record or assessment id, or none yet, named as a gap.
Mitigates names the risks above. Every control mitigates at least one.
-->

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-01 | <what is done> | <block> | LR-01 |

## Revisions

| Date | Change |
|---|---|
| 2026-12-17 | First draft. |
