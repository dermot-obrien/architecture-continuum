---
title: "Use case"
---
# Use case

## Definition

A use case is a set of behaviours that gives an actor an observable result of value, with the scenarios that are the paths through it.

It answers: who needs to do what, and what do they get.

![Use case at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](use-case.svg)

## Example

[UC-001 See whether a book can be sent today](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/use-cases/UC-001-see-if-a-book-can-be-sent/index.md): an online customer opens a book page, and it says whether the book can be sent today and which branches have it. It supports [OC-001 Customers order only what we can send](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/outcomes/OC-001-orders-we-can-send/index.md). It names no screen design and no technology.

## Source

UML 2.5.1, use cases (clause 18.1).

## Where we differ

It is linked both ways: up to the outcome it supports, and down to the capabilities it requires, the features that fulfil it and the pattern that realises it.

## Nearest in ArchiMate

None. The nearest is a business process or application process that serves an actor.

## Notes

It requires the capabilities that make it possible, which is how demand justifies a capability. It is realised by an architecture pattern, whose scenarios walk the use case's scenarios across the building blocks the use case named as participants, and made concrete by the reference architecture that applies it. The `use-case` skill in [architecture-pattern](https://github.com/dermot-obrien/architecture-pattern) writes it before any design, with participants and interactions in the same model form a pattern uses, so the two can be checked against each other.

A use case names the capability flow it follows in `follows`, written `CAP-NNN/<flow id>`. A pattern scenario names the use case scenario it realises in the same field, written `UC-NNN/<scenario id>`. A use case step may name the architecture building block it needs in `steps[].needs`, written `ABB-NNN`. The platform, the layer and the solution building block are read from that block: its `platform`, its own `layer` (one of its platform's `layers`), and the solution building blocks whose `realises` lists it. Where contexts are used, the context is read from those solution building blocks.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `use-case`, checked by [`use-case.schema.json`](../schemas/v1.1.0/use-case.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `primary_actor` |  | text | Who the use case is for. |
| `secondary_actors` |  | a list: text | Who or what else takes part. |
| `scenario` |  | text | The main success scenario, in prose. |
| `follows` |  | text | The capability flow this use case follows, as CAP-NNN/<flow id>. The same field on a pattern scenario names the use case scenario that scenario realises. |
| `value_stream` |  | text | Optional. The value stream this use case sits on, VS-NNN. The bundle keeps the id rule and does not require a value stream page. |
| `value_stream_stage` |  | text | Optional. The stage of that value stream. Omit it when value_stream is omitted, or when the stage is not known. |
| `steps` |  | a list: `scenario`, `step`, `needs` | Each entry is one step of one scenario and names the architecture building block that step needs. Context, platform, layer and solution building block are read from that block and are not stored on the step. |
| `preconditions` |  | a list: text | What must be true before it starts. |
| `success_criteria` |  | a list: text | How to tell that it worked. |
| `frequency` |  | one of `low`, `medium`, `high` | How often the use case happens. |
| `volume` |  | text | How many times it happens, in numbers. |
| `supports_outcome` |  | an identifier, `OC-NNN` | The outcome the use case serves. |
| `requires_capabilities` |  | a list: an identifier, `CAP-NNN` | The capabilities that make the use case possible: the demand that justifies them. |
| `realised_by` |  | a list: an identifier, `AP-NNN`, or an identifier, `RA-NNN` | The architecture patterns whose scenarios walk this use case's scenarios across building blocks, and the reference architectures that make them concrete. The inverse of serves on the pattern. |
| `fulfilled_by_features` |  | a list: an identifier, `FE-NNN` | The product features that fulfil the use case. The inverse of fulfils on the feature. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Feature](feature.md) | fulfils | [Use case](use-case.md) | `feature.fulfils`, `use-case.fulfilled_by_features` |
| [Use case](use-case.md) | supports | [Outcome](outcome.md) | `use-case.supports_outcome`, `outcome.supported_by_use_cases` |
| [Use case](use-case.md) | requires | [Capability](capability.md) | `use-case.requires_capabilities` |
| [Use case](use-case.md) | realised by | Pattern, of any type | `use-case.realised_by`, `pattern.serves` |

<!-- end generated -->
