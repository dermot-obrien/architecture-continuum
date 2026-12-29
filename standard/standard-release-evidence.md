---
document_type: standards
title: "Release Evidence Standard"
classification: internal
version: 1.1.0
status: draft
created: 2026-12-17
last_modified: 2026-12-18
owner: "Architecture Team"
triggers:
  - "Deciding what evidence a release must show"
  - "Recording that a design-stage control is not yet evidenced"
---

# Release Evidence Standard

A release shows the evidence for the design-stage controls of what it releases. For each control, the release cites the finding, test, record or assessment id that shows the control is met, or it writes `none yet` and names that as a gap. An evidenced control and a named gap are both acceptable. A control with neither is not.

This is the same Evidence column the [Building Block Document Standard](building-blocks/standard-building-block-document.md) requires of a realisation, which is an SBB, a reference architecture or a solution architecture. An architecture building block and an architecture pattern design their controls and have nothing built to evidence, so a release of those documents does not invent an Evidence column for them.

A release may also keep one evidence record that cites those controls by `C-NNN`. Each entry names the control and the evidence, or `none yet`.

```yaml
release: "the release this record belongs to"
controls:
  - control: C-001
    evidence: "AS-014"
  - control: C-002
    evidence: none yet
```

`control` is `C-NNN`, from the [Risk and Control Identifiers](standard-risk-control.md). `evidence` is the finding, test, record or assessment id, or `none yet`. `none yet` is a named gap. A control with neither is not acceptable. The record may omit a control the release does not touch. It does not invent a control, and a control may name the cybersecurity outcome it serves on its own page rather than here.

This repository does not hold a pipeline that collects the evidence, and it does not add a workflow that would. The record is written by whoever releases, by hand or with the architecture skill's `bin/evidence.py`, which a pipeline calls with the pages it releases and the evidence its own steps found. The writer takes the controls from the pages' Controls and Guardrails tables, takes each control's evidence from the pipeline or from the page's Evidence cell, writes `none yet` where neither has any, and never adds a control the pages do not name. The shape above is the whole of what this standard adds.
