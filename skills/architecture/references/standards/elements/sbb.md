---
title: "Solution building block"
---
# Solution building block

## Definition

A solution building block is a concrete realisation of one or more architecture building blocks using named technologies: products bought, services subscribed to or components built. It says what we chose to build or buy.

It answers: which technologies realise it.

![Solution building block at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](sbb.svg)

## Example

Harbour Books has one for each of its architecture building blocks.

![The Stock ledger on PostgreSQL as a solution building block: the same two ports, now with protocols, and named technologies inside. A filled square is a port that provides a contract, an open one a port that requires it.](sbb-example.svg)

| Solution building block | Realises | Built with |
|---|---|---|
| [SBB-001 Stock ledger on PostgreSQL](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-001-stock-ledger-postgresql/index.md) | [ABB-001 Stock ledger](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-001-stock-ledger/index.md) | PostgreSQL 17 and Python |
| [SBB-002 Nightly sales import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-002-nightly-sales-import/index.md) | [ABB-002 Sale intake](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-002-sale-intake/index.md) | A Python job that reads a file from each till |

The picture shows the first, with the same two ports as the architecture building block it realises. The second is to change, so that it takes each sale as it happens. The architecture building block it realises will not have to.

## Source

TOGAF Standard, 10th Edition, building blocks and the Solutions Continuum.

## Where we differ

A composite block records its parts, ports and connectors, as UML composite structure does. Each port provides or requires an [interface](interface.md), which the code states too.

## Nearest in ArchiMate

Application component or system software.

## Notes

The source is again TOGAF: the solution building block sits in the Solutions Continuum, specifies the products and components that implement the functionality, and maps to the architecture building blocks it satisfies. The bundle's composite form draws on UML composite structure, and its outside view on the C4 system context diagram. Its code alignment follows [Engineering Principles](https://github.com/dermot-obrien/architecture-continuum/blob/main/guidance/how-to/engineering-principles.md): every SBB port maps to an explicit code interface (`Protocol`/`ABC`/`interface`), implemented by key classes inside named modules and packaged into one or more deployable services.

In the bundle a solution building block is `SBB-NNN`, authored by `/architecture sbb`, with `realises` ABBs, `technologies` (formerly `products`), `product_mapping`, `cloud_provider`, `deployment_model`, `realised_by_services` and `composed_by`, the reference architectures that name it. The bundle's word for a vendor's offering is technology.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `sbb`, checked by [`sbb.schema.json`](../schemas/v1.1.0/sbb.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `part_of` |  | an identifier, `BC-NNN`, or an identifier, `SBB-NNN` | Optional. The bounded context whose model the block's code belongs to, where its product or platform uses contexts; or, on a part of a composite, the composite block, whose context it shares. Stored: contains on the other side is derived from it. |
| `realises` | Yes | a list: an identifier, `ABB-NNN`, or `abb`, `coverage` (optional), `ports` (optional) | The ABBs this SBB realises. A bare id is full coverage; an object states coverage, and for partial coverage the ABB ports it covers. See the Building Block Document Standard, section 3.1. |
| `author` |  | text | Who wrote the page. |
| `delivers` |  | a list: text | Deprecated: a plan names the block, or the change to it (AST-NNN-C<n>), and the block does not name the plan. Identifiers of the plan items that move this block; still read. |
| `model` |  | `diagram`, `kind` (optional) | Where the page's diagram is, and what kind it is. |
| `one_pager` |  | a set of named values | What the one-pager skill picks from the document: picks only, no prose. |
| `building_block` |  | `type` (optional), `abstraction` (optional) | Settings the building-block page's diagram is generated from. |
| `code` |  | `language`, `repository` (optional), `root` (optional), `level` (optional) | Where this SBB's parts live in code, read with the Parts table's Kind, Realises, Code and Tests columns. See the Building Block Document Standard, section 7, and the Code Profiles Standard. |
| `realised_by_services` |  | a list: an identifier | The services that run the block. The inverse of realises on the service. |
| `composed_by` |  | a list: an identifier, `RA-NNN`, or an identifier, `CL-NNN` | The patterns that name this SBB among their boxes: a reference architecture or a collaboration. The inverse of composes on that pattern. An SBB is atomic and composes nothing; a composite SBB's internal structure is its parts, not composes. |
| `technologies` |  | a list: `name`, `vendor` (optional), `licensing` (optional) | The vendors' offerings that realise the SBB: products bought, services subscribed to, components built. The word product is kept for a digital product (kind product). |
| `product_mapping` |  | a list: `abb_component`, `technology`, `notes` (optional) | Which technology realises each component of the architecture building block. |
| `cloud_provider` |  | one of `azure`, `aws`, `gcp`, `onprem`, `multi`, `none` | The cloud the block runs in, or none. |
| `variants` |  | a list: text | Other forms of the same block, in words. |
| `deployment_model` |  | one of `managed`, `self-hosted`, `hybrid` | Whether the block is bought as a managed service, run by us, or both. |
| `composite` |  | true or false | True when this SBB is an assembly of sub-SBBs described as a UML composite structure. When true, 'parts' and 'connectors' are required. |
| `ports` |  | a list: `id` (optional), `name` (optional), `type` (optional), `direction`, `protocol` (optional), `contract` (optional), `version` (optional), `abb_interface` (optional), `description` (optional) | The SBB's ports (UML ports): on every SBB, the contracts it provides and requires, each with its concrete protocol and version; on a composite, also the boundary through which its building blocks are reached. A provided port offers a contract; a required port consumes one. |
| `parts` |  | a list: `name`, `sbb` (optional), `role`, `multiplicity` (optional), `ports` (optional) | The building blocks inside the composite (UML parts, called building blocks in the standards). Each is normally played by a sub-SBB, making this SBB a composite-of-composites. |
| `connectors` |  | a list: `from`, `to`, `type`, `protocol` (optional), `description` (optional) | Links wiring ports and parts (UML connectors). A 'delegation' connector forwards a boundary port to a part's matching port; an 'assembly' connector wires one part's required interface to another part's provided interface. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Bounded context](bounded-context.md) | contains | [Solution building block](sbb.md) | `bounded-context.contains`, `sbb.part_of`, `abb.part_of` |
| [Architecture building block](abb.md) | realised by | [Solution building block](sbb.md) | `abb.realised_by`, `sbb.realises` |
| [Reference architecture](reference-architecture.md) | composes | [Solution building block](sbb.md) | `sbb.composed_by` |
| [Consideration](consideration.md) | affects | [Solution building block](sbb.md) | `consideration.affects` |
| [Solution building block](sbb.md) | realised by | [Service](service.md) | `sbb.realised_by_services`, `service.realises` |
| [Solution building block](sbb.md) | has as parts | [Solution building block](sbb.md) | `sbb.parts.sbb` |
| [Solution building block](sbb.md) | provides, requires | [Interface](interface.md) | `sbb.ports.contract` |

<!-- end generated -->
