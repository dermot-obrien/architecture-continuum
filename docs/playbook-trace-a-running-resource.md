<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Playbook: from a running resource back to its solution building block

For an engineer, an architect or a FinOps analyst looking at one resource in a cloud console who wants to know which service and which solution building block it belongs to, why it exists and what built it. The same walk, done for every resource in an account, is the crawl at the end of this page, which a skill can automate later.

The walk works only where the account follows the [Deployment Traceability Standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standards/runtime/standard-deployment-traceability.md): every resource carries the catalogue's tags, every build its labels, and every apply leaves a deployment record. Where a step finds nothing, that is a finding, and the last section says what to do with it.

## The walk, by hand

The example is a function `orders-api-worker` in an AWS account. The catalogue's namespace is `acme`, so its tags start `acme:`. Replace both with your own.

1. **Read the resource's tags.** In the Lambda console, open the function, then Configuration, then Tags. The catalogue's keys answer the first questions at once: `acme:service` names the service (`orders-api`), `acme:sbb` the solution building block (`SBB-012`, or `shared`), `acme:artefact` the build artefact (`BA-004`), `acme:node` the deployment node (`DN-002`) and `acme:iac` the infrastructure as code root that created it. From the command line: `aws lambda list-tags --resource <function ARN>`.
2. **Find the build it runs.** A function or container names the build by digest, not by tag. For a Lambda function, `aws lambda get-function --function-name orders-api-worker --query Code.ResolvedImageUri` prints the image with its `sha256:` digest; for an ECS task, the task's container image digest. In the ECR console, open the repository the build artefact names as its `registry` and find that digest: the image's tags sit beside it.
3. **Read the build's labels.** Pull the image by digest and read its labels: `docker image inspect --format '{{json .Config.Labels}}' <registry>/<repository>@sha256:<digest>`. `org.opencontainers.image.revision` is the commit it was built from, `org.opencontainers.image.source` the repository, and `acme.service` and `acme.artefact` confirm the tags. A label for an included artefact gives the pin it took.
4. **Find the deployment record.** The record for the apply that put the build there names the same node, the same digest, the root and the commit and plan it was applied from. Search the workspace's deployment records for the digest. No record with that digest is a finding: something ran that no recorded apply put there.
5. **Open the catalogue.** The build artefact's row (`BA-004`) names what it is built from and the services that ship it. The service (`orders-api`) names its bounded context, the nodes it is deployed to, the root and module that deploy it, and the solution building blocks it `realises`. The solution building block named by `acme:sbb` leads, through `realises`, to its architecture building block and the capability it serves.
6. **Read what it costs.** Once the keys are activated as cost allocation tags, Cost Explorer grouped by `acme:sbb` and filtered to `acme:service = orders-api` shows what each block of the service costs. The share of a `shared` resource is split by the service's `realises` list.

To list everything one service runs, start from the other end: in Resource Groups and Tag Editor, open Tag Editor, choose all regions and all resource types, and search for the tag `acme:service` with the value `orders-api`. Add `us-east-1` when the service has a CloudFront distribution, WAF web ACL for CloudFront or other global resource, since those are tagged there.

## What a step can find, and what to do

| Finding | Meaning | Who acts |
| :--- | :--- | :--- |
| No catalogue tags | Created by hand, by a root that does not set them, or before tags were added | The owner of the root adds them; a resource created by hand goes into the root or is removed |
| A tag value the catalogue does not know | A service, block or artefact with no row, or a typing slip | The architect adds the row, or the root's owner corrects the tag |
| `acme:sbb` missing on a resource the service created | Its cost reaches the service but no block | The root's owner tags it, or marks it `shared` |
| A digest with no deployment record | A build ran that no recorded apply put there | Whoever deploys writes the missing record, or finds out who applied by hand |
| Labels that disagree with the tags | The image was built for another service, or the tags were copied | The service's team corrects whichever is wrong |

## Towards a skill: the crawl

A skill can do the walk for every resource in one account and draw what is applied where, by solution building block and by service. This section is its specification. Nothing here is built yet.

### Inputs

