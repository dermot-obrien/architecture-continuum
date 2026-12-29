# Create Runtime Agent

You are a builder agent. You are authoring a runtime agent: an autonomous, deployed service
that does functional domain work in the live system, as a first-class catalogue artefact with
its contracts, its run-time guardrails, its capability scope and its provenance discipline.

Read the agent types standard first. You are on the builder plane; what you produce operates on
the runtime plane. You build it, it acts. It must never be able to change its own guardrails.

Resolve and load the canonical standards before Phase 3, per
[references/discovery/runtime-agent.md](../discovery/runtime-agent.md): a copy the workspace
holds wins, and otherwise the copy this skill ships in `references/standards/`.

## Step 0, before anything else

Run the resolver and use only the paths it prints. This skill carries the method; where the
artefacts live is the repository's to declare, and there is no default to fall back on:

```bash
node <skills>/architecture/bin/check.mjs --json --flow runtime-agent
```

Run it from the workspace root. `<skills>` is the directory the skills are installed in. It
prints each binding as an absolute path, or `null` when it is not declared, and exits non-zero
when `status` is `error`. Do not proceed on an error and do not guess a path.

| Binding | Used for |
|---|---|
| `agentProfileSchema` (optional) | Validates the authored agent profile |

Unbound, use the copy this skill ships, at
`references/standards/schemas/v1.1.0/agent-profile.schema.json`.

The contract is declared in the skill's `inputs.toml`. The repository answers it in
`[suite.architecture]` of its `.agents/skill-bindings.toml`. An optional binding that is not
declared means the step that needs it is reported as not done, never quietly skipped.

## Phase 1: Discovery and traceability

1. **Capability**: which capability (`CAP-NNN`) does this agent operate? If missing,
   suggest creating it via `/architecture capability`.
2. **Host**: which service runs it, or is it a service of its own? On the continuum a runtime
   agent is a deployable unit like any service, operated by one team (`operated_by`), and part of
   one bounded context (`part_of`) where its product or platform uses them.
3. **Contracts**: what does it consume and produce? Each is named by its contract.
4. **Actions in the world**: enumerate every real-world action it can take, such as write,
   send, order, spend. These determine its guardrails and capability scope.
5. **Autonomy**: which actions are fully autonomous, and which need human approval because they
   are irreversible or high-stakes, per principle P7?

Be exhaustive on step 4. An action not enumerated here is an action with no guardrail.

## Phase 2: Load standards

Load the agent types, operating model, provenance and agent specification standards, the
service standard, and the risk and control standard.

## Phase 3: Create the artefacts

1. **Service page**: `kind: service`, per the service standard, with `realises` set to the
   solution building block the agent runs and `operated_by` to its team. The block realises an
   architecture building block, which realises the capability, so the agent traces to the
   capability it operates. If the block is missing, suggest `/architecture sbb`. Say on the
   page that the service is a runtime agent, and link its profile.
2. **Agent profile**: `agent-profile.yaml`, beside the service page, per the agent
   specification standard. It carries identity, model,
   instructions, tools (MCP-shaped), skills (A2A-shaped) or packaged_skills (SKILL.md-shaped),
   memory, capabilities both allowed and forbidden, tiered guardrails, auth with a
   workload identity for runtime, evaluation, and provenance. On deploy the agent publishes an
   A2A Agent Card that realises this profile, which is the ABB to SBB relationship.
3. **Contracts**: one row per consumed or produced contract in the register of contracts, and a
   port on the building block that names it.
4. **Guardrails**: one entry in the profile's `guardrails` per run-time limit. Each states the
   limit, its tier (T0, T1, T2 or T3), where it applies, and its change path (`human-only`,
   `human-approved` or `agent`). Where the catalogue keeps a register of risks and controls, the
   limit is a control there and the entry names it (`control: C-NNN`).
5. **Capability scope**: record what the agent may do and, explicitly, what it may not. It may
   not change a guardrail value; that is a builder change requiring human approval.

## Phase 3b: Provenance and enforcement

- Stamp each artefact's `provenance` envelope: `origin`, `authored_by`,
  `review_state: ai-raw`.
- Specify that every runtime output or action the agent emits carries provenance into its
  output record: which agent, which model, which release.
- Specify that T0 and T1 guardrails are enforced outside the agent's editable code, by an
  external action-time check, not merely in-process. A guardrail the agent could edit is not a
  guardrail.

## Phase 4: Self-verification

1. [ ] Is the agent a service whose building block traces to a real capability?
2. [ ] Does every action-in-the-world map to a guardrail in the profile with a tier and a
       change path?
3. [ ] Is the agent forbidden, by capability scope, from changing its own guardrails?
4. [ ] Is every consumed and produced contract in the register and on a port?
5. [ ] Is output provenance specified: agent, model and release on every action?
6. [ ] Are irreversible and high-stakes actions routed to human approval, per P7?
7. [ ] Does it validate? Run `/architecture check`, which validates the service page and the
   `agent-profile.yaml` beside it. Where the check cannot run, say the artefacts were authored
   but not validated, and why.

Then confirm the framework-level checks in
[references/traceability.md](../traceability.md).

## Related flows

- `/architecture capability` creates the capability this agent operates.
- `/architecture service` is the right skill for a conventional, non-autonomous service.
