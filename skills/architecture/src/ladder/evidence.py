# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""evidence: write a release's evidence record from the pages it releases.

    python bin/evidence.py --release 1.4.0 SA-101.md SBB-004.md
    python bin/evidence.py --release 1.4.0 --evidence C-055=TEST-12 SBB-004.md
    python bin/evidence.py --release 1.4.0 --evidence-file found.json --out evidence.yaml SBB-004.md

The record has the shape of the Release Evidence Standard: the release, then one entry per
catalogued control (C-NNN) with its evidence or `none yet`. The controls come from the
Controls and Guardrails tables of the pages named. Evidence the pipeline passes wins over
the page's Evidence cell. A control the pages do not name is never added.

Exit codes: 0 written, 1 an error (a page not read, evidence for a control no page names,
a control the register lacks), 3 a gap remains and --require-evidence was given.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys

from . import __version__
from . import docs

CATALOGUED = re.compile(r"^C-\d{3}$")
NONE_YET = "none yet"


def page_controls(path: str):
    """(page id, [(control id, evidence or None)], has Evidence column, problem or None)."""
    d = docs.read(path)
    if d is None:
        try:
            with open(path, encoding="utf-8") as fh:
                d = docs.Doc(path, {}, fh.read())
        except (OSError, UnicodeDecodeError) as ex:
            return path, [], False, f"could not read {path}: {ex}"
    content = docs.section_text(d.body, r"^controls and guardrails$")
    if content is None:
        return d.id or path, [], False, None
    rows, has_ev = [], False
    for table in docs.tables(content):
        for row in table:
            keys = {k.lower(): k for k in row}
            cid = (row.get(keys.get("control", ""), "") or "").strip()
            if not cid:
                continue
            if "evidence" in keys:
                has_ev = True
                rows.append((cid, (row.get(keys["evidence"], "") or "").strip()))
            else:
                rows.append((cid, None))
    return d.id or path, rows, has_ev, None


def register_ids(path: str) -> set:
    with open(path, encoding="utf-8", newline="") as fh:
        return {r["id"].strip() for r in csv.DictReader(fh) if r.get("id")}


def build(release: str, pages: list, supplied: dict, register: set | None = None) -> dict:
    """The record and what was found on the way: notes, errors and gaps."""
    notes, errors = [], []
    order, evidence, where = [], {}, {}
    for path in pages:
        pid, rows, has_ev, problem = page_controls(path)
        if problem:
            errors.append(problem)
            continue
        if not rows:
            notes.append(f"{pid}: no Controls and Guardrails table, nothing to cite")
            continue
        if not has_ev:
            notes.append(f"{pid}: designs its controls and has no Evidence column, so it adds no entry")
            continue
        for cid, ev in rows:
            if not CATALOGUED.match(cid):
                notes.append(f"{pid}: {cid} is not catalogued as C-NNN, so the record cannot cite it")
                continue
            if cid not in evidence:
                order.append(cid)
                evidence[cid] = []
                where[cid] = []
            where[cid].append(pid)
            if ev and ev.lower() != NONE_YET and ev not in evidence[cid]:
                evidence[cid].append(ev)
    for cid in supplied:
        if cid not in evidence:
            errors.append(f"evidence was given for {cid}, which no page released here names; the record does not invent a control")
    if register is not None:
        for cid in order:
            if cid not in register:
                errors.append(f"{cid} is not in the register")
    entries, gaps = [], []
    for cid in order:
        ev = supplied.get(cid) or ", ".join(evidence[cid]) or NONE_YET
        if ev == NONE_YET:
            gaps.append(cid)
        entries.append({"control": cid, "evidence": ev})
    return {"record": {"release": release, "controls": entries},
            "pages": {c: where[c] for c in order}, "notes": notes, "errors": errors, "gaps": gaps}


def _q(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def to_yaml(record: dict) -> str:
    out = [f"release: {_q(record['release'])}"]
    if not record["controls"]:
        out.append("controls: []")
        return "\n".join(out) + "\n"
    out.append("controls:")
    for e in record["controls"]:
        ev = e["evidence"]
        out.append(f"  - control: {e['control']}")
        out.append(f"    evidence: {NONE_YET if ev == NONE_YET else _q(ev)}")
    return "\n".join(out) + "\n"


def _pair(s: str):
    if "=" not in s:
        raise argparse.ArgumentTypeError(f"{s!r} is not C-NNN=evidence")
    cid, ev = (x.strip() for x in s.split("=", 1))
    if not CATALOGUED.match(cid) or not ev:
        raise argparse.ArgumentTypeError(f"{s!r} is not C-NNN=evidence")
    return cid, ev


def _args(argv):
    p = argparse.ArgumentParser(prog="evidence", description=__doc__.split("\n")[0])
    p.add_argument("pages", nargs="+", metavar="PAGE", help="the pages the release releases: SBB, RA or SA documents")
    p.add_argument("--release", required=True, help="the release this record belongs to")
    p.add_argument("--evidence", action="append", type=_pair, default=[], metavar="C-NNN=ID",
                   help="evidence the pipeline found for one control; repeat for more")
    p.add_argument("--evidence-file", help="a JSON object of control id to evidence id, as a pipeline writes it")
    p.add_argument("--register", help="the controls.csv of a risk and control register; every control must be in it")
    p.add_argument("--out", help="write the record here instead of standard output")
    p.add_argument("--json", action="store_true", help="print the record and what was found as JSON")
    p.add_argument("--require-evidence", action="store_true",
                   help="exit 3 when a control is left at none yet; the standard accepts a named gap, a pipeline may not")
    p.add_argument("--version", action="version", version=f"architecture evidence {__version__}")
    return p.parse_args(argv)


def main(argv=None) -> int:
    a = _args(sys.argv[1:] if argv is None else argv)
    supplied = {}
    if a.evidence_file:
        try:
            with open(a.evidence_file, encoding="utf-8") as fh:
                data = json.load(fh)
        except (OSError, ValueError) as ex:
            print(f"  ! could not read {a.evidence_file}: {ex}", file=sys.stderr)
            return 1
        if not isinstance(data, dict):
            print(f"  ! {a.evidence_file} is not an object of control id to evidence id", file=sys.stderr)
            return 1
        for cid, ev in data.items():
            if not CATALOGUED.match(str(cid)) or not str(ev).strip():
                print(f"  ! {a.evidence_file}: {cid!r} is not C-NNN with evidence", file=sys.stderr)
                return 1
            supplied[str(cid)] = str(ev).strip()
    supplied.update(dict(a.evidence))
    register = None
    if a.register:
        try:
            register = register_ids(a.register)
        except OSError as ex:
            print(f"  ! could not read {a.register}: {ex}", file=sys.stderr)
            return 1
    res = build(a.release, a.pages, supplied, register)
    if a.json:
        print(json.dumps(res, indent=2))
    else:
        for n in res["notes"]:
            print(f"  - {n}", file=sys.stderr)
        for e in res["errors"]:
            print(f"  ! {e}", file=sys.stderr)
    if res["errors"]:
        return 1
    text = to_yaml(res["record"])
    if a.out:
        with open(a.out, "w", encoding="utf-8") as fh:
            fh.write(text)
    elif not a.json:
        sys.stdout.write(text)
    n = len(res["record"]["controls"])
    if not a.json:
        print(f"  {n} control(s), {len(res['gaps'])} named gap(s)", file=sys.stderr)
    if a.require_evidence and res["gaps"]:
        if not a.json:
            print(f"  ! no evidence yet for {', '.join(res['gaps'])}", file=sys.stderr)
        return 3
    return 0
