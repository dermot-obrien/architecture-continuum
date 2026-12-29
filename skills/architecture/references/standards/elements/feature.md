---
title: "Feature"
---
# Feature

## Definition

A feature is something a product does that its users value, stated in the product's own terms and small enough that one story can deliver it.

It answers: which part of the product meets this need.

![Feature at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](feature.svg)

## Example

[FE-001 Stock on the book page](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/features.csv) says whether a book can be sent today and which branches have it. It belongs to [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md), meets [UC-001 See whether a book can be sent today](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/use-cases/UC-001-see-if-a-book-can-be-sent/index.md), and is implemented by [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md). It is small enough to be a row of a register, with no page of its own.

## Source

Product management practice, and the stream of change in Team Topologies.

## Where we differ

It is the joint between a use case and the services that fulfil it. In SAFe a feature is a unit of work. Here it is what the product does, whether or not anyone is working on it.

## Nearest in ArchiMate

Application service.

## Notes

[From a use case to a solution](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/continuum.md#from-a-use-case-to-a-solution) says why the feature is the joint. Its services may sit in one bounded context or several, where contexts are used.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `feature`, checked by [`feature.schema.json`](../schemas/v1.1.0/feature.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `what` |  | text | What the feature does, in the product's terms. |
| `part_of` | Yes | an identifier, `PRD-NNN` | The product that has the feature. The inverse of features on the product. |
| `fulfils` |  | a list: an identifier, `UC-NNN` | The use cases the feature fulfils. The inverse of fulfilled_by_features on the use case. |
| `implemented_by` |  | a list: an identifier | The services that implement the feature, by slug, in one or more bounded contexts. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Product](product.md) | has | [Feature](feature.md) | `product.features`, `feature.part_of` |
| [Feature](feature.md) | fulfils | [Use case](use-case.md) | `feature.fulfils`, `use-case.fulfilled_by_features` |
| [Feature](feature.md) | implemented by | [Service](service.md) | `feature.implemented_by` |

<!-- end generated -->
