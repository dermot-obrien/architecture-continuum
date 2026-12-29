---
title: "Module and component"
---
# Module and component

## Definition

A module is a unit of code inside a deployable service, such as a Python package, a Gradle module or a TypeScript workspace package. It is built and versioned, and may be packaged into one or more services rather than deployed on its own.

It answers: how is the code inside a deployable organised.

![Module and component at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](module.svg)

## Example

The code behind the two Harbour Books services has three modules.

![Three modules in one codebase. Both services use stock.ledger, and each uses one more of its own](module-example.svg)

| Module | Holds | Used by |
|---|---|---|
| `stock.ledger` | What a movement is, and how a count is worked out | [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md), [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) |
| `stock/api` | The requests the API answers | [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) |
| `stock.imports` | Reading a till's file | [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) |

`stock.ledger` is used by both and deployed on its own by neither, so it is a module and not a service.

## Source

The C4 model, component, with Alistair Cockburn's ports and adapters (2005).

## Where we differ

It is not a page and has no identifier. It is recorded on the solution building block's code references and on the service, as `module_path` and `packages`.

## Nearest in ArchiMate

Application component, inside another.

## Notes

In the bundle's hexagonal layout a bounded context's modules separate its contracts (the published types and ports other consumers may use), its domain (entities, rules and port interfaces, with no framework), its adapters (the classes implementing those ports) and its service composition root (use cases, wiring and exposed endpoints).

The source is Alistair Cockburn's ports and adapters, with the C4 component as the level of description. A module is not an architecture building block: the ABB is the logical boundary, the SBB is its concrete technology realisation (which maps explicitly to its implementing modules and deployable services), and the code classes implement the SBB's ports and behaviour ([Engineering Principles](https://github.com/dermot-obrien/architecture-continuum/blob/main/guidance/how-to/engineering-principles.md)). The bundle records modules on the SBB's parts/code references and on the service (`module_path` and `packages`).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

It has no page of its own in a catalogue, so it has no fields. The relationships below name the fields of other elements that record it.

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Service](service.md) | contains | [Code module](module.md) | `module_path` |

<!-- end generated -->
