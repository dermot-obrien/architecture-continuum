# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""What a solution architecture depends on below it, derived as dependencies from the catalogue.

    python -m unittest discover -s skills/architecture/tests
"""
from __future__ import annotations

import io
import json
import os
import shutil
import sys
import tempfile
import unittest
from contextlib import redirect_stdout

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "src"))

from ladder import derive, solution, solution_cli  # noqa: E402


def _page(root, folder, name, body):
    d = os.path.join(root, folder, name)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "index.md"), "w", encoding="utf-8") as fh:
        fh.write(body)


def _abb(ident, context, requires="[]", delivers="", points=""):
    return f"""---
kind: abb
id: {ident}
title: "{ident}"
part_of: {context}
requires: {requires}
mandatory_subabbs: [iam, observability, governance]
{delivers}
---
# {ident}
{points}
"""


def _sbb(ident, abb, delivers="", points=""):
    return f"""---
kind: sbb
id: {ident}
title: "{ident}"
status: active
realises: [{abb}]
{delivers}
---
# {ident}
{points}
"""


def _points(*rows):
    head = "\n## Integration Points\n\n| Integration point | Name | Direction | Contract |\n|---|---|---|---|\n"
    return head + "\n".join(f"| {p} | {n} | {d} | {c} |" for p, n, d, c in rows) + "\n"


DEFAULT_RELATIONSHIPS = (("BC-110", "BC-020"), ("BC-110", "BC-100"), ("BC-020", "BC-001"))


def build(root, relationships=DEFAULT_RELATIONSHIPS, mail_band="BD-002", landscape_edges=None):
    """A summarisation service in miniature: SA-101 on PL-003 over the API foundation and a model.

    Platforms sit in bands, and their dependencies are read from the context map, where each
    pair is a downstream context and the context it depends on. With `landscape_edges`, the
    platforms name deprecated landscape layers instead, and a landscape records the edges.
    """
    ab = "building-blocks/abbs"
    sb = "building-blocks/sbbs"
    _page(root, ab, "ABB-102", _abb(
        "ABB-102", "BC-110",
        requires="\n  - { abb: ABB-021, cardinality: \"1\", rationale: Served as a tool }"
                 "\n  - { abb: ABB-009, rationale: Calls a foundation model }"))
    _page(root, ab, "ABB-103", _abb("ABB-103", "BC-110"))
    _page(root, ab, "ABB-021", _abb("ABB-021", "BC-020", requires="[ABB-001]",
                                     points=_points(("P04", "Authorise a tool", "needed",
                                                     "Asks ABB-001 whether the caller holds the scope"))))
    _page(root, ab, "ABB-001", _abb("ABB-001", "BC-001"))
    _page(root, ab, "ABB-009", _abb("ABB-009", "BC-100", delivers="delivers: [CI-203]",
                                     points=_points(("P03", "Model inference", "needed", "A model endpoint"))))
    _page(root, sb, "SBB-102", _sbb("SBB-102", "ABB-102", delivers="delivers: [CI-311]",
                                     points=_points(("P02", "Read a thread", "needed", "Mail adapter"))))
    _page(root, sb, "SBB-103", _sbb("SBB-103", "ABB-103", delivers="delivers: [CI-311]"))
    _page(root, sb, "SBB-021", _sbb("SBB-021", "ABB-021", delivers="delivers: [CI-202]"))
    _page(root, sb, "SBB-004", _sbb("SBB-004", "ABB-009", delivers="delivers: [CI-213]"))
    _page(root, sb, "SBB-001", _sbb("SBB-001", "ABB-001"))
    rels = {}
    for down, up in (relationships if landscape_edges is None else ()):
        rels.setdefault(down, []).append(up)
    for bc, pl in (("BC-110", "PL-003"), ("BC-020", "PL-002"), ("BC-001", "PL-001"), ("BC-100", "PL-010")):
        rel = "".join(f"\n  - {{ with: {up}, pattern: customer-supplier, role: downstream }}" for up in rels.get(bc, []))
        rel = f"\nrelationships:{rel}" if rel else ""
        _page(root, "contexts", bc, f"---\nkind: bounded-context\nid: {bc}\ntitle: \"{bc}\"\npart_of: {pl}{rel}\n---\n# {bc}\n")
    if landscape_edges is None:
        for bd, order in (("BD-000", 0), ("BD-001", 1), ("BD-002", 2)):
            _page(root, "platforms", bd, f"---\nkind: band\nid: {bd}\ntitle: \"{bd}\"\npart_of: EN-001\norder: {order}\n---\n# {bd}\n")
        for pl, bd in (("PL-003", mail_band), ("PL-002", "BD-001"), ("PL-010", "BD-001"), ("PL-001", "BD-000")):
            _page(root, "platforms", pl, f"---\nkind: platform\nid: {pl}\ntitle: \"{pl}\"\nband: {bd}\n---\n# {pl}\n")
    else:
        _landscape(root, landscape_edges)
    return _rest(root)


def _landscape(root, edges):
    """The deprecated form: platforms in landscape layers, with the edges on a landscape."""
    for pl, ly in (("PL-003", "LY-2"), ("PL-002", "LY-1"), ("PL-010", "LY-1"), ("PL-001", "LY-0")):
        _page(root, "platforms", pl, f"---\nkind: platform\nid: {pl}\ntitle: \"{pl}\"\nlayer: {ly}\n---\n# {pl}\n")
    deps = "\n".join(f"  - {{ consumer: {c}, provider: {p}" + (f", through: [{t}]" if t else "") + " }"
                     for c, p, t in edges)
    _page(root, "platforms", "LS-001", f"""---
