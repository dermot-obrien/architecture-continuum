---
title: "Interface"
---
# Interface

## Definition

An interface is a contract for an interaction: what may be asked or announced, what is given back, and what is guaranteed. It belongs to no single element. Products, building blocks and services provide it or require it.

It answers: what can we rely on from each other, whatever is behind it.

![Interface at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](interface.svg)

## Example

[CT-001 Stock availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/contracts.csv) lets anyone ask for a book and get the copies held, by branch. It is one row of a register, and four things meet at it.

![The Stock availability interface in the middle. The Online Shop requires it. The product Stock Availability, the Stock ledger and the Stock ledger on PostgreSQL each provide it. A filled square is a port that provides a contract, an open one a port that requires it.](interface-example.svg)

| Who | Its port | Says |
|---|---|---|
| [PRD-003 Online Shop](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-003-online-shop/index.md) | P02, required | It needs version 1, whoever supplies it |
| [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) | P01, provided | It offers version 1.2.0 to any consumer |
| [ABB-001 Stock ledger](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/abbs/ABB-001-stock-ledger/index.md) | P01, provided | A ledger must answer this, by whatever protocol |
| [SBB-001 Stock ledger on PostgreSQL](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-001-stock-ledger-postgresql/index.md) | P01, provided | This one answers it over REST |

The screen on which staff correct a count is also a port, but nothing else uses it. Its port says so in words, and it has no row.

## Source

UML's interface, provided or required at a port. Web services separate the same two things: [WSDL 2.0](https://www.w3.org/TR/wsdl20/) has an interface, and an endpoint where a service that implements it is available.

## Where we differ

A port is a field of the element it is on, and not an element. It has no page and no register, and its identifier means nothing outside its block.

The word is used in other ways. In [SysML v2](https://www.omg.org/spec/SysML/) an interface is a connection whose ends are ports. In ArchiMate an application interface is a point of access, which is nearer to our port. In much code written as ports and adapters, the interface itself is called the port.

## Nearest in ArchiMate

Contract, or the application service an application interface gives access to.

## Notes

A port is a point on an element's boundary where it provides an interface or requires one. The parts behind the port do the implementing. So the interface says what, and the port says who, which way round and, on a solution building block, by which protocol and version.

An interface is a row of `solution/contracts.csv`. Give it a page only where there is more to say than its specification does. List it only when it crosses a boundary between owners, or more than one block uses it. Any other port says what it is for in words. It replaces the reserved kind `API-NNN`, which is still read.

Down from an architecture building block to a solution building block, the link is loose. The solution may use another interface, split one, add to it or choose any protocol. The architecture check warns only when something the architecture building block provides has no answer (`IFC-002`). Across, from a product to its supplier, it is strict: what is required must be provided, at the same major version (`PROD-003`). A port that names an interface names one that exists (`IFC-001`).

In ports and adapters, a driving port provides an interface and a driven port requires one. An adapter is a part inside a solution building block, between a port and a technology. An architecture building block has no adapters, because it names no technology. State a required interface in the consumer's own words, and let an adapter translate, so that a change of supplier changes the adapter and nothing else.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `interface`, checked by [`interface.schema.json`](../schemas/v1.1.0/interface.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `what` | Yes | text | What may be asked or announced through it, what is given back and what is guaranteed, in a sentence or two. The version is the common version field. |
| `specification` |  | text | Where the full contract is, by link or path, such as an OpenAPI, AsyncAPI or protobuf file. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Architecture building block](abb.md) | provides, requires | [Interface](interface.md) | `abb.ports.contract` |
| [Service](service.md) | provides, requires | [Interface](interface.md) | `service.provides_apis`, `service.consumes_apis` |
| [Product](product.md) | provides, requires | [Interface](interface.md) | `product.ports.contract` |
| [Solution building block](sbb.md) | provides, requires | [Interface](interface.md) | `sbb.ports.contract` |

<!-- end generated -->
