---
title: "Deployment node"
---
# Deployment node

## Definition

A deployment node is where a service runs: a cloud account and region, a runtime such as Cloud Run or Lambda, a virtual machine, a hosting service, a device. It carries what matters to operating the service: the account, the region, the scaling model and the identity the service runs as.

It answers: where does it run, and under whose account.

![Deployment node at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](deployment-node.svg)

## Example

[DN-001 Shop server](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/nodes.csv) is one virtual machine. It runs [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) and [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md), and hosts the store [ST-001 Stock movements](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/stores.csv). A second machine kept for testing would be a second node, even with the same services on it.

![The shop server running two services and hosting one store](deployment-node-example.svg)

## Source

ArchiMate 3.2, node, and the C4 model, deployment node.

## Where we differ

None of substance.

## Nearest in ArchiMate

Node.

## Notes

The source is ArchiMate's node and C4's deployment diagram, and TOGAF's technology architecture behind both. In the bundle a deployment node is `DN-NNN`, kind `deployment-node`, with `node_type`, `runtime`, `cloud_provider`, `account`, `region`, `scaling_model`, `run_as`, the services it `hosts` and the stores it hosts in `hosts_stores`. It is defined because a register of deployable units cannot be written without it: the same service can run on one virtual machine today and as four containers tomorrow, and that difference is a node property, not a service property.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `deployment-node`, checked by [`deployment-node.schema.json`](../schemas/v1.1.0/deployment-node.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `node_type` | Yes | one of `serverless`, `container-runtime`, `kubernetes`, `virtual-machine`, `managed-service`, `hosting-service`, `device`, `other` | The kind of node. |
| `cloud_provider` |  | one of `azure`, `aws`, `gcp`, `onprem`, `multi`, `none` | The cloud the node is in, or none. |
| `account` |  | text | The cloud account, subscription or project the node lives in. |
| `region` |  | text | The region, or location for a device or an on-premises node. |
| `runtime` | Yes | text | The runtime the node provides, in the provider's words, e.g. Cloud Run, AWS Lambda, GKE, Compute Engine e2-standard-4. |
| `scaling_model` |  | one of `fixed`, `manual`, `autoscaled`, `scale-to-zero`, `none` | How the node's capacity follows load. |
| `run_as` |  | text | The identity the hosted services run as: a service account, an IAM role, a managed identity. |
| `parent` |  | an identifier, `DN-NNN` | The node this one is nested in, e.g. a container runtime inside a virtual machine. |
| `hosts` |  | a list: an identifier | The services deployed to the node, by slug. The inverse of deployed_to on the service. |
| `hosts_stores` |  | a list: an identifier, `ST-NNN` | The stores hosted on the node. The inverse of hosted_on on the store. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Service](service.md) | deployed to | [Deployment node](deployment-node.md) | `service.deployed_to`, `deployment-node.hosts` |
| IaC root, e.g. Terraform | creates resources on | [Deployment node](deployment-node.md) | derived, never stored |
| Deployment record | names | [Deployment node](deployment-node.md) | derived, never stored |
| [Store](store.md) | hosted on | [Deployment node](deployment-node.md) | `store.hosted_on`, `deployment-node.hosts_stores` |
| [Deployment node](deployment-node.md) | inside | [Deployment node](deployment-node.md) | `deployment-node.parent` |

<!-- end generated -->
