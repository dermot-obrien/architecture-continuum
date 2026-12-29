<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Playbook: working with SAFe

For an organisation that runs the Scaled Agile Framework (SAFe) and wants to keep its architecture on the continuum. It maps SAFe's terms onto the continuum, onto [Delivery Planning](https://github.com/dermot-obrien/delivery-planning) and onto [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work) (AAW), so a portfolio can plan in SAFe's words and keep one architecture underneath. Nothing here renames a SAFe term inside SAFe; it says where each one lands.

The three frameworks split the work in one way. The continuum holds what must be possible and how it is built: outcomes, platforms, products, capabilities, bounded contexts, building blocks, patterns and their evidence, and the states the architecture passes through. It depends on neither of the others. Delivery Planning holds the delivery constructs: periods, epics and their slices, capability increments, capacity and priority. AAW holds the work itself, from the work item down: activities, deliverables, sprints and the branches and pull requests they produce.

SAFe is a trademark of Scaled Agile, Inc. The terms are described here in this bundle's words, from SAFe 6.0, so a reader can place them; the framework's own guidance is the authority on what each one means in SAFe.

## The one name that collides

SAFe's Capability and the continuum's capability are different things, and this is the mistake to avoid first.

- In SAFe, a Capability is a backlog item: higher-level solution functionality that takes more than one Agile Release Train to deliver, sized to land within one Planning Interval, and split into Features.
- On the continuum, a capability is the TOGAF sense: an ability the organisation has or needs, at three levels (L1 capability area, L2 capability group, L3 capability), whose technology part at L3 is realised by exactly one primary architecture building block. It is not a piece of work and it does not finish.

So a SAFe Capability is a delivery construct. It maps to a Delivery Planning epic slice that spans several platforms in one period, and that slice moves one or more continuum capabilities up the [definition ladder](../../standard/capabilities/standard-definition-ladder.md). Where both words are used in one room, call SAFe's a "solution capability" or name the backlog item, and keep "capability" for the continuum's meaning.

## The map

