---
title: "Enterprise"
---
# Enterprise

## Definition

An enterprise is one business: any collection of organisations that has a common set of goals. It owns the identifier space and holds the bands, in order.

It answers: what does this architecture belong to.

![Enterprise at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](enterprise.svg)

## Example

[EN-001 Harbour Books](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/EN-001-harbour-books/index.md) is a bookshop with one website and four branches. It is one enterprise because the branches and the website share a goal and an owner. If it bought a publisher and ran it separately, the publisher would be a second enterprise with its own identifiers and bands.

## Source

TOGAF Standard, 10th Edition, which defines an enterprise the same way.

## Where we differ

It owns the identifiers of everything in it, and its platforms are arranged in bands. TOGAF says neither.

## Nearest in ArchiMate

None. The nearest is a business actor that stands for the whole organisation.

## Notes

In the bundle an enterprise is `EN-NNN`, a band `BD-NNN` with its `part_of` enterprise and its `order`, and an organisation unit `OU-NNN` with its `part_of` and the `platforms` it groups ([frontmatter standard §6.24 to §6.26](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md)). A platform names its `band` and its `order` within it. Which platform depends on which is not written by hand: it is read from what the platforms' building blocks require, and from the context map where bounded contexts are used, and checked against band order. The rules are in [the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `enterprise`, checked by [`enterprise.schema.json`](../schemas/v1.1.0/enterprise.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `bands` |  | a list: an identifier, `BD-NNN` | Derived. The bands of this enterprise, read from each band's part_of; recorded here only as a convenience. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Organisation unit](organisation-unit.md) | part of | [Enterprise](enterprise.md) | `organisation-unit.part_of` |
| [Enterprise](enterprise.md) | has, in order | [Band](band.md) | `enterprise.bands`, `band.part_of` |

<!-- end generated -->
