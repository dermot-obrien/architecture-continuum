# Stage

`/architecture rung` is this flow's former name and selects it too. A definition stage says how far a capability has been defined and built towards service; call it a definition stage wherever it could be read as a stage of the delivery lifecycle.

A capability's stage on the definition ladder is a claim that can be checked, so this skill checks it rather than asking anyone. It reads the capability, its ABBs, the considerations that affect them, the decision records that resolve those, the SBBs, and the patterns that realise the capability, and reports the highest stage held with every stage below it evidenced. For the next stage up it names the artefact that is missing or says the wrong thing.

It never writes. It does not edit a capability's recorded stages, and it does not create the missing artefact. Those are for the user, or for the `/architecture` flow that authors that kind.

## Step 0, before anything else

Resolve the bindings and use only the paths printed:

```bash
python <skills>/architecture/bin/stage.py --doctor
```

`<skills>` is the directory this skill is installed in. It exits 2 when a bound path does not exist or a key is unknown, and names each. Do not proceed on an error, and do not guess a path: a stage derived over the wrong directory looks exactly like a real one.

Every directory is optional. A repository that does not keep a kind of artefact leaves its binding unset, and `--doctor` shows it as not bound. Nothing is read for an unbound kind, and the report lists it with what it costs, such as no SBBs meaning R4 cannot be evidenced. Say so when you report a stage: a blocker caused by an unbound kind is a gap in the repository, not in the capability. With no `[suite.architecture]` section at all, every kind is unbound and the report is empty but the run succeeds.

| Binding | Holds |
|---|---|
| `capabilityDir` | Capability documents (`CAP-NNN`, or ids matching `capabilityIdPattern`) |
| `abbDir` | Architecture Building Blocks (`ABB-NNN`) |
| `sbbDir` | Solution Building Blocks (`SBB-NNN`) |
| `decisionDir` | Decision records (`DR-NNN`, or ids matching `decisionIdPattern`) |
| `considerationDir` | Considerations (`CN-NNN`) |
| `patternDir` | Patterns, with `realises: [CAP-NNN]` in their front matter |
| `platformDir` | Platforms and the bands beside them, read for the platforms a flow crosses and the band of each. Unset, crossings are reported from the blocks and contexts that are loaded |
| `contextDir` | Bounded contexts, read for the relationship at each crossing. Unset, a block's platform is still read from its `platform` |
| `localPattern` | The regex for a local box id such as `07`. Falls back to `[model] local_pattern`, then `[0-9]{1,3}` |
| `capabilityIdPattern` | The regex a capability id matches in full, default `^CAP-\d{3}$`. A capability page with no `id` takes it from its folder name, then the first word of its title or H1 |
| `decisionIdPattern` | The regex a decision record id matches in full, default `^DR-\d{3}$`, such as `^ADR-\d{3}$` for a repository that numbers its decision records `ADR-NNN`. A decision record or SBB status counts as accepted or active in any case |

The contract is in the skill's `inputs.toml`. The repository answers it in `[suite.architecture]` of its `.agents/skill-bindings.toml`, and paths resolve against that file's directory. Every directory is searched recursively for Markdown with front matter.

## Derive

```bash
python <skills>/architecture/bin/stage.py                 # every capability, and each of its flows
python <skills>/architecture/bin/stage.py CAP-012 -v      # one capability, every blocker
python <skills>/architecture/bin/stage.py --json          # for tools, including quarter planning
python <skills>/architecture/bin/stage.py --check         # exit 1 if a recorded stage claims more than the evidence
```

The table shows, for each capability and each declared flow, the stage held, the stage recorded in `flows[].stage` where there is one (marked `claimed` when above the derived stage and `stale` when below it), and the first blocker for the next stage. Notes follow for latent evidence, for the contexts and platforms a flow crosses, and for capabilities that patterns or considerations name but that have no document.

## The rules it applies

