---
document_type: standards
title: "Platform Standard"
classification: internal
version: 1.0
status: draft
created: 2026-03-08
last_modified: 2026-03-08
owner: "Architecture Team"
triggers:
  - "Defining a new platform"
  - "Assigning strategic and team ownership"
  - "Grouping bounded contexts, capabilities, and outcomes"
---

# Platform Standard

This standard defines the structure and metadata for **Platforms** — the primary unit of ownership and architecture in the framework. Organisation units group platforms by membership, and bands order them.


## 1. What Is a Platform?

A Platform is a team-owned, boundary-defined, self-service unit of capability. It is the single entity that combines strategic ownership, capability grouping, model boundaries, and a consumption model for other teams.

> "A digital platform is a foundation of self-service APIs, tools, services, knowledge and support which are arranged as a compelling internal product. Autonomous delivery teams can make use of the platform to deliver product features at a higher pace, with reduced coordination."
> — Evan Bottcher, Thoughtworks

> "The primary goal of all internal platforms is to reduce the cognitive load on its customers. A platform is a curated experience for engineers (the primary customers of the platform). Treat the platform as product (reliable, usable, fit for purpose) for voluntary internal customers."
> — Team Topologies (Matthew Skelton & Manuel Pais)

> "An integrated collection of capabilities defined and presented according to the needs of the platform's users. It is a cross-cutting layer that ensures a consistent experience for acquiring and integrating typical capabilities and services."
> — CNCF Platforms White Paper

A platform is the unit of ownership. It holds building blocks and provides capabilities to its consumers. It does not replace the domain or the bounded context. The domain and its subdomains stay as demand-space subject matter, the business area a platform's contexts serve, and a bounded context stays an optional boundary of meaning and ownership inside one product or platform ([the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md)).

### 1.1 Why Platform?

