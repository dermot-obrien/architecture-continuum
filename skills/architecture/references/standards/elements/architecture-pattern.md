---
title: "Architecture pattern"
---
# Architecture pattern

## Definition

An architecture pattern is a reusable, technology-agnostic arrangement of building blocks, the interfaces between them and the scenarios that walk across them, at any scope from one recurring problem to a whole platform.

It answers: how is this kind of problem solved, in a form others can build from.

![Architecture pattern at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](architecture-pattern.svg)

## Example

[AP-001 Count from movements](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/patterns/AP-001-count-from-movements/index.md): never store a count, record every movement and add them up when asked. It arranges [ABB-001 Stock ledger](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-001-stock-ledger/index.md) and [ABB-002 Sale intake](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-002-sale-intake/index.md), and names no technology, so it would do as well for a wine merchant with a different database.

![The pattern as two architecture building blocks in a row: sales go into Sale intake, which passes movements to the Stock ledger, which answers with a count](architecture-pattern-example.svg)

## Source

Bass, Clements and Kazman, Software Architecture in Practice, and the design patterns literature behind it.

## Where we differ

Its boxes are local roles, architecture building blocks and other architecture patterns only, which is what keeps it technology-agnostic. The continuum never uses the word pattern on its own.

## Nearest in ArchiMate

None. A pattern is described with several elements and shown as a view.

## Notes

The word comes from Alexander through the design patterns literature: a solution to a recurring problem in a context, with the forces it balances. Len Bass and colleagues add the distinction that matters here: an architectural pattern is a set of constraints on element types and their interactions, not itself an architecture. These kinds are authored by the `pattern` skill in [architecture-pattern](https://github.com/dermot-obrien/architecture-pattern), whose construct has two independent axes:

| Axis | Values | Set how |
|---|---|---|
| Scope | `problem`; `domain`, `capability-area`, `platform`, `application`, `epic` | Declared in front matter as `pattern_scope` |
| Abstraction | `conceptual`, `logical`, `physical`, `mixed` | Derived by `model validate` from the kinds of box, never declared |

On the continuum the type decides the abstraction a document may have: an architecture pattern is conceptual or logical, a reference architecture is physical, and a collaboration is where those types are mixed. A document whose boxes do not fit its type is still being written. Every document declares its type as `pattern_type` (`architecture-pattern`, `reference-architecture`, `collaboration` or `solution-architecture`), takes its identifier from that type's series (`AP-NNN`, `RA-NNN`, `CL-NNN` or `SA-NNN`), so that the kind is read from the identifier alone. `implements` is legacy and not required, and a reference architecture reuses others by `composes`. A repository binds each type in `[suite.pattern.types.*]` of its binding file, each with its label, series and how physical it must be, and `model validate` warns when a document's boxes do not fit its type. Each names the capabilities it realises, and the definition ladder reads them: an architecture pattern at logical abstraction, every box an architecture building block, is what R3 Decided needs; a reference architecture with a cost model, every box a solution building block or technology, is what R4 Buildable needs.

The `pattern` skill itself leaves its documents untyped unless a repository binds types. The continuum does not: a document with no type is not yet on it, because its readers cannot tell whether it is a design to reason from or a build to follow.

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
| [Reference architecture](reference-architecture.md) | applies | [Architecture pattern](architecture-pattern.md) | `pattern.implements`, `pattern.implemented_by` |
| [Collaboration](collaboration.md) | composes | [Architecture pattern](architecture-pattern.md) | `pattern.composes` |
| [Consideration](consideration.md) | affects | Pattern, of any type | `consideration.affects` |
| Pattern, of any type | realises | [Capability](capability.md) | `pattern.realises` |
| [Architecture pattern](architecture-pattern.md) | composes | [Architecture building block](abb.md) | `pattern.composes`, `abb.composed_by` |
| [Architecture pattern](architecture-pattern.md) | composes | [Architecture pattern](architecture-pattern.md) | `pattern.composes` |

<!-- end generated -->
