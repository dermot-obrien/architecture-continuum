# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""What a solution architecture depends on below it, derived as dependencies.

A solution architecture stores no list of what it depends on. Every link is already in the
catalogue, so the dependencies are read, not stored:

- `realises_ras` names the reference architectures it instantiates, and each one's `composes`
  names its solution building blocks (and any reference architectures it reuses).
- Each solution building block `realises` architecture building blocks, and each of those
  `requires` other architecture building blocks, followed to the end of the chain.
- A block's `part_of` gives its context, the context's `part_of` its platform, and the
  platform's `band` its band, whose `order` ranks it. A platform that names no band is read
  from the deprecated landscape layer (`layer: LY-n`).
- Which platform consumes which is read from the context map: a context that is downstream of,
  or a customer of, another depends on it. A deprecated landscape's `dependencies` are read too.
- A needed integration point is inside when a connection in one of the reference architectures
  satisfies it, or when its row names a block the solution has; otherwise it is outside.
- `delivers` on a block names the capability increments that make it available.

The rules are those of the Front Matter Standard, section 6.17 (standards/standard-frontmatter.md).
"""
from __future__ import annotations

import re

from . import docs
from .docs import as_list, text
from .derive import (ANY_ID_RE, Workspace, _context_of, _platform_of_context, context_map_platform_edges,
                     platform_rank)

SA_RE = re.compile(r"^SA-\d{3}$")
RA_RE = re.compile(r"^RA-\d{3}$")
BLOCK_RE = re.compile(r"\b(?:ABB-\d{3}|SBB-\d{3}(?:\.\d+){0,2})\b")


class Catalogue:
    """The patterns, by identifier, and any deprecated landscapes, read beside a Workspace."""

    def __init__(self, ws: Workspace):
        self.ws = ws
        self.patterns = {}
        root = ws.paths.get("patternDir")
        for d in (docs.scan(root) if root else []):
            if d.problems or text(d.get("kind")) != "pattern":
                continue
            ident = d.id
            if not ident:
                for candidate in (text(d.get("title")), text(d.get("sidebar_label"))):
                    m = ANY_ID_RE.match(candidate or "")
                    if m:
                        ident = m.group(0)
                        break
            if ident and ident not in self.patterns:
                self.patterns[ident] = d
        self.landscapes = {}
        root = ws.paths.get("platformDir")
        for d in (docs.scan(root) if root else []):
            if not d.problems and text(d.get("kind")) == "landscape" and d.id:
                self.landscapes[d.id] = d

    def block(self, ident: str):
        if ident.startswith("ABB-"):
            return self.ws.abbs.get(ident)
        if ident.startswith("SBB-"):
            return self.ws.sbbs.get(ident) or self.ws.sbbs.get(ident.split(".")[0])
        return None

    def platform_edges(self) -> list:
        """(consumer, provider, through) from the context map, then any deprecated landscape."""
        out = context_map_platform_edges(self.ws)
        for ls in self.landscapes.values():
            for dep in as_list(ls.get("dependencies")):
                if isinstance(dep, dict) and text(dep.get("consumer")) and text(dep.get("provider")):
                    out.append((text(dep.get("consumer")), text(dep.get("provider")),
                                [text(x) for x in as_list(dep.get("through")) if text(x)]))
        return out


def _ids(value, rx) -> list:
    return [text(x) for x in as_list(value) if rx.fullmatch(text(x))]


def _requires(doc) -> list:
    """(abb, cardinality, rationale) from an ABB's requires, written as objects or bare ids."""
    out = []
    for r in as_list(doc.get("requires") if doc else None):
        if isinstance(r, dict) and text(r.get("abb")):
            out.append((text(r.get("abb")), text(r.get("cardinality")) or "1", text(r.get("rationale"))))
        elif text(r).startswith("ABB-"):
            out.append((text(r), "1", ""))
    return out


