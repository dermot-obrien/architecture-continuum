---
document_type: standards
title: "Deployment Traceability Standard (Runtime)"
classification: internal
version: 1.0
status: draft
created: 2026-12-22
last_modified: 2026-12-22
owner: "Architecture Team"
triggers:
  - "Recording what a service ships and what a deployment ran"
  - "Tagging cloud resources so each can be traced to its service and solution building block"
  - "Attributing cloud cost to services and solution building blocks"
---

# Deployment Traceability Standard (Runtime)

This standard carries the golden thread past the service, to what actually runs. From any running resource, a reader or a cost report can reach the solution building block it realises: through the tags the resource carries, the deployment record that put it there, the build artefact it runs and the service that ships that artefact. The same keys that carry the thread carry cost, so a cloud bill can be read by service and by solution building block, not only by account.

## 1. The chain

Read from what runs back up to the catalogue.

| From | To | How it is linked |
| :--- | :--- | :--- |
| Running resource | Service, node, SBB, build artefact | The resource's tags (section 4) |
| Running resource | One build | The digest the runtime reports for what it runs, e.g. a Lambda function's resolved image URI or a container's image digest |
| One build | Build artefact | The build is one digest of the artefact's line, published to the artefact's registry, and carries its labels (section 2) |
| Deployment record | Node, root, builds | The record of the apply that put the resources there (section 3) |
| Build artefact | Service | Artefact `ships`, service `artefacts` |
| Service | Solution building block | Service `realises`, SBB `realised_by_services` |

Infrastructure as code (Terraform, OpenTofu, Pulumi, Bicep, a script) is a reference on this chain, not an artefact: the service's `deployed_by` names the root and module that create its resources, and the deployment record names the run.