Enterprise architecture often names three concepts: the domain (DDD's problem space, the subject matter), the bounded context (the solution-space boundary of one model) and the platform (a consumption model). This framework keeps all three and gives each its own job. The domain and subdomain describe demand-space subject matter. The bounded context is the boundary of meaning and ownership within which one model and one language hold. The platform is the unit of ownership that groups building blocks, and any bounded contexts, under one team, sits in a band and offers them to consumers.

This framework uses Platform as the unit of ownership because:

1. Industry alignment. It is the term used by Gartner, CNCF, Team Topologies and the wider platform engineering community.
2. Audience clarity. Executives, engineers and architects all understand "platform", so it is the name used for ownership; the bounded context keeps its DDD meaning inside it.
3. Completeness. A platform holds ownership, strategy, its bounded contexts, building blocks and consumption interfaces in one place.


### 1.2 Platforms as Products

A platform is not a passive grouping label. It is run as an internal product. The self-service interfaces, documentation, SLOs and consumption model are not optional extras; they are what make a platform work. A bounded context that nobody can consume is not complete.

A platform is not itself the product. It is the unit of ownership that offers products (`PRD-NNN`), what a consumer is offered, on agreed terms. Each product has features (`FE-NNN`), and the platform provides capabilities:

| Platform Concept | Meta-Model Element | Description |
| :--- | :--- | :--- |
| Who owns and offers it | Platform (`PL-NNN`) | The team-owned unit of ownership, with its bounded contexts, band and consumption model. |
| What it offers | Products (`PRD-NNN`) | What the platform offers its consumers, each [a product](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product.md) with its own team and the services it runs. |
| What each product does | Features (`FE-NNN`) | Something a product does that its users value, small enough for one story. |
| What it provides | Capabilities (`CAP-NNN`) | The business abilities the platform provides; its products require them. |
| How it's structured | ABBs (`ABB-NNN`) | The logical building blocks that deliver the capabilities. |
| What it's built with | SBBs (`SBB-NNN`) | The technology choices that realise the building blocks. |
| How it's consumed | Self-Service Interfaces | APIs, CLIs, SDKs, portals and documentation: the product surface. |
| What it promises | SLOs | Availability, latency and quality commitments to consumers. |


### 1.3 Platform Positioning

A platform sits between **capability providers** (internal teams, cloud vendors, open-source projects) and **platform users** (application and stream-aligned teams). It is a cross-cutting layer that curates, integrates, and presents underlying capabilities as a consistent, self-service experience.

```
┌──────────────────────────────────────────────────────────────────┐
│                       Platform Users                             │
│         (Application developers, stream-aligned teams)           │
└──────────────────────────┬───────────────────────────────────────┘
                           │  consume via self-service interfaces
                           │  (APIs, CLIs, portals, SDKs, golden paths)
                           v
┌──────────────────────────────────────────────────────────────────┐
│                         PLATFORM                                 │
│                                                                  │
│   Implements organisational practices for:                       │
│   security, performance, cost governance, compliance,            │
│   consistent experience, and reduced cognitive load              │
│                                                                  │
│   Contains: Bounded Contexts, ABBs, SBBs, Services              │
│   Provides: Capabilities, Self-Service Interfaces, SLOs          │
│   Owned by: Strategic Owner + Platform Team                      │
│                                                                  │
└──────────────────────────┬───────────────────────────────────────┘
                           │  integrates and curates
                           v
┌──────────────────────────────────────────────────────────────────┐
│                    Capability Providers                           │
│     (Internal teams, cloud service providers, open-source)       │
└──────────────────────────────────────────────────────────────────┘
```

*Adapted from the CNCF Platforms White Paper (2023).*

The platform team's role is not necessarily to build every underlying service. It is to **manage the interfaces and experiences** — the portals, APIs, documentation, templates, and CLI tools — that make the underlying capabilities consumable and consistent.


### 1.4 Platform Attributes

A well-functioning platform exhibits seven key attributes (per the CNCF Platforms White Paper):

| Attribute | Description |
| :--- | :--- |
| **Platform as Product** | Designed around user needs, prioritising common use cases. Treated as an internal product with a roadmap and backlog. |
| **User Experience** | Consistent interfaces across the platform — GUIs, APIs, CLIs, IDE integrations, developer portals. |
| **Documentation & Onboarding** | Guides, examples, golden paths, and project templates that enable teams to get started quickly. |
| **Self-Service** | On-demand, autonomous capability access with minimal manual intervention or ticket-based processes. |
| **Reduced Cognitive Load** | Encapsulated complexity. Implementation details are hidden behind well-defined interfaces. |
| **Optional & Composable** | Teams use only the components they need. They can supplement with external tools where the platform doesn't cover their case. |
| **Secure by Default** | Built-in compliance, validation, and organisational standards. Security is not an afterthought. |


### 1.5 Platform Capabilities

The CNCF Platforms White Paper identifies capability domains that a platform may provide. Not every platform provides all of these — each platform focuses on its specific scope:

| Capability Domain | Purpose | Example Projects |
| :--- | :--- | :--- |
| Web portals | Observe and provision capabilities | Backstage, Skooner, Ortelius |
| APIs & CLIs | Automated provisioning and management | Kubernetes, Crossplane, Helm |
| Golden path templates | Rapid project composition | ArtifactHub |
| Build & test automation | Product validation pipelines | Tekton, Jenkins, Buildpacks |
| Delivery automation | Service deployment and promotion | Argo, Flux, Keptn, Flagger |
| Development environments | IDE and research tools | Devfile, Nocalhost, Telepresence |
| Application observability | Telemetry collection and dashboards | OpenTelemetry, Prometheus, Grafana |
| Infrastructure services | Compute, networking, and storage | Kubernetes, Knative, Istio, Rook |
| Data services | Structured persistence | TiKV, Vitess, SchemaHero |
| Messaging & events | Asynchronous communication | Strimzi, NATS, gRPC, Dapr |
| Identity & secrets | Workload credentials and certificates | Keycloak, SPIFFE/SPIRE, cert-manager |
| Security services | Runtime protection and policy | Falco, KubeArmor, OPA, Kyverno |
| Artifact storage | Build artifact management | Harbor, Distribution, Porter |


### 1.6 Platforms and Bounded Contexts

Bounded Contexts are optional. In the normal case the platform boundary and the model boundary are the same thing, and none is recorded. A platform uses them when distinct models with different ubiquitous languages coexist inside it, and each then belongs to exactly one platform or product. See the [Bounded Context Standard](../contexts/standard-bounded-context.md), "Where it fits".

**Example — single bounded context (typical):**
- Platform: Identity & Access -> contains BC: Identity & Access

**Example — multiple bounded contexts (rare):**
- Platform: Security -> contains BC: Identity & Access + BC: Threat Intelligence

The Bounded Context Standard defines the rules for model boundaries, ubiquitous language, and ABB containment within a platform.


### 1.7 Bands, Order and Layers

A platform sits in one **band** of its enterprise (`BD-NNN`), with an **order** within the band, and depends only on platforms in its own band or a lower one, through their contracts. Which platforms it depends on is read from what its ABBs require of ABBs on other platforms, and from the context map where bounded contexts are used, not written on the platform. Inside the platform, its own **layers** (such as infrastructure, data, domain, application and experience) order its building blocks: each ABB names the layer it sits in and uses only lower ones. Organisation units group platforms for management and never change a platform's band. The model is [the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md).

The continuum offers a reference set of bands for a business to adapt, renaming or splitting them as it needs; a band records the reference band it adapts in `adapts`.

| Order | Reference band | Typical platforms |
| :--- | :--- | :--- |
| 0 | Foundation and infrastructure | Compute, network, identity, observability, delivery pipelines |
| 1 | Shared services | Integration, configuration and secrets, governance, cost management |
| 2 | Data | Data management, analytics, AI services |
| 3 | Domain | The platforms of the business's own domains |
| 4 | Products and experience | Channels and the products customers and staff use |

### 1.8 Measuring Platform Success

Platform success is measured across three dimensions:

| Dimension | Metrics |
| :--- | :--- |
| **User satisfaction & productivity** | Active users, retention, Net Promoter Score, SPACE framework metrics |
| **Organisational efficiency** | Request-to-fulfilment latency, time to production, new user onboarding speed |
| **Product delivery (DORA)** | Deployment frequency, lead time for changes, time to restore, change failure rate |


## 2. File Structure

Each Platform is a folder named by its identifier:
```
platforms/
  PL-001/
    index.md            # The platform definition
  diagrams/
    platform-portfolio.drawio   # Portfolio overview diagram, cards in band rows
```


## 3. Platform Metadata

| Property | Value | Notes |
| :--- | :--- | :--- |
| **Platform ID** | `PL-NNN` | Unique identifier (e.g., `PL-001`). |
| **Name** | Platform Name | e.g., "Security", "Observability". |
| **Strategic Owner** | Role | The executive accountable for outcomes (e.g., CISO). |
| **Owner Team** | Team Name | The team that owns and operates the platform. |
| **Band** | `BD-NNN` | The band that holds the platform, with its **order** within the band. |
| **Layers** | Names, bottom first | The layers inside the platform that its ABBs sit in. |
| **Status** | `draft` / `proposed` / `accepted` / `active` / `deprecated` / `superseded` / `retired` | Lifecycle status, one of the envelope's values. |


## 4. Platform Definition

Every Platform must be documented with:

- **Purpose**: What this platform provides and why it exists.
- **Strategic Outcomes**: Link to the **Outcomes (OC-NNN)** this platform is accountable for delivering.
- **Capabilities**: The **Capabilities (CAP-NNN)** this platform provides.
- **ABBs**: The **Architecture Building Blocks (ABB-NNN)** that name this platform.
- **Bounded Contexts** (optional): The **Bounded Contexts** inside this platform, where it uses them, with their ubiquitous language.
- **Self-Service Interfaces**: How consuming teams interact with this platform (APIs, CLI, portal, SDKs).
- **Consuming Teams**: Who uses this platform and in what capacity.
- **SLOs**: Availability, latency, and quality commitments.


## 5. Hierarchy & Relationships

| Relationship | Description |
| :--- | :--- |
| Band **holds** Platform(s) | The platform's `band` and `order`; a platform depends only on its own band or a lower one. |
| Organisation unit **groups** Platform(s) | Membership for management; it never changes the band. |
| Platform **depends on** Platform(s) | Read from what their ABBs require, and from the context map where bounded contexts are used, and checked against band order. |
| Platform **has** Layer(s) | The platform's `layers`; an ABB sits in one and uses only lower ones. |
| Platform **owns** Outcome(s) | The platform is accountable for delivering these business results. |
| Platform **provides** Capability(ies) | The abstract business capabilities this platform enables. |
| Platform **contains** Bounded Context(s) | The model boundaries within the platform. Each BC has its own ubiquitous language. |
| Bounded Context **contains** ABB(s) | The logical architecture components within the model boundary. |
| ABB **is realised by** SBB(s) | Concrete technology implementations of the logical architecture. |
| SBB **manifests as** Service(s) | The runtime deployments. |


## 6. References

- **Team Topologies** (Matthew Skelton & Manuel Pais, 2019) — Platform teams, cognitive load, Thinnest Viable Platform, team interaction modes. The primary reference for how platform teams relate to consuming teams.
- **CNCF Platforms White Paper** (TAG App Delivery, 2023), [tag-app-delivery.cncf.io/whitepapers/platforms/](https://tag-app-delivery.cncf.io/whitepapers/platforms/): platform definition, attributes, capability domains, maturity model and success metrics.
- **Gartner Platform Engineering** (2024–2026) — Platform as a product, self-service, paved roads. Positions platform engineering as a top strategic technology trend.
- **Evan Bottcher / Martin Fowler** (Thoughtworks) — The canonical definition of a digital platform as "a foundation of self-service APIs, tools, services, knowledge and support arranged as a compelling internal product."
- **TOGAF Standard, 10th Edition** — Enterprise Architecture framework providing definitions for ABBs, SBBs, and Capabilities.
- **Domain-Driven Design** (Eric Evans) — Bounded Contexts, ubiquitous language, and strategic design patterns.


## AI Agent Self-Verification Checklist

1. [ ] **Identifier**: Does the ID follow the `PL-NNN` prefix rule?
2. [ ] **Dual Ownership**: Are both Strategic Owner (executive) and Owner Team (delivery) specified?
3. [ ] **Band**: Does the platform name its band and its order within it, and are its layers named if its ABBs use them?
4. [ ] **Outcome Linkage**: Are the associated Strategic Outcomes listed and linked?
5. [ ] **Capability Linkage**: Are the provided Capabilities listed?
6. [ ] **Bounded Context(s)**: If distinct models meet inside the platform, is each one a Bounded Context with its ubiquitous language?
7. [ ] **ABBs**: Does every ABB of the platform name it (`platform`)?
8. [ ] **Self-Service**: Are the consumption interfaces described?
9. [ ] **Platform as Product**: Does the platform definition treat the platform as an internal product, not just a grouping label?
