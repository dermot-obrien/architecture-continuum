# Brief

`/architecture brief <sbb-id>` compiles a minimum context packet for a Builder that is about to implement one solution building block. It reads the block, the architecture building blocks it realises, and the patterns that govern it. A neighbouring solution building block is left out.

It never edits a page. It prints the brief, or writes it to the file named by `--out`. Changing an integration point, an architecture building block or a pattern is still `/architecture abb`, `/architecture sbb` or `/pattern`. The roles, and when the Builder stops, are in [Architect and Builder](../architect-and-builder.md).

## Step 0, before anything else

Resolve the bindings and use only the paths printed:

```bash
python <skills>/architecture/bin/brief.py --doctor
```

`<skills>` is the directory this skill is installed in. It exits 2 when a bound path does not exist, a key is unknown, or `sbbDir` is not bound. Do not proceed on an error, and do not guess a path: a brief compiled from the wrong directory is the wrong contract.

| Binding | Holds | If unbound |
|---|---|---|
| `sbbDir` | Solution building blocks (`SBB-NNN`) | The flow cannot run |
| `abbDir` | Architecture building blocks (`ABB-NNN`) | Parent pages are named and not loaded |
| `patternDir` | Patterns | Governing patterns are named and not loaded |

The contract is in the skill's `inputs.toml`. The repository answers it in `[suite.architecture]` of its `.agents/skill-bindings.toml`, and paths resolve against that file's directory. Every directory is searched recursively for Markdown with front matter. The block is found by the `id` in that front matter.

`check.mjs --json --flow brief` checks the same contract. `sbbDir` is required. `abbDir` and `patternDir` are not.

## Compile

```bash
python <skills>/architecture/bin/brief.py SBB-001
python <skills>/architecture/bin/brief.py SBB-001 --out .agents/tmp/SBB-001-brief.md
```

Run it from the workspace root after `/architecture stage` reports nothing blocking the capability's context, its architecture building blocks, or this block's integration points. Give the printed brief to the Builder as its context. Do not add the rest of the repository.

The packet has six parts.

1. The role boundary. The Builder implements this block only, and stops when a contract, a pattern or a repeated test failure needs an Architect.
2. The solution building block's page.
3. Each architecture building block named in `realises`. A `realises` entry that is an object is read from its `abb` field. Anything that is not an `ABB-NNN` identifier is skipped.
4. The integration points in the block's front matter. `execution.context_scope.ports` narrows that list to those identifiers. An integration point on the page and outside the list is named, without its detail. An identifier in the list that is not an integration point on the page is a warning.
5. The patterns in `composed_by`, unless `execution.context_scope.patterns` sets a narrower list. A pattern in `composed_by` and outside that list is named and not loaded. A pattern in the list that the block does not name in `composed_by` is a warning and is not loaded: the scope narrows the packet, and it does not add a page. An empty `ports` or `patterns` list does not narrow anything.
6. The write boundary. `execution.context_scope.allowed_paths` when the page sets it. Otherwise the code and tests of this block, and no architecture page.

`execution.authoring_role` and `execution.recommended_tier`, when the page sets them, are quoted in the brief. They do not change what is loaded. The fields are in the front matter standard, section 2.10; this skill's copy is [references/standards/standard-frontmatter.md](../standards/standard-frontmatter.md).

## Reporting back

Give the Builder the brief the tool printed, including every warning, because a warning names an artefact that was declared and not loaded. Do not fill a gap by reading a file the brief did not include. When the Builder stops under the escalation rules, send it back to the flow that authors the page (`/architecture abb`, `/architecture sbb`, `/pattern`) rather than letting it edit that page.

Exit codes: 0 the brief was written, 1 the solution building block was not found, 2 the bindings did not resolve, `sbbDir` is not bound, or no identifier was given.

## Related flows

- `/architecture stage` says whether the capability is far enough along to implement.
- `/architecture sbb` authors the solution building block the brief reads, including its integration points and `realises`.
- `/architecture abb` authors a parent the brief includes.
- `/pattern` authors a pattern the brief includes when `composed_by` names it.
