---
document_type: standards
title: "Code Profiles Standard"
classification: internal
version: 0.1.0
status: draft
created: 2026-12-12
last_modified: 2026-12-12
owner: "Architecture Team"
triggers:
  - "Naming the code of an SBB's parts in its Parts table"
  - "Resolving or checking a code reference such as py:package.module:Symbol"
  - "Writing contract tests or boundary rules for ports and adapters code"
  - "Adding a programming language to the code references the catalogue accepts"
---

# Code Profiles Standard

> Related: [Building Block Document Standard, section 7](./standard-building-block-document.md#7-parts-in-code), which says what a part in code declares; this standard says how each language writes and checks it.

A code profile is everything the catalogue needs to know about one language to link a part to its code: the scheme of its references, how a reference resolves, what an interface, an adapter and a composition look like, how a contract suite is shared and how the direction of dependencies is enforced. The building block standard is written once, without a language. A language joins the catalogue as a profile here, and nothing else changes.

## 1. What a profile defines

| Field | Meaning |
|---|---|
| Scheme | The prefix of a code reference, `py` or `java` |
| Symbol | The form of the text after the scheme, in the language's own notation |
| Default root | Where references resolve when the SBB's `code.root` is not given |
| Resolution | How a checker finds the symbol without running or building the code |
| Build unit | What the SBB's code ships as |
| Interface | How an `interface` part is written |
| Implements | What it means for an adapter's symbol to implement an interface's |
| Composition | How the `composition` part is the program's entry point |
| Contract suite | How one suite, written against an interface, is run against every adapter |
| Boundary rules | The tool that enforces section 7.3 rule 3, and what is generated for it |

Resolution never runs, imports or compiles the code. A reference is checked by reading source files, so the check is safe on any repository and fast enough for every pull request.

## 2. Python

| Field | Python |
|---|---|
| Scheme | `py` |
| Symbol | A dotted module path, optionally followed by a colon and a dotted object path inside it: `agent_dispatch.worker.ports.lease:LeaseProvider`, `agent_dispatch.worker.domain` |
| Default root | `src`, then the repository root |
| Resolution | The module is `<root>/<a>/<b>/<c>.py` or `<root>/<a>/<b>/<c>/__init__.py`. The object is a top-level `class`, `def` or assignment in that file, found by parsing it (`ast`), or a name it imports from another module that itself resolves |
| Build unit | One distribution package per SBB, or one top-level package per SBB in a shared distribution |
| Interface | A class deriving from `abc.ABC` with abstract methods, or a `typing.Protocol` |
| Implements | The adapter class names the interface among its bases. A `Protocol` may be satisfied structurally; then the adapter's module carries a type check (`_: LeaseProvider = GitLeaseProvider(...)`) or the contract suite is the evidence |
| Composition | A function named by a `[project.scripts]` entry in `pyproject.toml`, conventionally `main` in a `main.py` or `__main__.py` |
| Contract suite | A pytest class or module written against the interface, with a fixture that builds the implementation; each adapter's test parametrises that fixture with its own factory |
| Boundary rules | import-linter: a `layers` contract (composition, then adapters, then domain, then interfaces) and an `independence` contract between adapters, generated into `.importlinter` or `[tool.importlinter]` |

## 3. Java

| Field | Java |
|---|---|
| Scheme | `java` |
| Symbol | A fully qualified type or package: `dispatch.worker.ports.LeaseProvider`, `dispatch.worker.domain` |
| Default root | `src/main/java`, with tests under `src/test/java` |
| Resolution | A type is `<root>/<package as path>/<Type>.java` declaring `package <package>;` and a top-level type of that name. A package is a directory under the root holding at least one such file. Nested types are written `Outer.Inner` and found inside the outer type's file |
| Build unit | One Gradle or Maven module per SBB, building one jar or image |
| Interface | A Java `interface`, or an `abstract class` where it carries shared behaviour |
| Implements | The adapter type names the interface in its `implements` clause, or extends the abstract class |
| Composition | A class with `public static void main(String[])` named as the jar's `Main-Class`, or the application class of a framework that is wired there and nowhere else |
| Contract suite | An abstract JUnit 5 class written against the interface with an abstract factory method; each adapter's test class extends it and supplies its implementation |
| Boundary rules | ArchUnit: an `onionArchitecture()` or `layeredArchitecture()` rule (domain, application, adapters) and a no-dependency rule between adapter packages, generated as one test class |

## 4. Adding a profile

A new language is a new section here with every field of section 1 filled, an example reference that resolves in a public repository, and the boundary tool's generated output shown. The scheme is short, lower case and unique. Until a checker supports the scheme, an SBB that uses it may claim conformance level 1 only on a reviewer's word, and says so in its Revisions.

## AI Agent Self-Verification Checklist

1. [ ] **Scheme.** Does every Code and Tests reference in the SBB use the scheme of the profile named by `code.language`?
2. [ ] **Resolution.** Was each reference found by reading the source, as the profile's Resolution says, and never by guessing a path?
3. [ ] **Implements.** Does each adapter's symbol implement its interface in the profile's sense?
4. [ ] **Composition.** Is the composition part the entry point the profile describes, and the one the Service names?
5. [ ] **Generated rules.** Are boundary rules generated from the Parts and Internal Connections tables rather than written by hand?
