---
# One template for an ABB and an SBB: the Building Block Document Standard.
# Front matter holds only identity, lifecycle, provenance and the relations tooling reads.
# Everything a reader needs (definition, integration points, coverage, technologies) is in the body.
# Keep the lines for the kind you are writing; delete the others.
title: "<ABB-NNN | SBB-NNN> <Name>"
sidebar_label: "<ABB-NNN | SBB-NNN> <Name>"
sidebar_position: 0
status: Draft
version: "0.1"
last_modified: "2026-11-28"
author: "<author>"
provenance:
  origin: ai-generated
  review_state: ai-raw
building_block:
  type: "<ABB | SBB>"
  abstraction: "<logical | physical>"     # ABB: logical. SBB: physical
  short_name: "<abbreviation>"
  category: "<domain category>"
platform: "<PL-NNN>"                      # ABB only: the platform it belongs to
# part_of: "<BC-NNN>"                     # SBB only, optional: its bounded context, where contexts are used
layer: "<layer name>"                      # ABB only: one of its platform's layers; a platform with one layer names it
realises_capabilities: ["<CAP-NNN>"]      # ABB only: the capabilities whose technology it realises
realises: ["<ABB-NNN>"]                   # SBB only: coverage is in ABB Traceability
delivers: []                              # capability increments that move this block; empty when Delivery says none yet
# SBB only, when its parts are code (Building Block Document Standard, section 7):
# code:
#   language: python          # the code profile: python, java
#   repository: "."           # or the URL of the repository holding the code
#   root: src                 # optional; the profile's default otherwise
#   level: 1                  # optional; conformance level claimed, 1 to 3
# When Internals is present:
# model:
#   diagram: components.drawio
#   kind: composite-structure
# What the one-pager skill picks from this document; picks only, no prose:
# one_pager:
#   overview_sentences: 3
#   points: [1, 2, 3]
---

# <ABB-NNN | SBB-NNN> <Name>

<!-- deck:cover -->

<One or two sentences, the definition: what this building block is. ABB: technology-neutral. SBB: the ABB it realises and the technologies. This replaces a front-matter description.>

<!-- deck:slide label="Summary" -->

## Summary

<One paragraph, at most five sentences: what this building block is, its responsibility and boundary, what realises it (ABB) or what it realises and with which technologies (SBB), and where it stands. No tables, lists of components or integration points, headings or images: it is pulled word for word into decision packs and reports.>

- <At most five points of note, one sentence each: an open ADR-NNNN or CDN-NNN, a partial realisation and the integration points it leaves open, a constraint that shapes composition, a known gap. Delete the list when there is nothing of note.>

<!-- With Internals: the components view comes straight after the Summary, before the Features,
Integration points and parts tables: on the page between deck:skip tags, which tools that pull the Summary into
decision packs and reports leave out, and as a slide just before the Features slide tag. The
Internals section shows it nowhere else. Delete both when the block has no Internals. -->

<!-- deck:skip -->
![<Name> parts and integration points](./components.svg)
<!-- /deck:skip -->

<!-- deck:image src="./components.svg" title="<Name> parts and integration points" header="true" -->

<!-- deck:slide label="Features" -->

## Features

<The building block's numbered features and measures. An SBB preserves its ABB's feature identifiers; identify any unverified coverage as a gap.>

| Feature | Description | Measure |
|---|---|---|
| F1 | <feature> | <measure> |

<!-- deck:slide label="Integration points" -->

## Integration Points

<!-- The one declaration of the building block's integration points. An integration point is a runtime interaction: where the
running block is called or calls out. Things done to the block at deployment or load time
(registration, admission, runtime binding) are not its integration points. An integration point names a contract, never a
counterpart. Ids are P and two digits, P01 onward, offered integration points first; the diagram square shows
the digits only. Direction is provided or required. Type is request, event, stream, callback or
query. An SBB keeps its ABB's integration point ids; an integration point it adds follows the ABB's highest. Ids carry no
meaning beyond identity, never compounds such as P02.1: where several concrete integration points realise one
ABB integration point, one keeps its id and the others follow the ABB's highest, and an SBB adds an ABB integration point
column naming the ABB integration point each realises. -->

| Integration point | Name | Direction | Type | <Protocol (SBB)> | Contract | Delegates to | <ABB integration point (SBB)> |
|---|---|---|---|---|---|---|---|
| P01 | <name> | offered | request | | <contract> | 01 | |
| P02 | <name> | needed | event | | <contract> | 02 | |

<Optional: one sentence on which building block typically satisfies each needed integration point.>

### Interoperability / Dependent building blocks

<!-- deck:slide label="Internals" -->

## Internals

<!-- Optional. Remove this section, its deck tags and the model declaration when no composition is needed.
The tables are the source of the parts, integration points and internal connections: the model skill emits,
syncs and validates the diagram. Change the tables, never the diagram, to add, rename or remove a part,
integration point or connection, then run model sync, model validate, and render and stamp the views
(Building Block Document Standard, section 8). Keep no summary.md or second diagram beside this page. Use local ids for parts, not catalogue ids. Show each part's
name and description in a simple box inside a plain boundary. Each integration point is a numbered square on
the boundary side it faces, with its name beside it and no direction in the label: a provided
integration point is filled dark with white digits, a needed integration point white. The model skill draws a key
along the bottom. Parts are not independently deployable building blocks. The diagram owns
layout. Do not invent relationships between parts. ABB-124 AI Agent is the worked example; references/standards/exemplars/ holds ABB-952 and SBB-951 in this form, with their diagrams and views. -->

<One paragraph: what the parts are, that components.drawio, shown after the Summary, is the validated view of the integration points, parts and internal connections, and which overlays (scenarios, risks, controls) are drawn on it.>

