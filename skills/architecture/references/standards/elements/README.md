---
title: "Elements"
---
# Elements

One page for each element of the standard. The page is where the element is defined: the definition, an example, where it comes from, where we differ from that source, the nearest element in ArchiMate, its fields and its relationships.

Every example is from one invented business, [Harbour Books](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/README.md), a bookshop with one website and four branches. Its whole architecture is in that folder, so an example here can be followed to everything it is related to.

Everything else that states a definition takes it from here. `scripts/generate-schema-diagram.mjs` copies it into [the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/continuum.md) and into the element's schema, and writes the fields and relationships from the schemas. To change a definition, edit the page and run the script. CI fails when any of them disagree.

| Element | Answers |
|---|---|
| [Enterprise](enterprise.md) | What does this architecture belong to |
| [Band](band.md) | Which platforms may depend on which |
| [Organisation unit](organisation-unit.md) | Who manages and funds these platforms |
| [Platform](platform.md) | Who owns and provides it |
| [Domain and subdomain](domain.md) | What is this about |
| [Outcome](outcome.md) | Why does any of this exist, and how will we know |
| [Use case](use-case.md) | Who needs to do what, and what do they get |
| [Capability](capability.md) | What must be possible |
| [Product portfolio](product-portfolio.md) | Which products get the money, and why |
| [Product](product.md) | What is someone offered, and who answers for it running |
| [Feature](feature.md) | Which part of the product meets this need |
| [Bounded context](bounded-context.md) | Which code shares this model, and who alone may write this data |
| [Architecture building block](abb.md) | How is it structured, independent of product |
| [Solution building block](sbb.md) | Which technologies realise it |
| [Architecture pattern](architecture-pattern.md) | How is this kind of problem solved, in a form others can build from |
| [Reference architecture](reference-architecture.md) | How is this kind of thing built here |
| [Solution architecture](solution-architecture.md) | How is it built for this consumer |
| [Collaboration](collaboration.md) | How do these things, at different levels, work together |
| [Service](service.md) | How does it run |
| [Module and component](module.md) | How is the code inside a deployable organised |
| [Store](store.md) | Where is the data, and who alone may write it |
| [Build artefact](build-artefact.md) | What exactly is running, and what code was it built from |
| [Deployment node](deployment-node.md) | Where does it run, and under whose account |
| [Architecture state and change](architecture-state.md) | Where are we, where are we going, and what has to differ |
| [Team](team.md) | Who do I ask |
| [Consideration](consideration.md) | What have we not decided yet |
| [Decision record](decision-record.md) | Why is it like this |
| [Technical debt](technical-debt.md) | What are we living with, and what does it cost |