| SAFe | What it is in SAFe | Here | Where it lives |
|---|---|---|---|
| Strategic theme | A business objective that connects the portfolio to the enterprise strategy | An objective (`OBJ-NNN`), and the outcome it serves (`OC-NNN`) | AAW optional outcome layer; the continuum's outcomes |
| Portfolio vision, portfolio canvas | The future state of the portfolio and how it creates value | The target architecture: outcomes, platforms and the capabilities each must provide | The continuum's demand space |
| Operational value stream | The steps that deliver value to a customer | Use cases (`UC-NNN`) and the flows that walk them, mapped to the capabilities they use | The continuum's use cases and flows; a use case lean canvas shows the mapping |
| Development value stream | The people and steps that build the solutions an operational value stream uses | The platform (`PL-NNN`) and the team that builds and runs it | The continuum's platforms |
| Agile Release Train (ART) | A long-lived team of teams that plans and delivers together | An organisation unit of kind team of teams, grouping the platforms it plans together | The organisation unit (`OU-NNN`), with Delivery Planning's teams and lanes inside it |
| Solution Train | Several ARTs, and suppliers, building one large solution | Several platforms planned against one outcome in the same period | Delivery Planning's quarter plan across platforms |
| Portfolio epic, with its Lean business case and epic hypothesis statement | A significant investment, approved through the portfolio Kanban, with a hypothesis and leading indicators | An initiative (several quarters) or an epic (an outcome bet that may span quarters), whose hypothesis cites the outcome measures (`OC-NNN-Mn`) it expects to move | AAW initiative and work item at `work_item_level: epic`; the leading indicators are the continuum's outcome measures |
| Minimum viable product of an epic | The smallest build that tests the hypothesis | The first period's slice of the epic, and the evidence it brings back toward the next definition stage | Delivery Planning epic slice; evidence linked on the continuum |
| Capability (SAFe) | Functionality that needs several ARTs, sized to one Planning Interval | An epic slice that spans several platforms in one period | Delivery Planning, as several capability increments, one per lane |
| Feature | Functionality one ART delivers in one Planning Interval | An epic slice for one platform in one period, or one capability increment | Delivery Planning epic and `CapabilityIncrement` |
| Story | A small piece of functionality a team delivers in one iteration | An activity, at most one sprint, that produces a deliverable | AAW activity; Delivery Planning story where the store keeps one |
| Enabler (exploration, architectural, infrastructure, compliance) | Work that builds the runway or meets a requirement rather than delivering a feature | Deliverables that move a capability up the ladder before it can serve a feature: pages and decisions to R4, proof to R5, a runbook to R6, and controls declared against risks | The definition ladder's stages, and the continuum's controls and assessment |
| Architectural runway | The code, components and infrastructure needed to deliver near-term features without excessive redesign | The architecture and solution building blocks at R5 Proven or R6 In service that the next epics consume, such as a foundation platform's template | The continuum's building blocks and their stage |
| Solution intent (fixed and variable) | What the solution is and does, and how, with what is decided kept apart from what is still being explored | The capability, building block and pattern pages; what is fixed is what has reached R3 or R4, what is variable is below | The continuum's pages and the definition ladder |
| Nonfunctional requirements, compliance | Qualities and constraints the whole solution must meet | Controls declared at design against the risks they mitigate, with the evidence that each one works | The continuum's risk, control and assessment pages |
| Planning Interval (PI) | A cadence of usually 8 to 12 weeks in which an ART plans, delivers and reviews | A planning period, by default a quarter | Delivery Planning's calendar |
| PI Planning | The event in which an ART plans the next interval | Quarter planning: epics sliced, capability increments set, capacity checked | Delivery Planning's quarter-planning skill |
| PI objectives, with business value | What each team and ART commits to in the interval, committed or uncommitted | The period's capability increments, each with the criteria that say it is done, and the key results they advance, each citing one outcome measure | Delivery Planning `CapabilityIncrement` `criterion_ids`; AAW key results with `measure_ref` |
| Iteration | A fixed time-box, usually two weeks | A sprint (`SP-NNN`), with a goal and the activities it pulls | AAW cadence |
| Iteration goals | What a team aims to achieve in the iteration | The sprint goal, naming the epic slice it serves and the outcome measure it moves | AAW cadence `goal` and `advances_kr_ids` |
| System demo, solution demo | The integrated increment shown working at the end of an iteration or interval | Scenario tests of the pattern's scenarios running in the pipeline, and the evidence linked from the pattern that proves R5 | The continuum's patterns, scenarios and evidence |
| Inspect and adapt | The end-of-interval review of the increment, its measures and the problems found | The period review: outcome measures read, capabilities' stages checked, the next period's increments adjusted | Delivery Planning period close; the continuum's outcome measures |
| Weighted shortest job first (WSJF) | Cost of delay divided by job size, to sequence work | The same factors on epics and feature requests | Delivery Planning `WsjfFactor` |
| Lean budgets, guardrails, capacity allocation | Funding value streams and limiting how capacity is split | Capacity per period and its allocation across lanes | Delivery Planning `QuarterCapacity` and `Allocation` |
| Continuous delivery pipeline, release on demand | Exploring, integrating, deploying and releasing continuously, and releasing when the business chooses | Build, contract and scenario tests, deploy behind readiness, and release as a separate, reversible change | The builder playbook and the solution's own pipeline |
| System architect, solution architect, enterprise architect | Roles that guide the architecture of an ART, a solution or the portfolio | The architect role, which authors the pages and writes the specification a builder works from | The [architect playbook](playbook-architect.md) |
| Release train engineer, product management | The roles that run the train and own what it builds | The planning lead for the period, and the owner of the outcome | Delivery Planning; the continuum's outcome owner |

## Using it

1. Keep SAFe's portfolio, train and interval in SAFe's tools if they live there. Record the architecture on the continuum, and give each strategic theme the objective and the outcome it maps to.
2. Write each portfolio epic's hypothesis against outcome measures. The leading indicators SAFe asks for are the outcome's measures (`OC-NNN-Mn`); a key result cites one rather than repeating its numbers.
3. At PI Planning, turn each Feature or solution capability into capability increments: one per continuum capability or capability area it moves, with the stage it should reach and the criteria that say it got there. The stage grid for the period then shows the same plan as the PI board, by capability rather than by team.
4. Treat enablers as ladder work. An enabler that leaves no page, decision, evidence or runbook behind has not moved a capability, whatever it delivered.
5. Read the architectural runway from the ladder: the building blocks at R5 or R6 are runway; the ones below are not yet.
6. Show the system demo as the pattern's scenarios passing in the pipeline, and link that evidence from the pattern, so the demo is also the proof the ladder asks for.

## What does not map cleanly

- A Planning Interval is often 8 to 12 weeks, and the default period here is a quarter. Delivery Planning's calendar takes any period, so set it to the PI.
- An ART is a team of teams organised around a development value stream; a platform here is an ownership and consumption boundary. They usually coincide. Where one ART builds several platforms, it plans them as several lanes.
- SAFe sizes a Capability and a Feature to fit one interval. An epic here may span periods; it is each period's slice that fits.
- SAFe has no definition ladder. Its nearest ideas are the runway and the split of solution intent into fixed and variable; the ladder makes both checkable.
