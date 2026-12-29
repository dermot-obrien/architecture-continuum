# The continuum: from the enterprise to deployable units

The definitions this bundle is built on, in one place, each anchored in current practice and each stated with the intention behind it. The skills, the standards, the schemas and the metamodel conform to this page. Each definition is held on the element's own page in [elements](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/README.md) and copied here. Where a skill, a standard or a schema says something different, those pages are the authority and the other is the thing to fix. [Architectural Framework](https://github.com/dermot-obrien/architecture-continuum/blob/main/guidance/background/architectural-framework.md) gives the longer reasoning behind the hierarchy; this page fixes the words.

The page also records how three working repositories use the words today, where they disagree, and what the bundle does about each disagreement.

[The structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md) leads this page. It places every element in a business (enterprise, band, organisation unit, platform, team) and in the states an architecture passes through. This page defines the levels in depth, in the same terms.

## Why this page exists

An architecture method is only as coherent as its vocabulary. The words below come from four traditions that overlap without agreeing: enterprise architecture (TOGAF 10, the Open Group's O-AA standard and ArchiMate 3.2), strategic domain-driven design (Evans, Vernon, Khononov, Tune), platform engineering (Team Topologies, the CNCF platforms work, Hohpe) and software architecture description (ISO/IEC/IEEE 42010:2022, the C4 model, arc42, Richards and Ford). Beside them sit the frameworks most working architects are measured against today: the AWS, Azure and Google Cloud Well-Architected frameworks, each of which defines the workload it governs and the qualities it judges, and the Backstage system model, which is how a software catalogue names the same things in a portal. Each of these is placed on the continuum in [Contemporary practice, by source](#contemporary-practice-by-source). Each tradition owns part of the continuum from an enterprise down to a process running in a cloud account, and none owns all of it. The bundle has to say, for each word, which tradition's meaning it takes and where the handover between traditions happens.

The intention is a single continuum that an architect, an engineer and an agent can all walk without changing vocabulary: start at the enterprise and its bands, end at a container on a node, and at every step know what the thing is, what it answers, who owns it and what it links to above and below.

## The continuum in one picture

![The continuum from the enterprise and its bands through platform, capability, architecture building block, solution building block and service to deployment node, with outcomes, use cases, domains, the optional bounded context and products on the left, and architecture patterns, reference architectures, considerations and contracts on the right](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/continuum.svg)

The picture is `continuum.svg`; `continuum.drawio` beside it is the same diagram as an editable, uncompressed draw.io source, to redraw from when a level or a relationship changes, and the SVG is exported from it.

[Views of the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/mappings/continuum-views.md) shows the same continuum in the words of C4, TOGAF, domain-driven design, ArchiMate, platform engineering, Team Topologies and the Well-Architected frameworks, one diagram each.

Three spaces run across the picture. The demand space (enterprise and band, platform, capability) says who owns what and what must be possible; it is demand rather than problem because what asks for architecture is as often an opportunity as a problem. The solution space (architecture building block, solution building block, and a bounded context where a product or platform needs one) says how it is structured and built. The runtime (service, deployment node) says what runs where. Architecture patterns and reference architectures sit beside the solution space because they compose building blocks at any scope; products sit beside the whole thing because they are what a consumer is offered and what a team runs.

## The levels

Each element has one page, which holds its definition, where the definition comes from, where we differ from that source, the nearest ArchiMate element, its fields and its relationships. The definitions below are copied from those pages, and so are the ones in the schemas, so there is one place to change each. The relationships are summarised in [one table](#the-relationships) after the levels.

Each picture shows the element and everything one relationship away from it, drawn from the schemas. The orange lines are the relationships those surrounding elements have with each other. An arrow reads from subject to object, and the small text is the front matter field that records the link: a field of the element the arrow leaves, unless it names another. A dashed line is derived and never stored.

### Enterprise

<!-- definition: enterprise -->
An enterprise is one business: any collection of organisations that has a common set of goals. It owns the identifier space and holds the bands, in order.

It answers: what does this architecture belong to.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/enterprise.md)
<!-- end definition -->

![Enterprise at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/enterprise.svg)

### Band

<!-- definition: band -->
A band is one level in the order of an enterprise's platforms, from what everything else runs on, at 0, up to what customers touch. A platform depends only on platforms in its own band or a lower one, and only through their contracts.

It answers: which platforms may depend on which.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/band.md)
<!-- end definition -->

![Band at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/band.svg)

### Organisation unit

<!-- definition: organisation-unit -->
An organisation unit is a part of the business as it is managed. It groups platforms by membership only, so a reorganisation moves platforms between units and renames nothing else.

It answers: who manages and funds these platforms.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/organisation-unit.md)
<!-- end definition -->

![Organisation unit at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/organisation-unit.svg)

### Platform

<!-- definition: platform -->
A platform is a team-owned, boundary-defined, self-service unit of capability. It owns outcomes, provides capabilities, holds the building blocks that realise them and offers products to consumers outside it.

It answers: who owns and provides it.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/platform.md)
<!-- end definition -->

![Platform at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/platform.svg)

### Domain and subdomain

<!-- definition: domain -->
A domain is the sphere of knowledge and activity a system is about, before any decision about how it is met. A subdomain is a part of a domain: core where the business differentiates, supporting where it is needed but does not, or generic where it is bought or borrowed.

It answers: what is this about.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/domain.md)
<!-- end definition -->

![Domain and subdomain at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/domain.svg)

### Capability

<!-- definition: capability -->
A capability is what the organisation must be able to do, expressed in business terms and independent of how it is done. It is delivered by people, process, policy and technology, and survives a change of any of them.

It answers: what must be possible.

