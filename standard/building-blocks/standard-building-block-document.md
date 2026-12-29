---
document_type: standards
title: "Building Block Document Standard"
classification: internal
version: 1.3.0
status: draft
created: 2026-11-27
last_modified: 2026-12-17
owner: "Architecture Team"
triggers:
  - "Creating or reviewing an ABB or an SBB"
  - "Replacing an ABB in a pattern or reference architecture with the SBB chosen to realise it"
  - "Writing the Summary of a building block for a decision pack"
  - "Composing a reference architecture from other reference architectures"
  - "Changing a building block's or a pattern's tables, or its components.drawio"
---

# Building Block Document Standard

An Architecture Building Block (ABB) and a Solution Building Block (SBB) are the same C4 container at two abstractions: the ABB is the container as a technology-agnostic role (abstract), the SBB is the same container with its technologies chosen (concrete). The [Building Block Calibration Standard](./standard-building-block-calibration.md) fixes that both sit at container grain. This standard fixes that both are written in one document form, so that:

1. a pattern or reference architecture can replace an ABB with the SBB that realises it without rewiring anything; and
2. every building block has a Summary, an overview and its points of note, that decision packs and other generated outputs pull in instead of repeating the whole document.

The [ABB Document Standard](./architecture-building-blocks/standard-abb-document.md) and the [SBB Document Standard](./solution-building-blocks/standard-sbb-document.md) say what each kind adds. Where they and this standard differ, this standard wins.

## 1. Terms

The conceptual terms align with UML 2.5.1 composite structure, but a building block's components diagram uses simple boxes rather than UML notation. A box in a pattern is called a **building block (BB)**; inside an ABB or SBB's own composition, a **part** is an internal component of that block, not a separately catalogued building block.

| Term | Meaning | UML 2.5.1 |
|---|---|---|
| Building block (BB) | A box in a pattern, typed by a catalogued ABB, SBB, architecture pattern (AP) or reference architecture (RA), or by a local id while it has no entry | Part (a property typed by a classifier) |
| Abstract building block | An ABB, or an AP used as a box | Abstract classifier |
| Concrete building block | An SBB that realises an ABB, or an RA that implements an AP | Classifier that realises the abstract one |
| Integration point | A named interaction point on a building block's boundary, `P01`, `P02` and on. `offered`: a contract the block offers. `needed`: a contract it consumes | Port, with a provided or required interface |
| Connection | A consumer using one of a provider's integration points, `IF-NN` in a pattern's Connections table | Assembly connector |
| Delegation | An integration point handed inward to the component that implements it | Delegation connector |
| Component / internal part | A grouping of functionality inside one container, given a local model id when drawn; no catalogue entry or folder | A part of the block's internal structure |
| Aggregation | Whether a pattern owns a building block (`composite`) or uses one owned elsewhere (`shared`) | Aggregation kind |

In patterns and reference architectures call a catalogue-level box a building block, not a part. Inside a building block's own composition, use part for its internal components.

These are the reader's words, used by the template, the [exemplars](../../examples/elements/README.md) and the binding they are validated with: an integration point is listed under the heading `## Integration Points`, its direction is `offered` or `needed`, the parts are under `## Internals`, and a pattern's Connections table names the integration point at each end in `Consumer integration point` and `Provider integration point` (section 3, rule 6). Earlier versions of this standard said port, `provided` and `required`, Composition, and Consumer Port and Provider Port for the same things, and the model skill still reads them. Front matter `ports`, and a composite SBB's `ports[]`, keep the schema's field names and its `provided` and `required` values.

## 2. One skeleton

Both kinds have the same sections in the same order, so each section of an SBB answers the same question as the same section of the ABB it realises, made concrete.

