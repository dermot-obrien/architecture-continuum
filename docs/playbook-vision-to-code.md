<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Playbook: from business vision to deployed code

For a team that wants one path from a broad business vision down to deployed code, focused on flow, using three frameworks together: the continuum, [Delivery Planning](https://github.com/dermot-obrien/delivery-planning) and [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work) (AAW). It gives the order of the stages, the artefact each stage leaves for the next, the one view that business, delivery and platform stakeholders share, and where each framework stops. Two neighbours are used where the path needs them: [architecture-pattern](https://github.com/dermot-obrien/architecture-pattern), whose `pattern` and `use-case` skills write the scenarios, and [AI-Assisted Research](https://github.com/dermot-obrien/ai-assisted-research) (AAR), for work whose answer is not yet known.

The three frameworks split the work in one way. The continuum holds what must be possible and how it is built: outcomes, platforms, capabilities, bounded contexts, building blocks, patterns and their evidence. Delivery Planning holds the delivery constructs: periods, epics and their slices, capability increments, capacity and priority. AAW holds the work itself, from the work item down: activities, deliverables, sprints and the branches and pull requests they produce.

The worked example on this page is published as three pictures in [standards/exemplars/solutions/](../standards/exemplars/solutions/README.md): from a business outcome to the inference pattern, the generic AI service, and a summarisation solution with the blocks it depends on drawn below it. Identifiers in the example other than the foundation catalogue's are illustrative.

## One view for business, delivery and platform

Each row is one moment in the flow from outcome to running code, and each column is what one group of stakeholders sees at that moment. The middle column is where business demand meets platform supply. Build and release are shared rows, because everyone meets in the same work items and the same pipeline. Evidence at the bottom feeds the next outcome bets at the top.

| Moment | Business | Delivery (the join) | Platform |
|---|---|---|---|
| Outcome | Business outcome: value for customers | Outcome measures `OC-NNN-Mn`, the one shared scorecard; each AAW key result cites one | Enabler outcome: the capacity to deliver |
| Structure | Value stream: use cases by stage | The mapping: each use case names the capabilities it requires, and each step names the ABB it needs (`steps[].needs`), shown on the use case lean canvas | Platforms and their capabilities, each L3 capability's technology realised by one primary ABB |
| Design | Scenarios: how a use case runs | Patterns and flows, with the risks declared on them and the controls that mitigate them | Building blocks: ABBs realised by SBBs, in bounded contexts |
| Plan | Business epics: outcome bets that may span periods | The period plan: each period commits one slice of an epic, sized to fit | Enabler epics on the platform roadmap |
| Roadmap | Plateaus: what is in service at each period's end, and which measures start to read | Capability increments per period, carried by the epics' slices | The Delivery overlay on the component view: each element's increment and its stage from and to |
| Sprint | Sprint goal: the step this sprint takes on the slice, and the measure it moves | Two weeks of AAW activities, each tagged with its capability, building block and controls | Control evidence due by the sprint's end, and capacity held for teams that are onboarding |
| Build (shared) | Work items, activities and pull requests in AAW: one branch and one pull request per activity, merged by whoever holds the merge role | | |
| Release (shared) | Trunk, pipeline and release: deployed code, with the rollout gated by a readiness check | | |
| Evidence | Measures moved: the value shows up | Stage reached on the definition ladder: R5 Proven, R6 In service | Controls evidenced against the declared risks |

## The path at a glance

Vision and priority (AAW initiative) → outcome with measures (continuum) → use case and its scenarios (continuum, `use-case`) → capability and its flows (continuum) → pattern whose scenarios follow the use case's (continuum, `pattern`) → building blocks, ABB then SBB (continuum) → builder brief (`/architecture brief`) → epic, with this period's slice framed from stage to stage (Delivery Planning) → sprint, which pulls activities for two weeks (AAW) → activity branch and pull request (AAW) → trunk, pipeline and release → evidence and runbook that prove R5 and R6 (continuum).

| Framework | Owns |
|---|---|
| AAW | Why the work exists (the initiative), what it is (the work item and its class), and how people, agents and sessions share it (activities as claimed branches, tasks as commits, a pull request per activity) |
| Architecture Continuum | What is being defined and built (outcome, use case, capability, bounded context, building blocks, decisions) and how far it has got (the definition ladder, derived by `/architecture stage`) |
| Delivery Planning | How much of it a period buys (capacity, epics framed from stage to stage, capability increments, the register of deliverables, approval stages and the period's close) |

Capabilities keep their TOGAF meaning: an ability the organisation has, which says what it does and not how. They sit at three levels, the capability area (L1), the capability group (L2) and the capability (L3). Where an L3 capability needs technology, exactly one primary ABB realises that part; people, process and policy stay on the capability, owned by its team. A capability group is usually the unit that carries flows, sits on the ladder and becomes a planning lane. The definitions are in [The continuum](continuum.md).

## The stages

Each stage takes one named input and leaves one checkable artefact, so any person or agent can pick up the next stage from the files alone.

| # | Stage | Framework and command | In | Out | Who |
|---|---|---|---|---|---|
| 1 | Vision and priority | AAW `/work initiative` | A strategic goal in the owner's words | An initiative with its vision, priority and target dates, and the work items under it | Owner |
| 2 | Outcomes and measures | `/architecture strategy` | The initiative's vision | `OC-NNN` owned by a platform, with measures `OC-NNN-M1` and on | Owner, architect |
| 3 | Use cases and flows | `/architecture strategy`, `/architecture capability`; the `use-case` skill | Each outcome | `UC-NNN` with actor, result and scenarios; each step names the block it needs; named capability flows | Business team, architect |
| 4 | Triage, and research where uncertain | AAW triage; AAR | Each open question | A chore, a change or an intervention; an inquiry becomes a hypothesis, then a consideration `CN-NNN` settled by a decision `DR-NNN` | Anyone; research agents in parallel |
| 5 | Capabilities and where they stand | `/architecture capability`, `/architecture stage` | The capabilities the use cases need | `CAP-NNN` at a derived stage, R0 to R6, with the artefact that blocks the next stage | Architect |
| 6 | Plan the period | Delivery Planning `quarter-planning`, `stage-grid` | Derived stages, outcome measures, people and calendar | Epics per lane, each an outcome bet that may span periods with this period's slice committed; each flow framed from one stage to the next; capability increments | Owner approves; planning agent |
| 7 | Logical design | `/architecture context`, `/architecture abb`; the `pattern` skill | The use case's scenarios | Bounded contexts, ABBs with ports, decisions; an architecture pattern whose scenarios follow the use case's (R3 Decided) | Architect |
| 8 | Physical design | `/architecture sbb`; the `pattern` skill | The logical pattern | SBBs with technologies, a reference architecture with a cost model, every control with evidence or `none yet` (R4 Buildable) | Architect |
| 9 | Plan the work | AAW `/work start` | An epic's slice | A work item `WI-NNN`: products first, then activities, each activity one branch and one pull request | Planning agent; owner approves |
| 10 | Brief and build | `/architecture brief SBB-NNN`; AAW `/work dispatch` | One SBB, one activity | Code, contract tests and the trace on the SBB page. The builder stops on a missing contract, a pattern clash or two failed tries | Builder |
| 11 | Integrate and release | The repository's own pipeline; `/architecture evidence` | Each pull request | Green checks, a squash merge to trunk, deployment, and the release evidence record | Merge role; pipeline |
| 12 | Prove and run | `/architecture service`; the ladder at R5 and R6 | Running services | Evidence linked from the reference architecture (R5); a runbook, the capability `active` and measures reported against the outcome (R6) | Product team |
| 13 | Close and learn | `quarter-planning` close; `/work flow` | The period's results | The stage reached per flow, actuals per deliverable, measures read; the next period starts from the derived stages | Owner, planning agent |

### Rules that hold across the stages

- Describe work by its outcome first. Every epic names the outcome measures it advances, every use case names the outcome it supports, and every scenario is a path a user would recognise.
- Progress is a stage that can be checked, never a claim. The starting stage comes from `/architecture stage --json`, and the period's close reads it again.
- Design follows the use case down two paths at once: the design path (use case, capability, pattern, building blocks) and the delivery path (use case, feature, service). The product is where they meet.
- Spend the most capable model on stages 1 to 8 and on the brief, and a cheaper one on the build. The builder never decides architecture; the [Architect and Builder](architect-and-builder.md) page has the handover.
- Coordinate through the repository. Claims are branches, tasks are commits, products are accepted by merged pull requests, and only the merge role merges.

## Flow, in three senses

The frameworks use "flow" in three senses. Keeping them apart is what lets one thread run from the outcome to the deployment.

| Sense | Meaning | Where it lives |
|---|---|---|
| Capability flow | A named path through a capability that someone would recognise as a job being done, such as summarising an email thread | A capability's `flows`; an epic's flows with their stage from and to; the stage grid's rows |
| Scenario | One straight path through a use case: S1 the main success path, S2 onward the alternatives | A use case's scenarios; a pattern's scenarios `follows` them across building blocks |
| Flow of change | The stream of features, defects, risks and debt moving from idea to production for one product | AAW's work records, read by `/work flow` |

The outcome-first chain reads: the outcome, then the capability flows that would move its measures, then the use cases and scenarios that exercise those flows, then the patterns whose scenarios walk them, then the features that deliver them. This matches Teresa Torres's [opportunity solution tree](https://producttalk.org/opportunity-solution-tree): the opportunity is a use case or a capability flow, the solution is a pattern and its features, and the assumption test is a research hypothesis with its target set before the result.

Uncertain work never enters delivery as a guess. AAW triage marks it as an inquiry, AAR frames it as a hypothesis with a measurable target and runs the experiments, and a finding that settles an architectural choice becomes a decision record that resolves a consideration. That is exactly what moves a capability from R2 to R3, so research lands as a stage moved and not as a document nobody reads.

## Two structures and the mapping between them

Keep demand and supply apart, and join them with an explicit mapping. Demand says what someone needs done: value streams, their stages, and the use cases that serve them. Supply says what the organisation can do and who owns it: capability areas, groups and capabilities, the bounded contexts that hold them, and the platforms that run them. They change for different reasons, demand when the business does and supply when technology or ownership does, so neither owns the other.

The grain of the mapping is the scenario step. TOGAF cross-maps each value stream stage to the capabilities that enable it; this path takes that one level finer. Each use case step names the block it `needs`, and the rest follows from the catalogue without being typed again: the context that holds it, the platform and layer that run it, and the SBB that realises it. A use case may name its `value_stream` and `value_stream_stage`.

The mapping reads two ways. Down one use case, it shows the contexts, platforms and layers the use case needs, and what is built and what is a gap; that is the use case lean canvas the `use-case` skill writes. Across one capability, it shows every use case step that depends on it, which is the demand that justifies building it.

## Bounded contexts

A use case rarely fits inside one bounded context, and that is expected. A use case needs several capabilities, those sit in different contexts, and the flow is what crosses the boundaries. Each pattern scenario step targets one building block, each block sits in one context, so each step is owned by exactly one context. A use case sits in one context only when every step it needs does, such as an operator checking a service's health.

- Contexts sit over ABBs, not SBBs. A context is a boundary of language and model, and the model is logical. SBBs inherit their context through what they realise, so a technology choice never redraws a language boundary.
- One context holds several capabilities, never the other way round.
- A capability group and a context are two cuts of the same capabilities: the group by business purpose, often planned as a lane; the context by model and language. A group usually sits in one context, because it belongs to one platform.
- The context map's relationships are the flow's dependencies between platforms. An upstream context sits on a platform in the same band or a lower one.

`/architecture stage` lists, for each flow, the contexts it crosses in step order and the relationship at each crossing, and warns when a flow depends on a platform in a higher band than its own.

## Enterprise, bands and platforms

An enterprise holds its bands, ordered from 0 at the bottom, and a platform depends only on platforms in its own band or a lower one, through their contracts; which platform depends on which is read from the context map. Inside a platform, its own layers (infrastructure, data, domain, application and experience, say) order its building blocks the same way. Organisation units group platforms for management and can be redrawn without touching the bands ([the structuring ontology](structuring-ontology.md)). A platform provides capability groups and contains the bounded contexts where its capabilities live. Each capability sits in one context, so it belongs to exactly one platform. A capability area is the business view and can span platforms; a capability group is what a platform team owns and plans.

The continuum reads Delivery Planning's plan, never the other way round: an increment's lane is read as a capability or a capability area, its stage as a step on the definition ladder, and its platform as a `PL-NNN`, so a period can be shown as one roadmap per platform, with the stage grid banded by band. Delivery Planning's epic carries the lane and its flows, its team owns the capability's people, process and policy and operates the services, and the activities produce continuum artefacts: building blocks, services, and the evidence for R5 and R6. [The Delivery Planning seam](../standards/delivery-planning-seam.md) has the details.

## Architecture on the roadmap

TOGAF and ArchiMate already have the construct for showing architecture and delivery in one picture. A work package realises a plateau, a plateau is the architecture as it stands at one point, the gap between two plateaus is what has to change, and a roadmap is the plateaus in order with the work packages between them.

| TOGAF and ArchiMate | Here | Where it lives |
|---|---|---|
| Work package | Capability increment: one lane, one period, its epics, its flows' stage moves and its criteria | Delivery Planning `CapabilityIncrement` |
| Plateau | The architecture at a period's end: each capability at its stage, with the blocks and services in service | Derived by Delivery Planning's `graph.mjs roadmap` |
| Gap | The stage steps between two plateaus | The stage grid's cells |
| Deliverable | What an activity produces | AAW deliverable, with `element_ref` naming what it changes |

The capability increment is the one construct that is both per period and per capability. An epic is too coarse, because it may span periods and touch many elements. An activity is too fine for a roadmap. The link is stored once, on the delivery side, and read the other way: a block's `delivers` names the increments that make it available, and the knowledge graph derives the rest.

The overlay is generated, never drawn by hand. [diagram-model](https://github.com/dermot-obrien/diagram-model)'s `model delivery-view` draws one Delivery layer whose marks carry their period: `--period` shows one period's increments and `--by` the plateau at a period's end. The same overlay sits at each level of the pattern taxonomy.

| Level | Boxes that carry a mark | What the mark shows |
|---|---|---|
| Architecture pattern | Architecture building blocks | The increment and period that first put the block in service |
| Reference architecture | Solution building blocks | The increments that build each one |
| Solution architecture | Its solution building blocks and the connections between them | The increment for each box and connection |
| Scenario | Each step, on the connection it `crosses` | The increment that puts that step in service; the scenario is live when its last step is |

A use case is realised by an architecture pattern: the use case's `realised_by` lists the pattern, the pattern's `serves` lists the use case, and the pattern's scenarios `follows` the use case's. That is UML's use case realisation. A reference architecture makes it concrete with SBBs, and a solution architecture is one consumer's instance of reference architectures, which may name the use cases it `serves`.

`/architecture dependencies SA-NNN` derives what a solution architecture depends on with nothing new stored: its own blocks, the blocks they depend on below them with each one's context, platform, band and delivering increment, and each needed integration point that no catalogued block offers, as an outside dependency. The summarisation exemplar draws this in bands.

## Sprints

A sprint is a two-week cut of the period's slice of an epic. The period plan commits the slice, the work item breaks it into activities, and each sprint pulls the activities it will finish. Outcomes, epics and the platform roadmap stay on the period plan; the sprint plan shows only the work and what it must prove by the end. AAW's cadence (`SP-NNN`) carries the goal, the activities it pulls and the evidence due.

| Part | What it holds | Where it comes from |
|---|---|---|
| Goal | One sentence on the step this sprint takes on the slice, and the measure it moves | The epic's slice; the outcome measure its key result cites |
| Items | The activities pulled, each tagged with its capability, its building blocks and the controls it must evidence | The work item's activities; the tags from the continuum |
| Evidence due | Each control and scenario test whose evidence falls due this sprint, so the gate at the slice's end is not a surprise | The pattern's controls and scenarios |
| Held capacity | Time kept for teams onboarding onto the platform | The team's capacity on the period plan |

## Build, CI/CD and deploy

1. One activity, one short-lived branch, one pull request. AAW makes the claim a `wi/WI-NNN-An` branch and each task a commit. DORA's [trunk-based development](https://dora.dev/capabilities/trunk-based-development/) asks for branches that last hours, few active branches, merges to trunk at least daily, and no code freezes. Size activities so a branch lives under a day.
2. The brief is the test plan. The scenarios in the builder brief are the tests to pass, and contract tests hold every port. A pull request is not ready until the SBB page names the module, its key classes and their tests.
3. Check every pull request: the repository's own tests, contract tests for the SBB's ports, `/architecture check`, and the pattern and skill validators where those files change. A red check returns the work to the builder; a second failure on the same contract test returns it to the architect.
4. Merge by role and squash to trunk. A Conventional Commits title writes the release notes.
5. Deploy is not release. Ship dark behind a toggle, as Martin Fowler's [feature toggles](https://www.martinfowler.com/articles/feature-toggles.html) describes, and roll out progressively behind the readiness check. A feature is released when its toggle is on for its users, which is when the use case's result exists for the actor.
6. Evidence flows back. `/architecture evidence` writes the release's evidence record: each catalogued control of what it releases, with the evidence id the pipeline found or `none yet` as a named gap. A run that exercises the reference architecture end to end is R5 evidence; a runbook and an owner reporting the measure is R6.

### Measures for the flow of change

Read DORA's [software delivery metrics](https://dora.dev/guides/dora-metrics/) per product: change lead time, deployment frequency and failed deployment recovery time for throughput, change fail rate and deployment rework rate for instability. Read the Flow Framework's flow velocity, time, load and distribution per epic. AAW's `/work flow` reads those four, and what is waiting now, from the work records. Flow efficiency and the DORA measures need pipeline data the work records do not hold, so read them from the pipeline.

## Risks, controls and their evidence

Declare risks at design and evidence their controls at release. An ABB states its inherent risks (`LR-NN`). A pattern lists its risks and its Controls and Guardrails, each control with its enforcement point and the risks it mitigates. A catalogued risk is `R-NNN` and a catalogued control `C-NNN`, under the [Risk and Control Identifiers](../standards/standard-risk-control.md) standard; the foundation's register maps its controls to NIST SP 800-53, marked proposed until an assessor confirms them.

The ladder reads the controls. At R4 and R5, each control on the realising reference architecture has evidence or `none yet` as a named gap; a control with neither blocks the stage. The [Release Evidence Standard](../standards/standard-release-evidence.md) gives the record a release keeps. A solution architecture records, for every control it inherits, whether it is inherited, met, compensated or an exception backed by a decision record.

Architecture decides where a control sits and what it must achieve. Cybersecurity verifies that it exists and works, and the risk owner accepts what remains. `/architecture triage` sets the assessment and its risk tier, and `/architecture assess` reads the design against its lenses. The boundary is set out in [Architecture and cybersecurity assessment](architecture-and-cybersecurity.md).

## Worked example: a summarisation service with an API and MCP

One service on platforms in three bands: summaries of documents and email threads, offered through a REST API and an MCP endpoint, produced by a foundation model. The pictures are in [standards/exemplars/solutions/](../standards/exemplars/solutions/README.md).

| Band | Platform | Bounded context | What it provides |
|---|---|---|---|
| 0, foundation | Spring Boot base | Service runtime, generic | The existing service template: build, security, configuration and observability |
| 1, shared services | API foundation | API foundation, generic | A health API, an MCP endpoint that hosts tools registered from above, and tool authorisation |
| 1, shared services | Integration | AI services (`BC-013`), generic | `ABB-009` Generic AI service, realised by `SBB-004`: one way to call a foundation model, with prompt templates, guardrails and token budgets |
| 2, domain | Summarisation | Summarisation, core | Document summary and email summary, each as a REST operation and an MCP tool |

The mail system and the model provider sit outside the enterprise's platforms, each reached through an anti-corruption layer: a mail adapter, and `ABB-009`'s model inference port. Summarising an email thread crosses four contexts, and each step of the scenario is owned by one:

| Step | Owned by | What happens | Across the boundary |
|---|---|---|---|
| 1 | API foundation | The agent calls the email summary tool on the MCP endpoint | Open host service |
| 2 | API foundation | The endpoint checks the caller's scope and routes the call | Conformist |
| 3 | Summarisation | The tool asks the mail adapter for the thread, with the caller's delegated credential | Anti-corruption layer to the mail system |
| 4 | AI services | The tool sends the thread through `ABB-009`, which applies the template, guardrails and budget | Customer-supplier |
| 5 | AI services | `ABB-009` asks the provider to run inference | Anti-corruption layer to the provider |
| 6 | Summarisation | The tool checks the summary and links it to the messages it came from | Inside the context |
| 7 | API foundation | The endpoint returns the summary | Open host service |

The foundation goes first. It reaches R4 and is released, with the health check live and `ABB-009` callable, before the summary tools build on it, though the Summarisation group, its use cases and its pattern can reach R3 in parallel. Documents go before email, because they need no outside system. Each epic is an outcome bet that may span periods, and each period commits one slice of it.

The risks declared on the pattern, with the control and its evidence for each:

| Risk | Control and where it is enforced | Evidence |
|---|---|---|
| An agent reads mail its user may not | Every MCP call authenticated, the tool checks the caller's scope, and the adapter fetches with the user's delegated credential | A contract test that an unscoped token and another user's thread are refused; the security assessment |
| A message in the thread carries instructions that change what the model does | Thread content wrapped as untrusted data, guardrails on input and output, and no write actions on the tool | Injection cases in the scenario tests and the guardrail test set |
| Mail content is kept or trained on outside the organisation | Only providers with no retention and no training, redaction where policy asks, prompts not logged | The provider's terms on record, a routing test and a log scan |
| A summary misstates its source | A faithfulness evaluation gates the release, and each summary links to its sources | The evaluation result for the version released |
| A faulty release or a provider outage stops summaries | A canary held on readiness and error rate, with rollback and a fallback provider | A canary and rollback test, and a failure scenario with the provider down |
| Token spend runs away | Per-caller token budgets and token metrics | A budget test and the token dashboard |

Each outside dependency, the mail system and the provider, needs a consumer-driven contract test, a failure scenario and a named owner.

## What the frameworks do not yet do

- None of the three holds a pipeline. The continuum states what a release must show and writes the record from what the pipeline found; collecting the evidence is the pipeline's job.
- The cybersecurity outcome comes back as one result, not per control.
- Enterprise risk management is not covered: no risk appetite and no enterprise risk register. A design risk may only name a register id as its source.
- Flow efficiency and the DORA measures are read from the pipeline, not from the work records.
- A scenario's live period is read from the overlay; it is not yet derived from each step's increment.

## Using it

1. Start from the outcome. Give the initiative its vision and priority, write the outcomes it serves with their measures, and have each AAW key result cite the measure it moves.
2. Write the use case before the pattern, and have each step name the block it needs. Run `/architecture stage` to see what blocks each flow.
3. Plan each period from the derived stages, as capability increments. Let an epic span periods and commit one slice at a time.
4. Brief each SBB, build it on one short-lived branch, and merge to trunk behind a toggle.
5. Write the release evidence record at every release, and link the evidence from the reference architecture so the ladder can read it.
6. Close the period from the derived stages and the measures read, and start the next from there.