On its own the word means a business capability. The technology that realises one is an architecture building block.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/capability.md)
<!-- end definition -->

![Capability at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/capability.svg)

### Product portfolio

<!-- definition: product-portfolio -->
A product portfolio is a set of products that are funded, prioritised and reviewed together. It has one owner, a purpose and an order of investment priorities.

It answers: which products get the money, and why.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product-portfolio.md)
<!-- end definition -->

![Product portfolio at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product-portfolio.svg)

### Product

<!-- definition: product -->
A product is a digital product as defined by the IT4IT Standard 3.0.1. It gives a consumer an agreed, specific outcome, needs software to do so, and is actively managed by its provider throughout its life. It is used through a human or machine interface, and has at least one formal offering that states the outcome, the terms and an explicit price. A price of zero is a deliberate, recorded choice.

We add three rules. A consumer can install or subscribe to it, use it and stop it on its own. One boundary holds its architecture, deployment, data, cost and ownership. Everything it needs from outside, including other products, is a declared dependency on a published, versioned contract, with no cycles.

It answers: what is someone offered, and who answers for it running.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product.md)
<!-- end definition -->

![Product at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product.svg)

### Bounded context

<!-- definition: bounded-context -->
A bounded context is the boundary within which one domain model and one ubiquitous language hold. It is optional. A product or platform uses contexts where several models meet inside it, and each context sits inside exactly one product or platform, around the solution building blocks, services and data stores that share its model.

It answers: which code shares this model, and who alone may write this data.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/bounded-context.md)
<!-- end definition -->

![Bounded context at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/bounded-context.svg)

### Architecture building block

<!-- definition: abb -->
An architecture building block is a package of functionality defined at the logical level, technology-agnostic, with published and reasonably stable interfaces, that realises part of a capability. It says what must exist.

It answers: how is it structured, independent of product.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/abb.md)
<!-- end definition -->

![Architecture building block at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/abb.svg)

### Solution building block

<!-- definition: sbb -->
A solution building block is a concrete realisation of one or more architecture building blocks using named technologies: products bought, services subscribed to or components built. It says what we chose to build or buy.

It answers: which technologies realise it.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/sbb.md)
<!-- end definition -->

![Solution building block at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/sbb.svg)

### Interface

<!-- definition: interface -->
An interface is a contract for an interaction: what may be asked or announced, what is given back, and what is guaranteed. It belongs to no single element. Products, building blocks and services provide it or require it.

It answers: what can we rely on from each other, whatever is behind it.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/interface.md)
<!-- end definition -->

![Interface at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/interface.svg)

### Architecture pattern

<!-- definition: architecture-pattern -->
An architecture pattern is a reusable, technology-agnostic arrangement of building blocks, the interfaces between them and the scenarios that walk across them, at any scope from one recurring problem to a whole platform.

It answers: how is this kind of problem solved, in a form others can build from.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/architecture-pattern.md)
<!-- end definition -->

![Architecture pattern at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/architecture-pattern.svg)

### Reference architecture

<!-- definition: reference-architecture -->
A reference architecture is a technology-specific arrangement of building blocks, their interfaces and scenarios, with the products chosen, designed to be built from more than once.

It answers: how is this kind of thing built here.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/reference-architecture.md)
<!-- end definition -->

![Reference architecture at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/reference-architecture.svg)

### Solution architecture

<!-- definition: solution-architecture -->
A solution architecture is the design that applies one or more reference architectures for one consumer. It binds each of their variation points to a choice and says what happens to every control it inherits from them.

It answers: how is it built for this consumer.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/solution-architecture.md)
<!-- end definition -->

![Solution architecture at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/solution-architecture.svg)

### Collaboration

<!-- definition: collaboration -->
A collaboration is an arrangement of architecture building blocks, solution building blocks, named technologies and pattern documents of any type, drawn together to show how they work with each other.

It answers: how do these things, at different levels, work together.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/collaboration.md)
<!-- end definition -->

![Collaboration at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/collaboration.svg)

### Service, the deployable unit

<!-- definition: service -->
A service is the unit of execution: a runtime boundary around code that runs as its own process, separately built, versioned, released and deployed, that realises one or more solution building blocks. It is run by a product, operated by one team and deployed to deployment nodes.

It answers: how does it run.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/service.md)
<!-- end definition -->

![Service at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/service.svg)

### Module and component

<!-- definition: module -->
A module is a unit of code inside a deployable service, such as a Python package, a Gradle module or a TypeScript workspace package. It is built and versioned, and may be packaged into one or more services rather than deployed on its own.

It answers: how is the code inside a deployable organised.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/module.md)
<!-- end definition -->

![Module and component at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/module.svg)

### Build artefact

<!-- definition: build-artefact -->
A build artefact is what a build makes and a deployment runs: a container image, a function package, a library package, a static bundle. The catalogue records the line of builds, one record per thing that is built and published, and a single build is named by its content digest.

It answers: what exactly is running, and what code was it built from.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/build-artefact.md)
<!-- end definition -->

![Build artefact at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/build-artefact.svg)

### Deployment node

<!-- definition: deployment-node -->
A deployment node is where a service runs: a cloud account and region, a runtime such as Cloud Run or Lambda, a virtual machine, a hosting service, a device. It carries what matters to operating the service: the account, the region, the scaling model and the identity the service runs as.

It answers: where does it run, and under whose account.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/deployment-node.md)
<!-- end definition -->

![Deployment node at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/deployment-node.svg)

### Architecture state and change

<!-- definition: architecture-state -->
An architecture state is one whole architecture at one point on the way: the current state (baseline), a stable state between it and a target (transitional), or the target. A change is one element added, changed or removed between a state and the one it follows, at any level, products and capabilities included.

