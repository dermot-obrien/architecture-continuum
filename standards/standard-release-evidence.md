---
document_type: standards
title: "Release Evidence Standard"
classification: internal
version: 1.0.0
status: draft
created: 2026-12-17
last_modified: 2026-12-17
owner: "Architecture Team"
triggers:
  - "Deciding what evidence a release must show"
  - "Recording that a design-stage control is not yet evidenced"
---

# Release Evidence Standard

A release shows the evidence for the design-stage controls of what it releases. For each control, the release cites the finding, test, record or assessment id that shows the control is met, or it writes `none yet` and names that as a gap. An evidenced control and a named gap are both acceptable. A control with neither is not.

This is the same Evidence column the [Building Block Document Standard](building-blocks/standard-building-block-document.md) requires of a realisation, which is an SBB, a reference architecture or a solution architecture. An architecture building block and an architecture pattern design their controls and have nothing built to evidence, so a release of those documents does not invent an Evidence column for them.

This repository does not hold a pipeline that collects the evidence. The record lives on the control.