The [playbook for tracing a running resource](https://github.com/dermot-obrien/architecture-continuum/blob/main/guidance/playbooks/playbook-trace-a-running-resource.md) walks this chain from a cloud console, and specifies a crawl that does it for a whole account.

## 2. Build artefacts

A build artefact (`BA-NNN`, kind `build-artefact`) is what a build makes and a deployment runs: a container image, a function package, a library package, a static bundle. The catalogue records the line of builds, one record per thing that is built and published, never one per build. One build is named by its digest, and the deployment record names the digest it ran.

1. Every service that runs built code names the artefacts it ships in `artefacts`, and each artefact names the services in `ships`. A managed service that runs no code of the workspace's own ships none.
2. A container image is identified by its content digest (`identified_by: digest`). A tag is an alias for a digest, safe to cite only when the registry's tags are immutable (`tag_policy: immutable`).
3. Every build carries labels that tie the digest back to its code and to the catalogue. For a container image these are the OCI annotations `org.opencontainers.image.source`, `org.opencontainers.image.revision` (the commit) and `org.opencontainers.image.version`, and the catalogue's own `<ns>.service` and `<ns>.artefact`. The artefact lists the label keys its builds carry in `labels`.
4. An artefact built into another, such as a library package pinned into an image, is its own record, named in the image's `includes`. The image's build records the pin it took (the package's version or commit) in a label.
5. `built_from` names the repository, the path the build starts from and the script or workflow that builds and publishes it. `registry` names where builds are published.

## 3. Deployment records

A deployment record is the record of one apply that changed what runs: which builds went to which node, by which run of which root. It is written by whoever deploys, by the pipeline that applies or by hand, and kept where the workspace keeps its release evidence. It is not a catalogue kind: it is evidence, and a solution building block's Evidence cell cites its id for a control that holds only once deployed ([Release Evidence Standard](../standard-release-evidence.md)).

```yaml
record: DEP-orders-api-20270104T0930Z   # DEP-<service or root>-<UTC time of the apply>
at: 2027-01-04T09:30:00Z
by: "the person or pipeline that applied"
node: DN-001
iac:
  tool: terraform
  repo: "platform repository"
  root: infra/environments/prod
  commit: 0123abc                     # the commit the plan was made from
  run: prod.tfplan                  # the plan file, run id or pipeline run
builds:
  - service: orders-api
    artefact: BA-001
    version: 0.1.0                    # the tag, where tags are immutable
    digest: sha256:4f1c...            # read from the registry or the runtime, never typed
outcome: applied                      # applied | failed | rolled-back
```

1. One record per apply that creates, replaces or removes running resources. An apply that changes nothing that runs, such as a tag-only change, needs none.
2. The digest is read from the registry or from what the runtime reports after the apply, never copied from a plan or typed. Where the two disagree, the runtime's wins and the difference is a finding.
3. A record names builds by service slug and artefact id, so it resolves against the catalogue, and names the root by its repo-relative path, so it resolves against the service's `deployed_by`.
4. A record holds no secret, account credential or customer data.

## 4. Resource tags

Every resource a service's infrastructure as code creates carries the catalogue's keys as tags (labels on Google Cloud). They are what lets a reader, a discovery job or a cost report start from a resource and reach the catalogue.

The keys share one prefix, the workspace's catalogue namespace, written here as `<ns>`, so that two catalogues in one account do not collide and a reader can tell the catalogue's tags from anyone else's.

| Key | Value | On |
| :--- | :--- | :--- |
| `<ns>:service` | The service slug, e.g. `orders-api` | Every resource the service's code creates |
| `<ns>:node` | The node, `DN-NNN` | Every resource |
| `<ns>:sbb` | The one `SBB-NNN` the resource realises, or `shared` when it serves more than one | Every resource the service's code creates |
| `<ns>:artefact` | The build artefact it runs, `BA-NNN` | Compute that runs a build: a function, a task, a container service |
| `<ns>:iac` | The repo-relative path of the root that created it | Every resource the infrastructure as code creates |

1. The values are the catalogue's own identifiers, so every tag value resolves to a page or a register row. A value the catalogue does not know is a finding: add the row or remove the resource.
2. `<ns>:sbb` names one solution building block, so that cost attaches to exactly one. A resource that serves several, such as a table that two blocks share, carries `shared`, and its cost is split between the service's `realises` list by the share the workspace's cost map gives, or evenly where it gives none.
3. Digests, versions and commits do not go on tags. A tag value that changes with every release fragments cost history and churns every resource on every apply. They belong on the build's labels and in the deployment record, which the runtime's resolved digest links to.
4. Tags are set in the infrastructure as code, never by hand: the node and root keys once for the whole root (for Terraform, the AWS provider's `default_tags`), the service and artefact keys once in the service's module, and `<ns>:sbb` on each resource or on a group of resources that realise the same block.
5. Where a provider restricts the characters of a key or value, the key's colon becomes an underscore and the value is lowercased (Google Cloud labels: `<ns>_sbb: sbb-003`). A reader matches values without regard to case.
6. A workspace may keep tags of its own beside these, such as a cost-centre or project tag. They do not replace the catalogue's keys.

### Cost allocation

Tags carry cost only once the provider is told to group the bill by them.

1. On AWS, each key is activated as a user-defined cost allocation tag in the Billing console of the organisation's management account. A key can be activated only after a resource carries it, and the bill is grouped by it from activation onward, so the keys are activated straight after the first apply that sets them.
2. On Google Cloud, labels reach the billing export without activation. On Azure, a resource's own tags reach cost analysis without activation, and tags on its resource group or subscription reach it once tag inheritance is turned on.
3. Some cost carries no resource tag: data transfer, support, a subscription or plan bought in the console, credits. A node that is its own account (one service, one account) attributes that cost to the node and its services through the account. A shared account apportions it by the workspace's cost map.
4. A cost report that groups by `<ns>:sbb` and finds cost with no value, or a value the catalogue does not know, reports it as a finding, the same way an unknown cost map tag is.

## AI Agent Self-Verification Checklist

1. [ ] **Artefacts**: Does every service that runs built code name its build artefacts, and does each artefact name the service in `ships`?
2. [ ] **Identity**: Is each container image identified by digest, with tags immutable if they are cited?
3. [ ] **Labels**: Do the artefact's builds carry the source, revision, version, service and artefact labels?
4. [ ] **Deployed by**: Does the service name the root and module that deploy it?
5. [ ] **Record**: Is there a deployment record, with a digest read from the registry or runtime, for every apply that changed what runs?
6. [ ] **Tags**: Does every resource carry the service, node, SBB and root keys, and every compute resource the artefact key, with values the catalogue resolves?
7. [ ] **No churn**: Are digests, versions and commits kept off tags?
8. [ ] **Cost**: Are the keys activated for cost allocation, and is cost with no SBB value reported as a finding?