def _points(doc) -> list:
    """Rows of a block's Integration Points table: (id, name, direction, row)."""
    content = docs.section_text(doc.body, r"^integration points$") if doc else None
    out = []
    for rows in docs.tables(content or ""):
        for row in rows:
            keys = {k.lower(): k for k in row}
            pid = (row.get(keys.get("integration point", ""), "") or "").strip()
            if not re.fullmatch(r"P\d{2}", pid):
                continue
            out.append((pid, (row.get(keys.get("name", ""), "") or "").strip(),
                        (row.get(keys.get("direction", ""), "") or "").strip().lower(), row))
    return out


def _connections(doc) -> list:
    """(consumer block, consumer point, provider block) from a pattern's Connections table."""
    content = docs.section_text(doc.body, r"^connections$")
    out = []
    for rows in docs.tables(content or ""):
        for row in rows:
            keys = {k.lower(): k for k in row}
            cons = BLOCK_RE.search(row.get(keys.get("consumer", ""), "") or "")
            prov = BLOCK_RE.search(row.get(keys.get("provider", ""), "") or "")
            point = (row.get(keys.get("consumer integration point", ""), "") or "").strip()
            if cons:
                out.append((cons.group(0), point, prov.group(0) if prov else ""))
    return out


def _place(cat: Catalogue, ident: str) -> dict:
    ctx = _context_of(cat.ws, ident)
    plat = _platform_of_context(cat.ws, ctx)
    rank, label = platform_rank(cat.ws, plat)
    return {"context": ctx or None, "platform": plat or None,
            "band": label or None, "rank": rank}


def _delivers(cat: Catalogue, idents: list) -> list:
    out = []
    for i in idents:
        for ci in as_list((cat.block(i) or {}).get("delivers") if cat.block(i) else None):
            ci = text(ci)
            if ci and ci not in out:
                out.append(ci)
    return out


def _rank(place: dict):
    return place.get("rank")


