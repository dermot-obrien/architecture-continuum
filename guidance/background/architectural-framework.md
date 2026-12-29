# Architectural Framework

This document defines the conceptual model and structural hierarchy for the Architecture Continuum repository. It bridges **Strategic Domain-Driven Design (DDD)**, **Enterprise Architecture (TOGAF)**, **Platform Engineering**, and **Cloud-Native Engineering**.


## 1. The Conceptual Hierarchy

The framework operates across several layers of abstraction, from business strategy down to deployable code.

| Level | Type | Space | Question | Element |
| :--- | :--- | :--- | :--- | :--- |
| **Enterprise** | Organisational | **Structure** | *What may depend on what, and who manages it?* | **Enterprise, Band, Organisation Unit** |
| **Strategy** | Strategy | — | *Why?* | **Business Outcome** |
| **Operational**| Operational | — | *How is it used?* | **Use Case** |
| **Platform** | Organisational | **Ownership** | *Who owns and provides it?* | **Platform** |
| **Business** | Business | **Demand** | *What do we do?* | **Business Capability** |
| **Context** | Solution | **Solution** | *Where is the model boundary?* | **Bounded Context** |
| **Logical** | Component | Solution | *How is it structured?*| **Architecture Building Block (ABB)** |
| **Physical** | Realisation | Solution | *What did we buy/build?*| **Solution Building Block (SBB)** |
| **Runtime** | Execution | Solution | *How does it run?* | **Service** |


## 2. Level Definitions & Relationships

### 2.0 Enterprise, Bands and Organisation Units (Structure)
An **Enterprise** is one business. It holds ordered **Bands**, strata of its platforms from foundation at the bottom to products and experiences at the top; a platform depends only on platforms in its own band or a lower one, through their contracts. **Organisation Units** group platforms for management by membership only, so the business can reorganise without redrawing the bands. Inside each platform, its own **layers** order its building blocks the same way. Platform and team dependencies are read from what building blocks require, and from the context map where bounded contexts are used, not written by hand. The full model, including the team that owns a capability's people, process and policy and operates its services, is [the structuring ontology](../../standard/structuring-ontology.md).


### 2.1 Outcomes & Use Cases (Strategy)
Architectural decisions must be justified by outcomes (for example, "Reduce operational risk by 20%"). Each use case supports an outcome and provides the operational context for why specific technology is needed.

### 2.2 Platforms (The "Who Owns and Provides It")

A **Platform** is the primary unit of ownership and architecture in this framework, grouped by membership into organisation units and placed in a band. It is a team-owned, boundary-defined, self-service unit of capability.

> "A digital platform is a foundation of self-service APIs, tools, services, knowledge and support which are arranged as a compelling internal product. Autonomous delivery teams can make use of the platform to deliver product features at a higher pace, with reduced coordination."
> — Evan Bottcher, Thoughtworks

> "The primary goal of all internal platforms is to reduce the cognitive load on its customers. A platform is a curated experience for engineers (the primary customers of the platform). Treat the platform as product (reliable, usable, fit for purpose) for voluntary internal customers."
> — Team Topologies (Matthew Skelton & Manuel Pais)

> "An integrated collection of capabilities defined and presented according to the needs of the platform's users."
> — CNCF Platforms White Paper

A platform is the unit of ownership: it sits in one band, holds building blocks, provides capabilities and offers products to its consumers. It holds strategic ownership, business outcomes, building blocks and self-service consumption interfaces.

#### 2.2.1 Platform, Domain and Bounded Context