It answers: where are we, where are we going, and what has to differ.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/architecture-state.md)
<!-- end definition -->

![Architecture state and change at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/architecture-state.svg)

### Beside the continuum

These elements sit beside the thread rather than on it: why it exists, who needs it, what it does for them, who runs it, and what was decided along the way. An [interface](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/interface.md) is the contract between any two of them.

#### Outcome

<!-- definition: outcome -->
An outcome is a measurable business result. One platform owns it, and capabilities make it possible.

It answers: why does any of this exist, and how will we know.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/outcome.md)
<!-- end definition -->

![Outcome at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/outcome.svg)

#### Use case

<!-- definition: use-case -->
A use case is a set of behaviours that gives an actor an observable result of value, with the scenarios that are the paths through it.

It answers: who needs to do what, and what do they get.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/use-case.md)
<!-- end definition -->

![Use case at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/use-case.svg)

#### Feature

<!-- definition: feature -->
A feature is something a product does that its users value, stated in the product's own terms and small enough that one story can deliver it.

It answers: which part of the product meets this need.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/feature.md)
<!-- end definition -->

![Feature at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/feature.svg)

#### Store

<!-- definition: store -->
A store is a named database, bucket, table, index, queue or secret. One service owns it, and a deployment node hosts it.

It answers: where is the data, and who alone may write it.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/store.md)
<!-- end definition -->

![Store at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/store.svg)

#### Team

<!-- definition: team -->
A team is the unit that answers for products and platforms, owns the people, process and policy of capabilities, and operates services.

It answers: who do I ask.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/team.md)
<!-- end definition -->

![Team at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/team.svg)

#### Consideration

<!-- definition: consideration -->
A consideration is an open question about the architecture with more than one credible answer. It records the options, the criteria that decide between them and what the question affects.

It answers: what have we not decided yet.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/consideration.md)
<!-- end definition -->

![Consideration at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/consideration.svg)

#### Decision record

<!-- definition: decision-record -->
A decision record is one architectural decision: what was decided, why, what else was considered and what follows from it.

It answers: why is it like this.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/decision-record.md)
<!-- end definition -->

![Decision record at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/decision-record.svg)

#### Technical debt

<!-- definition: technical-debt -->
Technical debt is a shortfall in the architecture or its build, taken on deliberately or accepted once found, that costs something to carry (the interest) and something to put right (the principal).

It answers: what are we living with, and what does it cost.

[Where this comes from, its fields and its relationships](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/technical-debt.md)
<!-- end definition -->

![Technical debt at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/technical-debt.svg)

## The relationships

The golden thread the bundle has always drawn, Outcome to Service, extended with the kinds this page adds. Read each row as subject, relationship, object. [The schema on the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/schema.md) draws the same relationships from the front matter schemas, in this page's layout, with each field named.

