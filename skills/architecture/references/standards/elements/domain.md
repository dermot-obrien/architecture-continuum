---
title: "Domain and subdomain"
---
# Domain and subdomain

## Definition

A domain is the sphere of knowledge and activity a system is about, before any decision about how it is met. A subdomain is a part of a domain: core where the business differentiates, supporting where it is needed but does not, or generic where it is bought or borrowed.

It answers: what is this about.

![Domain and subdomain at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](domain.svg)

## Example

The domain of Harbour Books is bookselling. Three of its subdomains, and what each is worth to the business.

![The bookselling domain, holding three subdomains: Stock, which is core, Catalogue, which is supporting, and Payments, which is generic](domain-example.svg)

| Subdomain | Kind | Why |
|---|---|---|
| Stock | Core | Knowing what can be sent today is where it hopes to beat larger shops. Its model is [BC-001 Stock](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/contexts/BC-001-stock/index.md) |
| Catalogue | Supporting | It needs good book details, and customers do not choose it for them. Its model is [BC-002 Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/contexts/BC-002-catalogue/index.md) |
| Payments | Generic | Every shop takes cards the same way, so it buys this in |

These would be true if Harbour Books had no computers.

## Source

Eric Evans, Domain-Driven Design (2003), with Vaughn Vernon's subdomain classification (2013).

## Where we differ

It is not a page and has no identifier. It is recorded on the bounded context, as `subdomain_kind`, and in a platform's purpose.

## Nearest in ArchiMate

None. The nearest is a grouping.

## Notes

This is Eric Evans's definition in Domain-Driven Design, with Vaughn Vernon's subdomain classification from Implementing Domain-Driven Design. Vernon also gives the rule that joins the two spaces: a subdomain in the demand space (Vernon's problem space) maps to a bounded context in the solution space, ideally one to one, and a context that spans subdomains, or a subdomain split across contexts, is a sign that a boundary is in the wrong place. Nick Tune's Architecture Modernization (2024) is the current treatment: domains and subdomains found by listening tours and EventStorming, a product taxonomy over them, and independent value streams aligned to domains, outcomes and teams. Vlad Khononov's Learning Domain-Driven Design (2021) gives the subdomain kinds their modern reading, and AWS Prescriptive Guidance's decompose-by-subdomain pattern makes the same move for a monolith being taken apart. The bundle's framework document argued that platform replaces domain as the grouping unit, and that holds for ownership. It does not hold for meaning: a platform is an ownership and consumption boundary, a domain is a boundary of subject matter, and the two usually coincide without being the same thing.

In the bundle a domain is not a folder or an identifier. It is recorded in two places: the subdomain classification of each bounded context, `subdomain_kind: core | supporting | generic`, and the domain a platform serves, named in the platform's purpose. A domain is realised by one or more platforms and is never owned by more than one.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

It has no page of its own in a catalogue, so it has no fields. The relationships below name the fields of other elements that record it.

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Domain and subdomain](domain.md) | maps to | [Bounded context](bounded-context.md) | `subdomain_kind` |

<!-- end generated -->
