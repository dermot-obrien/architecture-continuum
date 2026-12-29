---
title: "Architecture building block"
---
# Architecture building block

## Definition

An architecture building block is a package of functionality defined at the logical level, technology-agnostic, with published and reasonably stable interfaces, that realises part of a capability. It says what must exist.

It answers: how is it structured, independent of product.

![Architecture building block at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](abb.svg)

## Example

[ABB-001 Stock ledger](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-001-stock-ledger/index.md) is something that records every movement of stock and works out from them how many copies are left. [ABB-002 Sale intake](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-002-sale-intake/index.md) is something that takes what the tills have sold and passes it to the ledger. Neither names a technology. "PostgreSQL" would not be an architecture building block: it is a choice about how to build one.

![The Stock ledger as an architecture building block, with two ports and no technology. A filled square is a port that provides a contract, an open one a port that requires it.](abb-example.svg)

## Source

TOGAF Standard, 10th Edition, building blocks.

## Where we differ

A block belongs to one platform and names it. TOGAF leaves blocks enterprise-wide.

## Nearest in ArchiMate

Application component, at the logical level. For infrastructure, technology service.

## Notes

The source is TOGAF's building blocks: a building block is a package of functionality defined to meet business needs, with a defined boundary recognisable as a thing by domain experts, interfaces that are published and stable, and the properties of being reusable, replaceable and well specified. TOGAF describes the early, functional-level block as an architecture building block and the later, product-level block as a solution building block. TOGAF 10 (2022) keeps the definition, and its Business Capabilities guide (version 2, 2022) is where capabilities and the blocks that realise them are joined. The bundle follows it: an architecture building block is the technology side of a capability, named directly, and belongs to one platform. It sits in no bounded context, because it is a logical need and a context is a boundary around the code and data of a solution. A model is still never shared by accident: a block is reused through a pattern that names it, or through a platform whose block is consumed through a contract.

In the bundle an architecture building block is `ABB-NNN`, authored by `/architecture abb` to the [ABB document](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/building-blocks/architecture-building-blocks/standard-abb-document.md) and [diagram](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/building-blocks/architecture-building-blocks/standard-abb-diagram.md) standards, with `platform`, the platform it belongs to, `layer`, the layer of its platform it sits in, `realises_capabilities`, `realised_by` SBBs, `requires` other ABBs, `interfaces` and `composed_by`, the architecture patterns that name it.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `abb`, checked by [`abb.schema.json`](../schemas/v1.1.0/abb.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `category` | Yes | text | The kind of block, in the catalogue's own grouping. |
| `platform` |  | an identifier, `PL-NNN` | Stored. The platform this block belongs to. Platform dependencies are read from requires between blocks on different platforms. |
| `part_of` |  | an identifier, `BC-NNN` | The earlier form, still read: the bounded context this block belongs to, whose part_of gives the platform when platform is not named. A bounded context now holds solution building blocks, services and stores, not ABBs. |
| `realises_capabilities` | Yes | a list: an identifier, `CAP-NNN` | Stored. The capabilities this block realises. realised_by_abbs on the capability is the derived reading of the same fact. |
| `realised_by` |  | a list: an identifier, `SBB-NNN` | The solution building blocks that realise this block. The inverse of realises. |
| `composed_by` |  | a list: an identifier, `AP-NNN`, or an identifier, `CL-NNN` | The patterns that name this ABB among their boxes: an architecture pattern or a collaboration. The inverse of composes on that pattern. An ABB is atomic and composes nothing. |
| `requires` |  | a list: `abb`, `cardinality` (optional), `rationale` (optional) | Capability-level dependencies on other ABBs: the logical building blocks this ABB needs in order to function. This is an abstract dependency between logical components (which ABB must be present), distinct from the concrete part/connector wiring of a composite SBB. Feeds gap analysis: a required ABB that is absent from the catalogue is a gap. |
| `domains` | Yes | a list: one of `business`, `data`, `application`, `technology` | TOGAF metamodel domains this ABB spans (multi-valued; an API Gateway ABB spans application + technology, etc.). |
| `interfaces` |  | a list: `id`, `direction`, `type`, `description` | The earlier form of ports, still read: 'in' is provided, 'out' is required, and a bidirectional interface is two ports. |
| `ports` |  | a list: `id`, `name` (optional), `direction`, `type` (optional), `contract` (optional), `description` (optional) | The ABB's ports (UML composite structure): each a contract it provides or requires, named by contract and never by counterpart. The link to an SBB is loose: each provided port has an answer in the SBB, not a copy. See the Building Block Document Standard, section 3. |
| `author` |  | text | Who wrote the page. |
| `delivers` |  | a list: text | Deprecated: a plan names the block, or the change to it (AST-NNN-C<n>), and the block does not name the plan. Identifiers of the plan items that move this block; still read. |
| `model` |  | `diagram`, `kind` (optional) | Where the page's diagram is, and what kind it is. |
| `one_pager` |  | a set of named values | What the one-pager skill picks from the document: picks only, no prose. |
| `building_block` |  | `type` (optional), `abstraction` (optional) | Settings the building-block page's diagram is generated from. |
| `mandatory_subabbs` |  | a list: one of `iam`, `observability`, `governance` | The shared services every block is expected to use: identity and access, observability and governance. |
| `cross_cutting` |  | true or false | True when the block serves many capabilities rather than one, such as logging. |
| `layer` |  | text | The layer of its platform this block sits in, by the name the platform's layers give it. A block uses only blocks in lower layers of its platform. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Capability](capability.md) | technology realised by | [Architecture building block](abb.md) | `capability.realised_by_abbs`, `abb.realises_capabilities` |
| [Architecture pattern](architecture-pattern.md) | composes | [Architecture building block](abb.md) | `pattern.composes`, `abb.composed_by` |
| [Consideration](consideration.md) | affects | [Architecture building block](abb.md) | `consideration.affects` |
| [Architecture building block](abb.md) | belongs to | [Platform](platform.md) | `abb.platform` |
| [Architecture building block](abb.md) | realised by | [Solution building block](sbb.md) | `abb.realised_by`, `sbb.realises` |
| [Architecture building block](abb.md) | provides, requires | [Interface](interface.md) | `abb.ports.contract` |
| [Architecture building block](abb.md) | sits in | Layer | `abb.layer` |
| [Architecture building block](abb.md) | requires | [Architecture building block](abb.md) | `abb.requires.abb` |

<!-- end generated -->
