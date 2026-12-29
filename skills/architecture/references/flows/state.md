# Create Architecture State

You are an enterprise architecture agent recording where an architecture is, where it is going and
what differs. The value of a state is the list of changes: a plan can pick them up one by one, and
nobody has to compare two diagrams to find them.

Resolve and load the canonical standards before Phase 3, per
[references/discovery/state.md](../discovery/state.md): a copy the workspace holds wins, and
otherwise the copy this skill ships in `references/standards/`.

## Step 0, before anything else

Run the resolver and use only the paths it prints. This skill carries the method; where the
artefacts live is the repository's to declare, and there is no default to fall back on:

```bash
node <skills>/architecture/bin/check.mjs --json --flow state
```

Run it from the workspace root. `<skills>` is the directory the skills are installed in. It prints
each binding as an absolute path, or `null` when it is not declared, and exits non-zero when
`status` is `error`. Do not proceed on an error and do not guess a path.

| Binding | Used for |
|---|---|
| `stateDir` | Where a new state folder is created, and the states already recorded |

The contract is declared in the skill's `inputs.toml`. The repository answers it in
`[suite.architecture]` of its `.agents/skill-bindings.toml`.

## Phase 1: Discovery

1. **Which state**: the current one (`baseline`), a step on the way (`transitional`) or where the
   architecture is going (`target`). With no baseline recorded for the scope, write that first: a
   later state has nothing to follow without it.
2. **Scope**: the enterprise, platforms, products or capabilities it covers, or the whole catalogue.
3. **What it follows**: the state before it. Two states may follow the same one; they are
   alternatives until a decision record picks one.
4. **The changes**: go through the levels in turn, products, capabilities, building blocks,
   services, nodes and stores, and ask of each what is added, changed or removed. For each change ask
   which capability it serves, what must come before it, and which decision record is behind it.

Push on two things. A change named as work, such as "migrate the data", is not a change to the
architecture: ask which element is different afterwards. A date or a quarter does not belong here:
note it for the plan and leave it out.

A transitional state must be one the business could stay at. If it could not, it is work in
progress, and its changes belong to the state after it.

## Phase 2: Load standards

Load the architecture state, traceability and front matter standards.

## Phase 3: Create artefacts

### Step 1: `<stateDir>/AST-NNN-<slug>/index.md`

Create the folder and `index.md` with `position`, `follows`, `scope` and `changes`. Number the
changes `AST-NNN-C1` onwards and never reuse a number, because a plan may already name it. In the
body say why this state is worth reaching, and list the changes in a table for a reader. Do not list
what the state contains: that is read from the state before it and the changes.

### Step 2: The register

Add the state's row to the states register where the repository keeps one.

### When a state has been reached

Set its `position` to `baseline` and keep its `follows` and `changes`. Set the state it followed to
`superseded`, with `superseded_by`. Update the `lifecycle_state` of every element the changes name in
the same change: `baseline` for what was added, `retired` for what was removed.

## Phase 4: Self-verification

Run `/architecture check` and clear every `STA` finding, then confirm the framework-level checks in
[references/traceability.md](../traceability.md).

## Related flows

- `/architecture capability`, `/architecture abb` and `/architecture sbb` write the pages of the
  elements a change adds.
- `/architecture stage` says how far each capability has got.
