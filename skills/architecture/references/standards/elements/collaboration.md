---
title: "Collaboration"
---
# Collaboration

## Definition

A collaboration is an arrangement of architecture building blocks, solution building blocks, named technologies and pattern documents of any type, drawn together to show how they work with each other.

It answers: how do these things, at different levels, work together.

![Collaboration at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](collaboration.svg)

## Example

[CL-001 A sale reaches the book page](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/patterns/CL-001-a-sale-reaches-the-book-page/index.md) is one picture for the people who run the branches. It shows a pattern, [AP-001 Count from movements](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/patterns/AP-001-count-from-movements/index.md), a logical block, [ABB-002 Sale intake](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-002-sale-intake/index.md), and a built one, [SBB-001 Stock ledger on PostgreSQL](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-001-stock-ledger-postgresql/index.md). It mixes levels on purpose, which neither an architecture pattern nor a reference architecture may do.

![A till, a logical block, a built block and a web page in one picture, from a sale to what a customer reads](collaboration-example.svg)

## Source

UML 2.5.1, collaborations (clause 11.7).

## Where we differ

It may mix levels, which the other three pattern documents may not.

## Nearest in ArchiMate

Application collaboration.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `pattern`, checked by [`pattern.schema.json`](../schemas/v1.1.0/pattern.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `pattern_type` | Yes | one of `architecture-pattern`, `reference-architecture`, `collaboration`, `solution-architecture` | architecture-pattern: technology-agnostic, series AP, composes local roles (not listed), ABBs, and other APs. reference-architecture: technology-specific, series RA, composes local roles (not listed), SBBs, and other RAs. collaboration: series CL, an arrangement of ABBs, SBBs, named technologies (not listed), or any pattern type. solution-architecture: series SA, one consumer's instance of reference architectures. |
| `pattern_scope` |  | one of `problem`, `domain`, `capability-area`, `platform`, `application`, `epic` | The scope the document answers, from one recurring problem or one agent or AI application (application) to a whole platform or epic. |
| `primary_ra` |  | an identifier, `RA-NNN` | On a solution architecture, optional: the reference architecture it is mainly an instance of, as an SBB's primary_abb. When set, the continuum check requires this id to appear in realises_ras. The schema does not require the field and does not check list order. |
| `realises_ras` |  | a list: an identifier, `RA-NNN` | On a solution architecture: every reference architecture it realises, as an SBB's realises_abbs. Required on a solution architecture, with at least one entry. Never an architecture pattern. When primary_ra is set, the continuum check requires that id to appear here. The schema does not check list order. |
| `implements` |  | a list: an identifier, `AP-NNN` | The architecture patterns this reference architecture applies. Legacy, and not required: an RA reuses others by composes. |
| `implemented_by` |  | a list: an identifier, `RA-NNN` | The reference architectures that apply this architecture pattern. |
| `composes` |  | a list: an identifier, `AP-NNN`, or an identifier, `RA-NNN`, or an identifier, `SA-NNN`, or an identifier, `CL-NNN`, or an identifier, `ABB-NNN`, or an identifier, `SBB-NNN` | Catalogued identifiers this pattern lists. An architecture pattern lists AP and ABB. A reference architecture lists RA and SBB. A solution architecture lists RA. A collaboration lists AP, RA, SA, CL, ABB, and SBB. Architecture building blocks and solution building blocks are atomic and compose nothing. A composed pattern is drawn as one collapsed box with drill-in, and its controls are inherited. Local roles and named technologies are not catalogued and are not listed. The inverse is composed_by on the block or pattern. |
| `composed_by` |  | a list: an identifier, `AP-NNN`, or an identifier, `RA-NNN`, or an identifier, `SA-NNN`, or an identifier, `CL-NNN` | The patterns that use this one as a building block. An architecture pattern is used by an architecture pattern or a collaboration. A reference architecture is used by a reference architecture, a solution architecture, or a collaboration. A solution architecture or a collaboration is used by a collaboration. The inverse of composes on the composing pattern. |
| `realises` |  | a list: an identifier, `CAP-NNN` | The capabilities the document is evidence for, read by /architecture stage. |
| `flows` |  | a list: text | The capability flows the document is scoped to; none means all of them. |
| `serves` |  | a list: an identifier, `UC-NNN` | Optional. The use cases this document serves, as UC-NNN, including on a solution architecture. The inverse of realised_by on the use case. |
| `scenarios` |  | a list: `id`, `follows`, `steps` (optional) | The scenarios of this pattern. Each entry's follows names the use case scenario it realises, as UC-NNN/<scenario id>. This is the same field a use case uses to name the capability flow it follows. |
| `author` |  | text | Who wrote the page. |
| `model` |  | `diagram` | Where the page's diagram is, and what kind it is. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Use case](use-case.md) | realised by | Pattern, of any type | `use-case.realised_by`, `pattern.serves` |
| [Consideration](consideration.md) | affects | Pattern, of any type | `consideration.affects` |
| Pattern, of any type | realises | [Capability](capability.md) | `pattern.realises` |
| [Collaboration](collaboration.md) | composes | [Architecture pattern](architecture-pattern.md) | `pattern.composes` |
| [Collaboration](collaboration.md) | composes | [Reference architecture](reference-architecture.md) | `pattern.composes` |

<!-- end generated -->