| Section | ABB (logical) | SBB (physical) |
|---|---|---|
| Front matter | Identity, lifecycle and provenance; `building_block.type: ABB`, `building_block.abstraction: logical`; `platform`, the platform it belongs to, `layer`, the layer of its platform it sits in, and `realises_capabilities` | The same, with `building_block.type: SBB`, `building_block.abstraction: physical`, and `realises`, the ids of the ABBs it realises |
| H1 and definition | `ABB-NNN Name`, then one or two sentences defining it | `SBB-NNN Name`, then one or two sentences naming the ABB it realises and the technologies |
| `## Summary` | Overview and points of note, section 4 | Overview and points of note, section 4 |
| Features | Technology-neutral features and measures | The same identifiers, made concrete |
| Integration Points | Contracts and interoperability | The same integration point ids, with protocol and the component each delegates to |
| Internals (optional) | Internal parts and their diagram, using simple boxes and showing boundary integration points, optionally with an Internal Connections subsection (allowed only under Internals) | The same, identifying technologies where known, and for a built SBB the Kind, Realises, Code and Tests of each part (section 7) |
| Scenarios (optional) | Walkthroughs across the parts and integration points, drawn as diagram layers | The same, on the concrete parts |
| Delivery | The capability increments that move this block, or `none yet` | The same increments, on the concrete block |
| Risks (optional) | Inherent risks, where each arises and its catalogued source | The same risks, with likelihood, consequence, materiality and evidence |
| Controls and Guardrails | Required controls, their enforcement points and the risks each mitigates | How the same controls are met |
| Additional Information | Purpose, functionality, mapping, candidate SBBs and uncovered integration points | Technologies, topology, mapping and ABB traceability |
| References | Sources | Sources |
| Revisions | Changes | Changes |

The template's section headings are unnumbered. Internals, when useful, follows Integration Points; omit it and its model and deck tags when it is not needed. Delivery follows Scenarios, or Internals when the block has no scenarios. Risks, when present, comes after Delivery and immediately before Controls and Guardrails.

The front matter field `delivers` lists the capability increments, held by Delivery Planning, that move this block. The Delivery table lists the same increments: the increment id, the capability it moves, and what it moves. Where the block has none, `delivers` is empty or omitted and the table says `none yet`. An increment is not invented to fill the table. A pattern scenario step does not store the increment or the period it is live. Both are read from Delivery Planning for the block that step needs.

### 2.1 Risks and controls

Controls say what is done and how it is evidenced, but not why. Risks say why: a block leads with the risks its controls exist to mitigate.

- **An ABB states inherent risks.** Each row names the risk, where it arises (the parts, integration points or connections that expose it, `P02, 04 Tools`; none named means the whole block) and its catalogued source: an OWASP Agentic AI threat, an OWASP LLM Top 10 entry, a catalogued risk `R-NNN`, or a risk register id. A risk stated only on this page keeps the local id `LR-01`. A catalogued control is `C-NNN`. See the [Risk and Control Identifiers](../standard-risk-control.md).
- **A realisation assesses them.** An SBB, a reference or solution architecture, or an agent instance states each risk's likelihood, consequence and materiality, and the evidence that its controls work. The ABB says none of these.
- **Materiality is the stopping rule.** A realisation may scope out the controls of a risk it assesses as not material, giving the reason. That keeps control overhead proportionate.
- **A realisation evidences every control.** The Controls and Guardrails table of an SBB, a reference architecture and a solution architecture has an Evidence column: the finding, test, record or assessment id that shows the control is met where it is enforced, or `none yet`, which is then a gap named in the Risks or the points of note. An ABB and an architecture pattern design their controls and carry no Evidence column: there is nothing built to evidence. A control the realisation scopes out as not material says so in Evidence, with the reason.
- **Controls and risks trace both ways.** The Controls and Guardrails table has a Mitigates column naming the risks each control mitigates. Every control mitigates at least one listed risk, and every listed risk has at least one mitigating control or is named as an accepted gap. The model skill draws risks as a Risks layer of badges and warns on an unmitigated risk, a control that mitigates no listed risk and a Mitigates id that is not listed.

Front matter is kept to what tooling reads: identity, lifecycle, provenance, the building block's type and abstraction, for an ABB its platform (`platform`), its layer (`layer`, one of its platform's `layers`, when the platform has them) and the capabilities it realises (`realises_capabilities`), for an SBB the `realises` relation and, where contexts are used, its bounded context (`part_of`), when a composition is modelled, the diagram declaration and, when its parts are code, the `code` block of section 7. Everything a reader needs is in the body, written once: the definition under the H1, the integration points in Integration Points, the technologies in Additional Information or Composition and the realisation coverage in ABB Traceability.