These are the checks from the Definition Ladder Standard (section 2; this skill's copy is [references/standards/capabilities/standard-definition-ladder.md](../standards/capabilities/standard-definition-ladder.md)). A stage holds only when its own check passes and every stage below it holds.

| Stage | Passes when |
|---|---|
| R1 Named | The capability document has `level`; `parent` if L2 or L3 (either may sit in a nested `capability:` block instead of at the top level); a purpose, as `description` or a Purpose section; and `required_by_outcomes` or `demand_assumption` |
| R2 Bounded | An ABB lists the capability in `realises_capabilities`, or `realised_by_abbs` names a block; each such ABB has a document that declares `requires` (an empty list is enough); and a consideration affects the capability or one of its ABBs, or the capability declares `open_questions: none` |
| R3 Decided | Every consideration affecting the capability or its ABBs, other than withdrawn ones, is `resolved` by a decision record whose status is `accepted` or `active`; and a realising pattern has every box an ABB (or is already physical) |
| R4 Buildable | Every ABB is realised by an SBB whose status is `accepted` or `active`; and a realising pattern is physical, every box an SBB, with a `cost-model` reference. Each control on that physical pattern has evidence, or `none yet` as a named gap |
| R5 Proven | A physical realising pattern has an `evidence` reference. Each control on that physical pattern has evidence, or `none yet` as a named gap |
| R6 In service | The capability's status is `active`, and it or a realising pattern has a `runbook` reference |

A pattern's abstraction is derived from the identifiers in its Building Blocks or Required Building Blocks table, by the `model` skill's rule: all local roles is conceptual, ABBs with or without local roles is logical, all SBBs is physical, anything else is mixed. Rows marked `external` or `context` in a Kind column are ignored, and an ABB or SBB id with no document counts as unknown, which makes the pattern mixed.

Flows. R1 and R2 belong to the capability. From R3 up, a flow counts only the realising patterns that list it in their `flows`, or that list no flows. The capability's stage is its lowest flow's.

Latent evidence. A stage whose own check passes above the stage held is reported as latent and never counted. Running code for a capability with no document is R0, whatever else exists.

Crossings. For each flow, and for a capability that declares no flows, the report lists the contexts the flow's blocks sit in, in step order, and the relationship at each crossing when a context records it. The context, where contexts are used, is that of the solution building blocks realising the architecture building block a step needs, or that block's own `part_of` in the earlier form. It is not stored on the step. The platforms are those contexts' `part_of`. A flow that depends on a platform in a higher band than the capability's own platform is a warning; a platform that names no band is read from its deprecated landscape layer. The capability's platform is derived from its primary architecture building block, and a stored `provided_by_platform` that disagrees is a warning too. `none yet` on a control is a warning and the stage still holds. A control with neither evidence nor `none yet` blocks R4 and R5. An architecture pattern is not asked for evidence.

## Reporting back

Give the stage for each capability asked about, per flow where it has flows, and quote the blocker for the next stage exactly as the tool printed it, because it names the artefact to create or fix. Say which create flow authors that artefact where one does (`/architecture capability`, `/architecture abb`, `/architecture sbb`, `/pattern`). Report any recorded stage marked `claimed` as a claim without evidence, not as the capability's stage. Report latent evidence as work that will count once the stages below it exist. Never state a stage the tool did not derive.

When the output feeds planning, pass `--json`. An epic's starting stage is the derived stage now, and the stage reached at the end of a period is the derived stage then. The seam is described in the AAW work seam standard; this skill's copy is [references/standards/aaw-work-seam.md](../standards/aaw-work-seam.md).

## Related flows

- `/architecture capability` authors the capability document, its flows and its demand.
- `/architecture abb` and `/architecture sbb` author the building blocks R2 and R4 need.
- `/pattern` authors the pattern that realises the capability, with `realises`, `flows` and its `cost-model` and `evidence` references.
- `quarter-planning` (Delivery Planning) plans stage movements and reads this skill's `--json` output.