| From | Relationship | To | Where it is recorded |
|---|---|---|---|
| Enterprise | has, in order | Band | Band `part_of` and `order` |
| Band | holds | Platform | Platform `band` and `order` |
| Organisation unit | groups | Platform | Unit `platforms`; unit `part_of` an enterprise or another unit |
| Platform | depends on, in its own band or lower and through contracts only | Platform | Derived from ABB `requires` between blocks on different platforms, and from the context map where contexts are used |
| Platform | has, in order | Layer | Platform `layers` |
| Architecture building block | sits in | Layer of its platform | ABB `layer` |
| Capability | has its people, process and policy owned by | Team | Capability `team` |
| Service | is operated by | Team | Service `operated_by` |
| Team | depends on | Team | Derived from the blocks behind the services each team operates and what those blocks require, and from the context map where contexts are used |
| Platform | owns | Outcome | Platform `owns_outcomes` |
| Platform | provides | Capability | Platform `provides_capabilities` |
| Platform or product | contains, optionally | Bounded context | Stored as context `part_of`. Platform `contains_bounded_contexts` is the derived reading |
| Architecture building block | belongs to | Platform | ABB `platform` |
| Platform | offers | Product | Product `platform` |
| Domain | is realised by | Platform | Platform purpose; context `subdomain_kind` |
| Subdomain | maps to, ideally one to one | Bounded context | Context `subdomain_kind` |
| Outcome | requires | Capability | Outcome `requires_capabilities`, capability `required_by_outcomes` |
| Use case | supports | Outcome | Use case `supports_outcome`, outcome `supported_by_use_cases` |
| Use case | requires | Capability | Use case `requires_capabilities`; the capability's demand |
| Use case | is fulfilled by | Feature, of one or more products | Feature `fulfils`, use case `fulfilled_by_features` |
| Use case | is realised by | Architecture pattern, through its scenarios | Use case `realised_by`, pattern `serves`; the pattern's scenarios walk the use case's |
| Use case | follows | Capability flow | Use case `follows`, as `CAP-NNN/<flow id>` |
| Use case step | needs | Architecture building block | Use case `steps[].needs`, as `ABB-NNN`. Platform, band and solution building block, and any context, are read from that block |
| Use case | sits on | Value stream | Optional `value_stream` as `VS-NNN`, and `value_stream_stage`. No value stream page is required |
| Pattern scenario | realises | Use case scenario | Pattern `scenarios[].follows`, the same field, as `UC-NNN/<scenario id>` |
| Pattern scenario step | crosses | Integration point | Optional `crosses`, a P-id. The step stores no context, increment or period |
| Solution architecture | serves | Use case | Optional `serves`, as `UC-NNN` |
| Product | has | Feature | Feature `part_of`, product `features` |
| Feature | is implemented by | Service, in one or more bounded contexts | Feature `implemented_by` |
| Team | owns | Product, Platform, Bounded context | Platform `owner`, context `owner`, product `team` |
| Product | depends on, through a published contract and with no cycles | Product | Product `depends_on`, each filling one of its required `ports` |
| Product, building block | provides or requires | Interface | `ports`, each naming its interface in `contract` |
| Service | provides or requires | Interface | Service `provides_apis`, `consumes_apis` |
| Product | is funded and prioritised in | Product portfolio | Product `product_portfolio` |
| Product | requires | Capability, optionally some flows | Product `requires`, `requires_flows` |
| Product | runs | Service | Product `runs`; service `run_by` |
| Capability | enables | Value stream stage | Optional: capability `enables_value_stream_stages`. No value stream page is required |
| Capability | is realised by | Architecture building block | Stored as ABB `realises_capabilities`. Capability `realised_by_abbs` is the derived reading |
| Capability | is served by | Role | Stored as the role's `capabilities`, each with its responsibility. Capability `served_by_roles` is the derived reading ([Product Operating Model Standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/platforms/standard-product-operating-model.md)) |
| Role | is assigned to | Team | Role assignment: one accountable team at a time; agents responsible only |
| Capability | is realised by | Architecture pattern, reference architecture | `realises` on either, read by `/architecture stage` |
| Bounded context | contains | Solution building block | Stored as SBB `part_of`. Context `contains` is the derived reading. An ABB `part_of` is the earlier form, still read |
| Bounded context | relates to | Bounded context | Context `relationships`, with the context map pattern |
| Architecture building block | requires | Architecture building block | ABB `requires` |
| Architecture building block | is realised by | Solution building block | SBB `realises`, ABB `realised_by` |
| Architecture pattern | composes | Local role, architecture building block, architecture pattern | Its Building Blocks table; pattern `composes` and ABB `composed_by` for catalogued blocks |
| Reference architecture | composes | Local role, solution building block, reference architecture | Its Building Blocks table; pattern `composes` and SBB `composed_by` for catalogued blocks |
| Reference architecture | applies, legacy, not required | Architecture pattern | Reference architecture `implements`, a list; architecture pattern `implemented_by` |
| Solution architecture | realises, one or more | Reference architecture | Solution architecture `primary_ra` and `realises_ras` |
| Collaboration | composes | Architecture building block, solution building block, named technology, or any pattern type | Pattern `composes`; `composed_by` on the block or pattern. A named technology is written in the document and is not a `composes` identifier |
| Solution building block | is realised by | Service | Service `realises`, SBB `realised_by_services` |
| Service | is part of, optionally | Bounded context | Service `part_of` |
| Service | owns | Store | Service `stores`, store `owned_by` |
| Service | is deployed to | Deployment node | Service `deployed_to`, node `hosts` |
| Service | ships | Build artefact | Service `artefacts`, artefact `ships` |
| Service | is deployed by | Infrastructure as code root and module | Service `deployed_by`, a reference, not an artefact |
| Build artefact | includes | Build artefact | Artefact `includes` |
| Running resource | carries, as tags | Service, node, solution building block, build artefact | The resource's tags, as the Deployment Traceability Standard sets them; a deployment record names the build it runs |
| Store | is part of (optional), and hosted on | Bounded context, deployment node | Store `part_of` and `hosted_on`, node `hosts_stores` |
| Architecture state | follows | Architecture state | State `follows`; absent on the first baseline |
| Architecture state | adds, changes or removes | Any element | State `changes[].element`, with `change` |
| Consideration | affects | Capability, ABB, SBB, architecture pattern, reference architecture | Consideration `affects` |
| Consideration | is resolved by | Decision record | Consideration `resolved_by` |
| Decision record | has as a consequence | Technical debt | Decision record `consequences.technical_debt`, debt `consequence_of` |
| Decision record | repays | Technical debt | Decision record `repays_debt`, debt `repaid_by` |
| Technical debt | affects | Any artefact that carries it | Debt `affects` |

## From a use case to a solution

A business team writes a use case: what someone needs to be able to do, in their words, before anyone designs how. The question is what joins that use case to the solution that ends up running. The bundle answers: through the product, and the joint is the feature.

The chain is this. A stream-aligned team owns a product. A product has features, each something the product does that its users value, in the product's own terms. A use case is fulfilled by one or more features, usually of one product and sometimes of several when the use case is a journey across them. A feature is implemented by services inside bounded contexts, under the reference architectures that realise the capabilities the use case requires. So from a use case there are two paths down, and both are needed: the design path, use case to capability to architecture pattern to building blocks, which says what must exist; and the delivery path, use case to feature to service, which says what runs and who runs it. The product is where the two meet, because the product is what the team owns and what the consumer gets.

| Step | Who | Writes | Links to |
|---|---|---|---|
| A need | The business team, stream-aligned to the product | A use case: actor, result, scenarios, participants | The outcome it supports; the capabilities it requires |
| An offer | The product owner | A feature of the product, or an improvement that adds or changes one | The use cases it fulfils |
| A design | The architect, with the team | An architecture pattern realising the capability, naming the building blocks; the reference architecture that applies it, naming the products | The use case's scenarios, walked across the blocks |
| A build | The team that owns the bounded context | Services and their stores, under the reference architecture | The feature they implement; the SBB they realise |
| In service | The product's team | The runbook and the measure | The product, now available |

Three alternatives were considered and set aside.

| Alternative | Why not |
|---|---|
| Link the use case straight to a bounded context or a service | A use case spans contexts more often than not (a journey touches several), and it is written before the contexts are designed. The link would be wrong at first and brittle after |
| Link it only through capabilities | Right for design, silent on delivery: a capability says what must be possible, not which product offers it or who runs it. The team and the runbook would have no place |
| Introduce a solution entity between use case and services | TOGAF's solution is the set of solution building blocks that realise a design, which the continuum already has as the SBBs and the services; a product's implementation is that set. A second word for it adds a level with nothing of its own to say |