The Internals and Integration Points tables are the source for internal parts and boundary integration points, and the Internal Connections table under Internals (`Connection`, `From`, `To`, `Label`, `Kind`) for the lines between them; draw.io owns layout. Declare `model.diagram: components.drawio` and `model.kind: composite-structure`, emit the diagram with the model skill, and thereafter sync and validate it against the document. Render `components.svg` with its render record, and build the tagged document with markdown-deck. Use simple boxes rather than UML notation. The diagram does not validate integration point delegation or invent connectors. Components inside the boundary are not separately deployable building blocks.

On the diagram, each integration point is a square on the boundary side it faces, showing its digits (`01`), with its name beside it and nothing else: a **offered** integration point is filled dark with white digits, a **needed** integration point is white with dark digits, so the direction is never written into the label. A connection's Kind sets its line: `request` is solid and two-headed (a call and its response), `flow` (or empty) solid and one-headed, `secondary` dashed grey (a declared binding that steers, grounds, enables or authorises, not a call). A key along the bottom shows a part, each integration point direction and each kind of line drawn; the model skill generates and maintains it. ABB-124 AI Agent is the worked example; the shipped exemplars in [`exemplars/`](../../examples/elements/README.md) (ABB-952 and SBB-951 for blocks, AP-951 and RA-951 for patterns) show the form in full, with their diagrams and views.

## 3. Integration points

A building block's interfaces are its integration points. They are declared once, in the Integration Points table, and nowhere else.

ABB-124 AI Agent is the worked example:

| Integration point | Name | Direction | Type | Contract | Delegates to |
|---|---|---|---|---|---|
| P01 | Agent invocation and triggers | offered | request | Accept a user, agent, event or scheduled request and return a response, stream or task status | 07 Interfaces and Triggers |
| P02 | Tool and action execution | needed | request | Invoke an allowed operation with typed inputs, execution authority, results and explicit failures | 04 Tools |
| P05 | Telemetry and audit | needed | event | Send attributed events to a telemetry or audit sink | 02 Cognition, 08 Identity Anchor |

An SBB's table adds a Protocol column before Contract. Type is `request`, `event`, `stream`, `callback` or `query`.

Rules:

1. **An integration point is a runtime interaction.** It is where the running block is called, or calls out, while it runs: a driving or a driven port, in ports-and-adapters terms. Something done *to* the block at build, deployment or load time, such as registering it, admitting it to a platform, binding it to a runtime or resolving its configuration, is not one of its integration points; it is an integration point of whatever does it (for an agent, the Agent Harness, ABB-127) or a control. A required integration point is consumed when its capability is used; it does not oblige every instance to use it.
2. **An integration point id is `P` and two digits.** `P01` to `P99`, numbered from `P01` in the order of the table, offered integration points first, with no gaps in a new block. The prefix is `P` because `I1` reads as `11` or `l1` in most fonts. On a diagram the square shows the digits only (`01`), with the name beside it; its fill shows the direction (offered dark, needed white), never the label. The earlier `I<N>` form is still read by the tooling and is converted when a block is next revised; once published, ids are not renumbered except in a deliberate, recorded migration of every consumer.
3. **An integration point names a contract, not a counterpart.** Write `needed: audit event sink`, not `ABB-024 → ABB-036`. Who satisfies a needed integration point is a pattern's decision, made in its Connections table. A sentence after the table may say which block *typically* satisfies it. Naming the counterpart in the block itself couples the block to one assembly, so every block that names an ABB has to be edited when that ABB gains an SBB.
4. **An SBB keeps its ABB's integration point ids.** It may add integration points, numbered after the ABB's highest, and must not renumber or reuse one. An integration point id carries no meaning beyond identity: it is `P` and two digits, never a compound such as `P02.1`. Where the SBB realises one ABB integration point through several concrete integration points, one keeps the ABB integration point's id and the others are numbered after the ABB's highest, as added integration points are; the Integration Points table's ABB integration point column, and ABB Traceability, say which ABB integration point each realises (SBB-040 Copilot Studio AI Agent realises ABB-124 P02 as P02 connector action, P08 MCP tool and P09 flow invocation). An integration point it does not realise is listed with coverage `none` in ABB Traceability, never dropped. The same holds for the ABB component identifiers when mapped.
5. **Direction is `offered` or `needed`.** `provided` and `required` are the earlier words for them and are still read; in front matter, `in`, `out` and `bidirectional` are older still: `in` is `offered`, `out` is `needed`, and a bidirectional interface is two integration points.
6. **A pattern connects to integration points.** Its Connections table names the integration point at each end in a `Provider integration point` and a `Consumer integration point` column (the model skill reads both), so replacing a building block keeps every connection, section 6. A consumer integration point is one the block declares `needed`; a provider integration point, one it declares `offered`.

