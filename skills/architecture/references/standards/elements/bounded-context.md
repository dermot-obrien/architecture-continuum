---
title: "Bounded context"
---
# Bounded context

## Definition

A bounded context is the boundary within which one domain model and one ubiquitous language hold. It is optional. A product or platform uses contexts where several models meet inside it, and each context sits inside exactly one product or platform, around the solution building blocks, services and data stores that share its model.

It answers: which code shares this model, and who alone may write this data.

![Bounded context at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](bounded-context.svg)

## Example

At Harbour Books the word "book" means two things, so there are two contexts.

![Two contexts inside the Bookselling platform. A book is a stock number with copies in one, and a work with editions in the other. The ISBN passes between them](bounded-context-example.svg)

| Context | A book is | Can it run out |
|---|---|---|
| [BC-001 Stock](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/contexts/BC-001-stock/index.md) | A stock number with some copies of it somewhere | Yes |
| [BC-002 Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/contexts/BC-002-catalogue/index.md) | A work by an author, in one or more editions | No |

Each has its own model, and the ISBN is what passes between them. One shared "book" record would have to serve both, and would change whenever either did.

## Source

Eric Evans, Domain-Driven Design (2003).

## Where we differ

Evans says nothing of products or platforms. Placing a context inside one, and making it optional, is ours. It is a boundary of meaning and ownership, not a deployment, and not a step between a capability and its building blocks.

## Nearest in ArchiMate

None. The nearest is a grouping.

## Notes

The source is Evans, with Martin Fowler's summary that DDD "deals with large models by dividing them into different Bounded Contexts and being explicit about their interrelationships". The relationships between contexts are the context map patterns: published language, conformist, customer and supplier, open host service, shared kernel and anti-corruption layer. The cloud vendors now teach the same boundary: the Azure Architecture Center splits strategic DDD (map the domain, set the bounded contexts) from tactical DDD (model inside one context) and sizes a microservice "no smaller than an aggregate and no larger than a bounded context"; AWS's Well-Architected reliability pillar asks for services focused on specific business domains and recommends a bubble context behind an anti-corruption layer for legacy code; the Open Group's O-AA standard (2020) brings bounded contexts and EventStorming into enterprise architecture practice. Team Topologies' Independent Service Heuristics are the lightweight test for a candidate boundary: could this part run as its own product. Inside a context the bundle expects a hexagonal layout: a domain that imports no framework, ports it declares, adapters that implement them, and one composition root per deployable.

In the bundle a bounded context is `BC-NNN`, authored by `/architecture context` to the [bounded context standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/contexts/standard-bounded-context.md), with `part_of` the product or platform, `contains` the SBBs whose `part_of` names it, `ubiquitous_language`, `relationships` and `subdomain_kind`.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `bounded-context`, checked by [`bounded-context.schema.json`](../schemas/v1.1.0/bounded-context.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `part_of` | Yes | an identifier, `PL-NNN`, or an identifier, `PRD-NNN` | Stored. The one product or platform this context is inside. |
| `contains` |  | a list: an identifier, `SBB-NNN`, or an identifier, `ABB-NNN` | Derived. The solution building blocks whose part_of is this context; architecture building blocks are the earlier form, still read. part_of on the block is the stored direction. A page may still list the blocks; when it does, the list agrees with those blocks. |
| `realises_capabilities` |  | a list: an identifier, `CAP-NNN` | Derived. The capabilities realised by the blocks this context contains. realises_capabilities on each block is the stored direction. A page may still list them; when it does, the list agrees with those blocks. |
| `ubiquitous_language` | Yes | a list: `term`, `definition` | The terms the context uses, each with its meaning here. |
| `relationships` |  | a list: `with`, `pattern`, `role` (optional), `notes` (optional) | The other contexts this one relates to, each with its context map pattern and which side this one is on. |
| `subdomain_kind` |  | one of `core`, `supporting`, `generic` | How much the subdomain it covers sets the business apart: core, supporting or generic. |
| `c4_levels` |  | a list: one of `container`, `component` |  |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Product](product.md) | may contain | [Bounded context](bounded-context.md) | `bounded-context.part_of`, `platform.contains_bounded_contexts` |
| [Service](service.md) | part of | [Bounded context](bounded-context.md) | `service.part_of`, `service.composes_contexts` |
| [Domain and subdomain](domain.md) | maps to | [Bounded context](bounded-context.md) | `subdomain_kind` |
| [Store](store.md) | part of | [Bounded context](bounded-context.md) | `store.part_of` |
| [Platform](platform.md) | may contain | [Bounded context](bounded-context.md) | `platform.contains_bounded_contexts`, `bounded-context.part_of` |
| [Bounded context](bounded-context.md) | contains | [Solution building block](sbb.md) | `bounded-context.contains`, `sbb.part_of`, `abb.part_of` |
| [Bounded context](bounded-context.md) | relates to | [Bounded context](bounded-context.md) | `bounded-context.relationships.with` |
| [Bounded context](bounded-context.md) | realises, through its blocks | [Capability](capability.md) | `bounded-context.realises_capabilities` |

<!-- end generated -->
