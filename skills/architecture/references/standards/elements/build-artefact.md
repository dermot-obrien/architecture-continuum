---
title: "Build artefact"
---
# Build artefact

## Definition

A build artefact is what a build makes and a deployment runs: a container image, a function package, a library package, a static bundle. The catalogue records the line of builds, one record per thing that is built and published, and a single build is named by its content digest.

It answers: what exactly is running, and what code was it built from.

![Build artefact at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](build-artefact.svg)

## Example

[BA-001 Stock image](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/artefacts.csv) is one container image that both [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) and [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) run, each with its own command. The record stands for every build of it. The build running today is named by its digest, such as `sha256:9f2c...`, never by a tag such as `latest`.

![The code is built into one image, named by its digest, which two services run with different commands](build-artefact-example.svg)

## Source

ArchiMate 3.2, artifact, and the OCI image specification.

## Where we differ

One record stands for the line of builds, not for one build.

## Nearest in ArchiMate

Artifact.

## Notes

The source is ArchiMate's artifact, the deployed thing assigned to a node and realising an application component, and the OCI image specification, which names an image by the digest of its content and carries its source and revision as annotations. SLSA's provenance and the software bill of materials practice rest on the same idea: the digest is the identity of what runs, and a tag or version is only an alias for it. C4 leaves the artefact to the deployment diagram; the bundle records it because without it the thread stops at the service and nothing links a running resource to the code, or a cloud bill to the solution building block.

In the bundle a build artefact is `BA-NNN`, kind `build-artefact`, with `artefact_type`, `built_from`, `registry`, `identified_by`, `tag_policy`, `labels`, the services that ship it in `ships` (the inverse of `artefacts` on the service) and the artefacts built into it in `includes`. Two things sit beside it and are not kinds. Infrastructure as code (Terraform, OpenTofu, Pulumi) is a reference: the service names the root and module that deploy it in `deployed_by`. A deployment record, written for each apply that changes what runs, names the node, the run of the root and the digest of each build it ran, and is release evidence. The [Deployment Traceability Standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/runtime/standard-deployment-traceability.md) sets the record's shape and the tags every running resource carries, so that a resource, and its cost, reaches its service and solution building block.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `build-artefact`, checked by [`build-artefact.schema.json`](../schemas/v1.1.0/build-artefact.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `artefact_type` | Yes | one of `container-image`, `function-package`, `library-package`, `static-bundle`, `binary`, `other` | What the build makes. |
| `built_from` | Yes | `repo` (optional), `path`, `build` (optional) | The code a build is made from and the build that makes it. |
| `registry` |  | text | Where builds are published, in the provider's words, e.g. the ECR repository gifs-api, a package index. |
| `identified_by` |  | one of `digest`, `version` | What names one build. A container image is named by its content digest; a tag or version is an alias for it, safe only when tags are immutable. |
| `tag_policy` |  | one of `immutable`, `mutable`, `none` | Whether a published tag can be moved to another build. |
| `labels` |  | a list: text | The metadata keys every build carries, e.g. the OCI labels org.opencontainers.image.revision and source, and the catalogue's own service and artefact labels. |
| `ships` |  | a list: an identifier | The services that run builds of it, by slug. The inverse of artefacts on the service. |
| `includes` |  | a list: an identifier, `BA-NNN` | Artefacts built into this one, such as a library package pinned into an image. Each build records the pin it took in its labels. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Service](service.md) | ships | [Build artefact](build-artefact.md) | `service.artefacts`, `build-artefact.ships` |
| Deployment record | names the digest of a build of | [Build artefact](build-artefact.md) | derived, never stored |
| [Build artefact](build-artefact.md) | includes | [Build artefact](build-artefact.md) | `build-artefact.includes` |

<!-- end generated -->