### 3.1 Realisation and coverage

An SBB names the ABBs it realises in front matter and says how much of each it realises in ABB Traceability:

| ABB | Coverage | Integration points covered |
|---|---|---|
| ABB-018 | full | all |
| ABB-124 | partial | P01, P02, P03, P04, P05, P06, P07 |

followed by every integration point of each ABB, what realises it and its coverage (`full`, `partial` or `none`). A partial realisation leaves the ABB's other integration points open, and a pattern that needs them must bind another building block to them or record the gap. That is how "partially realised by SBB-008, no SBB for HITL deferral" becomes a checkable table rather than prose.

## 4. The Summary

Every building block, ABB, SBB, architecture pattern and reference architecture alike, has a `## Summary` section directly after its H1. It is a **pull-out**: written once in the block's own document and pulled, word for word, into the generated outputs that need to say what the block is, such as a decision pack or a report on a pattern, instead of repeating the whole document there. It is never copied into another building block's document: a reference architecture names its building blocks in its tables and leaves their Summaries to the outputs generated from it.

It holds only two things:

1. **An overview.** What the building block is, its responsibility and boundary, what realises it or what it realises, and where it stands (chosen, candidate, or no SBB selected). One paragraph of at most five sentences for an ABB or SBB. On a pattern the Summary is also its opening section, in place of a Context or Intent, so it may run to three short paragraphs and a short list of key properties.
2. **Points of note.** At most five bullets, each one sentence: what a reader of another building block must not miss. An open decision or consideration, cited by its `ADR-NNNN` or `CDN-NNN`; a partial realisation and the integration points it leaves open; a constraint or dependency that shapes how it is composed; a known gap. Omit them when there is nothing of note.

```markdown
## Summary

The managed MCP gateway is the organisation's single MCP entry point, run on its API
gateway platform. It realises ABB-018 MCP Gateway and partially ABB-026 Policy Enforcement
Engine: it validates the caller, checks per-agent and per-tool allow-lists, obtains the
server-audienced token by RFC 8693 exchange and routes the call, recording every decision.

- Whether the gateway's control plane also issues the canonical token is open in ADR-0004.
- It covers allow-list, default-deny and rate-limit decisions only; fine-grained and HITL-deferral decisions stay with ABB-026.
```

Rules:

1. **No tables, no component or integration point lists, no headings, no images.** Those are the document's body, a link away. The Summary is prose and, optionally, bullets, so it reads the same on a site page, on a deck slide and pulled into a PDF. One exception: a building block with Internals shows its components view straight after its points of note, between `deck:skip` tags, with its slide tag just before the Features slide tag. Tools that pull the Summary out leave `deck:skip` blocks and comments behind, so the pulled Summary is still prose and points.
2. **It stands alone.** It never says "below" or "this section", never links by relative path, and names other building blocks by identifier and name. Where it is pulled out, the reader has nothing else of the document.
3. **Nothing depends on where the block is used.** Its role in a particular reference architecture belongs to that reference architecture's Building Blocks table; an output that pulls the Summary into a pattern's report adds that role beside it.
4. **Identifiers only, no free-text decisions.** An open choice is a decision record, cited by its `ADR-NNNN`; an open question is a consideration, cited by its `CDN-NNN`.
5. **The Summary is part of the document, not a copy of it.** It is versioned, reviewed and endorsed with everything else; there is no separate summary file.

