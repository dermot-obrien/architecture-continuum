# /architecture brief

Compiles a minimum context packet for implementing one solution building block: the block, the architecture building blocks it realises, and the patterns that govern it. A neighbouring solution building block is left out.

Read-only: it never edits a page. It prints the brief, or writes the file you name with `--out`.

Use it when a Builder agent is about to write code for one solution building block and should see that block's contracts without the rest of the repository. The roles, and when the Builder stops and returns the work, are in [Architect and Builder](../../playbooks/architect-and-builder.md).

## Before you start

It needs Python 3.11 or later. Like the stage flow, it resolves its own bindings and needs no other skill.

Run it after `/architecture stage` reports nothing blocking the capability's context, its architecture building blocks, or this block's ports.

| Binding | Holds | If unbound |
|---|---|---|
| `sbbDir` | Solution building blocks | The flow cannot run |
| `abbDir` | Architecture building blocks | Parent pages are named and not loaded |
| `patternDir` | Patterns | Governing patterns are named and not loaded |

`sbbDir` must be bound. Leave `abbDir` or `patternDir` unset when the workspace does not keep that kind. A binding that is set must exist.

## Run it

In your agent, ask for a builder brief for `SBB-001`, or type `/architecture brief SBB-001`. From a shell, in the workspace root:

```bash
python .agents/skills/architecture/bin/brief.py --doctor
python .agents/skills/architecture/bin/brief.py SBB-001
python .agents/skills/architecture/bin/brief.py SBB-001 --out .agents/tmp/SBB-001-brief.md
```

| Option | Effect |
|---|---|
| `SBB-NNN` | The solution building block, by the `id` in its front matter |
| `--workspace DIR` | The root source paths in the brief are relative to. Default: the working directory |
| `--bindings FILE` | The bindings file. Default: the nearest `.agents/skill-bindings.toml` above the workspace |
| `--out FILE` | Write the brief here instead of printing it |
| `--doctor` | Resolve the bindings, print `sbbDir`, `abbDir` and `patternDir`, and stop |
| `--help`, `-h` | Print usage |

Exit codes: 0 the brief was written, 1 the solution building block was not found, 2 the bindings did not resolve or `sbbDir` is not bound.

## What decides the packet

The page's `realises` selects the parent architecture building blocks. An entry that is an object is read from its `abb` field.

The page's `ports` are the contract. `execution.context_scope.ports` narrows that list. A port on the page and outside the list is named so the Builder can see it is out of scope, without its detail.

`composed_by` selects the patterns. `execution.context_scope.patterns` narrows that list. A pattern outside the list is named and not included.

`execution.context_scope.allowed_paths` is the write boundary. With none set, the brief tells the Builder to write the code and tests of this block and no architecture page.

The fields are optional and are specified in the [front matter standard](../../../standard/standard-frontmatter.md) (§2.10).
