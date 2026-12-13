---
sidebar_label: "Exemplars"
status: Draft
version: "0.1"
last_modified: 2026-12-13
author: "Dermot O'Brien"
provenance:
  origin: ai-generated
  review_state: ai-raw
---
# Exemplars

Four pages from one catalogue, the agent-dispatch work dispatcher, written to the current building-block and pattern form. Compare a new or revised ABB, SBB, architecture pattern or reference architecture against the matching one here: its section order, its tables and their columns, its diagram and its views. Each folder holds the page and everything generated from it, so it is also the shape of a finished block or pattern folder.

| Exemplar | Kind | Shows |
|---|---|---|
| [ABB-002 Activity lease](abb/ABB-002/index.md) | ABB | Summary with points of note, numbered features, integration points (offered first, then needed), Internals with parts and internal connections, a scenario, risks with where they arise, and controls with their enforcement points and the risks they mitigate |
| [SBB-001 Git activity lease](sbb/SBB-001/index.md) | SBB | The same form for the SBB that realises ABB-002: it keeps ABB-002's integration point ids, names the code behind each part, and traces each integration point back to the ABB |
| [AP-001 Dispatch](patterns/AP-001-dispatch/index.md) | Architecture pattern | Composition, building blocks with their kind (logical ABB or physical SBB) and group (Runtime or Shared control), connections that name the integration point at each end, scenarios, local risks and controls, and a diagram with risks, controls and scenario layers |
| [RA-001 Components in use](patterns/RA-001-components-in-use/index.md) | Reference architecture | The pattern form at system scope, with evidence for each control |

## What each folder holds

| File | Made by | What it is |
|---|---|---|
| `index.md` | Written | The page: the document, the model and the deck in one |
| `components.drawio` | Model skill, from the page's tables | The composite-structure diagram of a block, or the box-and-line diagram of a pattern, with Structure, Risks, Controls and scenario layers |
| `components.svg` | Model skill `render` | The Structure layer, shown under the Summary |
| `components-risks.svg`, `components-controls.svg` | Model skill `risks-view`, `controls-view` | The diagram with risk and control badges, shown before the Risks and the Controls and Guardrails tables |
| `scenarios.html` | Model skill `animate` | The animated walkthrough of the scenarios, linked from the Scenarios section |

## Conventions the exemplars fix

1. An integration point is a port. Offered means provided and needed means required, in the sense of the [Building Block Document Standard](../building-blocks/standard-building-block-document.md), section 3. A block offers an integration point where a pattern names it as the provider of a connection, and needs one where a pattern names it as the consumer.
2. A pattern's connection attaches to the provider's and the consumer's integration points by id, so the diagram's lines run port to port, and the label on a line is the connection's payload.
3. A building block in a pattern is drawn dashed while it is logical (an ABB with no SBB selected yet) and solid once it is physical (an SBB).
4. Risks are local (`LR-NN`) and name the catalogue risk they come from; controls name the catalogue control and where it is enforced. A risk with no control, or a control that mitigates no listed risk, is stated as a gap on the page, not hidden.
5. The images are SVG with draw.io's embedded PNG fallbacks stripped, which keeps each folder small without changing what a browser shows.

Links from these pages to the rest of the agent-dispatch catalogue are kept as plain text, since only these four pages ship here; links among the four resolve.
