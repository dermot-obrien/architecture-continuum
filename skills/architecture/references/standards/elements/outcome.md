---
title: "Outcome"
---
# Outcome

## Definition

An outcome is a measurable business result. One platform owns it, and capabilities make it possible.

It answers: why does any of this exist, and how will we know.

![Outcome at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](outcome.svg)

## Example

[OC-001 Customers order only what we can send](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/outcomes/OC-001-orders-we-can-send/index.md), measured by the share of online orders cancelled for lack of stock: one in twelve today, under 1% wanted. [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md) owns it, and it needs [CAP-002 Stock availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-002-stock-availability/index.md). "Launch a stock system" would not be an outcome, because it could be done and change nothing.

## Source

ArchiMate 3.2, outcome, and TOGAF's Architecture Vision.

## Where we differ

It has an owner and at least one measure, each with an id of its own, so a plan can cite it.

## Nearest in ArchiMate

Outcome.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `outcome`, checked by [`outcome.schema.json`](../schemas/v1.1.0/outcome.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `kpi` | Yes | text | The headline measure of the outcome, in words. |
| `kpi_target` |  | `value`, `unit`, `measurement` (optional) | The value of the measure to reach. |
| `target_date` |  | text | Recommended. The date by which the Outcome's KPI target should be met. Optional because catalogued/seed Outcomes are frequently undated until a Platform commits to a horizon — leave unset rather than fabricate a date. |
| `business_rationale` | Yes | text | Why the result matters to the business. |
| `time_horizon` |  | one of `short`, `medium`, `long` | How far off the outcome is. |
| `measures` |  | a list: `id`, `measure`, `target` (optional), `unit` (optional) | Optional. The outcome's measures, each with an id that planning cites as a criterion and that a consideration may list in its criteria. kpi and kpi_target remain the headline measure; measures[] makes each measure addressable. |
| `owned_by_platform` | Yes | an identifier, `PL-NNN` | The platform that owns the outcome. The inverse of owns_outcomes. |
| `requires_capabilities` |  | a list: an identifier, `CAP-NNN` | The capabilities the outcome needs. |
| `supported_by_use_cases` |  | a list: an identifier, `UC-NNN` | The use cases that support the outcome. The inverse of supports_outcome on the use case. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Use case](use-case.md) | supports | [Outcome](outcome.md) | `use-case.supports_outcome`, `outcome.supported_by_use_cases` |
| [Outcome](outcome.md) | owned by | [Platform](platform.md) | `outcome.owned_by_platform`, `platform.owns_outcomes` |
| [Outcome](outcome.md) | requires | [Capability](capability.md) | `outcome.requires_capabilities`, `capability.required_by_outcomes` |

<!-- end generated -->
