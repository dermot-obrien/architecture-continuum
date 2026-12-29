---
title: "Band"
---
# Band

## Definition

A band is a stratum of an enterprise's platforms, ordered from 0 at the bottom. A platform depends only on platforms in its own band or a lower one, and only through their contracts.

It answers: which platforms may depend on which.

![Band at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](band.svg)

## Source

This standard. The shape is common in platform engineering, and close to TOGAF's Enterprise Continuum applied to an organisation's own estate.

## Where we differ

The order is a rule that is checked, not a way of drawing the picture.

## Nearest in ArchiMate

Grouping.

## Notes

In practice this is TOGAF's Enterprise Continuum applied to an organisation's own estate, and the platform-of-platforms shape that platform engineering describes: higher platforms are customers of lower ones, consumption is self-service and contract-mediated, and a platform with no consumers is retired rather than maintained. A typical set of bands puts foundation and infrastructure at the bottom, shared services above it, data and domain platforms above those, and products and experiences at the top; the names are the business's own. Bands and organisation units are kept apart because they answer different questions: a band says what may depend on what, a unit says who manages and funds it, and mixing them means every reorganisation rewrites the architecture.

The platform landscape (`LS-NNN`, with `LY-n` layers and a platform's `landscape` and `layer`) that this level replaced is deprecated. It still validates, and the stage and dependencies flows still read it for a platform that names no band, so an existing repository keeps working until it moves its platforms into bands.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `band`, checked by [`band.schema.json`](../schemas/v1.1.0/band.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `part_of` | Yes | an identifier, `EN-NNN` | Stored. The enterprise the band belongs to. |
| `order` | Yes | a whole number | The band's place in its enterprise, 0 at the bottom. |
| `adapts` |  | text | Optional. The reference band this one adapts, by name, so a business can rename or split a reference band without losing the link. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Enterprise](enterprise.md) | has, in order | [Band](band.md) | `enterprise.bands`, `band.part_of` |
| [Band](band.md) | holds, in order | [Platform](platform.md) | `platform.band` |

<!-- end generated -->