The feature is the right joint because three traditions already put something there. Team Topologies defines the stream a team is aligned to as the flow of change through a product, service, journey or persona, and features are what flows. Product management uses the word for what a product does, and plans improvements as changes to one. Tune's product taxonomy places products over subdomains and features over products. None of them names a solution; all of them name the product and what it does. The consequence for the bundle is a `feature` kind beside `product`, with `fulfils` to use cases and `implemented_by` to services, which a service register can then answer in both directions: which features a service implements, and which services a feature needs.

## What is industry practice and what is this bundle's choice

The diagram is meant to be read as current practice, so each element is marked here by where it comes from. Standard means a published specification defines it. Practice means the mainstream literature agrees on it without a specification. Choice means this bundle decided it, and a reader from another practice should expect to find it done differently elsewhere.

| Element | Status | Source |
|---|---|---|
| Enterprise in bands of platforms, dependencies down and through contracts | Practice | TOGAF Enterprise Continuum; Team Topologies platform teams; the CNCF Platforms White Paper (2023); Hohpe, Platform Strategy (2024); Backstage's Domain and System groupings |
| Bands kept apart from organisation units | Choice | Conway (1968); the reverse Conway manoeuvre (LeRoy and Simons, 2010); Team Topologies: structure follows the technology, so a reorganisation moves platforms between units without redrawing the bands |
| Team dependencies derived from the technology, meaning block requirements and any context map | Choice | Team Topologies interaction modes; Evans's context map patterns |
| Platform as the owning, self-service unit of capability | Practice | Bottcher; Team Topologies (2nd edition, 2025); the CNCF white paper and maturity model; Hohpe (2024) |
| Platform offers products | Practice | Team Topologies "platform as a product"; O-AA's product-centric organisation; Tune's product taxonomy (2024); the Well-Architected frameworks' workload, which is what a product runs |
| Outcome, driver, goal | Standard | ArchiMate 3.2 motivation elements; TOGAF Architecture Vision |
| Use case with owned scenarios | Standard | UML |
| Capability, four dimensions, levels area, group and capability, maturity 0 to 5 | Standard | TOGAF Series Guide: Business Capabilities, version 2 (2022); BIZBOK |
| The stage on the definition ladder | Choice | This bundle. Industry has capability maturity, not a definition ladder |
| Domain, subdomain, core, supporting, generic | Standard | Evans; Vernon; Khononov, Learning Domain-Driven Design (2021); Tune, Architecture Modernization (2024) |
| Subdomain maps to bounded context, ideally one to one | Practice | Vernon; the Azure Architecture Center's strategic and tactical DDD; AWS Prescriptive Guidance, decompose by subdomain; Team Topologies' Independent Service Heuristics |
| Bounded context, ubiquitous language, context map relationships | Standard | Evans; the context map patterns are Evans's; O-AA (2020) adopts them into Open Group practice; AWS Well-Architected REL03-BP02 and the bubble context |
| Hexagonal layout inside a context | Practice | Cockburn; AWS Prescriptive Guidance, Building hexagonal architectures on AWS; the Azure Architecture Center's tactical DDD |
| ABB and SBB, the building block properties, ABB before SBB | Standard | TOGAF 10 (2022) building blocks and the Solutions Continuum |
| An ABB realises a capability's technology directly and belongs to one platform | Choice | TOGAF joins capabilities and building blocks and leaves a block enterprise-wide; the platform as its owner is this bundle's |
| A bounded context is optional, and sits inside one product or platform | Choice | Evans defines the boundary of a model and says nothing of products or platforms; tying it to one is this bundle's |
| Architecture pattern and reference architecture as building blocks, interfaces and scenarios | Practice | arc42 building block and runtime views; C4 component and dynamic diagrams; Kruchten's 4+1; ISO/IEC/IEEE 42010:2022 on views, decisions and rationale |
| Scope and abstraction as two axes | Choice | This bundle, mapping TOGAF's generality axis and the conceptual, logical, physical levels |
| Architecture pattern and reference architecture as abstract and instantiated | Practice | Bass; Kruchten; Angelov, Grefen and Greefhorst; the AWS and Azure Architecture Centers' reference architectures and the Well-Architected lenses, which are physical by construction. The literature agrees on the direction and not on the words |
| Consideration as an artefact | Choice | This bundle. Industry records the decision (Nygard's ADR, MADR, the AWS Prescriptive Guidance ADR process) and leaves the open question informal |
| Technical debt as a consequence of a decision | Choice, with support | Cunningham's debt metaphor and Fowler's technical debt quadrant; Nygard's ADR records consequences. Industry keeps debt in a backlog; this bundle attaches each item to the decision whose consequence it is |
| Product as an agreed outcome with a formal offering and an explicit price | Standard | IT4IT 3.0.1, digital product |
| A product stands alone inside one boundary, and depends on others only through published, versioned contracts with no cycles | Choice | The boundary follows UML composite structure, with ports and parts |
| Product portfolio | Standard | IT4IT 3.0.1 |
| Product requires capability; product runs service | Choice | This bundle. Service ownership by a product team is practice; the recorded relationship is not |
| Service as the deployable unit | Standard, under another name | C4's container; ArchiMate's artifact assigned to a node; Newman's independently deployable service; Richards and Ford's architecture quantum (2025); Backstage's component of type service |
| Use case requires capability | Practice | TOGAF capability-based planning and BIZBOK: demand justifies a capability |
| Use case realised by an architecture pattern | Standard | UML 2.5.1: a use case may be realised by a collaboration (18.1.3), and a pattern is a parameterised collaboration applied through a collaboration use (11.7); the Unified Process calls that collaboration a use-case realization. The bundle collapses the realization and the pattern it applies into one document: the pattern's participants and interactions are the collaboration, its scenarios are the realization's interaction diagrams |
| The feature as the hinge between a use case and the services that fulfil it | Choice, with support | Product management practice (a feature is what a product does); Team Topologies' stream of change; Tune's product taxonomy |
| Store as a resource of a service, not a service | Choice, with support | This bundle, decision D1. C4 counts a database as a container; Backstage counts it as a resource, which is the side this bundle takes |
| Module and component inside a deployable | Standard | C4 component; ArchiMate application component; the Azure Architecture Center's aggregate as the lower bound of a service |
| Deployment node | Standard | ArchiMate 3.2 node and device; C4 deployment node; the Well-Architected frameworks' account, region and runtime guidance |
| Build artefact named by digest | Standard | ArchiMate 3.2 artifact; the OCI image specification's digest and annotations; SLSA provenance |
| Resource tags that carry catalogue identifiers to cost | Practice, the identifiers a choice | The AWS, Azure and Google Cloud tagging and cost allocation guidance; the FinOps Foundation's allocation capability. Tagging by cost centre or application is practice; tagging by solution building block is this bundle's |
| Contracts between contexts | Practice | Evans's published language and open host service; consumer-driven contracts; Backstage's API kind |
| Quality attributes judged at product, architecture pattern and reference architecture | Standard | The AWS, Azure and Google Cloud Well-Architected pillars; ISO/IEC 25010 |

## Contemporary practice, by source

The frameworks a working architect is measured against today, and where each lands on the continuum. None of them covers the whole continuum, which is the reason this page exists, and each covers its part well.

| Source | Current edition | What it defines | Where it lands |
|---|---|---|---|
| AWS Well-Architected Framework | Six pillars, refreshed through 2024 and 2025: operational excellence, security, reliability, performance efficiency, cost optimisation, sustainability; sixteen lenses | A workload as the unit it judges, with best practices per pillar. REL03-BP02 asks for services built around specific business domains and recommends a bubble context behind an anti-corruption layer | The pillars are the quality attributes of a product's workload and of a pattern; the lenses are hosting-profile patterns; REL03-BP02 is the bounded context |
| AWS Prescriptive Guidance | Living | Decompose by subdomain; building hexagonal architectures on AWS; the ADR process | Domain and subdomain, bounded context, module layout, decision record |
| Azure Well-Architected Framework | Five pillars, rewritten 2023 onward: reliability, security, cost optimisation, operational excellence, performance efficiency | A workload as "application resources, custom code, AI models, data and supporting infrastructure that together serve business goals", judged per workload, with the Cloud Adoption Framework above it for the portfolio | The workload is what a product runs; the Cloud Adoption Framework sits at the enterprise and its bands |
| Azure Architecture Center | Living | Strategic DDD to set bounded contexts, tactical DDD inside one; a microservice no smaller than an aggregate and no larger than a bounded context; reference architectures | Domain, bounded context, module, service; reference architecture as the physical pattern type |
| Google Cloud Well-Architected Framework | Renamed from the Architecture Framework; pillars with sustainability added; perspectives for AI and ML and for industries | Core principles, the first "design for change", with DORA's delivery metrics as the measure | Quality attributes; the product's measures |
| TOGAF Standard, 10th edition (2022) | Modular: the fundamental content plus Series Guides, including Business Capabilities version 2 (2022) | Building blocks, the Enterprise Continuum, capabilities and the capability map | Capability, ABB, SBB, the generality axis of patterns |
| Open Agile Architecture, O-AA (2020) | The Open Group's standard for agile and digital transformation | Product-centric architecture that adopts domain-driven design, bounded contexts and EventStorming into Open Group practice | Product, domain, bounded context: the Open Group's own endorsement of the DDD and TOGAF intersection this bundle sits on |
| IT4IT Standard 3.0.1 | Current | The digital product, its offering and its portfolio, across the whole life of a product | Product, product portfolio |
| ArchiMate 3.2 (2022) | Current | Motivation elements; application component and service; artifact, node and device | Outcome; the logical and deployed halves of a service; deployment node |
| ISO/IEC/IEEE 42010:2022 | Second edition | Architecture descriptions of an entity of interest, with views, decisions and rationale | Why every architecture pattern and reference architecture carries decisions and risks |
| The C4 model | Living site | Container, component, deployment node; dynamic diagrams | Service, module, node; scenarios |
| Backstage system model | Living | Domain, System, Component (service, website, library), Resource, API, with ownership relations in `catalog-info.yaml` | The runtime level as a catalogue: service, store as resource, contracts as API, domain as grouping |
| CNCF Platforms White Paper (2023) and Platform Engineering Maturity Model | Living | A platform as an integrated collection of capabilities presented for its users; maturity on five aspects at four levels | Platform; the measure of a platform |
| Team Topologies, 2nd edition (2025), and Independent Service Heuristics | Current | Platform, stream-aligned, enabling and complicated-subsystem teams; interaction modes; heuristics for a boundary that could stand as its own product | Platform ownership; the test for a bounded context or a service boundary |
| Hohpe, Platform Strategy (2024) | Current | Platforms as innovation through harmonisation; why in-house platforms fail | Platform |
| Tune and Perrin, Architecture Modernization (2024) | Current | Domains and subdomains from listening tours and EventStorming; a product taxonomy; independent value streams | Domain, product, bounded context |
| Khononov, Learning Domain-Driven Design (2021) and Balancing Coupling in Software Design (2024) | Current | Subdomain kinds; bounded contexts; coupling as strength, distance and volatility | Domain, bounded context, the rules for contracts between contexts |
| Richards and Ford, Fundamentals of Software Architecture, 2nd edition (2025) | Current | Architecture characteristics; the architecture quantum; components; governance | Quality attributes; the service as quantum; module |
| Nygard's ADR and MADR | Living | The decision record | Decision record |

Two things in this table shaped the bundle's choices rather than merely confirming them. Backstage's split of component and resource is why a store is a resource of a service here. And O-AA's adoption of bounded contexts into Open Group practice is why a context may hold solution building blocks within current practice, not against it.

### Workloads and the Well-Architected frameworks

The cloud frameworks do not define platforms, capabilities or building blocks, and they do not need to. They define the workload: the set of services, stores and nodes that together serve a business goal, judged against pillars. On the continuum a workload is what a product runs, so the pillars attach at two points. On a product, as the measures its state is judged by and the review a workload gets. On an architecture pattern or a reference architecture, as its Quality Attributes section, where each pillar becomes a scenario with a response measure, and where a hosting-profile pattern is the bundle's equivalent of a lens.

## Where usage disagrees, and what the bundle does

The same words mean different things in the traditions above and in the organisations that use them. Each disagreement below has a resolution this page adopts. An organisation can keep its own words where they already work, and map them to these.

1. Domain against platform. The framework document says platform replaces domain. An organisation still needs a word for subject matter. Resolution: both words stay, with different jobs. Platform is the unit of ownership and consumption. Domain is the demand space, recorded as the subdomain kind on each context and in a platform's purpose, never as a folder.
2. Reusable blocks against blocks inside a context. TOGAF's building blocks are reusable across the enterprise; the bundle once put each architecture building block inside one bounded context. Resolution, revised in December 2026: it does not. In practice a context repeated the capability group above its blocks and said nothing new, so a block now realises its capability directly and names its platform. A context is optional and holds the solution building blocks, services and stores that share a model, which is where the coupling DDD exists to prevent can happen.
3. Architecture pattern against reference architecture. The bundle's metamodel had no entity for either; the `pattern` skill makes every model a pattern with optional types. Resolution: the continuum names kinds of pattern document and no bare pattern; this resolution settled the first two of the four. An architecture pattern is conceptual or logical and technology-agnostic. A reference architecture is physical and technology-specific: it is made of building blocks (solution building blocks, local roles and other reference architectures) and may cite the architecture patterns it follows; `implements` is legacy and not required. Every document declares its type and takes that type's identifier series. The `pattern` skill remains the one tool that authors both, and its construct's two axes, scope and abstraction, are unchanged. The metamodel's Guidance grouping records this.
4. Product with three meanings. The bundle's SBB front matter said `products` for vendor offerings and the platform standard says "platform as a product". Resolution: a product is a digital product in IT4IT's sense, a new kind. Technology is the vendor's offering, and the SBB field is now `technologies`. A platform offers products.
5. Service against deployable. The bundle says service; others say deployable, component or container, and some count functions and MCP servers. Resolution: service is the catalogue kind, deployable is its plain-language synonym, and the definition is C4's container narrowed to units that execute code. A unit that composes several contexts is recorded with that finding against it.
6. Which capability level maps to blocks. Some catalogues map building blocks at L3 only, others at L2 with L3 listed inline. Resolution: the levels are named capability area, capability group and capability. An L3 capability's technology is realised by exactly one ABB, so blocks are listed on the capability group, and an L3 capability document is optional.
7. Deployment node undefined. Resolution: define `DN-NNN` with account, region, runtime, scaling model and run-as identity, and make `deployed_to` on a service resolve to it.
8. No landscape or layer. Resolution, superseded on 19 December 2026 by the structuring ontology: an enterprise holds ordered bands, a platform names its band and has its own layers inside it, organisation units group platforms, and platform dependencies are derived, from what building blocks require and from any context map.
9. Stores. C4 counts a database as a container; the bundle's service executes code. Resolution proposed, not settled: a store is a resource owned by one service, recorded on the owning service and on its node. See the decisions below.
10. Problem space against demand space. Domain-driven design calls the side before any solution the problem space, and most of the literature follows it. Resolution: the bundle calls it the demand space, because what asks for architecture is as often an opportunity as a problem, and a capability or an outcome is demand whichever it is. Where a tradition is cited, its own word is kept beside the bundle's.

## Decisions for the owner

| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | A data store is a service, or a resource of one | A service in its own right, as C4 does; a resource recorded on the owning service and its node | A resource. A store has no code to release, and the ownership rule (one owning service, inside one context where contexts are used) is what matters |
| D2 | The SBB field for vendor offerings | Keep `products`; rename to `technologies` with an alias | Rename. Done: `technologies`; `products` is removed |
| D3 | Service identifiers | Kebab-case slug only; slug with `numeric_id: SV-NNN`; `SV-NNN` as the primary id | Slug with `numeric_id`, so a repository whose prose links identifiers can link `SV-NNN` while code keeps the slug |
| D4 | Where blocks attach | L3 only; the lowest defined level; L3 one-to-one with an ABB, listed on the group | An L3 capability's technology realised by exactly one ABB, listed on the capability group. Decided: the levels are capability area, capability group and capability |
| D5 | Pattern types in the bundle's own guidance | Define architecture pattern and reference architecture as named types; leave every document untyped | Define the two types as required on the continuum, with the abstraction each expects, and let a repository that is not yet on it leave documents untyped |
| D6 | What a running resource is traced by | The service alone, read from an account or a project tag; a build artefact named by digest, a deployment record per apply and catalogue identifiers as resource tags | The artefact, the record and the tags. The service alone cannot say which build runs, and a cost report cannot reach a solution building block through it. The tags carry identifiers only, never digests or versions, so cost history does not fragment |

## What changes in the bundle

In the order the work should be done.

1. The metamodel. Done: each element is defined once, in [elements](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/README.md), and the draft metamodel and the older modernisation ontology are retired.
2. The frontmatter standard and schemas. Done: `DN-NNN` is defined; the `product`, `feature`, `store`, `enterprise`, `band` and `organisation-unit` kinds exist, and `landscape` is deprecated; the platform has `band`, `order` and `layers`, the ABB `layer`, the capability `team`, the service `operated_by`, `run_by` and `stores`, the SBB `technologies`; the use case links its capabilities, features and realising pattern; and patterns list the blocks they compose. [The schema on the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/schema.md) draws the schemas in this page's layout and is checked against its picture.
3. The skills. `/architecture service` writes a folder per service as every other skill does, and links the product that runs it; a new `/architecture product` writes a product with its state and required capabilities and checks the state against the stages. Done: `/architecture platform` records the band, order and layers, `/architecture capability` the team, `/architecture abb` the layer, `/architecture context` the relationships and `/architecture service` the team that operates it.
4. The documents. The concepts page and the framework document point here for definitions; the traceability standard carries the relationships table above.

## Sources

Standards and frameworks, current editions.

- The Open Group, [TOGAF Standard, 10th Edition](https://www.opengroup.org/togaf) (2022), with the Series Guide: Business Capabilities, version 2 (2022). The public introduction to building blocks is the older [Introduction to Building Blocks](https://pubs.opengroup.org/architecture/togaf7-doc/arch/p4/bbs/bbs_intro.htm); the definitions are unchanged in substance.
- The Open Group, [Open Agile Architecture, O-AA](https://pubs.opengroup.org/architecture/o-aa-standard-single) (2020).
- The Open Group, [IT4IT Standard, Version 3.0.1](https://pubs.opengroup.org/it4it/3.0/standard/Digital_Product.html).
- The Open Group, ArchiMate 3.2 Specification (2022); the [3.1 technology layer](https://pubs.opengroup.org/architecture/archimate31-doc/chap10.html) is public.
- OMG, [Unified Modeling Language 2.5.1](https://www.omg.org/spec/UML/2.5.1) (2017), clauses 11.7 (collaborations and collaboration uses) and 18.1 (use cases, realised by collaborations); Jacobson, Booch and Rumbaugh, The Unified Software Development Process (1999), the use-case realization.
- [ISO/IEC/IEEE 42010:2022](https://committee.iso.org/standard/74393.html), Software, systems and enterprise, Architecture description.
- AWS, [Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/) and [REL03-BP02](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_service_architecture_business_domains.html); AWS Prescriptive Guidance, [Decompose by subdomain](https://docs.aws.eu/prescriptive-guidance/latest/modernization-decomposing-monoliths/decompose-subdomain.html) and [Building hexagonal architectures on AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/hexagonal-architectures/welcome.html).
- Microsoft, [Azure Well-Architected Framework workloads](https://learn.microsoft.com/en-us/azure/well-architected/workloads) and the Azure Architecture Center on [tactical DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-ddd) and [microservice boundaries](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries).
- Google Cloud, [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework).
- Simon Brown, the C4 model: [Container](https://c4model.com/abstractions/container) and [Component](https://c4model.com/abstractions/component).
- Backstage, [System model](https://backstage.spotify.com/docs/portal/core-features-and-plugins/catalog/system-model.md) and [Descriptor format](https://backstage.spotify.com/docs/portal/core-features-and-plugins/catalog/descriptor-format).
- CNCF, [Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/) (2023) and [Platform Engineering Maturity Model](https://tag-app-delivery.cncf.io/wgs/platforms/maturity-model/readme).
- Team Topologies, [second edition](https://itrevolution.com/book/team-topologies/) (IT Revolution, 2025) and [Independent Service Heuristics](https://teamtopologies.com/ish).

Books and articles.

- Eric Evans, Domain-Driven Design (2003); Vaughn Vernon, [Implementing Domain-Driven Design](https://www.oreilly.com/library/view/implementing-domain-driven-design/9780133039900/ch02lev1sec5.html) (2013); Martin Fowler, [BoundedContext](https://martinfowler.com/bliki/BoundedContext.html).
- Vlad Khononov, Learning Domain-Driven Design (2021) and Balancing Coupling in Software Design (2024).
- Nick Tune and Jean-Georges Perrin, [Architecture Modernization](https://gotopia.tech/books/94/architecture-modernization-socio-technical-alignment-of-software-strategy-and-structure) (Manning, 2024).
- Gregor Hohpe, [Platform Strategy: Innovation Through Harmonization](https://leanpub.com/platformstrategy) (2024); Evan Bottcher, What I Talk About When I Talk About Platforms (2018).
- Mark Richards, Neal Ford and Perry Daniels, [Fundamentals of Software Architecture, 2nd edition](https://www.oreilly.com/library/view/-/9781098175504) (O'Reilly, 2025).
- Len Bass, Paul Clements and Rick Kazman, Software Architecture in Practice, [Architectural Patterns, Reference Models, and Reference Architectures](https://people.ece.ubc.ca/matei/EECE417/BASS/ch02lev1sec3.html).
- Philippe Kruchten on reference architectures, and Angelov, Grefen and Greefhorst (2012), as surveyed in [Towards suitable description of reference architectures](https://peerj.com/articles/cs-392); Robert Cloutier and colleagues, The Concept of Reference Architectures, Systems Engineering (2010).
- Alistair Cockburn, Hexagonal Architecture (2005); Sam Newman, Building Microservices (2nd edition, 2021); Michael Nygard, Documenting Architecture Decisions (2011), and MADR.