kind: landscape
id: LS-001
title: "LS-001"
layers:
  - {{ id: LY-0, name: Foundation, platforms: [PL-001] }}
dependencies:
{deps if edges else "  []"}
---
# LS-001
""")


def _rest(root):
    ab = "building-blocks/abbs"
    sb = "building-blocks/sbbs"
    _page(root, "patterns", "RA-101", """---
kind: pattern
id: RA-101
title: "RA-101 Email summarisation"
pattern_type: reference-architecture
pattern_scope: domain
composes: [SBB-102, SBB-103]
---
# RA-101 Email summarisation

## Connections

| Connection | Consumer | Consumer integration point | Provider | Provider integration point |
|---|---|---|---|---|
| IF-01 | SBB-102 Email summary tool | P02 | SBB-103 Mail adapter | P01 |
""")
    _page(root, "patterns", "SA-101", """---
kind: pattern
id: SA-101
title: "SA-101 Inbox assistant"
pattern_type: solution-architecture
pattern_scope: application
primary_ra: RA-101
realises_ras: [RA-101]
serves: [UC-110]
---
# SA-101 Inbox assistant
""")
    paths = {
        "abbDir": os.path.join(root, ab), "sbbDir": os.path.join(root, sb),
        "patternDir": os.path.join(root, "patterns"), "contextDir": os.path.join(root, "contexts"),
        "platformDir": os.path.join(root, "platforms"),
    }
    return derive.Workspace(paths)


class Dependencies(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.ws = build(self.tmp.name)
        self.sa = solution.derive_solution(self.ws, "SA-101")

    def tearDown(self):
        self.tmp.cleanup()

    def test_own_blocks_come_from_the_reference_architectures(self):
        self.assertEqual(self.sa["reference_architectures"], ["RA-101"])
        self.assertEqual([r["block"] for r in self.sa["own"]], ["SBB-102", "SBB-103"])
        self.assertEqual(self.sa["platforms"], ["PL-003"])
        self.assertEqual(self.sa["own"][0]["delivers"], ["CI-311"])
        self.assertEqual(self.sa["serves"], ["UC-110"])

    def test_requires_is_followed_to_the_end_of_the_chain(self):
        deps = {d["block"]: d for d in self.sa["dependencies"]}
        self.assertEqual(list(deps), ["ABB-021", "ABB-009", "ABB-001"])
        self.assertEqual(deps["ABB-021"]["required_by"], ["ABB-102"])
        self.assertEqual(deps["ABB-001"]["required_by"], ["ABB-021"])
        self.assertEqual(deps["ABB-021"]["sbbs"], ["SBB-021"])
        self.assertEqual((deps["ABB-021"]["platform"], deps["ABB-021"]["band"]), ("PL-002", "BD-001"))
        self.assertEqual(deps["ABB-001"]["band"], "BD-000")
        self.assertEqual(deps["ABB-009"]["delivers"], ["CI-203", "CI-213"])
        self.assertEqual(deps["ABB-009"]["rationale"], "Calls a foundation model")
        self.assertEqual(deps["ABB-001"]["cross_cutting"], ["iam", "observability", "governance"])

    def test_platform_dependencies_are_read_from_the_context_map(self):
        self.assertIn({"consumer": "PL-003", "provider": "PL-002", "through": ["BC-110 to BC-020"]},
                      self.sa["platform_dependencies"])
        self.assertIn({"consumer": "PL-002", "provider": "PL-001", "through": ["BC-020 to BC-001"]},
                      self.sa["platform_dependencies"])
        self.assertEqual(self.sa["warnings"], [])

    def test_an_unsatisfied_needed_point_is_outside(self):
        # SBB-102 P02 is met by a connection; ABB-021 P04 names ABB-001, which the solution has.
        self.assertEqual(self.sa["outside"], [{"block": "ABB-009", "point": "P03", "name": "Model inference"}])

    def test_render_reads_by_band(self):
        text = solution_cli.render([self.sa])
        self.assertTrue(text.startswith("SA-101 Inbox assistant"), text)
        self.assertIn("ABB-021 (SBB-021)", text)
        self.assertIn("PL-002, BD-001", text)
        self.assertIn("ABB-009 P03 Model inference", text)
        self.assertIn("PL-003 consumes PL-002 through BC-110 to BC-020", text)


PLATFORM_OF = {"BC-110": "PL-003", "BC-020": "PL-002", "BC-001": "PL-001", "BC-100": "PL-010"}


def without_contexts(root):
    """The same catalogue with no bounded contexts: each ABB names its platform."""
    build(root)
    shutil.rmtree(os.path.join(root, "contexts"))
    ab = os.path.join(root, "building-blocks", "abbs")
    for name in os.listdir(ab):
        path = os.path.join(ab, name, "index.md")
        with open(path, encoding="utf-8") as fh:
            body = fh.read()
        for bc, pl in PLATFORM_OF.items():
            body = body.replace(f"part_of: {bc}\n", f"platform: {pl}\n")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(body)
    return derive.Workspace({"abbDir": ab, "sbbDir": os.path.join(root, "building-blocks", "sbbs"),
                             "patternDir": os.path.join(root, "patterns"),
                             "platformDir": os.path.join(root, "platforms")})


class WithoutContexts(unittest.TestCase):
    def test_platforms_and_their_dependencies_come_from_the_blocks(self):
        with tempfile.TemporaryDirectory() as root:
            sa = solution.derive_solution(without_contexts(root), "SA-101")
            self.assertEqual(sa["platforms"], ["PL-003"])
            self.assertEqual({d["block"]: (d["platform"], d["band"], d["context"]) for d in sa["dependencies"]},
                             {"ABB-021": ("PL-002", "BD-001", None), "ABB-009": ("PL-010", "BD-001", None),
                              "ABB-001": ("PL-001", "BD-000", None)})
            for cons, prov, through in (("PL-003", "PL-002", "ABB-102 to ABB-021"),
                                        ("PL-003", "PL-010", "ABB-102 to ABB-009"),
                                        ("PL-002", "PL-001", "ABB-021 to ABB-001")):
                self.assertIn({"consumer": cons, "provider": prov, "through": [through]},
                              sa["platform_dependencies"])
            self.assertEqual(sa["warnings"], [])

    def test_a_named_platform_wins_over_the_context(self):
        with tempfile.TemporaryDirectory() as root:
            build(root)
            path = os.path.join(root, "building-blocks", "abbs", "ABB-009", "index.md")
            with open(path, encoding="utf-8") as fh:
                body = fh.read()
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(body.replace("part_of: BC-100\n", "part_of: BC-100\nplatform: PL-001\n"))
            ws = _rest(root)
            self.assertEqual(derive._platform_of_block(ws, "ABB-009"), "PL-001")
            self.assertEqual(derive._platform_of_block(ws, "SBB-004"), "PL-001")

    def test_a_context_inside_a_product_holds_blocks_and_gives_no_platform(self):
        with tempfile.TemporaryDirectory() as root:
            build(root)
            _page(root, "contexts", "BC-200", "---\nkind: bounded-context\nid: BC-200\ntitle: \"BC-200\"\npart_of: PRD-001\n---\n# BC-200\n")
            path = os.path.join(root, "building-blocks", "sbbs", "SBB-102", "index.md")
            with open(path, encoding="utf-8") as fh:
                body = fh.read()
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(body.replace("status: active\n", "status: active\npart_of: BC-200\n"))
            ws = _rest(root)
            self.assertEqual(derive._context_of(ws, "SBB-102"), "BC-200")
            self.assertEqual(derive._platform_of_context(ws, "BC-200"), "")
            self.assertEqual(derive._platform_of_block(ws, "SBB-102"), "PL-003")

    def test_a_block_with_no_context_reads_it_from_the_solution_blocks(self):
        with tempfile.TemporaryDirectory() as root:
            without_contexts(root)
            sbbs = os.path.join(root, "building-blocks", "sbbs")
            path = os.path.join(sbbs, "SBB-102", "index.md")
            with open(path, encoding="utf-8") as fh:
                body = fh.read()
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(body.replace("status: active\n", "status: active\npart_of: BC-200\n"))
            # A part shares its composite's context, and a block that names itself has none.
            for sid, whole in (("SBB-900", "SBB-102"), ("SBB-901", "SBB-901")):
                _page(sbbs, "", sid, f"---\nkind: sbb\nid: {sid}\ntitle: \"{sid}\"\npart_of: {whole}\nrealises: [ABB-021]\n---\n# {sid}\n")
            ws = _rest(root)
            self.assertEqual(derive._context_of(ws, "ABB-102"), "BC-200")
            self.assertEqual(derive._context_of(ws, "SBB-900"), "BC-200")
            self.assertEqual(derive._context_of(ws, "SBB-901"), "BC-200")
            self.assertEqual(derive._sbb_own_context(ws, ws.sbbs["SBB-901"]), "")


class Warnings(unittest.TestCase):

    def test_a_dependency_above_the_solution_is_named(self):
        with tempfile.TemporaryDirectory() as root:
            ws = build(root, mail_band="BD-000")
            sa = solution.derive_solution(ws, "SA-101")
            self.assertTrue(any("above the solution's BD-000" in w for w in sa["warnings"]), sa["warnings"])

    def test_a_deprecated_landscape_is_still_read(self):
        with tempfile.TemporaryDirectory() as root:
            ws = build(root, landscape_edges=[("PL-003", "PL-002", "API-001"), ("PL-003", "PL-010", ""),
                                              ("PL-002", "PL-001", "")])
            sa = solution.derive_solution(ws, "SA-101")
            deps = {d["block"]: d for d in sa["dependencies"]}
            self.assertEqual(deps["ABB-021"]["band"], "LY-1")
            self.assertIn({"consumer": "PL-003", "provider": "PL-002", "through": ["API-001"]},
                          sa["platform_dependencies"])
            self.assertEqual(sa["warnings"], [])

    def test_a_missing_solution_is_reported(self):
        with tempfile.TemporaryDirectory() as root:
            ws = build(root)
            sa = solution.derive_solution(ws, "SA-999")
            self.assertFalse(sa["found"])


class Cli(unittest.TestCase):
    def test_json_lists_every_solution(self):
        with tempfile.TemporaryDirectory() as root:
            build(root)
            with open(os.path.join(root, "skill-bindings.toml"), "w") as fh:
                fh.write('bindingsVersion = "1.0"\n[suite.architecture]\n'
                         'abbDir = "building-blocks/abbs"\nsbbDir = "building-blocks/sbbs"\n'
                         'patternDir = "patterns"\ncontextDir = "contexts"\nplatformDir = "platforms"\n')
            out = io.StringIO()
            with redirect_stdout(out):
                code = solution_cli.main(["--bindings", os.path.join(root, "skill-bindings.toml"), "--json"])
            self.assertEqual(code, 0)
            report = json.loads(out.getvalue())
            self.assertEqual([s["id"] for s in report["solutions"]], ["SA-101"])
            out = io.StringIO()
            with redirect_stdout(out):
                code = solution_cli.main(["--bindings", os.path.join(root, "skill-bindings.toml"), "SA-999"])
            self.assertEqual(code, 1)


if __name__ == "__main__":
    unittest.main()