<!-- ABB: Part, Description, Feature (the feature each part realises).
SBB: Part, Description, Technology, Vendor.
SBB whose parts are code (standard section 7): Part, Description, Kind, Realises, Technology, Code, Tests.
Kind is interface, adapter, domain or composition. Realises is the ABB part (ABB-NNN 02). Code and Tests
are code references in the profile's scheme, such as `py:package.module:Symbol` or `java:package.Type`.
Record each adapter's interface as a secondary connection labelled implements, from the adapter to the interface. -->

| Part | Description | Feature |
|---|---|---|
| 01 <Part name> | <responsibility> | F1 |

<!-- deck:slide label="Internal connections" -->

### Internal Connections

<!-- Optional, and only allowed here as a subsection of Internals: omit it when Internals is
omitted (the model skill's validate reports it anywhere else). The standing connections between parts and from parts to boundary integration points. From and To name
a part (01 Name) or an integration point (P01 Name); the arrow points in the direction of flow. Kind is
request (a call and its result, two-headed), flow (one way) or secondary (a declared binding
that steers, grounds, enables or authorises, drawn dashed). Every integration point's Delegates to part
should have a connection to that integration point. -->

| Connection | From | To | Label | Kind |
|---|---|---|---|---|
| IC-01 | P01 <integration point name> | 01 <Part name> | <label> | request |

## Scenarios

<!-- Optional. Remove this section when no walkthrough is needed. Each scenario is a layer of
components.drawio, and model animate writes scenarios.html beside the document. A step's Actor
or Target may be a part or a boundary integration point. -->

[Scenario walkthrough](./scenarios.html)

<!-- deck:html src="./scenarios.html" title="Scenario walkthrough" header="true" -->

### S1 <Scenario name>

<One sentence: what the scenario shows.>

| Step | Actor | Target | Action |
|---:|---|---|---|
| 1 | P01 <integration point name> | 01 <Part name> | <what happens> |

## Delivery

<!-- The capability increments in front matter `delivers`. Where the block has none, the table says none yet and the diagram has no Delivery layer. Do not invent an increment. -->

| Increment | Capability | What it moves |
|---|---|---|
| none yet | | |

<!-- With Internals: model risks-view writes components-risks.svg. The view comes before the table: its slide
tag sits before this section's slide tag, and its page image before the table. Delete both when
the block has no Internals. -->

<!-- deck:image src="./components-risks.svg" title="Risks: where they arise" header="true" list="Risks" -->

<!-- deck:slide label="Risks" -->

## Risks

<!-- Optional. Remove this section and its deck tag when the block lists no risks.
Lead with the risks the controls exist to mitigate. An ABB states its inherent risks and where
each arises: Arises at names parts (04 Tools), integration points (P02) or connections, and naming none means
the whole block. Source cites a catalogued threat or risk: an OWASP Agentic AI threat (OWASP T2),
an OWASP LLM Top 10 entry (LLM01:2025) or a risk register id (RISK-011). Risk ids are local
to the document (LR-01). Likelihood, consequence, materiality and evidence belong to the
realisation (SBB, reference or solution architecture, agent instance), not to the ABB.
The model skill draws each risk as a badge on a Risks layer of the diagram. -->

<!-- deck:skip -->
![Risks: where they arise](./components-risks.svg)
<!-- /deck:skip -->

| Risk | Description | Arises at | Source |
|---|---|---|---|
| LR-01 | <what can go wrong, and the harm> | <P01, 03 Part> | <OWASP T6; LLM01:2025> |

<!-- With Internals: model controls-view writes components-controls.svg. The view comes before the table: its slide
tag sits before this section's slide tag, and its page image before the table. Delete both when
the block has no Internals. -->

<!-- deck:image src="./components-controls.svg" title="Controls: where they are enforced" header="true" list="Controls and Guardrails" -->

<!-- deck:slide label="Controls and Guardrails" -->

## Controls and Guardrails

<Controls and enforcement points, including identity, observability and governance. Cite registered controls where applicable. Mitigates names the risks, from Risks, that each control mitigates; a risk no control mitigates is named as a gap.>

<!-- ABB: Control, Description, Enforcement point, Mitigates. An ABB designs its controls and carries no evidence.
SBB: add How it is met and Evidence after Mitigates. Evidence is the finding, test, record or assessment id that
shows the control is met where it is enforced, or `none yet`, named as a gap in Risks or the points of note
(Building Block Document Standard, section 2.1). The architecture check warns (CTL-001) on an SBB without it. -->

<!-- deck:skip -->
![Controls: where they are enforced](./components-controls.svg)
<!-- /deck:skip -->

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| <control id> | <control> | <where enforced> | <LR-01> |

## Additional Information

### Purpose and building block

<Why it exists, the need and value, functionality, technologies, topology, attributes, key decisions and message flow. Cite decisions by identifier. When Internals is present, declare parts there rather than duplicating their table.>

### Mapping

#### Mapping to Business/Organisational Entities

#### Mapping to Business/Organisational Policies

#### Mapping to Capabilities

### SBB Guidance / ABB Traceability

<ABB: candidate SBBs, and which integration points no SBB covers yet.>

<!-- SBB: one row per ABB realised, then every integration point of each ABB and what realises it; an integration point it
does not realise is listed with coverage none, never dropped. -->

| ABB | Coverage | Integration points covered |
|---|---|---|
| <ABB-NNN> | <full / partial> | <all, or P01, P02> |

| ABB integration point | Realised by | Coverage | Notes |
|---|---|---|---|
| <ABB-NNN P01> | <P01, 01> | <full / partial / none> | |

## References

<Sources and links.>

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1 | <YYYY-MM-DD> | <description> |
