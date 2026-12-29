---
title: "Store"
---
# Store

## Definition

A store is a named database, bucket, table, index, queue or secret. One service owns it, and a deployment node hosts it.

It answers: where is the data, and who alone may write it.

![Store at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](store.svg)

## Example

[ST-001 Stock movements](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/stores.csv) is a PostgreSQL database on [DN-001 Shop server](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/nodes.csv). [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) owns it and is the only service that may write to it, so [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) sends its sales to that service and never to the database.

![Till import sends its sales to the Stock API, which is the only service that writes to the store](store-example.svg)

## Source

The Backstage system model, resource.

## Where we differ

C4 counts a database as a container. Here it is a resource of the service that owns it, because it has no code to release.

## Nearest in ArchiMate

Artifact, for the data, on system software.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `store`, checked by [`store.schema.json`](../schemas/v1.1.0/store.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `store_type` | Yes | one of `database`, `table`, `bucket`, `index`, `queue`, `cache`, `secret`, `other` | What kind of store it is. |
| `technology` |  | text | The technology the store is kept in, e.g. PostgreSQL 16, Cloud Storage, BigQuery. |
| `part_of` |  | an identifier, `BC-NNN` | Optional. The bounded context that alone writes the store, where its product or platform uses contexts. |
| `owned_by` | Yes | an identifier | The service that owns the store, by slug. The inverse of stores on the service. |
| `hosted_on` |  | an identifier, `DN-NNN` | The node that hosts the store. The inverse of hosts_stores on the node. |
| `written_by` |  | a list: an identifier | Services other than the owner that write to it; each is a finding against the one-owner rule unless it goes through the owner's contract. |
| `read_by` |  | a list: an identifier | The services that read the store. |
| `retention` |  | text | How long the data is kept. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Service](service.md) | owns | [Store](store.md) | `service.stores`, `store.owned_by`, `store.read_by`, `store.written_by` |
| [Store](store.md) | hosted on | [Deployment node](deployment-node.md) | `store.hosted_on`, `deployment-node.hosts_stores` |
| [Store](store.md) | part of | [Bounded context](bounded-context.md) | `store.part_of` |

<!-- end generated -->
