---
document_type: standards
title: "Service Standard (Runtime)"
classification: internal
version: 1.0
status: draft
created: 2026-03-07
last_modified: 2026-12-22
owner: "Architecture Team"
triggers:
  - "Defining a deployable microservice"
  - "Mapping SBBs to execution units"
  - "Designing API or Event-based runtime components"
---

# Service Standard (Runtime)

This standard defines the rules for **Services** (the unit of execution). A Service is the runtime manifestation of one or more Solution Building Blocks (SBBs).


## 1. Service Metadata
| Property | Value | Notes |
| :--- | :--- | :--- |
| **Service Name** | kebab-case name | e.g., `identity-lifecycle-svc`. |
| **Parent Context** | `BC-NNN` | Optional: the Bounded Context this service runs (`part_of`), where its product or platform uses contexts. |
| **Runtime Type** | Container / Serverless | The execution environment. |
| **SBB Realised** | `SBB-NNN` | The SBB this service implements. |
| **Operated By** | Team name | The team that runs the deployable unit (`operated_by` in the front matter). |
| **Artefacts** | `BA-NNN` | The build artefacts the service ships (`artefacts`), each naming the service in `ships`. |
| **Deployed By** | Tool, root, module | The infrastructure as code that deploys it (`deployed_by`): a reference, not an artefact. |


## 2. Structural Rules
- **Context Integrity**: Where Bounded Contexts are used, a Service lives entirely within one and SHOULD NOT span several. One that composes several is recorded as a finding.
- **Interface Adherence**: A Service MUST implement the interfaces defined in its parent ABB/SBB.
- **Granularity**: A Service should focus on a specific, cohesive set of functionalities (Microservices pattern).
- **Traceable when running**: A Service that runs built code names the build artefacts it ships and the infrastructure as code that deploys it, and every resource it runs on carries the catalogue's tags, as the [Deployment Traceability Standard](standard-deployment-traceability.md) sets out.


## 3. Communication
- **Internal**: Intra-context communication can be optimised.
- **External**: Cross-context communication MUST be via the interfaces declared in the architecture.


## AI Agent Self-Verification Checklist

1. [ ] **Naming**: Is the service name in kebab-case?
2. [ ] **Boundary**: Where Bounded Contexts are used, is the service contained within a single one?
3. [ ] **SBB Link**: Does the service metadata link to a specific SBB?
4. [ ] **Observability**: Does the service implement the mandatory foundation observability patterns?
5. [ ] **Operator**: Does the service name the team that runs it (`operated_by`)?
6. [ ] **Artefacts and deployment**: Does the service name the build artefacts it ships and what deploys it, and do its resources carry the catalogue's tags?
