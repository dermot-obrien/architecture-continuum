---
title: "Technical debt"
---
# Technical debt

## Definition

Technical debt is a shortfall in the architecture or its build, taken on deliberately or accepted once found, that costs something to carry (the interest) and something to put right (the principal).

It answers: what are we living with, and what does it cost.

![Technical debt at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](technical-debt.svg)

## Example

[TD-001 Counts are hours old by the afternoon](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/TD-001-counts-hours-old/index.md) was taken on knowingly by [ADR-002 Import sales nightly for now](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/ADR-002-import-sales-nightly.md). The interest is about three cancelled orders a week. The principal is tills that send each sale and a service to take them. [AST-002 Counted as sold](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/states/AST-002-counted-as-sold/index.md) is the architecture once it is repaid.

## Source

Ward Cunningham's debt metaphor and Martin Fowler's technical debt quadrant.

## Where we differ

Each item is attached to the decision whose consequence it is, not only to a backlog, and to the decision that repays it.

## Nearest in ArchiMate

None. The nearest is an assessment, or a gap.

## Notes

The decision lists the debt among its consequences, the item names the decision, and a later decision that repays it is recorded on both, so a debt is never separated from the reasoning that made it acceptable.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `technical-debt`, checked by [`technical-debt.schema.json`](../schemas/v1.1.0/technical-debt.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `debt_status` | Yes | one of `open`, `scheduled`, `repaid`, `written-off` | open: carried, with no plan to repay yet. scheduled: a repayment is planned. repaid: put right, by the decision in repaid_by. written-off: accepted for good, or gone with what carried it. |
| `quadrant` |  | one of `deliberate-prudent`, `deliberate-reckless`, `inadvertent-prudent`, `inadvertent-reckless` | How the debt was taken on (Fowler's technical debt quadrant). |
| `principal` |  | text | What it would take to put right. |
| `interest` | Yes | text | What carrying it costs, and how that grows. |
| `repayment` |  | text | The plan to repay it, when there is one. |
| `target_date` |  | text | When the debt is meant to be repaid. |
| `consequence_of` | Yes | an identifier, `A?DR-NNN` | The decision the debt is a consequence of: the one that took it on, or, for debt found rather than chosen, the one that accepted it. The inverse of consequences.technical_debt on the decision record. |
| `repaid_by` |  | an identifier, `A?DR-NNN` | The decision that repays the debt. The inverse of repays_debt on the decision record. |
| `affects` | Yes | a list: an identifier | The artefacts that carry the debt: capabilities, building blocks, patterns, services, stores or nodes. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Decision record](decision-record.md) | consequence, repays | [Technical debt](technical-debt.md) | `decision-record.consequences.technical_debt`, `technical-debt.consequence_of`, `decision-record.repays_debt`, `technical-debt.repaid_by` |
| [Technical debt](technical-debt.md) | carried by | Any element | `technical-debt.affects` |

<!-- end generated -->
