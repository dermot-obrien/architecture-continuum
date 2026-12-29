---
title: "Organisation unit"
---
# Organisation unit

## Definition

An organisation unit is a part of the business as it is managed. It groups platforms by membership only, so a reorganisation moves platforms between units and renames nothing else.

It answers: who manages and funds these platforms.

![Organisation unit at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](organisation-unit.svg)

## Example

Harbour Books has two.

![Two organisation units as columns across four bands as rows, each platform where its unit and band meet](organisation-unit-example.svg)

| Unit | Platforms | Their bands |
|---|---|---|
| [OU-001 Retail](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/units/OU-001-retail/index.md) | [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md), [PL-004 Website and Tills](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-004-website-and-tills/index.md) | Business, Channels |
| [OU-002 Technology](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/units/OU-002-technology/index.md) | [PL-002 Accounts and Payments](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-002-accounts-and-payments/index.md), [PL-003 Hosting and Sign-in](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-003-hosting-and-sign-in/index.md) | Shared services, Foundations |

If payments moved to a finance division, one line would change here. The bands would not, because what depends on payments would be the same.

## Source

TOGAF Standard, 10th Edition, organisation unit.

## Where we differ

It is kept apart from bands, because a band says what may depend on what and a unit says who manages it.

## Nearest in ArchiMate

Business actor.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `organisation-unit`, checked by [`organisation-unit.schema.json`](../schemas/v1.1.0/organisation-unit.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `part_of` | Yes | an identifier, `EN-NNN`, or an identifier, `OU-NNN` | Stored. The enterprise, or the unit this one is part of. |
| `unit_type` |  | text | A label for the kind of unit, such as division, segment or team of teams. Not a type the schema checks. |
| `platforms` |  | a list: an identifier, `PL-NNN` | Stored. The platforms this unit groups. Membership only. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Organisation unit](organisation-unit.md) | part of | [Enterprise](enterprise.md) | `organisation-unit.part_of` |
| [Organisation unit](organisation-unit.md) | groups | [Platform](platform.md) | `organisation-unit.platforms` |
| [Organisation unit](organisation-unit.md) | part of | [Organisation unit](organisation-unit.md) | `organisation-unit.part_of` |

<!-- end generated -->
