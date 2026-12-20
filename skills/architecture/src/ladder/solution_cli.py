# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""dependencies: what a solution architecture depends on below it, read from the catalogue.

    python bin/dependencies.py                 every solution architecture
    python bin/dependencies.py SA-101          one solution architecture
    python bin/dependencies.py SA-101 --json   the same, for tools

Exit codes: 0 done, 1 a named solution architecture was not found, 2 the bindings did not resolve.
"""
from __future__ import annotations

import argparse
import json
import sys

from . import __version__
from . import bindings as bindings_mod
from .derive import Workspace
from .solution import Catalogue, derive_solution, solutions


def _args(argv):
    p = argparse.ArgumentParser(prog="dependencies", description=__doc__.split("\n")[0])
    p.add_argument("solutions", nargs="*", metavar="SA-NNN",
                   help="only these solution architectures (default: every one)")
    p.add_argument("--bindings", help="path to skill-bindings.toml (default: nearest "
                   ".agents/skill-bindings.toml above the working directory)")
    p.add_argument("--json", action="store_true", help="machine-readable output")
    p.add_argument("--version", action="version", version=f"architecture dependencies {__version__}")
    return p.parse_args(argv)


def main(argv=None) -> int:
    a = _args(sys.argv[1:] if argv is None else argv)
    try:
        b = bindings_mod.load(a.bindings)
    except bindings_mod.BindingError as ex:
        if a.json:
            print(json.dumps({"result": "error", "errors": str(ex).split("\n")}, indent=2))
        else:
            print("  ! bindings did not resolve:", file=sys.stderr)
            for line in str(ex).split("\n"):
                print(f"    {line}", file=sys.stderr)
        return 2
    ws = Workspace(b.paths, b.local_pattern, b.capability_id_pattern,
                   b.decision_id_pattern)
    cat = Catalogue(ws)
    wanted = a.solutions or solutions(cat)
    out = [derive_solution(ws, sa, cat) for sa in wanted]
    if a.json:
        print(json.dumps({"result": "ok", "solutions": out}, indent=2))
    else:
        print(render(out))
    return 1 if any(not s["found"] for s in out) else 0


def _owner(row: dict) -> str:
    bits = [x for x in (row.get("platform"), row.get("band")) if x]
    return ", ".join(bits) or "no platform"


def render(items: list) -> str:
    lines = []
    if not items:
        return "(no solution architectures under patternDir)"
    for s in items:
        if not s["found"]:
            lines.append(f"{s['id']}: not found")
            continue
        title = s.get("title") or ""
        lines.append(title if title.startswith(s["id"]) else f"{s['id']} {title}".rstrip())
        lines.append(f"  realises {', '.join(s['reference_architectures']) or 'nothing'}"
                     + (f"; serves {', '.join(s['serves'])}" if s["serves"] else ""))
        rows = [("Position", "Block", "Owned by", "Available from")]
        for r in s["own"]:
            rows.append(("solution", r["block"], _owner(r), ", ".join(r["delivers"]) or "none yet"))
        for d in sorted(s["dependencies"], key=lambda d: (d.get("rank") if d.get("rank") is not None else -1), reverse=True):
            block = d["block"] + (f" ({', '.join(d['sbbs'])})" if d["sbbs"] else " (no SBB)")
            rows.append(("depends on", block, _owner(d), ", ".join(d["delivers"]) or "none yet"))
        for o in s["outside"]:
            rows.append(("outside", f"{o['block']} {o['point']}" + (f" {o['name']}" if o["name"] else ""),
                         "outside the catalogue", "no increment"))
        widths = [max(len(r[i]) for r in rows) for i in range(3)]
        for n, r in enumerate(rows):
            lines.append("  " + "  ".join(r[i].ljust(widths[i]) for i in range(3)) + "  " + r[3])
            if n == 0:
                lines.append("  " + "  ".join("-" * w for w in widths) + "  " + "-" * 14)
        for p in s["platform_dependencies"]:
            through = f" through {', '.join(p['through'])}" if p["through"] else ""
            lines.append(f"  platform  {p['consumer']} consumes {p['provider']}{through}")
        for w in s["warnings"]:
            lines.append(f"  warn  {w}")
        lines.append("")
    return "\n".join(lines).rstrip()


if __name__ == "__main__":  # pragma: no cover
    sys.exit(main())
