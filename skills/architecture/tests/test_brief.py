# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""The builder brief: one solution building block, its parents and its patterns, and nothing beside them."""
from __future__ import annotations

import os
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
import io

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "src"))

from ladder import brief  # noqa: E402


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


def workspace(root, sbb_extra="", abb=True, pattern=True, neighbour=True):
    write(os.path.join(root, ".agents", "skill-bindings.toml"),
          '[suite.architecture]\n'
          'sbbDir = "../sbbs"\n'
          'abbDir = "../abbs"\n'
          'patternDir = "../patterns"\n')
    write(os.path.join(root, "sbbs", "SBB-010", "index.md"), f"""---
id: SBB-010
kind: sbb
title: Orders
version: "0.1.0"
status: accepted
created: "2026-12-14"
last_modified: "2026-12-14"
owner: Orders
realises:
  - ABB-010
composed_by:
  - AP-010
  - AP-011
ports:
  - id: P01
    direction: provided
    protocol: REST/HTTP
    contract: openapi/v3
  - id: P02
    direction: required
    protocol: pub-sub
{sbb_extra}---

# SBB-010 Orders

Take an order at the boundary.
""")
    if neighbour:
        write(os.path.join(root, "sbbs", "SBB-011", "index.md"), """---
id: SBB-011
kind: sbb
title: Billing
version: "0.1.0"
status: draft
created: "2026-12-14"
last_modified: "2026-12-14"
owner: Billing
realises: [ABB-099]
---

# SBB-011 Billing

A neighbour the brief must not load.
""")
    if abb:
        write(os.path.join(root, "abbs", "ABB-010", "index.md"), """---
id: ABB-010
kind: abb
title: Order taking
version: "0.1.0"
status: accepted
created: "2026-12-14"
last_modified: "2026-12-14"
owner: Orders
---

# ABB-010 Order taking

Accept an order without choosing a technology.
""")
    if pattern:
        write(os.path.join(root, "patterns", "AP-010", "index.md"), """---
id: AP-010
kind: pattern
title: Place order
version: "0.1.0"
status: accepted
created: "2026-12-14"
last_modified: "2026-12-14"
owner: Orders
---

# AP-010 Place order

The caller uses P01.
""")
        write(os.path.join(root, "patterns", "AP-011", "index.md"), """---
id: AP-011
kind: pattern
title: Notify
version: "0.1.0"
status: accepted
created: "2026-12-14"
last_modified: "2026-12-14"
owner: Orders
---

# AP-011 Notify

Publish on P02.
""")


def run(root, *args):
    out, err = io.StringIO(), io.StringIO()
    with redirect_stdout(out), redirect_stderr(err):
        code = brief.main(["--workspace", root, "--bindings",
                           os.path.join(root, ".agents", "skill-bindings.toml"), *args])
    return code, out.getvalue(), err.getvalue()


class Brief(unittest.TestCase):
    def test_packet_is_the_block_its_parent_and_its_patterns(self):
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp)
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("Take an order at the boundary.", out)
            self.assertIn("Accept an order without choosing a technology.", out)
            self.assertIn("The caller uses P01.", out)
            self.assertIn("Publish on P02.", out)
            self.assertIn("`P01`. provided, REST/HTTP, openapi/v3.", out)
            self.assertIn("`P02`. required, pub-sub.", out)
            self.assertNotIn("A neighbour the brief must not load.", out)
            self.assertIn("sbbs/SBB-010/index.md", out.replace("\\", "/"))
            self.assertEqual(err, "")

    def test_scope_narrows_ports_and_patterns(self):
        extra = """execution:
  authoring_role: architect
  recommended_tier: frontier
  context_scope:
    ports: ["P01"]
    patterns: ["AP-010"]
    allowed_paths: ["src/orders/**"]
"""
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp, sbb_extra=extra)
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("this page is authored by the architect", out)
            self.assertIn("suggested model tier for that role is frontier", out)
            self.assertIn("`P01`. provided, REST/HTTP, openapi/v3.", out)
            self.assertIn("outside this brief: `P02`", out)
            self.assertNotIn("required, pub-sub", out)
            self.assertIn("The caller uses P01.", out)
            self.assertNotIn("Publish on P02.", out)
            self.assertIn("outside this brief: `AP-011`", out)
            self.assertIn("`src/orders/**`", out)
            self.assertEqual(err, "")

    def test_scope_does_not_add_a_pattern_the_block_does_not_name(self):
        extra = 'execution:\n  context_scope:\n    patterns: ["AP-010", "AP-099"]\n'
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp, sbb_extra=extra)
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("The caller uses P01.", out)
            self.assertIn("not in `composed_by`, so it was not loaded.", out)
            self.assertIn("AP-099", err)
            self.assertNotIn("was not found in `patternDir`", out)

    def test_an_empty_scope_list_does_not_narrow(self):
        extra = "execution:\n  context_scope:\n    ports: []\n    patterns: []\n"
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp, sbb_extra=extra)
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("`P02`. required, pub-sub.", out)
            self.assertIn("Publish on P02.", out)

    def test_missing_parent_is_a_warning_and_the_brief_still_prints(self):
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp, abb=False)
            os.makedirs(os.path.join(tmp, "abbs"))
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("was not found in `abbDir`", out)
            self.assertIn("ABB 'ABB-010' not found", err)

    def test_missing_block_exits_1(self):
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp)
            code, out, err = run(tmp, "SBB-404")
            self.assertEqual(code, 1)
            self.assertEqual(out, "")
            self.assertIn("SBB-404", err)

    def test_unbound_sbb_dir_exits_2(self):
        with tempfile.TemporaryDirectory() as tmp:
            write(os.path.join(tmp, ".agents", "skill-bindings.toml"),
                  '[suite.architecture]\nabbDir = "../abbs"\n')
            os.makedirs(os.path.join(tmp, "abbs"))
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 2)
            self.assertEqual(out, "")
            self.assertIn("sbbDir is not bound", err)

    def test_out_writes_the_file_and_not_stdout(self):
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp)
            code, out, err = run(tmp, "SBB-010", "--out", "brief.md")
            self.assertEqual(code, 0, err)
            self.assertIn("Wrote Builder brief", out)
            self.assertNotIn("Take an order", out)
            with open(os.path.join(tmp, "brief.md"), encoding="utf-8") as fh:
                self.assertIn("Take an order at the boundary.", fh.read())

    def test_object_realises_is_read_from_abb(self):
        with tempfile.TemporaryDirectory() as tmp:
            workspace(tmp)
            with open(os.path.join(tmp, "sbbs", "SBB-010", "index.md"), encoding="utf-8") as fh:
                text = fh.read()
            text = text.replace("realises:\n  - ABB-010\n",
                                "realises:\n  - { abb: ABB-010, coverage: partial, ports: [P01] }\n")
            write(os.path.join(tmp, "sbbs", "SBB-010", "index.md"), text)
            code, out, err = run(tmp, "SBB-010")
            self.assertEqual(code, 0, err)
            self.assertIn("Accept an order without choosing a technology.", out)
