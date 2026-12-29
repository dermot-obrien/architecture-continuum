---
title: "Team"
---
# Team

## Definition

A team is the unit that answers for products and platforms, owns the people, process and policy of capabilities, and operates services.

It answers: who do I ask.

![Team at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](team.svg)

## Example

Four of the teams at Harbour Books, as other elements name them.

![Digital depends on Shop Systems, which depends on Catalogue, because their products depend on each other](team-example.svg)

| Team | Answers for |
|---|---|
| Shop Systems | [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md), [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) and its two services |
| Catalogue | [PRD-002 Book Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-002-book-catalogue/index.md) |
| Digital | [PL-004 Website and Tills](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-004-website-and-tills/index.md), [PRD-003 Online Shop](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-003-online-shop/index.md) |
| Infrastructure | [PL-003 Hosting and Sign-in](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-003-hosting-and-sign-in/index.md) |

Digital depends on Shop Systems. Nobody records that: it follows from Online Shop depending on Stock Availability.

## Source

Team Topologies (2nd edition, 2025), whose four team types it uses.

## Where we differ

It is not a page. Elements name their team, and the dependencies between teams are read from what their building blocks need, never written down.

## Nearest in ArchiMate

Business actor.

## Notes

How a product's work is divided into roles, and which team holds each, is the [Product Operating Model Standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/platforms/standard-product-operating-model.md).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

It has no page of its own in a catalogue, so it has no fields. The relationships below name the fields of other elements that record it.

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Capability](capability.md) | people, process, policy owned by | [Team](team.md) | `capability.team` |
| [Product](product.md) | answered for by | [Team](team.md) | `product.team` |
| [Platform](platform.md) | owned by | [Team](team.md) | `envelope.owner` |
| [Service](service.md) | operated by | [Team](team.md) | `service.operated_by` |
| [Team](team.md) | depends on (derived) | [Team](team.md) | derived, never stored |

<!-- end generated -->