Enterprise architecture often names three concepts: the domain (DDD's problem space, the subject matter), the bounded context (the solution-space boundary of one model) and the platform (a consumption model). This framework keeps all three, each with its own job. The platform does not replace the domain or the bounded context.

- The domain and subdomain stay as demand-space subject matter, in their DDD sense: what a platform's contexts serve ([The continuum](../../standard/continuum.md), Domain and subdomain).
- The bounded context is an optional boundary of meaning and ownership, inside exactly one product or platform.
- The platform is the unit of ownership. It may contain bounded contexts, and most need none recorded.

Platform is the name used for ownership because:

1. Industry alignment. It is the term used by Gartner, CNCF, Team Topologies and the wider platform engineering community.
2. Audience clarity. Executives, engineers and architects all understand "platform"; the bounded context keeps its DDD meaning inside it.
3. Completeness. A platform holds ownership, strategy, building blocks and consumption interfaces in one place.

#### 2.2.2 Platforms and Bounded Contexts

Bounded Contexts are optional. Where the platform boundary and the model boundary are the same thing, a context adds nothing and none is recorded. A platform, or a product, uses them when distinct models with different ubiquitous languages coexist inside it, and each context then belongs to exactly one platform or product.

#### 2.2.3 Platforms as Products

A platform is not a passive grouping label. It is an internal product. The self-service interfaces, documentation, SLOs, and consumption model are not optional extras bolted on after the fact: they are inherent to what makes a platform function. A platform that nobody can consume is not complete.

A platform is not itself the product. It is the unit of ownership that offers products (`PRD-NNN`), what a consumer is offered, on agreed terms. Each product has features (`FE-NNN`), and the platform provides capabilities. In meta-model terms:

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

**Example — AI Platform:**

An AI Platform (`PL-010`) might provide the following:

| Layer | Elements |
| :--- | :--- |
| **Capabilities** | Model Training & Experimentation, Model Serving & Inference, Feature Management, AI Governance |
| **Bounded Contexts** | ML Lifecycle (training, registry, serving), AI Governance (bias detection, audit, compliance) |
| **ABBs** | Model Registry, Training Pipeline Orchestrator, Inference Engine, Feature Store, Experiment Tracker, AI Compliance Gateway |
| **SBBs** | Azure ML, MLflow, Seldon Core, Feast, Weights & Biases, custom compliance service |
| **Self-Service Interfaces** | Model training API, deployment CLI, feature store SDK, experiment tracking portal, governance dashboard |
| **SLOs** | Inference latency p99 < 100ms, model deployment < 15 min, feature freshness < 1 hour |

The consuming teams (e.g., a fraud detection product team) don't need to understand the internals. They interact with the platform's self-service interfaces to train models, deploy them, and access features. The platform reduces their cognitive load — they focus on their domain problem, not on ML infrastructure.

This is what "platform as product" means: the platform team treats its consumers as customers, provides paved roads for common use cases, and owns the quality of the experience end to end.

### 2.3 Capabilities (The "What" — Demand space)
A **Capability** is an enduring business ability (e.g., "Predictive Analytics"). Capabilities live in the **Demand space**; they define *what* the organisation needs to be able to do to achieve its outcomes.
*   **Stability:** While the technology to achieve them changes, the business capability rarely does.
*   **Ownership:** Capabilities are provided by Platforms. A Platform groups the capabilities it is accountable for delivering.
*   **Source:** TOGAF 10 Business Architecture.

### 2.4 Bounded Contexts (The "Where" — Solution Space)

A **Bounded Context** is a linguistic and structural boundary where a specific domain model is valid. It is optional, belongs to exactly one Product or Platform, and defines the ubiquitous language for its area. It sits beside the line from capability to service, not on it.

*   **Containment:** A context holds the SBBs, services and data stores that share its model. ABBs belong to a platform, not a context.
*   **Ownership:** One team owns one Bounded Context (Conway's Law). The owning team is typically the platform team.
*   **Independence:** A bounded context is a boundary of meaning and ownership, not a deployment. Its deployable units are what is built, deployed and tested independently.

#### 2.4.1 The Mapping Rule
*   **Realisation:** An ABB (solution space) realises the technology of one or more capabilities (demand space) directly.
*   **Ownership:**
    *   **Strategic Owners** (executives) own the business outcomes and the platform's strategic direction.
    *   **Platform Teams** own the building blocks, and any Bounded Contexts, within their platform.
*   **Relationship to ABBs:** none is stored. A context reaches an ABB only through the SBBs inside it that realise it.

| Level | Space | Element | Owner |
| :--- | :--- | :--- | :--- |
| **Outcome** | Strategy | Outcome | Executive Leadership |
| **Platform** | **Ownership** | **Platform** | **Strategic Owner + Platform Team** |
| **Logical** | Solution | ABB | Team Lead / Architect |
| **Physical** | Solution | SBB / Service | The team that operates each service (`operated_by`) |


### 2.5 ABBs & SBBs (The "How")
*   **Architecture Building Block (ABB):** A technology-agnostic logical component (e.g., "Policy Decision Point"). It belongs to one platform (`platform`) and realises the technology of its capability.
*   **Solution Building Block (SBB):** A concrete realisation of an ABB using a specific technology (e.g., "Open Policy Agent").
*   **Grain:** An ABB and its SBB are one C4 container, a separately deployable unit. Nothing smaller gets an identifier, and a whole system is a Capability. See the [Building Block Calibration Standard](../../standard/building-blocks/standard-building-block-calibration.md).
*   **Source:** TOGAF 10 Content Framework.

### 2.6 Services (The "Execution")
A **Service** (or Microservice) is the deployable unit of execution.
*   **Relationship:** A Service is the runtime manifestation of an SBB. It implements the interfaces defined by the parent ABB. A single Bounded Context may contain multiple services that share the same domain model.


## 3. The Intersection of TOGAF, DDD, and Platform Engineering

The critical design decisions in this framework are:

1. **ABBs inside Bounded Contexts.** Traditional Enterprise Architecture often creates "Enterprise-wide ABBs" (e.g., a single "Customer" ABB). This leads to complexity and tight coupling. By following DDD principles, each Bounded Context defines its own logical components.

2. **Platforms as the unit of ownership.** The platform is the unit of ownership that teams and executives both understand. It contains one or more bounded contexts, each a boundary of meaning and ownership, and the domain stays as demand-space subject matter.

3. **Cross-Cutting Platforms.** Some platforms (like Identity & Access, Observability, Governance) provide shared infrastructure consumed by other platforms through standardised interfaces rather than shared internal models. These are **Cross-Cutting Platforms** — they follow the same standard but their ABBs are consumed via an "Enforcement Adapter" pattern.

4. **Self-service by default.** If two platforms need to interact, the consuming platform uses the providing platform's self-service interfaces and contracts (APIs, events, SDKs). There are no back-channel integrations or shared databases.


## 4. Trade-offs and Considerations

| Factor | High Granularity (Many small Platforms/BCs) | Low Granularity (Few large Platforms/BCs) |
| :--- | :--- | :--- |
| **Agility** | High: Teams move independently. | Low: Changes require broad coordination. |
| **Complexity** | High: More interfaces and "moving parts."| Low: Simpler to visualise at first. |
| **Consistency** | Risk of duplication across platforms. | Easier to enforce single patterns. |
| **Scaling** | Scales horizontally with ease. | Eventually becomes a bottleneck. |
| **Cognitive Load** | Low per team: each team owns a focused scope. | High per team: broad scope, many concerns. |

The **Thinnest Viable Platform** principle (Team Topologies) applies: start with the minimum platform surface needed to reduce cognitive load for consuming teams, and grow only when demand justifies it.


## 5. References

*   **Team Topologies** (Matthew Skelton & Manuel Pais, 2019): The primary reference for platform teams, cognitive load, and the Thinnest Viable Platform. Defines the team interaction modes (collaboration, X-as-a-Service, facilitating) that govern how platforms relate to consuming teams.
*   **CNCF Platforms White Paper** (TAG App Delivery, 2023): Defines platform capabilities, attributes, and composition for cloud-native environments. Establishes the platform maturity model.
*   **Gartner Platform Engineering** (2024–2026): Positions platform engineering as a top strategic technology trend. Advocates for platform-as-a-product, self-service, and paved roads.
*   **Evan Bottcher / Martin Fowler** (Thoughtworks): The canonical definition of a digital platform as "a foundation of self-service APIs, tools, services, knowledge and support arranged as a compelling internal product."
*   **TOGAF Standard, 10th Edition:** The industry-standard framework for Enterprise Architecture, providing the definitions for ABBs, SBBs, and Capabilities.
*   **Domain-Driven Design** (Eric Evans): The foundational text for Strategic DDD and Bounded Contexts.
*   **Implementing Domain-Driven Design** (Vaughn Vernon): Practical patterns for mapping contexts to microservices.
*   **Building Microservices** (Sam Newman): Explains how Bounded Contexts form the ideal boundaries for microservices.
*   **Conway's Law:** "Organizations which design systems are constrained to produce designs which are copies of the communication structures of these organizations."
*   **Microsoft Platform Engineering Guide** (2024): Capability model for platform engineering covering investment, adoption, governance, provisioning, interfaces, and measurement.
*   **CNCF Platform Engineering Maturity Model** (2024): Five-dimension maturity model (investment, adoption, interfaces, operations, measurement) for assessing platform engineering practice.


*Created by the Architecture Continuum framework*
