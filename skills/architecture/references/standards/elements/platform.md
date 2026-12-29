---
title: "Platform"
---
# Platform

## Definition

A platform is a team-owned, boundary-defined, self-service unit of capability. It owns outcomes, provides capabilities, holds the building blocks that realise them and offers products to consumers outside it.

It answers: who owns and provides it.

![Platform at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](platform.svg)

## Example

[PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md) is owned by the Shop Systems team and answered for by the Head of Retail. It provides two capabilities, [CAP-001 Selling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-001-selling/index.md) and [CAP-002 Stock availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-002-stock-availability/index.md), and offers two products, [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) and [PRD-002 Book Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-002-book-catalogue/index.md). Harbour Books has [three more platforms](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/README.md), one in each of the other bands.

![The Bookselling platform, holding the capabilities it provides, the products it offers and the building blocks that realise its capabilities](platform-example.svg)

## Source

Platform engineering: Evan Bottcher (2018), Team Topologies (2nd edition, 2025) and the CNCF Platforms White Paper (2023).

## Where we differ

A platform is not itself a product: it offers products. It has one executive owner and one owning team, both required, and sits in one band.

## Nearest in ArchiMate

Grouping. ArchiMate has no element for a unit of ownership.

## Notes

The definition is platform engineering's. Evan Bottcher's digital platform is "a foundation of self-service APIs, tools, services, knowledge and support which are arranged as a compelling internal product"; Team Topologies (second edition, 2025) gives the platform team, the Thinnest Viable Platform and the interaction modes; the CNCF Platforms White Paper (2023) gives the attributes a platform should show and the CNCF Platform Engineering Maturity Model (2023 onward) measures a platform on investment, adoption, interfaces, operations and measurement; Gregor Hohpe's Platform Strategy (2024) argues that a platform drives innovation through harmonisation and warns that in-house platforms fail when they restrict rather than enable. The bundle keeps the executive owner and the owning team as required fields because ownership is the point of the level.

In the bundle a platform is `PL-NNN`, authored by `/architecture platform` to the [platform standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/platforms/platform-standard.md), with `owns_outcomes`, `provides_capabilities` and `contains_bounded_contexts`. It sits in one `band`, with an `order` within it, and has its own `layers` inside it, such as infrastructure, data, domain, application and experience; an architecture building block names the layer it sits in. The front matter is in the [frontmatter standard §6.3](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `platform`, checked by [`platform.schema.json`](../schemas/v1.1.0/platform.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `strategic_owner` | Yes | text | The executive accountable for the platform. |
| `band` |  | an identifier, `BD-NNN` | The band that holds the platform. A platform depends only on platforms in its own band or a lower one, through their contracts; dependencies are read from the context map. |
| `order` |  | a whole number | The platform's place within its band, 0 first. |
| `layers` |  | a list: `name`, `order` (optional), `description` (optional) | The layers inside this platform, bottom first, such as infrastructure, data, domain, application and experience. Names are the platform's own; an ABB names the layer it sits in. |
| `landscape` |  | an identifier, `LS-NNN` | Deprecated: use band. The platform landscape the platform belongs to. |
| `layer` |  | an identifier, `LY-\d+` | Deprecated: use band and order. The landscape layer that holds the platform, as declared in the landscape's layers. |
| `owns_outcomes` |  | a list: an identifier, `OC-NNN` | The outcomes the platform owns. |
| `provides_capabilities` | Yes | a list: an identifier, `CAP-NNN` | The capabilities the platform provides. |
| `contains_bounded_contexts` |  | a list: an identifier, `BC-NNN` | Optional. The bounded contexts the platform uses inside it. Derived from part_of on the context: omit it, or keep it agreeing. |
| `slos` |  | a list: `name`, `target` | The service levels the platform commits to, each with its target. |
| `self_service_interfaces` |  | a list: text | The ways a consumer uses the platform without asking anyone. |
| `consuming_teams` |  | a list: text | The teams outside the platform that use it. |
| `tier` |  | one of `solo`, `growth`, `scale` | How large the platform is, where the business sizes them. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Band](band.md) | holds, in order | [Platform](platform.md) | `platform.band` |
| [Architecture building block](abb.md) | belongs to | [Platform](platform.md) | `abb.platform` |
| [Outcome](outcome.md) | owned by | [Platform](platform.md) | `outcome.owned_by_platform`, `platform.owns_outcomes` |
| [Product](product.md) | offered by | [Platform](platform.md) | `product.platform` |
| [Organisation unit](organisation-unit.md) | groups | [Platform](platform.md) | `organisation-unit.platforms` |
| [Platform](platform.md) | provides | [Capability](capability.md) | `platform.provides_capabilities`, `capability.provided_by_platform` |
| [Platform](platform.md) | has, in order | Layer | `platform.layers` |
| [Platform](platform.md) | may contain | [Bounded context](bounded-context.md) | `platform.contains_bounded_contexts`, `bounded-context.part_of` |
| [Platform](platform.md) | depends on (derived) | [Platform](platform.md) | derived, never stored |
| [Platform](platform.md) | owned by | [Team](team.md) | `envelope.owner` |

<!-- end generated -->