def derive_solution(ws: Workspace, sa: str, cat: Catalogue | None = None) -> dict:
    """The solution architecture's own blocks, and what it depends on below them."""
    cat = cat or Catalogue(ws)
    doc = cat.patterns.get(sa)
    warnings = []
    if doc is None:
        return {"id": sa, "found": False, "warnings": [f"no pattern document for {sa}"]}
    if text(doc.get("pattern_type")) != "solution-architecture":
        warnings.append(f"{sa} has pattern_type {text(doc.get('pattern_type')) or 'none'}, "
                        "not solution-architecture")

    # The reference architectures, and the reference architectures they reuse.
    ras, queue = [], _ids(doc.get("realises_ras"), RA_RE) or _ids(doc.get("composes"), RA_RE)
    if not queue:
        warnings.append(f"{sa} names no reference architecture in realises_ras")
    while queue:
        ra = queue.pop(0)
        if ra in ras:
            continue
        ras.append(ra)
        rdoc = cat.patterns.get(ra)
        if rdoc is None:
            warnings.append(f"{sa} realises {ra}, which has no pattern document")
            continue
        queue.extend(x for x in _ids(rdoc.get("composes"), RA_RE) if x not in ras)

    # The solution's own blocks: the solution building blocks its reference architectures compose.
    own, connections = [], []
    for ra in ras:
        rdoc = cat.patterns.get(ra)
        if rdoc is None:
            continue
        connections.extend(_connections(rdoc))
        for x in as_list(rdoc.get("composes")):
            x = text(x)
            if x.startswith("SBB-") and x not in own:
                own.append(x)
    realised = []
    for s in own:
        if cat.block(s) is None:
            warnings.append(f"{s} is composed by a reference architecture but has no SBB document")
        for a in as_list((cat.block(s) or {}).get("realises") if cat.block(s) else None):
            a = text(a)
            if a.startswith("ABB-") and a not in realised:
                realised.append(a)

    own_rows = []
    for s in own:
        abbs = [text(a) for a in as_list(cat.block(s).get("realises"))] if cat.block(s) else []
        own_rows.append({"block": s, "realises": abbs, **_place(cat, s),
                         "delivers": _delivers(cat, [s] + abbs)})
    home_platforms = []
    for r in own_rows:
        if r["platform"] and r["platform"] not in home_platforms:
            home_platforms.append(r["platform"])
    home_ranks = [r for r in own_rows if _rank(r) is not None]
    home_row = min(home_ranks, key=_rank) if home_ranks else None
    home_rank = _rank(home_row) if home_row else None

    # What those blocks require, followed to the end of the chain.
    deps, order = {}, []
    queue = [(a, req, card, why) for a in realised for req, card, why in _requires(ws.abbs.get(a))]
    while queue:
        by, abb, card, why = queue.pop(0)
        if abb in realised:
            continue
        if abb in deps:
            if by not in deps[abb]["required_by"]:
                deps[abb]["required_by"].append(by)
            continue
        adoc = ws.abbs.get(abb)
        if adoc is None:
            warnings.append(f"{by} requires {abb}, which has no ABB document")
        sbbs = sorted(d.id for d in ws.sbbs_realising(abb))
        deps[abb] = {"block": abb, "required_by": [by], "cardinality": card, "rationale": why or None,
                     "sbbs": sbbs, **_place(cat, abb), "delivers": _delivers(cat, [abb] + sbbs),
                     "cross_cutting": [text(x) for x in as_list(adoc.get("mandatory_subabbs"))] if adoc else []}
        order.append(abb)
        queue.extend((abb, req, c, w) for req, c, w in _requires(adoc))
    dependencies = [deps[a] for a in order]

    # A dependency belongs below the solution, or on its own platform.
    for d in dependencies:
        n = _rank(d)
        if home_rank is not None and n is not None and n > home_rank:
            warnings.append(f"{d['block']} is in {d['band']}, above the solution's {home_row['band']}")
        if d["platform"] is None:
            warnings.append(f"{d['block']} has no platform: its part_of, or its context's, is missing")

    # The platforms they sit on, and what the context map says each consumes.
    edges = cat.platform_edges()
    needed = []
    for d in dependencies:
        if d["platform"] and d["platform"] not in home_platforms and d["platform"] not in needed:
            needed.append(d["platform"])
    reached, frontier, platform_rows = set(), list(home_platforms), []
    while frontier:
        p = frontier.pop(0)
        if p in reached:
            continue
        reached.add(p)
        for cons, prov, through in edges:
            if cons == p:
                platform_rows.append({"consumer": cons, "provider": prov, "through": through})
                frontier.append(prov)
    for p in needed:
        if p not in reached:
            warnings.append(f"the solution depends on {p}, but the context map records no dependency of "
                            f"{' or '.join(home_platforms) or 'its platform'} on it")

    # Needed integration points: inside when satisfied, outside otherwise.
    present = set(own) | set(realised) | set(deps) | {s for d in dependencies for s in d["sbbs"]}
    satisfied = {(c, p) for c, p, prov in connections if p and prov}
    outside = []
    for ident in own + [s for d in dependencies for s in d["sbbs"]] + list(order):
        for pid, name, direction, row in _points(cat.block(ident)):
            if direction != "needed" or (ident, pid) in satisfied:
                continue
            named = {m.group(0) for v in row.values() for m in BLOCK_RE.finditer(v or "")}
            if named & (present - {ident}):
                continue
            outside.append({"block": ident, "point": pid, "name": name or None})

    return {
        "id": sa, "found": True, "title": text(doc.get("title")) or None,
        "serves": [text(x) for x in as_list(doc.get("serves")) if text(x)],
        "reference_architectures": ras,
        "own": own_rows,
        "platforms": home_platforms,
        "dependencies": dependencies,
        "platform_dependencies": platform_rows,
        "outside": outside,
        "warnings": warnings,
    }


def solutions(cat: Catalogue) -> list:
    return sorted(i for i, d in cat.patterns.items()
                  if SA_RE.fullmatch(i) and text(d.get("pattern_type")) == "solution-architecture")
