---
title: "Capability"
---
# Capability

## Definition

A capability is what the organisation must be able to do, expressed in business terms and independent of how it is done. It is delivered by people, process, policy and technology, and survives a change of any of them.

It answers: what must be possible.

On its own the word means a business capability. The technology that realises one is an architecture building block.

![Capability at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](capability.svg)

## Example

Harbour Books has five.

![A map of five capabilities: Selling, with Stock availability and Online ordering inside it, Taking payment and Running systems](capability-example.svg)

| Capability | Level | Provided by |
|---|---|---|
| [CAP-001 Selling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-001-selling/index.md) | L1 | [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md) |
| [CAP-002 Stock availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-002-stock-availability/index.md), part of Selling | L2 | [PL-001 Bookselling](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-001-bookselling/index.md) |
| [CAP-003 Online ordering](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-003-online-ordering/index.md), part of Selling | L2 | [PL-004 Website and Tills](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-004-website-and-tills/index.md) |
| [CAP-004 Taking payment](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-004-taking-payment/index.md) | L1 | [PL-002 Accounts and Payments](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-002-accounts-and-payments/index.md) |
| [CAP-005 Running systems](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/capabilities/CAP-005-running-systems/index.md) | L1 | [PL-003 Hosting and Sign-in](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/enterprise/platforms/PL-003-hosting-and-sign-in/index.md) |

Stock availability is being able to say, at any time, how many copies of a book there are and where. It takes branch staff who correct a count the day they find an error, as well as a system. "Stock database" would not be a capability: it is one way of having this one.

## Source

TOGAF Series Guide: Business Capabilities, version 2 (2022), with BIZBOK's capability mapping behind it.

## Where we differ

Policy is added to TOGAF's dimensions. A capability also has a stage on the definition ladder, which says how far it has been defined and is separate from its maturity. An L3 capability's technology is realised by exactly one architecture building block.

## Nearest in ArchiMate

Capability.

## Notes

The source is TOGAF's Business Architecture work on business capabilities, with BIZBOK's capability mapping behind it. The bundle adds two measures a capability carries: maturity, 0 to 5, which measures a capability once it operates, and the stage on the definition ladder, R0 Unrecognised to R6 In service, which measures how far it has been defined and is derived from the artefacts beneath it rather than asserted. The two are separate axes.

In the bundle a capability is `CAP-NNN`, authored by `/architecture capability` to the [capability standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/capabilities/standard-capability-document.md), with three levels, the capability area (L1), the capability group (L2) and the capability (L3), `realised_by_abbs`, `team`, which owns its people, process and policy, `components.policy`, optional `flows[]` and the stage read by `/architecture stage`. All three levels are capabilities in TOGAF's sense; capability without a level means L3. An L3 capability's technology is realised by exactly one ABB, so an L3 capability often needs no document of its own, only a row in the capability model with that ABB.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `capability`, checked by [`capability.schema.json`](../schemas/v1.1.0/capability.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `level` | Yes | one of `L1`, `L2`, `L3` | L1 capability area, L2 capability group, L3 capability (TOGAF Levels 1 to 3). An L3 capability's technology is realised by exactly one ABB. |
| `parent` |  | an identifier, `CAP-NNN` | The capability one level up. Required below L1. |
| `team` |  | text | The team that owns the capability's people, process and policy, by id or name. Its technology is realised by its ABB. |
| `components` | Yes | `organisation`, `people`, `processes`, `information` (optional), `technology`, `policy` (optional) | The people, process, policy and technology that deliver the capability, and the organisation that governs it. |
| `maturity` | Yes | `current`, `target`, `assessment_date` (optional), `assessor` (optional) | How well the capability operates, 0 to 5, now and as intended. |
| `provided_by_platform` |  | an identifier, `PL-NNN` | Optional, and not required. The platform is derived from the primary architecture building block: its platform or, on a block in the earlier form, the platform of the context its part_of names. Record this only when that derivation cannot be made. A page that already records it stays valid. |
| `enables_value_stream_stages` |  | a list: `value_stream`, `stage` (optional) | Optional. The value stream stages this capability enables, so planning can start from the value delivered. A value stream is VS-NNN and needs no page. |
| `required_by_outcomes` |  | a list: an identifier, `OC-NNN` | The outcomes that need the capability. The inverse of requires_capabilities. |
| `realised_by_abbs` |  | a list: an identifier, `ABB-NNN` | Derived from realises_capabilities on the architecture building block, which is the stored direction. A page may still list the blocks; when it does, the list agrees. An L3 capability names exactly one, its primary. An L3 capability with no block is a gap, not a validation error, so the field is not required. |
| `served_by_roles` |  | a list: text | The roles that serve the capability's people side, the way realised_by_abbs names the blocks that realise its technology. A role is RL-NNN, defined in a product's operating model (standard/platforms/standard-product-operating-model.md), which names the capability back from the role with its responsibility: accountable, realises, operates or provides. Derived from the roles, which are the stored direction; a page that lists them agrees with them. |
| `gaps` |  | a list: text | What is missing between the capability as it is and as it needs to be. |
| `demand_assumption` |  | text | Optional. The demand this capability answers, recorded as an explicit assumption where no outcome is linked yet. Satisfies the demand part of definition stage R1 in place of required_by_outcomes. |
| `open_questions` |  |  | Optional marker. States that the capability has no open question with more than one credible answer, so no consideration is expected to affect it. Satisfies the consideration part of definition stage R2. Omit it when considerations exist. |
| `flows` |  | a list: `id`, `name`, `description` (optional), `stage` (optional), `rung` (optional) | Optional. Named paths through the capability that someone would recognise as a job being done. Each carries its definition stage on the definition ladder (standard/capabilities/standard-definition-ladder.md). The capability sits at the stage of its lowest flow. A recorded stage is a claim; a derived stage (/architecture stage) wins where available. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Platform](platform.md) | provides | [Capability](capability.md) | `platform.provides_capabilities`, `capability.provided_by_platform` |
| [Outcome](outcome.md) | requires | [Capability](capability.md) | `outcome.requires_capabilities`, `capability.required_by_outcomes` |
| [Use case](use-case.md) | requires | [Capability](capability.md) | `use-case.requires_capabilities` |
| [Product](product.md) | requires | [Capability](capability.md) | `product.requires` |
| [Consideration](consideration.md) | affects | [Capability](capability.md) | `consideration.affects` |
| Pattern, of any type | realises | [Capability](capability.md) | `pattern.realises` |
| [Bounded context](bounded-context.md) | realises, through its blocks | [Capability](capability.md) | `bounded-context.realises_capabilities` |
| [Architecture state](architecture-state.md) | has changes that serve | [Capability](capability.md) | `architecture-state.changes.capability` |
| [Capability](capability.md) | technology realised by | [Architecture building block](abb.md) | `capability.realised_by_abbs`, `abb.realises_capabilities` |
| [Capability](capability.md) | part of | [Capability](capability.md) | `capability.parent` |
| [Capability](capability.md) | people, process, policy owned by | [Team](team.md) | `capability.team` |

<!-- end generated -->
