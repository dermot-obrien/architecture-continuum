---
title: "Team"
---
# Team

## Definition

A team is the unit that answers for products and platforms, owns the people, process and policy of capabilities, and operates services.

It answers: who do I ask.

![Team at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](team.svg)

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