### 4.1 Pulling Summaries into outputs

The pattern skill's `scripts/pack.mjs` reads a building block's Summary (`blockSummary`) and its role in a pattern (`roleOf`), and renders every Summary of a pattern's building blocks into one flowing section (`summariesHtml`), each under its identifier and name with a link to the full document. A decision pack prints that section after the pattern and the patterns it runs, in place of every building block's full document, and lists each block against its pages; a pattern that is itself a building block of the one being decided is pulled in by its Summary the same way once it is approved and shared.

## 5. Composition: building blocks of every grain

A box in a pattern is a building block typed by an ABB, an SBB, an AP or an RA. A reference architecture can therefore be a building block of another reference architecture, as a system-grain box among container-grain ones.

| Box type | Grain | Drawn as |
|---|---|---|
| ABB, SBB | Container | A box |
| AP, RA | System | A participating pattern: its boxes drawn in the composing pattern, with a dashed region round them labelled with its id and name, and its flows run by participation steps |

A composing pattern uses another pattern as a building block by:

1. listing it in **Patterns Applied**, with its **Aggregation**: `shared` when its building blocks are instances owned and approved elsewhere (a shared ingress every agent route uses), `composite` when this pattern deploys them;
2. running its scenarios with participation steps, `Uses: RA-029 S1 (01=SBB-108.11, 02=SBB-126.1)`, the role binding mapping its local boxes to this pattern's building blocks (the pattern skill's composition reference);
3. drawing its boxes that this pattern's scenarios touch, so the region can be drawn round them; and
4. reaching it only through its boundary: the boxes its scenarios declare as `Start` and `Finish`, and the integration points on them. A composing pattern that needs a box inside is asking the composed one for a new boundary, in a new version.

Pin what a decision rests on: once the composing pattern is approved, a composed pattern is approved first, at a version the composing one names. A `shared` building block that is already approved is not decided again: a decision pack pulls in its Summary, not its building blocks.

## 6. Replacing an ABB with an SBB

When an SBB is chosen for an ABB that a pattern uses:

1. Confirm the SBB realises the ABB (`realises`) and keeps the ABB's integration point ids. If it covers only some integration points, decide what covers the rest before continuing.
2. Replace the identifier everywhere it lives, document and diagram, in one step: `model rename <doc> ABB-024 SBB-024.1`. Lines attach to integration points, so nothing is rewired.
3. Refresh the names beside every identifier: the pattern skill's `name-endpoints.py <doc>`.
4. Update the building block's row: its kind and the "No SBB selected" wording, which becomes the SBB's role.
5. `model sync` and `model validate`, then republish. On a reference architecture, the derived abstraction moves towards `physical`; when every box is an SBB it is `physical`, which is evidence for the capability's definition stage.

## 7. Parts in code

An SBB that is built, rather than bought, is code, and its parts are where that code is divided. Where those parts are written as modules, the SBB says so in its Parts table and every part names the code that is it. The catalogue can then be checked against the code: every integration point is implemented, every adapter keeps its contract, and the code's dependencies follow the shape the document draws. This section is optional, applies to SBBs only, and needs nothing new from the ABB beyond the part ids it already has.

