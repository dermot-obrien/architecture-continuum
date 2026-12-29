---
title: "Solution architecture"
---
# Solution architecture

## Definition

A solution architecture is the design that applies one or more reference architectures for one consumer. It binds each of their variation points to a choice and says what happens to every control it inherits from them.

It answers: how is it built for this consumer.

![Solution architecture at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](solution-architecture.svg)

## Example

[SA-001 Stock for the online shop](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/patterns/SA-001-stock-for-the-online-shop/index.md) applies [RA-001 Movements on PostgreSQL](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/patterns/RA-001-movements-on-postgresql/index.md) for one consumer, and settles what that left open.

![The same arrangement again, for one consumer, the Online Shop, with both open choices settled: once a night, and seven years](solution-architecture-example.svg)

| Left open | Chosen here | Why |
|---|---|---|
| How often sales arrive | Once a night | The tills can already do it |
| How long movements are kept | Seven years | The accounts need them that long |

A gift-card balance would have its own solution architecture, and the same reference architecture.

## Source

TOGAF Standard, 10th Edition, solution architecture.

## Where we differ

It names the reference architectures it applies, and is to a reference architecture what a solution building block is to an architecture building block.

## Nearest in ArchiMate

None. It is described with several elements and shown as a view.

## Notes

A solution architecture (`SA-NNN`, `pattern_type: solution-architecture`) is the solution design that instantiates reference architectures for one consumer: it is to a reference architecture what a solution building block is to an architecture building block. It names the reference architectures it realises in `realises_ras`, which is required. `primary_ra` is optional, and when set the continuum check requires that id to appear in `realises_ras`. It binds each of their variation points to a choice, and gives a disposition for every control it inherits from them. An architecture pattern composes local roles, architecture building blocks, and architecture patterns. A reference architecture composes local roles, solution building blocks, and reference architectures. A solution architecture's `composes`, when present, lists reference architectures only. A collaboration composes architecture building blocks, solution building blocks, and any pattern type. Named technologies are written in the document. Local roles and named technologies are not `composes` identifiers. Architecture building blocks and solution building blocks are atomic and compose nothing.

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
| [Solution architecture](solution-architecture.md) | realises | [Reference architecture](reference-architecture.md) | `pattern.primary_ra`, `pattern.realises_ras` |

<!-- end generated -->
