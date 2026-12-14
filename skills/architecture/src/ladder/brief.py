# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""Compile a Builder brief for one solution building block.

Read-only. Nothing here edits an architecture page. The brief is printed, or written
to the path given with --out.

    python bin/brief.py SBB-001
    python bin/brief.py SBB-001 --out .agents/tmp/SBB-001-brief.md
    python bin/brief.py --doctor

Exit codes: 0 the brief was written, 1 the solution building block was not found,
2 the bindings did not resolve or sbbDir is not bound.
"""
from __future__ import annotations

import argparse
import os
import sys

from . import bindings as bindings_mod
from . import docs

READ_KEYS = ("sbbDir", "abbDir", "patternDir")


def _ids(value, key=None) -> list[str]:
    """Identifiers from a front matter list of scalars or objects."""
    out = []
    for item in docs.as_list(value):
        if isinstance(item, dict):
            raw = item.get(key) if key else None
            if raw is None:
                raw = item.get("id")
                if raw is None and key is None:
                    raw = item.get("abb")
            found = docs.text(raw)
        else:
            found = docs.text(item)
        if found and found not in out:
            out.append(found)
    return out


def _scope_list(scope, key):
    """The list context_scope sets, or None when the key is absent (derive it)."""
    if not isinstance(scope, dict) or key not in scope or scope.get(key) is None:
        return None
    found = _ids(scope.get(key))
    # An empty list means the page did not narrow the boundary, so derive it.
    return found or None


def find_id(root: str | None, ident: str):
    """The document under root whose front matter id is ident, or None."""
    if not root or not ident:
        return None
    for doc in docs.scan(root):
        if doc.id == ident:
            return doc
    return None


def _rel(path: str, root: str) -> str:
    try:
        rel = os.path.relpath(path, root)
    except ValueError:
        rel = path
    return rel.replace("\\", "/")


def _port_rows(meta: dict) -> list[tuple[str, str]]:
    rows = []
    ports = meta.get("ports")
    if not isinstance(ports, list):
        return rows
    for port in ports:
        if not isinstance(port, dict):
            continue
        pid = docs.text(port.get("id") or port.get("name"))
        bits = [docs.text(port.get(k)) for k in ("direction", "protocol", "contract")]
        detail = ", ".join(b for b in bits if b)
        rows.append((pid, detail))
    return rows


def render(paths: dict, sbb_id: str, workspace: str) -> tuple[str, list[str]]:
    """The brief and the warnings. Raises FileNotFoundError when the SBB is absent."""
    sbb_root = paths.get("sbbDir")
    if not sbb_root:
        raise bindings_mod.BindingError(
            "sbbDir is not bound, so no solution building block can be read. "
            "Bind it in [suite.architecture].")
    sbb = find_id(sbb_root, sbb_id)
    if sbb is None:
        raise FileNotFoundError(f"SBB '{sbb_id}' not found in {sbb_root}")

    meta = sbb.meta if isinstance(sbb.meta, dict) else {}
    execution = meta.get("execution") if isinstance(meta.get("execution"), dict) else {}
    scope = execution.get("context_scope") if isinstance(execution.get("context_scope"), dict) else {}
    warnings: list[str] = list(sbb.problems)

    abb_ids = [i for i in _ids(meta.get("realises"), "abb") if i.startswith("ABB-")]
    declared_patterns = _ids(meta.get("composed_by"))
    port_scope = _scope_list(scope, "ports")
    pattern_scope = _scope_list(scope, "patterns")
    allowed = _scope_list(scope, "allowed_paths")
    pattern_ids = declared_patterns if pattern_scope is None else pattern_scope

    lines = [
        f"# Builder implementation brief: `{sbb_id}`",
        "",
        "> Role boundary. You are the Builder. Implement only this solution building block, "
        "inside its declared ports and allowed paths. Do not change an architecture building "
        "block, a port contract, a pattern, or another solution building block. Stop and return "
        "the work to the Architect when a contract is not enough, a declared pattern cannot be "
        "followed, or the same contract test fails twice.",
        "",
    ]
    role = docs.text(execution.get("authoring_role"))
    tier = docs.text(execution.get("recommended_tier"))
    if role or tier:
        extra = []
        if role:
            extra.append(f"this page is authored by the {role}")
        if tier:
            extra.append(f"the suggested model tier for that role is {tier}")
        lines.append("Handoff. " + ", and ".join(extra) + ".")
        lines.append("")

    def source(doc) -> str:
        return f"Source: `{_rel(doc.path, workspace)}`"

    lines += [
        f"## 1. Solution building block (`{sbb_id}`)",
        "",
        source(sbb),
        "",
        (sbb.body or "").strip() or "_This page has no body._",
        "",
        "## 2. Parent architecture building blocks",
        "",
    ]
    if not abb_ids:
        lines.append("This solution building block names no architecture building block in `realises`.")
        lines.append("")
    elif not paths.get("abbDir"):
        warnings.append("abbDir is not bound, so parent architecture building blocks were not loaded")
        lines.append("`abbDir` is not bound. The parents named here were not loaded: " + ", ".join(f"`{i}`" for i in abb_ids) + ".")
        lines.append("")
    else:
        for abb_id in abb_ids:
            abb = find_id(paths["abbDir"], abb_id)
            lines.append(f"### `{abb_id}`")
            lines.append("")
            if abb is None:
                warnings.append(f"ABB '{abb_id}' not found in {paths['abbDir']}")
                lines.append(f"`{abb_id}` was not found in `abbDir`.")
            else:
                warnings.extend(abb.problems)
                lines += [source(abb), "", (abb.body or "").strip() or "_This page has no body._"]
            lines.append("")

    lines += ["## 3. Boundary ports", ""]
    rows = _port_rows(meta)
    if not rows:
        lines.append("No ports are declared in this solution building block's front matter.")
        lines.append("")
    else:
        in_scope = rows if port_scope is None else [r for r in rows if r[0] in port_scope]
        outside = [] if port_scope is None else [r[0] or "(unnamed)" for r in rows if r[0] not in port_scope]
        unknown = [] if port_scope is None else [p for p in port_scope if p not in {r[0] for r in rows}]
        if not in_scope:
            lines.append("No declared port is inside `execution.context_scope.ports`.")
        for pid, detail in in_scope:
            label = f"`{pid}`" if pid else "(unnamed)"
            lines.append(f"- {label}" + (f". {detail}." if detail else "."))
        if outside:
            lines.append("")
            lines.append("Declared on the page and outside this brief: " + ", ".join(f"`{p}`" for p in outside) + ".")
        for pid in unknown:
            warnings.append(f"context_scope.ports names '{pid}', which is not a port on {sbb_id}")
            lines.append("")
            lines.append(f"`execution.context_scope.ports` names `{pid}`, which is not a port on this page, so it was not loaded.")
        lines.append("")

    if pattern_ids or (pattern_scope is not None and declared_patterns):
        lines += ["## 4. Governing patterns", ""]
        if not paths.get("patternDir"):
            warnings.append("patternDir is not bound, so governing patterns were not loaded")
            lines.append("`patternDir` is not bound. The patterns named here were not loaded: " + ", ".join(f"`{i}`" for i in pattern_ids) + ".")
            lines.append("")
        else:
            for pat_id in pattern_ids:
                if pattern_scope is not None and pat_id not in declared_patterns:
                    warnings.append(f"context_scope.patterns names '{pat_id}', which {sbb_id} does not list in composed_by")
                    lines.append(f"`{pat_id}` is named in `execution.context_scope.patterns` and not in `composed_by`, so it was not loaded.")
                    lines.append("")
                    continue
                pat = find_id(paths["patternDir"], pat_id)
                lines.append(f"### `{pat_id}`")
                lines.append("")
                if pat is None:
                    warnings.append(f"pattern '{pat_id}' not found in {paths['patternDir']}")
                    lines.append(f"`{pat_id}` was not found in `patternDir`.")
                else:
                    warnings.extend(pat.problems)
                    lines += [source(pat), "", (pat.body or "").strip() or "_This page has no body._"]
                lines.append("")
        skipped = [i for i in declared_patterns if pattern_scope is not None and i not in pattern_scope]
        if skipped:
            lines.append("Named in `composed_by` and outside this brief: " + ", ".join(f"`{i}`" for i in skipped) + ".")
            lines.append("")

    lines += ["## Write boundary", ""]
    if allowed:
        lines.append("Write only these paths:")
        lines.append("")
        for path in allowed:
            lines.append(f"- `{path}`")
        lines.append("")
    else:
        lines.append("The page sets no `allowed_paths`. Write the code and tests of this solution building block, and no architecture page.")
        lines.append("")
    lines += [
        "## Escalation",
        "",
        "Stop and return to `/architecture abb` or `/architecture sbb` when a port identifier, schema or event payload must change, when a technology constraint makes a pattern in this brief unworkable, or when the same contract test has failed twice.",
        "",
    ]
    return "\n".join(lines).rstrip() + "\n", warnings


def _args(argv):
    parser = argparse.ArgumentParser(prog="brief", description=__doc__.split("\n")[0])
    parser.add_argument("sbb_id", nargs="?", help="the solution building block to brief, by its id")
    parser.add_argument("--workspace", default=".", help="workspace root, for source paths in the brief (default: .)")
    parser.add_argument("--bindings", help="path to skill-bindings.toml (default: nearest "
                        ".agents/skill-bindings.toml above the workspace)")
    parser.add_argument("--out", help="write the brief to this file instead of stdout")
    parser.add_argument("--doctor", action="store_true", help="resolve the bindings, print them, and stop")
    return parser.parse_args(argv)


def _load(bindings_path, workspace):
    start = workspace if os.path.isdir(workspace) else os.path.dirname(workspace) or "."
    return bindings_mod.load(bindings_path, start=None if bindings_path else os.path.abspath(start))


def main(argv=None) -> int:
    args = _args(sys.argv[1:] if argv is None else argv)
    workspace = os.path.abspath(args.workspace)
    try:
        bound = _load(args.bindings, workspace)
    except bindings_mod.BindingError as ex:
        print(f"error: {ex}", file=sys.stderr)
        return 2
    for warning in bound.warnings:
        print(f"warning: {warning}", file=sys.stderr)

    if args.doctor:
        print(f"bindings  {bound.path}")
        for key in READ_KEYS:
            if key in bound.paths:
                print(f"{key:<12} {bound.paths[key]}")
            else:
                print(f"{key:<12} (not bound)")
        return 0 if "sbbDir" in bound.paths else 2

    if not args.sbb_id:
        print("error: name the solution building block to brief", file=sys.stderr)
        return 2
    try:
        output, warnings = render(bound.paths, args.sbb_id, workspace)
    except bindings_mod.BindingError as ex:
        print(f"error: {ex}", file=sys.stderr)
        return 2
    except FileNotFoundError as ex:
        print(f"error: {ex}", file=sys.stderr)
        return 1
    for warning in warnings:
        print(f"warning: {warning}", file=sys.stderr)
    if args.out:
        out_path = args.out if os.path.isabs(args.out) else os.path.join(workspace, args.out)
        os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
        with open(out_path, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(output)
        print(f"Wrote Builder brief to {out_path}")
    else:
        sys.stdout.write(output)
    return 0
