---
title: "Organisation unit"
---
# Organisation unit

## Definition

An organisation unit is a part of the business as it is managed. It groups platforms by membership only, so a reorganisation moves platforms between units and renames nothing else.

It answers: who manages and funds these platforms.

![Organisation unit at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](organisation-unit.svg)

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
