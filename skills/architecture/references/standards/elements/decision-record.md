---
title: "Decision record"
---
# Decision record

## Definition

A decision record is one architectural decision: what was decided, why, what else was considered and what follows from it.

It answers: why is it like this.

![Decision record at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](decision-record.svg)

## Example

Harbour Books has two:

| Decision | Because | Accepting |
|---|---|---|
| [ADR-001 No charge for stock answers](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/ADR-001-no-charge-for-stock-answers.md) | Charging would lead channels to keep their own counts | The online margin pays for the branches |
| [ADR-002 Import sales nightly for now](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/ADR-002-import-sales-nightly.md) | Replacing the tills would take a year | Counts that are hours old, recorded as [TD-001 Counts are hours old by the afternoon](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/TD-001-counts-hours-old/index.md) |

The first settles [CN-001 Should other channels pay for stock answers](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/CN-001-charge-for-stock-answers/index.md).

## Source

Michael Nygard, Documenting Architecture Decisions (2011), and MADR.

## Where we differ

It names the consideration it settles, and lists the technical debt it takes on or repays.

## Nearest in ArchiMate

None.

## Notes

Its series is `DR-NNN`, or `ADR-NNN` where a repository keeps that series.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `decision-record`, checked by [`decision-record.schema.json`](../schemas/v1.1.0/decision-record.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `y_statement` | Yes | text | One-sentence summary in Y-statement form: 'In the context of <X>, facing <Y>, we decided for <A> over <B>, to achieve <Q>, accepting <Z>.' |
| `decision_drivers` | Yes | a list: text | What the decision had to satisfy. |
| `considered_options` | Yes | a list: text | The options that were weighed. |
| `decision_outcome` | Yes | text | The option chosen, and why. |
| `consequences` |  | `positive` (optional), `negative` (optional), `neutral` (optional), `technical_debt` (optional) | What follows from the decision: positive, negative, neutral, and any technical debt taken on. |
| `change_type` | Yes | one of `introduce`, `modify`, `retire`, `replace`, `principle` | What the decision does to the architecture. |
| `resolves` |  | a list: an identifier, `CN-NNN` | The considerations the decision settles; the inverse of resolved_by. |
| `affects_artefacts` |  | a list: an identifier | Artefacts whose state is changed by this DR. Empty allowed only when change_type=principle. |
| `repays_debt` |  | a list: an identifier, `TD-NNN` | The technical debt the decision repays. The inverse of repaid_by on the debt item. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Consideration](consideration.md) | resolved by | [Decision record](decision-record.md) | `consideration.resolved_by`, `decision-record.resolves` |
| [Architecture state](architecture-state.md) | has changes decided by | [Decision record](decision-record.md) | `architecture-state.changes.decided_by` |
| [Decision record](decision-record.md) | consequence, repays | [Technical debt](technical-debt.md) | `decision-record.consequences.technical_debt`, `technical-debt.consequence_of`, `decision-record.repays_debt`, `technical-debt.repaid_by` |
| [Decision record](decision-record.md) | affects | Any element | `decision-record.affects_artefacts` |

<!-- end generated -->
