---
title: "Band"
---
# Band

## Definition

A band is one level in the order of an enterprise's platforms, from what everything else runs on, at 0, up to what customers touch. A platform depends only on platforms in its own band or a lower one, and only through their contracts.

It answers: which platforms may depend on which.

![Band at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](band.svg)

## Example

Harbour Books has four bands, a common number for a business of any size.

![Four bands stacked by order. The Online Shop in the top band depends on Stock Availability in the band below it, and nothing depends upwards](band-example.svg)

| Order | Band | What belongs there | Its platform |
|---|---|---|---|
| 3 | [BD-004 Channels](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/BD-004-channels/index.md) | What customers and staff touch | [PL-004 Website and Tills](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-004-website-and-tills/index.md) |
| 2 | [BD-003 Business](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/BD-003-business/index.md) | What makes the business what it is: the books, the stock, the orders | [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md) |
| 1 | [BD-002 Shared services](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/BD-002-shared-services/index.md) | What several parts of the business need and none should build twice | [PL-002 Accounts and Payments](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-002-accounts-and-payments/index.md) |
| 0 | [BD-001 Foundations](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/BD-001-foundations/index.md) | What everything else runs on | [PL-003 Hosting and Sign-in](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-003-hosting-and-sign-in/index.md) |

The website may depend on Bookselling, because it is in a higher band. Bookselling may not depend on the website, so the website can be replaced without touching it.

Other businesses fill the same shape differently:

| Order | A bank | A hospital | A manufacturer |
|---|---|---|---|
| 3 | Mobile app, branches | Patient portal, wards | Dealer portal, factory screens |
| 2 | Lending, deposits | Care, theatres | Planning, assembly |
| 1 | Customer records, payments | Patient records, booking | Parts records, suppliers |
| 0 | Hosting, networks, sign-in | Hosting, networks, sign-in | Hosting, networks, sign-in |

To place a platform, ask what would stop working if it were switched off. The more of the business that would stop, the lower it sits.

## Source

This standard. The shape is common in platform engineering, and close to TOGAF's Enterprise Continuum applied to an organisation's own estate.

## Where we differ

The order is a rule that is checked, not a way of drawing the picture.

## Nearest in ArchiMate

Grouping.

## Notes

In practice this is TOGAF's Enterprise Continuum applied to an organisation's own estate, and the platform-of-platforms shape that platform engineering describes: higher platforms are customers of lower ones, consumption is self-service and contract-mediated, and a platform with no consumers is retired rather than maintained. The names and the number of bands are the business's own. Bands and organisation units are kept apart because they answer different questions: a band says what may depend on what, a unit says who manages and funds it, and mixing them means every reorganisation rewrites the architecture.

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