A part in code is still a part. It is a component inside one container, with a local id and no catalogue entry or folder, as the [Building Block Calibration Standard, section 4](./standard-building-block-calibration.md#4-below-the-container-components-and-code) requires. Naming its code does not promote it.

### 7.1 The Parts table, in code

An SBB whose parts are code adds four columns to its Parts table, after Description:

| Part | Description | Kind | Realises | Technology | Code | Tests |
|---|---|---|---|---|---|---|
| 01 Lease interface | Claim, renew and release an activity lease | interface | ABB-002 02 | Python | `py:dispatch.worker.ports.lease:LeaseProvider` | `py:tests.contract.test_lease:LeaseContract` |
| 02 Git lease adapter | Leases as branches on the remote | adapter | ABB-002 02 | git | `py:dispatch.worker.adapters.git_lease:GitLeaseProvider` | `py:tests.adapters.test_git_lease` |
| 03 Dispatcher | Picks the next ready activity and runs it | domain | ABB-002 01 | Python | `py:dispatch.worker.domain.dispatcher` | `py:tests.domain.test_dispatcher` |
| 04 Worker main | Reads configuration and wires the adapters | composition | | Python | `py:dispatch.worker.main:main` | |

- **Kind** is one of four, the roles of ports and adapters (hexagonal) code. `interface`: the contract in code that an integration point is built on, a Python abstract class or protocol, a Java interface. `adapter`: an implementation of an interface for one technology, either driving (it receives an offered integration point's calls and calls the domain) or driven (the domain calls it through an interface and it calls out through a needed integration point). `domain`: the logic, which knows interfaces and other domain parts and nothing else. `composition`: the one place that constructs adapters and hands them to the domain, the program's entry point. The kind is called `interface` and not `integration point` so that it is never confused with the block's boundary integration points, `P01` onward, which it serves.
- **Realises** names the ABB part this part makes concrete, as the ABB id and the part's local id (`ABB-002 02`), the "ABB component identifiers when mapped" of section 3 rule 4. It is empty for a part with no counterpart in the ABB, such as the composition.
- **Code** is a code reference, section 7.2: the symbol, module or package that is this part. One part, one reference. A part that would need two is two parts, or a package named by its root.
- **Tests** is a code reference to the tests that hold the part to its contract: for an interface, its contract suite (section 7.3); for an adapter, the test that runs that suite against it; for a domain part, its own tests. It may be empty for a composition part.

The front matter says what the references are read against, and nothing else:

```yaml
code:
  language: python      # the code profile, which sets the reference scheme
  repository: "."       # or the URL of the repository that holds the code
  root: src             # optional; the profile's default otherwise
  level: 2              # optional; the conformance level claimed, 7.4
```

An ABB's Parts table is unchanged. Its parts are logical, carry no code, and are what an SBB part's Realises points at.

### 7.2 Code references

A code reference is `<scheme>:<symbol>`, written in backticks in the table. The scheme names a code profile and the symbol is written in that language's own form, so a reader sees the name they would search the code for:

| Scheme | Symbol | Example |
|---|---|---|
| `py` | A module, or a module and an object in it after a colon | `py:dispatch.worker.ports.lease:LeaseProvider`, `py:dispatch.worker.domain` |
| `java` | A fully qualified type or package | `java:dispatch.worker.ports.LeaseProvider`, `java:dispatch.worker.domain` |

The [Code Profiles Standard](./standard-code-profiles.md) defines each scheme: how a reference resolves without running the code, how an interface and its implementations are written, where the entry point is, how contract tests and boundary rules are expressed. A language is added as a profile, never by changing this section. A reference resolves against `code.repository` and `code.root`; a reference that does not resolve is an error at conformance level 1 and above.

### 7.3 Rules

1. **Every integration point is delegated to an adapter.** The Integration Points table's Delegates to names an `adapter` part for each integration point the SBB realises in code: a driving adapter for an offered integration point, a driven adapter for a needed one.
2. **Every adapter implements one interface.** The Internal Connections table records it as a `secondary` connection labelled `implements` from the adapter to the interface part, and the adapter's code symbol implements the interface's symbol, as the profile defines implementing.
3. **Dependencies point inward.** A `domain` part depends on `interface` and other `domain` parts only. An `adapter` depends on its `interface` and its technology, never on another adapter. Only the `composition` part depends on adapters. A connection drawn against this direction is an error in the document before it is one in the code.
4. **One composition per deployable.** An SBB has exactly one `composition` part, and the Service that runs the SBB names its code as its entry point (the [Standard Service](../runtime/standard-service.md) `entry_points`).
5. **Every interface has one contract suite, and every adapter runs it.** The interface part's Tests names the suite, written once against the interface; each adapter's Tests runs that suite against the adapter, so a new adapter is held to the same contract as the first.
6. **The document is the source.** The Parts table and Internal Connections table are where kinds, references and dependencies are declared. Boundary rules for the code (an import-linter contract, an ArchUnit test) are generated from them, as the profile describes, and are not written by hand.

### 7.4 Conformance levels

A repository adopts this section a level at a time, and an SBB may state the level it claims in `code.level`. A workspace may require a minimum in its bindings.

| Level | What holds |
|---|---|
| 1 Linked | Every part has a Kind and a Code reference, and every reference resolves |
| 2 Contracted | Level 1, and rules 1, 2, 4 and 5: every integration point delegates to an adapter, every adapter implements one interface and runs its contract suite, and the composition is the Service's entry point |
| 3 Enforced | Level 2, and rule 3 enforced on every build by boundary rules generated from the document |

Existing code that is not yet modular starts at level 1 with references to what exists, and rises as it is divided.

## 8. Diagram and document

A building block's or a pattern's `index.md` and its `components.drawio` are two views of one model. This section fixes which owns what, what each kind's diagram shows, what the folder holds and how the two are kept in step, so a reader can trust that the picture and the tables say the same thing.

### 8.1 Which owns what

| Representation | Owns | Rule |
|---|---|---|
| The tables of `index.md` | What exists and what connects to what: building blocks or parts, integration points, connections, scenario steps, risks, controls, delivery increments | The only place an element is added, renamed or removed |
| `components.drawio` | Layout: position, routing, size and the order of layers | Generated from the tables by the model skill (`emit`), then kept in step (`sync`). An edit in draw.io other than layout is either carried back to the tables first or lost on the next `sync` |
| `components.svg` and the other views | Nothing | Rendered from the diagram and stamped with a render record (`components.svg.render.json`), so a stale view is found |

The document is the source of truth. Where the diagram and the tables disagree, the tables are right and the diagram is regenerated, unless the disagreement is a layout change, which the diagram keeps.

### 8.2 What each kind shows

| Kind | Diagram | Boxes from | Lines from | On the boundary | Layers |
|---|---|---|---|---|---|
| ABB | Composite structure (`model.kind: composite-structure`): one block's parts in one plain boundary | Internals, local ids `01 Name` | Internal Connections | Integration points as numbered squares, offered dark and needed white | Structure, one per scenario, Risks, Controls, Delivery |
| SBB | The same, on the concrete parts | Internals, with Technology and, when built, Code | Internal Connections | The ABB's integration point ids, kept; added ones numbered after the ABB's highest | Structure, one per scenario, Risks, Controls, Delivery |
| Architecture pattern | Box and line: building blocks coloured by Group, drawn dashed while logical | Building Blocks: ABBs, APs and local roles | Connections, each from the consumer's integration point to the provider's | None; lines end on the building blocks' integration points | Structure, Participating patterns when Patterns Applied is not empty, one per scenario, Risks, Controls, and Delivery when the table names an increment |
| Reference or solution architecture | The same, drawn solid once physical | Building Blocks: SBBs, RAs and local roles | Connections | None | The same as an architecture pattern; the Controls table carries Evidence (section 2.1) |

Every row of those tables has one shape or line carrying its id, and every shape or line that carries an id has a row. A box with no catalogue entry carries a local id. The capability a block realises and the platform it belongs to are relations in front matter (`realises_capabilities`, `platform`), not boxes on its diagram.

A Delivery layer is generated at architecture pattern, reference architecture and solution architecture level, and on a building block, from the Delivery table: one mark per increment, labelled with the increment id. Where the table says `none yet`, there is no Delivery layer, and the table still says `none yet`. The layer is generated only by the tool that already generates the diagram from the tables: the model skill's `sync` draws it, and its `delivery-view` writes the view for one period with `--period` or the plateau at the end of a period with `--by`. Each mark carries its period, so one layer serves every period. This repository describes the layer and does not emit diagrams, so a foundation picture is not redrawn for it.

### 8.3 What the folder holds

| File | Made by |
|---|---|
| `index.md` | Written |
| `components.drawio` | The model skill, from the tables; layout by hand |
| `components.svg` and `components.svg.render.json` | `model render`, or an export from draw.io and `model stamp` |
| `components-risks.svg`, `components-controls.svg` | `model risks-view`, `model controls-view` |
| `scenarios.html` | `model animate`, when the document has scenarios |

Nothing else repeats the model. There is no `summary.md` (the Summary is a section of `index.md`, section 4) and no second hand-drawn diagram of the same structure, such as a `summary.drawio`. A view drawn for another purpose, such as a context diagram, is declared as its own model or lives with the element it describes.

### 8.4 Keeping them in step

1. Declare the pair in front matter: `model.diagram: components.drawio`, and for a block `model.kind: composite-structure`. A diagram that is not declared is checked by nothing.
2. Change the tables, never the diagram, to add, rename or remove an element. Rename an id in both at once with `model rename`.
3. After any change to the tables: `model sync <doc> components.drawio`, then `model validate <doc>`, then render and stamp the views. Use `emit --force` only to start a diagram again.
4. After a layout change in draw.io: `model validate <doc>`, then render and stamp. A validate that reports an element in one view and not the other means a change was made on the wrong side: carry it into the tables and sync.
5. A pull request that changes either file changes both, and its views, together.

### 8.5 What checks it

| Check | Finds |
|---|---|
| `model validate <doc>` or `model scan <folder>` (diagram-model) | An element in the tables and not the diagram, or the reverse; a re-pointed line; a misplaced badge or step |
| `continuum check` `MOD-001` to `MOD-003` (architecture skill) | A declared diagram that is missing; a stale view; a diagram with no view |
| `continuum check` `MOD-004` | A `components.drawio` beside a building block or pattern that does not declare it |
| `continuum check` `MOD-005` | A `summary.md` or `summary.drawio` beside a building block or pattern |
| `continuum check` `MOD-006` | Every finding of `model validate`, when the model skill is installed in the workspace |
| `continuum check` `CTL-001` | A realisation whose Controls and Guardrails table has no Evidence column |

## AI Agent Self-Verification Checklist

1. [ ] **One skeleton.** Are the sections unnumbered and ordered as in section 2, with optional Internals immediately after Integration Points?
2. [ ] **Integration points.** Does the Integration Points table declare each contract as `offered` or `needed`, without naming a counterpart?
3. [ ] **SBB integration points.** Does an SBB keep every integration point id of its ABB, and does `realises` state its coverage?
4. [ ] **Summary.** Is there a `## Summary` after the H1: an overview and at most five points of note, with no tables, lists of components or integration points, headings or images (other than the components view between `deck:skip` tags after the points), standing alone and citing identifiers only, and is it in no other building block's document?
5. [ ] **Terms.** Are catalogue-level pattern boxes called building blocks, and internal composition boxes called parts?
6. [ ] **Internals.** If present, do the parts, integration points and Internal Connections tables agree with the validated draw.io and current render, with offered integration points dark, needed integration points white, integration point labels carrying the name only, and the generated key present? Is every pattern used as a building block listed in Patterns Applied with its aggregation, run by participation steps, and reached only through its boundary?
7. [ ] **Parts in code.** Where an SBB names its parts' code, does every part have a Kind (`interface`, `adapter`, `domain` or `composition`), a resolving Code reference in its profile's scheme and, for interfaces and adapters, Tests; does every integration point delegate to an adapter, every adapter implement one interface by an `implements` connection, every dependency point inward, and is there exactly one composition, named by the Service as its entry point? Does `code.level` claim no more than holds?
8. [ ] **Diagram and document.** Does the front matter declare `model.diagram` (and, for a block, `model.kind`), does `model validate` pass, are the views stamped from the diagram as it is now, and is there no `summary.md` or second diagram of the same structure (section 8)?
9. [ ] **Evidence.** On an SBB, a reference or a solution architecture, does every control have Evidence, or `none yet` named as a gap?
10. [ ] **Delivery.** Does the Delivery table list the increments in `delivers`, or say `none yet`?
