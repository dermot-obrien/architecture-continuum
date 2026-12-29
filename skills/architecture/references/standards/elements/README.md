---
title: "Elements"
---
# Elements

One page for each element of the standard. The page is where the element is defined: the definition, an example, where it comes from, where we differ from that source, the nearest element in ArchiMate, its fields and its relationships.

Every example is from one invented business, [Harbour Books](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/README.md), a bookshop with one website and four branches. Its whole architecture is in that folder, so an example here can be followed to everything it is related to.

Everything else that states a definition takes it from here. `scripts/generate-schema-diagram.mjs` copies it into [the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/continuum.md) and into the element's schema, and writes the fields and relationships from the schemas. To change a definition, edit the page and run the script. CI fails when any of them disagree.

The elements are in six groups, by the kind of question they answer.

## Organisation

The business, how its platforms are ordered, and who answers for them.

| Element | Answers |
|---|---|
| [Enterprise](enterprise.md) | What does this architecture belong to |
| [Band](band.md) | Which platforms may depend on which |
| [Organisation unit](organisation-unit.md) | Who manages and funds these platforms |
| [Platform](platform.md) | Who owns and provides it |
| [Team](team.md) | Who do I ask |

## Demand

What is wanted, and what must be possible, before anyone says how.

| Element | Answers |
|---|---|
| [Domain and subdomain](domain.md) | What is this about |
| [Outcome](outcome.md) | Why does any of this exist, and how will we know |
| [Use case](use-case.md) | Who needs to do what, and what do they get |
| [Capability](capability.md) | What must be possible |

## Products

What is offered to a consumer, and which offers get the money.

| Element | Answers |
|---|---|
| [Product portfolio](product-portfolio.md) | Which products get the money, and why |
| [Product](product.md) | What is someone offered, and who answers for it running |
| [Feature](feature.md) | Which part of the product meets this need |

## Solution

How it is structured, and what it is built from.

| Element | Answers |
|---|---|
| [Bounded context](bounded-context.md) | Which code shares this model, and who alone may write this data |
| [Architecture building block](abb.md) | How is it structured, independent of product |
| [Solution building block](sbb.md) | Which technologies realise it |
| [Interface](interface.md) | What can we rely on from each other, whatever is behind it |
| [Architecture pattern](architecture-pattern.md) | How is this kind of problem solved, in a form others can build from |
| [Reference architecture](reference-architecture.md) | How is this kind of thing built here |
| [Solution architecture](solution-architecture.md) | How is it built for this consumer |
| [Collaboration](collaboration.md) | How do these things, at different levels, work together |

## Runtime

What runs, from what code, where, and with what data.

| Element | Answers |
|---|---|
| [Service](service.md) | How does it run |
| [Module and component](module.md) | How is the code inside a deployable organised |
| [Build artefact](build-artefact.md) | What exactly is running, and what code was it built from |
| [Deployment node](deployment-node.md) | Where does it run, and under whose account |
| [Store](store.md) | Where is the data, and who alone may write it |

## Change

Where the architecture is going, and what was asked, decided and left owing on the way.

| Element | Answers |
|---|---|
| [Architecture state and change](architecture-state.md) | Where are we, where are we going, and what has to differ |
| [Consideration](consideration.md) | What have we not decided yet |
| [Decision record](decision-record.md) | Why is it like this |
| [Technical debt](technical-debt.md) | What are we living with, and what does it cost |

## Why these groups

ArchiMate sorts its elements by layer, and one thing described here can span several of its layers: a building block is an application component or system software, depending on what it is. These groups follow the questions instead, so each element is in one group only. Solution and Runtime are the continuum's spaces of those names. Its demand space is split into Organisation and Demand, and products have their own group because they join what is wanted to what runs.

| Group | Nearest in ArchiMate |
|---|---|
| Organisation | Business |
| Demand | Motivation, Strategy |
| Products | Business, Application |
| Solution | Application, Technology |
| Runtime | Application, Technology |
| Change | Implementation and Migration, Motivation |
