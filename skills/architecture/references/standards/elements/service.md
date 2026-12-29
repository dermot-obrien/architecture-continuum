---
title: "Service"
---
# Service

## Definition

A service is the unit of execution: a runtime boundary around code that runs as its own process, separately built, versioned, released and deployed, that realises one or more solution building blocks. It is run by a product, operated by one team and deployed to deployment nodes.

It answers: how does it run.

![Service at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](service.svg)

## Example

Harbour Books describes two:

| Service | How it runs | Realises |
|---|---|---|
| [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) | All the time, answering requests | [SBB-001 Stock ledger on PostgreSQL](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-001-stock-ledger-postgresql/index.md) |
| [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) | Once a night, then stops | [SBB-002 Nightly sales import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-002-nightly-sales-import/index.md) |

Both are run by [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) and operated by the Shop Systems team. They are two services because each starts, stops and fails without the other.

## Source

The C4 model, container.

## Where we differ

A service executes code, so a data store is not one: it is a resource the service owns. In ArchiMate and TOGAF the word service means behaviour offered to a consumer, which is not this.

## Nearest in ArchiMate

Application component, deployed as an artifact on a node.

## Notes

The definition is the C4 model's container, which Simon Brown describes as "a runtime boundary around some code that is being executed or some data that is being stored", with the examples he lists: a server-side web application, a serverless function, a console application, a mobile app, a database. He is explicit that JAR files, assemblies and modules organise code inside a container and are not containers, and that deployment is a separate concern from the container itself. Sam Newman's test for a microservice, that it is independently deployable, is the same test, and Richards and Ford's architecture quantum in Fundamentals of Software Architecture (second edition, 2025), an independently deployable artefact with high functional cohesion, is its formal statement. ArchiMate calls the logical thing an application component and the deployed thing an artifact on a node. Backstage, the catalogue most platform teams run, calls it a component of type service, with its APIs and the resources it depends on.

The word service is overloaded, and the bundle says so rather than pretending otherwise. In ArchiMate and in TOGAF a service is behaviour exposed to a consumer, not a deployable, and C4 chose container precisely to avoid the words service, process and application. The bundle keeps service because its skills, schemas and the microservices literature use it for the deployable, and uses deployable as the plain-language word where the ArchiMate sense could be read.

The bundle narrows C4's container in one way. A service executes code. A data store (a named database, a bucket, a table) is a resource owned by one service and recorded on the service that owns it and on the node that hosts it, not as a service of its own. Backstage draws the same line: a component is software, a resource is the infrastructure it needs to run, and a database is a resource. Whether to keep that narrowing is one of the [decisions](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/continuum.md#decisions-for-the-owner) below.

In the bundle a service is the `service` kind, authored by `/architecture service` to the [service standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/runtime/standard-service.md), with a kebab-case id, an optional `numeric_id: SV-NNN`, `realises` SBBs, an optional `part_of` one context, `operated_by`, the team that runs it, `runtime_type`, `repo` and `module_path`, and `deployed_to` nodes. As-built systems often break the one-context rule: one process composes several contexts, or a context runs only as a library inside its callers. The catalogue records those as findings against the target, not as exceptions to the definition.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `service`, checked by [`service.schema.json`](../schemas/v1.1.0/service.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `numeric_id` |  | an identifier, `SV-NNN` | The service's SV-NNN identifier, beside its slug. |
| `realises` | Yes | a list: an identifier, `SBB-NNN` | The solution building blocks the service realises. |
| `part_of` |  | an identifier, `BC-NNN` | Optional. The bounded context the service runs, where its product or platform uses contexts. |
| `composes_contexts` |  | a list: an identifier, `BC-NNN` | Optional. The other contexts a service that composes several runs, recorded so the finding is visible. |
| `runtime_type` | Yes | one of `container`, `serverless`, `jvm`, `native`, `managed-service` | What kind of process the service is. |
| `provides_apis` |  | a list: an identifier, `CT-NNN`, or an identifier, `API-NNN` | The interfaces the service provides, as CT-NNN. |
| `consumes_apis` |  | a list: an identifier, `CT-NNN`, or an identifier, `API-NNN` | The interfaces the service requires, as CT-NNN. |
| `repo` |  | `url` (optional), `path` (optional) | Source-code repository pointer (finalised by WI-003). |
| `module_path` |  | text | Repo-relative path to this service's entry module. |
| `packages` |  | a list: text | The code packages the service is built from. |
| `key_classes` |  | a list: text | The classes that implement the block's ports. |
| `entry_points` |  | a list: text | Where the service's code starts. |
| `deployed_to` |  | a list: an identifier, `DN-NNN` | The nodes the service runs on. The inverse of hosts. |
| `artefacts` |  | a list: an identifier, `BA-NNN` | The build artefacts the service ships: what a deployment of it runs. The inverse of ships on the build artefact. |
| `deployed_by` |  | `tool`, `repo` (optional), `root`, `module` (optional) | The infrastructure as code that deploys the service: a reference, not an artefact of its own. A deployment record names the run of it. |
| `run_by` |  | a list: an identifier, `PRD-NNN` | The products that run the service. The inverse of runs on the product. |
| `stores` |  | a list: an identifier, `ST-NNN` | The stores the service owns: resources of the service, each owned by one bounded context. The inverse of owned_by on the store. |
| `operated_by` |  | text | The team that operates this deployable unit: runs it and resources running it. Named by id or name. Team dependencies are read from the context map between the contexts of the units each team operates. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Solution building block](sbb.md) | realised by | [Service](service.md) | `sbb.realised_by_services`, `service.realises` |
| [Feature](feature.md) | implemented by | [Service](service.md) | `feature.implemented_by` |
| [Product](product.md) | runs | [Service](service.md) | `product.runs`, `service.run_by` |
| [Service](service.md) | part of | [Bounded context](bounded-context.md) | `service.part_of`, `service.composes_contexts` |
| [Service](service.md) | deployed to | [Deployment node](deployment-node.md) | `service.deployed_to`, `deployment-node.hosts` |
| [Service](service.md) | contains | [Code module](module.md) | `module_path` |
| [Service](service.md) | ships | [Build artefact](build-artefact.md) | `service.artefacts`, `build-artefact.ships` |
| [Service](service.md) | deployed by | IaC root, e.g. Terraform | `deployed_by` |
| [Service](service.md) | provides, requires | [Interface](interface.md) | `service.provides_apis`, `service.consumes_apis` |
| [Service](service.md) | owns | [Store](store.md) | `service.stores`, `store.owned_by`, `store.read_by`, `store.written_by` |
| [Service](service.md) | operated by | [Team](team.md) | `service.operated_by` |

<!-- end generated -->
