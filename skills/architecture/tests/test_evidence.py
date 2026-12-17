# SPDX-FileCopyrightText: 2026 Dermot O'Brien
# SPDX-License-Identifier: Apache-2.0
"""The release evidence record writer, over pages written to a temporary folder.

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
from contextlib import redirect_stderr, redirect_stdout

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "src"))

from ladder import evidence  # noqa: E402

SBB = """---
id: SBB-901
---

# SBB-901 Answer service

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | How it is met | Evidence |
|---|---|---|---|---|---|
| C-055 | The service records the model identifier. | 01 Service | LR-01 | Recorded on the answer. | none yet |
| C-012 | Tokens are validated before dispatch. | 02 Gateway | LR-02 | Gateway policy. | TEST-7 |
| C-01 | A local control. | 01 Service | LR-01 | By hand. | none yet |
"""

SA = """---
id: SA-901
---

# SA-901 Summarisation

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates | Evidence |
|---|---|---|---|---|
| C-012 | Tokens are validated before dispatch. | Gateway | LR-02 | AS-3 |
"""

ABB = """---
id: ABB-901
---

# ABB-901 Answer service

## Controls and Guardrails

| Control | Description | Enforcement point | Mitigates |
|---|---|---|---|
| C-055 | The service records the model identifier. | 01 Service | LR-01 |
"""


class EvidenceTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.sbb = self._write("sbb.md", SBB)
        self.sa = self._write("sa.md", SA)
        self.abb = self._write("abb.md", ABB)

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def _write(self, name, text):
        path = os.path.join(self.dir, name)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text)
        return path

    def _run(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            code = evidence.main(list(argv))
        return code, out.getvalue(), err.getvalue()

    def test_page_evidence_and_gaps(self):
        res = evidence.build("1.0.0", [self.sbb], {})
        self.assertEqual(res["record"]["controls"], [
            {"control": "C-055", "evidence": "none yet"},
            {"control": "C-012", "evidence": "TEST-7"},
        ])
        self.assertEqual(res["gaps"], ["C-055"])
        self.assertTrue(any("C-01 is not catalogued" in n for n in res["notes"]))

    def test_pipeline_evidence_wins(self):
        res = evidence.build("1.0.0", [self.sbb], {"C-055": "RUN-88"})
        self.assertEqual(res["record"]["controls"][0], {"control": "C-055", "evidence": "RUN-88"})
        self.assertEqual(res["gaps"], [])

    def test_one_entry_per_control_across_pages(self):
        res = evidence.build("1.0.0", [self.sbb, self.sa], {})
        c012 = [e for e in res["record"]["controls"] if e["control"] == "C-012"]
        self.assertEqual(c012, [{"control": "C-012", "evidence": "TEST-7, AS-3"}])
        self.assertEqual(res["pages"]["C-012"], ["SBB-901", "SA-901"])

    def test_design_page_adds_nothing(self):
        res = evidence.build("1.0.0", [self.abb], {})
        self.assertEqual(res["record"]["controls"], [])
        self.assertTrue(any("no Evidence column" in n for n in res["notes"]))

    def test_never_invents_a_control(self):
        res = evidence.build("1.0.0", [self.sbb], {"C-999": "X"})
        self.assertTrue(any("C-999" in e for e in res["errors"]))

    def test_register(self):
        res = evidence.build("1.0.0", [self.sbb], {}, register={"C-055"})
        self.assertEqual(res["errors"], ["C-012 is not in the register"])

    def test_yaml_shape(self):
        res = evidence.build("1.0.0", [self.sbb], {})
        self.assertEqual(evidence.to_yaml(res["record"]),
                         'release: "1.0.0"\ncontrols:\n  - control: C-055\n    evidence: none yet\n'
                         '  - control: C-012\n    evidence: "TEST-7"\n')

    def test_cli_writes_the_record(self):
        found = self._write("found.json", json.dumps({"C-055": "RUN-88"}))
        out = os.path.join(self.dir, "evidence.yaml")
        code, _, err = self._run("--release", "1.0.0", "--evidence-file", found, "--out", out, self.sbb)
        self.assertEqual(code, 0, err)
        with open(out, encoding="utf-8") as fh:
            self.assertIn('evidence: "RUN-88"', fh.read())

    def test_cli_require_evidence(self):
        code, out, _ = self._run("--release", "1.0.0", "--require-evidence", self.sbb)
        self.assertEqual(code, 3)
        self.assertIn("evidence: none yet", out)
        code, _, _ = self._run("--release", "1.0.0", "--require-evidence", "--evidence", "C-055=RUN-88", self.sbb)
        self.assertEqual(code, 0)

    def test_cli_unknown_control_fails(self):
        code, out, err = self._run("--release", "1.0.0", "--evidence", "C-999=X", self.sbb)
        self.assertEqual(code, 1)
        self.assertEqual(out, "")
        self.assertIn("C-999", err)

    def test_cli_rejects_a_bad_pair(self):
        with redirect_stderr(io.StringIO()):
            with self.assertRaises(SystemExit):
                evidence.main(["--release", "1.0.0", "--evidence", "C-55", self.sbb])


if __name__ == "__main__":
    unittest.main()