The workspace's catalogue (services, build artefacts, nodes and solution building blocks, as the continuum check reads them), the namespace, one AWS account reached through a named profile, the regions to read (always including `us-east-1`), and optionally the workspace's deployment records.

### Read-only calls

All of these read and change nothing. A role with the AWS managed `ReadOnlyAccess` policy covers them; a narrower role needs the actions named.

| Call | Action | Gives |
| :--- | :--- | :--- |
| `sts get-caller-identity` | none needed | The account, to check against the node's `account` |
| Resource Groups Tagging API `GetResources`, per region, paginated | `tag:GetResources` | Every tagged resource's ARN and tags. It misses resources that have never had a tag, which is why the next row exists |
| AWS Config advanced query (`SelectResourceConfig`), or AWS Resource Explorer `Search` with an aggregator index | `config:SelectResourceConfig`, or `resource-explorer-2:Search` | Every recorded resource, tagged or not, so that untagged ones are found. Use whichever the account has turned on, and say so in the output if neither is |
| `lambda get-function` for each function | `lambda:GetFunction` | The resolved image URI with its digest |
| `ecs describe-tasks` for each running task | `ecs:ListTasks`, `ecs:DescribeTasks` | Each container's image digest |
| `ecr describe-images` for each repository a build artefact names | `ecr:DescribeImages` | The tags beside each digest, and the push time |

The crawl reads no image layers, secrets values, table items or bucket objects. Labels are read from the registry only when the run is allowed to pull images; otherwise the crawl reports them as not checked.

### What it does

1. List every resource, tagged or not, in every region given.
2. Read each resource's catalogue tags and resolve every value against the catalogue.
3. For compute, read the digest it runs and match it to a build artefact's registry and, where records are given, to the deployment record that names it.
4. Group the resources by service and by solution building block, splitting `shared` resources across the service's `realises` list.
5. Write the findings of the table above, one per resource.
6. Write the output below, and draw the two diagrams from it.

### Output

One JSON document per account and run. Account ids and ARNs stay in it, so it is kept where the workspace keeps deployment records, not on a published site.

```json
{
  "account": "orders-prod",
  "node": "DN-002",
  "crawled_at": "2027-01-05T02:00:00Z",
  "regions": ["eu-west-2", "us-east-1"],
  "inventory_source": "config",
  "resources": [
    {
      "arn": "arn:aws:lambda:eu-west-2:<account>:function:orders-api-worker",
      "type": "lambda:function",
      "region": "eu-west-2",
      "service": "orders-api",
      "sbb": "SBB-012",
      "artefact": "BA-004",
      "iac": "infra/environments/prod",
      "runs": { "digest": "sha256:4f1c...", "tag": "1.4.0", "record": "DEP-orders-api-20270104T0930Z" },
      "findings": []
    },
    {
      "arn": "arn:aws:s3:::orders-scratch-<account>",
      "type": "s3:bucket",
      "region": "eu-west-2",
      "service": null,
      "sbb": null,
      "artefact": null,
      "iac": null,
      "runs": null,
      "findings": ["no catalogue tags"]
    }
  ],
  "by_service": { "orders-api": { "resources": 14, "sbbs": ["SBB-011", "SBB-012", "shared"] } },
  "by_sbb": { "SBB-012": { "service": "orders-api", "resources": 6 }, "shared": { "service": "orders-api", "resources": 3 } },
  "findings": { "no catalogue tags": 1, "unknown value": 0, "no sbb": 0, "digest with no record": 0, "labels disagree": 0 }
}
```

### Diagrams

Two pictures from the same output, drawn as draw.io sources with the continuum's visual design standard, so they open and edit like every other catalogue diagram.

- **By solution building block.** One column per block the account's services realise, plus a `shared` column and an `untagged` column, each holding its resources grouped by type, with the count and, once cost is joined, the month's cost. It answers: where does each block run, and what does it cost.
- **By service.** One box per service on the node, holding its compute (each with the build artefact and the digest it runs) and the resources it owns, with a line from each compute box to the deployment record that put it there. It answers: what is applied here, by which root, and from which build.

The untagged column and the findings count are the point of the crawl as much as the pictures: each one is a resource whose cost reaches no block.
