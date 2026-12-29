// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

// The checks that keep a building block's or a pattern's diagram and document as one model
// (Building Block Document Standard, section 8) and its controls evidenced (section 2.1). These
// need none of the check's npm packages, so they run on a bare checkout.

import assert from "node:assert/strict";
import { test } from "node:test";
import { controlsHeader, isRealisation, modelValidator } from "../src/continuum.mjs";

test("the Controls and Guardrails header is read from the first table under its heading", () => {
  const raw = "# X\n\n## Risks\n\n| Risk | Evidence |\n|---|---|\n\n## Controls and Guardrails\n\nWhy.\n\n<!-- deck:skip -->\n\n| Control | Description | Enforcement point | Mitigates | Evidence |\n|---|---|---|---|---|\n| C-01 | d | 01 | LR-01 | F-01 |\n\n## References\n";
  assert.deepEqual(controlsHeader(raw), ["Control", "Description", "Enforcement point", "Mitigates", "Evidence"]);
  assert.equal(controlsHeader("# X\n\n## Controls and Guardrails\n\nProse only.\n\n## Next\n\n| A |\n|---|\n"), null);
  assert.equal(controlsHeader("# X\n"), null);
});

test("an SBB, a reference architecture and a solution architecture are realisations; an ABB and an architecture pattern are not", () => {
  assert.ok(isRealisation({ kind: "sbb", fm: {} }));
  assert.ok(isRealisation({ kind: "pattern", fm: { pattern_type: "reference-architecture" } }));
  assert.ok(isRealisation({ kind: "pattern", fm: { pattern_type: "solution-architecture" } }));
  assert.ok(!isRealisation({ kind: "abb", fm: {} }));
  assert.ok(!isRealisation({ kind: "pattern", fm: { pattern_type: "architecture-pattern" } }));
});

test("model validate runs only when the model skill is installed, and its findings come back", () => {
  const config = { workspace: "/ws" };
  assert.equal(modelValidator(config, { find: () => false }), null, "no skill, no check");
  const calls = [];
  const run = (cmd, args, opts) => {
    calls.push({ cmd, args, opts });
    if (args[0] === "--version") return { status: 0 };
    return { status: 0, stdout: JSON.stringify({ findings: [{ rule: "doc_not_in_diagram", severity: "warn", message: "09 is in the document but not on the diagram", where: "09" }] }) };
  };
  const validate = modelValidator(config, { find: (f) => f.replaceAll("\\", "/").startsWith("/ws/.agents/skills/model"), run });
  assert.ok(validate);
  const out = validate("/ws/docs/sbbs/SBB-001/index.md");
  assert.equal(out.findings.length, 1);
  const last = calls.at(-1);
  assert.deepEqual(last.args.slice(1), ["validate", "index.md", "--json", "--fail-on", "never"]);
  assert.equal(last.opts.cwd, "/ws/docs/sbbs/SBB-001");
  const broken = modelValidator(config, { find: () => true, run: (c, a) => (a[0] === "--version" ? { status: 0 } : { status: 2, stderr: "usage: no binding" }) });
  assert.equal(broken("/ws/x/index.md").problem, "usage: no binding");
});
