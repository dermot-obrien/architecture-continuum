---
title: "Consideration"
---
# Consideration

## Definition

A consideration is an open question about the architecture with more than one credible answer. It records the options, the criteria that decide between them and what the question affects.

It answers: what have we not decided yet.

![Consideration at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](consideration.svg)

## Example

[CN-001 Should other channels pay for stock answers](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/CN-001-charge-for-stock-answers/index.md) had two credible answers, to charge for each request or to charge nothing, and two criteria to choose by. It was open until [ADR-001 No charge for stock answers](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/decisions/ADR-001-no-charge-for-stock-answers.md) settled it, and it still shows what else was considered.

## Source

This standard. The industry records the decision and leaves the open question informal.

## Where we differ

It is an element of its own because a capability is not decided while a question about it is open, and the definition ladder has to see that.

## Nearest in ArchiMate

None. The nearest is an assessment.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `consideration`, checked by [`consideration.schema.json`](../schemas/v1.1.0/consideration.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `question` | Yes | text | The open question, phrased so that each option is a possible answer to it. |
| `options` |  | a list: `name`, `summary` (optional) | The credible answers. A question with only one credible answer is not a consideration. |
| `criteria` |  | a list: text | What decides between the options. Planning may cite outcome measure ids here. |
| `consideration_status` | Yes | one of `open`, `resolved`, `withdrawn` | open: still to be decided. resolved: settled by the decision record in resolved_by. withdrawn: no longer a question, and it affects nothing. |
| `resolved_by` |  | an identifier, `A?DR-NNN` | The decision record that settles the question. Required when consideration_status is resolved. |
| `affects` | Yes | a list: text | The capabilities, ABBs, SBBs or patterns whose definition waits on this question. Pattern ids follow the repository's pattern series. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Consideration](consideration.md) | affects | [Capability](capability.md) | `consideration.affects` |
| [Consideration](consideration.md) | resolved by | [Decision record](decision-record.md) | `consideration.resolved_by`, `decision-record.resolves` |
| [Consideration](consideration.md) | affects | [Architecture building block](abb.md) | `consideration.affects` |
| [Consideration](consideration.md) | affects | [Solution building block](sbb.md) | `consideration.affects` |
| [Consideration](consideration.md) | affects | Pattern, of any type | `consideration.affects` |

<!-- end generated -->
