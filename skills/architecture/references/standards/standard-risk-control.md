---
document_type: standards
title: "Risk and Control Identifiers"
classification: internal
version: 1.1.0
status: draft
created: 2026-12-17
last_modified: 2026-12-18
owner: "Architecture Team"
triggers:
  - "Naming a catalogued risk or control"
  - "Citing a control from a release evidence record"
  - "Deciding what a stage gate at R4 or R5 asks of a control"
  - "Adding a risk or control to the foundation register"
---

# Risk and Control Identifiers

A catalogued risk is `R-NNN` and a catalogued control is `C-NNN`, three digits, allocated by the catalogue that holds them. This standard gives the identifiers and what a citation may say. The foundation catalogues its risks and controls as a register in [examples/foundation/risks-and-controls](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/foundation/risks-and-controls/README.md), one row per id, each harvested word for word from the building block that states it. It does not add risk or control pages.

A risk stated only on one page keeps the local identifier `LR-NN` from the building block document. When that risk is catalogued, the page may cite `R-NNN` as its source. A control on a page may use `C-NNN` when it is catalogued.

A control may cite an external control-framework identifier in `framework`, as that framework prints it. The citation is a string. It does not import the framework's catalogue. The foundation register proposes NIST SP 800-53 Rev. 5 ids for each of its controls, marked `proposed` until an assessor confirms them. It maps onto no other framework.

A control may name the cybersecurity outcome it serves, as `OC-NNN`. The outcome is an outcome of this catalogue. Naming it does not create the outcome.

At definition stages R4 and R5, a control on a physical pattern that realises the capability has evidence, or `none yet` as a named gap. Evidence is the finding, test, record or assessment id that shows the control is met. `none yet` names the gap and satisfies the gate. A control with neither does not. An architecture pattern designs its controls and is not asked for evidence. Where a pattern names no control, the gate asks for none.

The release evidence record cites these control identifiers. The shape of that record is in the [Release Evidence Standard](standard-release-evidence.md). This repository does not collect the evidence.
