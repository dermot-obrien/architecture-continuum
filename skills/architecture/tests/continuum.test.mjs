// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

// The check over a scaffolded workspace: passes on a small complete catalogue, and names each
// kind of disagreement when one is introduced. Needs ajv, ajv-formats and js-yaml, resolved from
// the skill or the repository root (npm install at either).

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check, csv, loadConfig, loadModules, scaffold } from "../src/continuum.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const modules = loadModules(REPO);
const sha = (s) => createHash("sha256").update(s).digest("hex");
const common = (extra = "") => `version: 0.1.0
status: active
created: 2026-10-17
last_modified: 2026-10-17
owner: "Team"
${extra}`;

/** A workspace with the scaffold and a small catalogue that walks the whole thread. */
function workspace() {
  const ws = mkdtempSync(path.join(os.tmpdir(), "continuum-"));
  const root = path.join(ws, "docs", "architecture");
  mkdirSync(path.join(ws, ".agents"), { recursive: true });
  const { snippet } = scaffold({ root, namespace: "ex", name: "Example", workspace: ws });
  writeFileSync(path.join(ws, ".agents", "skill-bindings.toml"), 'bindingsVersion = "1.0"\n\n' + snippet);
  const page = (rel, fm, body = "") => {
    const abs = path.join(root, rel);
    mkdirSync(path.dirname(abs), { recursive: true });
    writeFileSync(abs, `---\n${fm}---\n\n# ${body || rel}\n`);
  };
  const row = (rel, line) => writeFileSync(path.join(root, rel), readFileSync(path.join(root, rel), "utf8") + line + "\n");

  page("platform.md", `kind: platform\nid: PL-001\ntitle: "PL-001 Example"\nstrategic_owner: "CTO"\n${common()}provides_capabilities: [CAP-001]\ncontains_bounded_contexts: [BC-001]\nowns_outcomes: [OC-001]\n`);
  page("demand/product.md", `kind: product\nid: PRD-001\ntitle: "PRD-001 Example"\n${common()}platform: PL-001\nteam: "Team"\nruns: [api]\n`);
  page("demand/outcomes/OC-001-answers/index.md", `kind: outcome\nid: OC-001\ntitle: "OC-001 Answers"\n${common()}kpi: "Share of answers"\nkpi_target: { value: 100, unit: "percent" }\nbusiness_rationale: "Why"\ntime_horizon: short\nowned_by_platform: PL-001\nrequires_capabilities: [CAP-001]\nsupported_by_use_cases: [UC-001]\n`);
  row("demand/outcomes.csv", "OC-001,Answers,Share,100,PL-001,CAP-001,active");
  page("demand/use-cases/UC-001-ask/index.md", `kind: use-case\nid: UC-001\ntitle: "UC-001 Ask"\n${common()}primary_actor: "Reader"\nsuccess_criteria: ["Answered"]\nsupports_outcome: OC-001\nrequires_capabilities: [CAP-001]\nrealised_by: [AP-001, RA-001]\n`);
  row("demand/use-cases.csv", "UC-001,Ask,Reader,OC-001,CAP-001,AP-001 RA-001,,high,active,use-cases/UC-001-ask/index.md");
  page("demand/capabilities/CAP-001-answering/index.md", `kind: capability\nid: CAP-001\ntitle: "CAP-001 Answering"\n${common()}level: L1\nprovided_by_platform: PL-001\nrealised_by_abbs: [ABB-001]\ncomponents:\n  organisation: "The team"\n  people: ["Readers"]\n  processes: ["Ask, check, show"]\n  technology: "The agent"\nmaturity: { current: 2, target: 4 }\n`);
  row("demand/capabilities.csv", "CAP-001,Answering,L1,,,ABB-001,3,active,capabilities/CAP-001-answering/index.md");
  page("solution/contexts/BC-001-answering/index.md", `kind: bounded-context\nid: BC-001\ntitle: "BC-001 Answering"\n${common()}part_of: PL-001\ncontains: [ABB-001]\nrealises_capabilities: [CAP-001]\nsubdomain_kind: core\nubiquitous_language:\n  - { term: "Question", definition: "What a reader asks" }\n  - { term: "Answer", definition: "What the agent returns" }\n  - { term: "Citation", definition: "The passage an answer rests on" }\n`);
  row("solution/contexts.csv", "BC-001,Answering,core,CAP-001,ABB-001,Team,,,active,contexts/BC-001-answering/index.md");
  page("solution/abbs/ABB-001-agent/index.md", `kind: abb\nid: ABB-001\ntitle: "ABB-001 Agent"\n${common()}category: "Application"\npart_of: BC-001\nrealises_capabilities: [CAP-001]\nrealised_by: [SBB-001]\ndomains: [application]\ninterfaces:\n  - { id: "I1", direction: "in", type: "request", description: "Ask" }\nmandatory_subabbs: [iam, observability, governance]\n`);
  row("solution/abbs.csv", "ABB-001,Agent,AGT,active,Application,BC-001,,CAP-001,SBB-001,,,abbs/ABB-001-agent/index.md");
  page("solution/sbbs/SBB-001-agent-on-lambda/index.md", `kind: sbb\nid: SBB-001\ntitle: "SBB-001 Agent on Lambda"\n${common()}realises: [ABB-001]\nrealised_by_services: [api]\ntechnologies:\n  - { name: "AWS Lambda", vendor: "AWS" }\nproduct_mapping:\n  - { abb_component: "Agent", technology: "Lambda" }\ncloud_provider: aws\ndeployment_model: managed\n`);
  row("solution/sbbs.csv", "SBB-001,Agent on Lambda,active,ABB-001,api,AWS Lambda,aws,managed,sbbs/SBB-001-agent-on-lambda/index.md");
  page("runtime/services/SV-001-api/index.md", `kind: service\nid: api\nnumeric_id: SV-001\ntitle: "SV-001 API"\n${common()}realises: [SBB-001]\npart_of: BC-001\nruntime_type: serverless\nrun_by: [PRD-001]\n`);
  row("runtime/services.csv", "SV-001,api,API,service,function,BC-001,,SBB-001,,,PRD-001,,active,services/SV-001-api/index.md");
  const drawio = "<mxfile>\n  <diagram name=\"Structure\"/>\n</mxfile>\n";
  for (const [id, type, extra] of [["AP-001", "architecture-pattern", "implemented_by: [RA-001]\n"], ["RA-001", "reference-architecture", "implements: [AP-001]\n"]]) {
    const dir = `solution/patterns/${id}-example`;
    page(`${dir}/index.md`, `kind: pattern\nid: ${id}\ntitle: "${id} Example"\n${common()}pattern_type: ${type}\npattern_scope: platform\nrealises: [CAP-001]\nserves: [UC-001]\nmodel:\n  diagram: components.drawio\n${extra}`);
    writeFileSync(path.join(root, dir, "components.drawio"), drawio);
    writeFileSync(path.join(root, dir, "components.svg"), "<svg/>");
    writeFileSync(path.join(root, dir, "components.svg.render.json"), JSON.stringify({ source: "components.drawio", sha256: sha(drawio), layers: ["Structure"] }));
  }
  page("decisions/CN-001-which-model/index.md", `kind: consideration\nid: CN-001\ntitle: "CN-001 Which model"\n${common()}consideration_status: resolved\nquestion: "Which model?"\noptions:\n  - { name: "A" }\n  - { name: "B" }\naffects: [ABB-001]\nresolved_by: ADR-001\n`);
  row("decisions/considerations.csv", "CN-001,Which model,resolved,ADR-001,ABB-001,CN-001-which-model/index.md");
  page("decisions/ADR-001-model-a.md", `kind: decision-record\nid: ADR-001\ntitle: "ADR-001 Model A"\n${common()}resolves: [CN-001]\ny_statement: "In the context of the model, facing A or B, we decided for A, to achieve clarity, accepting less generality."\ndecision_drivers: ["Clarity"]\nconsidered_options: ["A", "B"]\ndecision_outcome: "A"\nchange_type: introduce\naffects_artefacts: [ABB-001]\n`);
  row("decisions/decisions.csv", "ADR-001,Model A,active,ABB-001,CN-001,ADR-001-model-a.md");
  return { ws, root };
}

function run(ws) {
  const config = loadConfig({ cwd: ws });
  assert.deepEqual(config.problems, []);
  return check(config, modules);
}
const codes = (r) => r.findings.map((f) => f.code);

test("the modules the check needs are installed at the repository root", () => {
  assert.ok(modules, "npm install at the repository root provides ajv, ajv-formats and js-yaml");
});

test("csv reads quoted fields with commas and newlines", () => {
  const t = csv('id,name\nA-001,"one, two"\nA-002,"line\nbreak"\n');
  assert.deepEqual(t.header, ["id", "name"]);
  assert.equal(t.rows[0].name, "one, two");
  assert.equal(t.rows[1].name, "line\nbreak");
  assert.equal(t.rows[1]._line, 3);
});

test("a scaffolded workspace with a complete small catalogue passes", () => {
  const { ws } = workspace();
  try {
    const r = run(ws);
    assert.deepEqual(r.findings.filter((f) => f.level === "error"), [], JSON.stringify(r.findings, null, 1));
    assert.equal(r.summary.errors, 0);
    assert.equal(r.summary.pages, 13);
    assert.ok(r.summary.schemes >= 17);
    assert.deepEqual(codes(r), []);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("an empty scaffold passes with no pages", () => {
  const ws = mkdtempSync(path.join(os.tmpdir(), "continuum-"));
  try {
    const root = path.join(ws, "arch");
    mkdirSync(path.join(ws, ".agents"));
    const { snippet, written } = scaffold({ root, namespace: "ex", name: "Example", workspace: ws });
    writeFileSync(path.join(ws, ".agents", "skill-bindings.toml"), snippet);
    assert.ok(written.includes("registers/identifier-schemes.csv"));
    const r = run(ws);
    assert.equal(r.summary.errors, 0);
    assert.equal(r.summary.pages, 0);
    const again = scaffold({ root, namespace: "ex", name: "Example", workspace: ws });
    assert.deepEqual(again.written, [], "scaffold never overwrites");
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a diagram checked out with CRLF line endings is not a stale view", () => {
  const { ws, root } = workspace();
  try {
    const drawio = path.join(root, "solution/patterns/AP-001-example/components.drawio");
    writeFileSync(drawio, readFileSync(drawio, "utf8").replace(/\r?\n/g, "\r\n"));
    const r = run(ws);
    assert.ok(!r.findings.some((f) => f.code === "MOD-002"), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("each kind of disagreement is named", () => {
  const { ws, root } = workspace();
  try {
    // A row with no page, and a page with no row.
    writeFileSync(path.join(root, "solution/abbs.csv"), readFileSync(path.join(root, "solution/abbs.csv"), "utf8") + "ABB-002,Ghost,GH,active,Application,BC-001,,,,,,\n");
    let r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "REG-002" && f.message.includes("ABB-002 has no page")), codes(r).join());
    // A retired row needs no page.
    writeFileSync(path.join(root, "solution/abbs.csv"), readFileSync(path.join(root, "solution/abbs.csv"), "utf8").replace("ABB-002,Ghost,GH,active", "ABB-002,Ghost,GH,retired"));
    r = run(ws);
    assert.equal(r.summary.errors, 0, codes(r).join());
    // A reference architecture that implements a reference architecture, and a stale view.
    const ra = path.join(root, "solution/patterns/RA-001-example/index.md");
    writeFileSync(ra, readFileSync(ra, "utf8").replace("implements: [AP-001]", "implements: [RA-001]"));
    writeFileSync(path.join(root, "solution/patterns/AP-001-example/components.drawio"), "<mxfile>changed</mxfile>");
    r = run(ws);
    assert.ok(codes(r).includes("PAT-001"), codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "MOD-002" && f.message.startsWith("stale")), codes(r).join());
    // A relation to nothing, an unknown namespace, and a page in the wrong folder.
    const abb = path.join(root, "solution/abbs/ABB-001-agent/index.md");
    writeFileSync(abb, readFileSync(abb, "utf8").replace("realised_by: [SBB-001]", "realised_by: [SBB-009, zz:SBB-001]"));
    mkdirSync(path.join(root, "solution/sbbs/misplaced"), { recursive: true });
    writeFileSync(path.join(root, "solution/sbbs/misplaced/index.md"), `---\nkind: sbb\nid: SBB-002\ntitle: "SBB-002 Misplaced"\n${common()}realises: [ABB-001]\nproducts:\n  - { name: "X", vendor: "Y" }\nproduct_mapping:\n  - { abb_component: "A", sbb_product: "X" }\ncloud_provider: aws\ndeployment_model: managed\n---\n`);
    r = run(ws);
    for (const code of ["REL-001", "REL-003", "ID-003", "REG-002"]) assert.ok(codes(r).includes(code), `${code} in ${codes(r).join()}`);
    // Front matter that breaks its schema, and an index.md with no kind.
    writeFileSync(abb, readFileSync(abb, "utf8").replace("status: active", "status: whenever"));
    mkdirSync(path.join(root, "solution/contexts/BC-002-bare"), { recursive: true });
    writeFileSync(path.join(root, "solution/contexts/BC-002-bare/index.md"), "---\ntitle: Bare\n---\n");
    r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "FM-003" && f.file.endsWith("ABB-001-agent/index.md")), codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "FM-001" && f.file.endsWith("BC-002-bare/index.md")), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("inverse relations and open considerations warn", () => {
  const { ws, root } = workspace();
  try {
    const sbb = path.join(root, "solution/sbbs/SBB-001-agent-on-lambda/index.md");
    writeFileSync(sbb, readFileSync(sbb, "utf8").replace("realised_by_services: [api]\n", ""));
    const cn = path.join(root, "decisions/CN-001-which-model/index.md");
    writeFileSync(cn, readFileSync(cn, "utf8").replace("consideration_status: resolved", "consideration_status: open").replace("resolved_by: ADR-001\n", ""));
    const r = run(ws);
    assert.equal(r.summary.errors, 0, codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "REL-002" && f.file.endsWith("SBB-001-agent-on-lambda/index.md")), codes(r).join());
    assert.ok(codes(r).includes("DEC-002"), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("the continuum's newer relations are checked from both sides", () => {
  const { ws, root } = workspace();
  try {
    const ap = path.join(root, "solution/patterns/AP-001-example/index.md");
    writeFileSync(ap, readFileSync(ap, "utf8").replace("pattern_type:", "composes: [ABB-001]\npattern_type:"));
    const service = path.join(root, "runtime/services/SV-001-api/index.md");
    writeFileSync(service, readFileSync(service, "utf8").replace("run_by: [PRD-001]\n", ""));
    const r = run(ws);
    assert.equal(r.summary.errors, 0, codes(r).join());
    const rel = r.findings.filter((f) => f.code === "REL-002").map((f) => f.file);
    assert.ok(rel.some((f) => f.endsWith("ABB-001-agent/index.md")), rel.join());
    assert.ok(rel.some((f) => f.endsWith("SV-001-api/index.md")), rel.join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a service names the build artefacts it ships, and each must be a register row", () => {
  const { ws, root } = workspace();
  try {
    const service = path.join(root, "runtime/services/SV-001-api/index.md");
    writeFileSync(service, readFileSync(service, "utf8").replace("run_by: [PRD-001]\n", "run_by: [PRD-001]\nartefacts: [BA-001]\ndeployed_by: { tool: terraform, root: infra/envs/prod, module: infra/modules/api }\n"));
    writeFileSync(path.join(root, "runtime/artefacts.csv"), readFileSync(path.join(root, "runtime/artefacts.csv"), "utf8") + "BA-001,API image,container-image,services/api,services/api/Dockerfile,ECR api,digest,immutable,api,,\n");
    let r = run(ws);
    assert.equal(r.summary.errors, 0, codes(r).join());
    writeFileSync(service, readFileSync(service, "utf8").replace("artefacts: [BA-001]", "artefacts: [BA-001, BA-002]"));
    r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "REL-001" && /BA-002/.test(f.message)), r.findings.map((f) => f.message).join("; "));
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("technical debt is a consequence of a decision, recorded on both", () => {
  const { ws, root } = workspace();
  try {
    const dir = path.join(root, "decisions/TD-001-one-region");
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, "index.md"), `---\nkind: technical-debt\nid: TD-001\ntitle: "TD-001 One region"\n${common()}debt_status: open\nquadrant: deliberate-prudent\ninterest: "An outage of the region stops answers"\nconsequence_of: ADR-001\naffects: [SBB-001]\n---\n\n# TD-001 One region\n`);
    writeFileSync(path.join(root, "decisions/technical-debt.csv"), readFileSync(path.join(root, "decisions/technical-debt.csv"), "utf8") + "TD-001,One region,open,deliberate-prudent,ADR-001,,SBB-001,An outage stops answers,,TD-001-one-region/index.md\n");
    const r = run(ws);
    assert.equal(r.summary.errors, 0, codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "REL-002" && f.file.endsWith("ADR-001-model-a.md")), codes(r).join());
    const adr = path.join(root, "decisions/ADR-001-model-a.md");
    writeFileSync(adr, readFileSync(adr, "utf8").replace("change_type: introduce", "change_type: introduce\nconsequences:\n  technical_debt: [TD-001]"));
    const again = run(ws);
    assert.ok(!again.findings.some((f) => f.code === "REL-002"), codes(again).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("the root is read from [suite.architecture], and for one release from the old [suite.aaa-continuum] with a warning", () => {
  const ws = mkdtempSync(path.join(os.tmpdir(), "continuum-bind-"));
  try {
    mkdirSync(path.join(ws, ".agents"), { recursive: true });
    mkdirSync(path.join(ws, "arch"), { recursive: true });
    mkdirSync(path.join(ws, "old"), { recursive: true });
    const file = path.join(ws, ".agents", "skill-bindings.toml");
    writeFileSync(file, '[suite.architecture]\nroot = "../arch"\n');
    let c = loadConfig({ cwd: ws });
    assert.equal(c.root, path.join(ws, "arch"));
    assert.deepEqual(c.warnings, []);
    writeFileSync(file, '[suite.aaa-continuum]\nroot = "../old"\n');
    c = loadConfig({ cwd: ws });
    assert.equal(c.root, path.join(ws, "old"));
    assert.match(c.warnings[0], /root read from the old table \[suite\.aaa-continuum\]/);
    writeFileSync(file, '[suite.architecture]\nroot = "../arch"\n[suite.aaa-continuum]\nroot = "../old"\n');
    c = loadConfig({ cwd: ws });
    assert.equal(c.root, path.join(ws, "arch"), "the new table wins");
    assert.deepEqual(c.warnings, []);
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
});

test("scaffold's bindings are one [suite.architecture] table", () => {
  const ws = mkdtempSync(path.join(os.tmpdir(), "continuum-snip-"));
  try {
    const { snippet } = scaffold({ root: path.join(ws, "docs", "architecture"), namespace: "ex", name: "Example", workspace: ws });
    assert.match(snippet, /^\[suite\.architecture\]\nroot +=/);
    assert.doesNotMatch(snippet, /aaa-/);
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
});

test("the portfolio signature: collaborations, candidates, placeholders, archived pages and archive stubs", () => {
  const { ws, root } = workspace();
  const put = (rel, text) => {
    const abs = path.join(root, rel);
    mkdirSync(path.dirname(abs), { recursive: true });
    writeFileSync(abs, text);
  };
  try {
    put("solution/patterns/CL-001-incident-response/index.md", `---\nkind: pattern\nid: CL-001\ntitle: "CL-001 Incident response"\n${common()}pattern_type: collaboration\npattern_scope: domain\nportfolio:\n  priority: high\n  target_quarter: "2027-Q1"\n  committed: true\n---\n\n# CL-001 Incident response\n`);
    put("solution/patterns/RA-002-ingress/index.md", `---\nkind: pattern\nid: RA-002\ntitle: "RA-002 Ingress"\n${common()}pattern_type: reference-architecture\nportfolio:\n  state: placeholder\n  committed: true\n  since: 2026-10-18\n  backlog_ref: "BL-6"\n---\n\n# RA-002 Ingress\n`);
    put("demand/use-cases/UC-002-cancel/index.md", `---\nkind: use-case\nid: UC-002\ntitle: "UC-002 Cancel"\n${common()}portfolio:\n  state: placeholder\n---\n\n# UC-002 Cancel\n`);
    const ucs = path.join(root, "demand/use-cases.csv");
    writeFileSync(ucs, readFileSync(ucs, "utf8") + "UC-002,Cancel,,,,,,,draft,use-cases/UC-002-cancel/index.md\n");
    put("candidates/event-sourced-ledger.md", `---\nkind: candidate\nid: event-sourced-ledger\ntitle: Event-sourced ledger\ncandidate_type: architecture-pattern\nportfolio:\n  priority: medium\n---\n\n# Event-sourced ledger\n`);
    put("candidates/whiteboard/index.md", `---\nkind: candidate\ntitle: Pricing flow\nstatus: Draft\nportfolio:\n  state: needs-conversion\n  reason: "A picture awaiting the agent"\n  since: 2026-10-18\n---\n\n# Pricing flow\n`);
    put("archive/solution/patterns/AP-002-old/index.md", `---\nkind: pattern\nid: AP-002\ntitle: "AP-002 Old"\n${common()}pattern_type: architecture-pattern\npattern_scope: problem\nunlisted: true\nportfolio:\n  state: archived\n  since: 2026-10-18\n  archived_from: solution/patterns/AP-002-old\n---\n\n# AP-002 Old\n`);
    put("solution/patterns/AP-002-old/index.md", `---\ntitle: "AP-002 Old (archived)"\nmoved_to: ../../../archive/solution/patterns/AP-002-old/index.md\nunlisted: true\n---\n\n# AP-002 Old\n`);
    let r = run(ws);
    assert.deepEqual(r.findings.filter((f) => f.level === "error"), [], JSON.stringify(r.findings, null, 1));

    // A collaboration applies no other pattern; a reference architecture past placeholder names one.
    const cl = path.join(root, "solution/patterns/CL-001-incident-response/index.md");
    writeFileSync(cl, readFileSync(cl, "utf8").replace("pattern_scope: domain\n", "pattern_scope: domain\nimplements: [AP-001]\n"));
    const ra = path.join(root, "solution/patterns/RA-002-ingress/index.md");
    writeFileSync(ra, readFileSync(ra, "utf8").replace("  state: placeholder\n", "  state: draft\n"));
    r = run(ws);
    const fm3 = r.findings.filter((f) => f.code === "FM-003");
    assert.ok(fm3.some((f) => f.file.includes("CL-001")), JSON.stringify(fm3, null, 1));
    assert.ok(fm3.some((f) => f.file.includes("RA-002") && /implements|pattern_scope/.test(f.message)), JSON.stringify(fm3, null, 1));

    // A candidate carries no state and no series identifier; a portfolio block has only its own fields.
    const cand = path.join(root, "candidates/event-sourced-ledger.md");
    writeFileSync(cand, readFileSync(cand, "utf8").replace("id: event-sourced-ledger", "id: AP-009").replace("  priority: medium\n", "  priority: medium\n  state: draft\n"));
    const uc = path.join(root, "demand/use-cases/UC-002-cancel/index.md");
    writeFileSync(uc, readFileSync(uc, "utf8").replace("  state: placeholder\n", "  state: placeholder\n  target_quarter: Q1\n  owner: someone\n"));
    r = run(ws);
    const files = r.findings.filter((f) => f.code === "FM-003").map((f) => f.file);
    assert.ok(files.some((f) => f.includes("event-sourced-ledger")), codes(r).join());
    assert.ok(files.some((f) => f.includes("UC-002")), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a diagram nothing declares, a separate summary and an unevidenced control are named", () => {
  const { ws, root } = workspace();
  try {
    const sbb = path.join(root, "solution/sbbs/SBB-001-agent-on-lambda");
    writeFileSync(path.join(sbb, "components.drawio"), "<mxfile>\n  <diagram name=\"Structure\"/>\n</mxfile>\n");
    writeFileSync(path.join(sbb, "components.svg"), "<svg/>");
    writeFileSync(path.join(root, "solution/abbs/ABB-001-agent/summary.md"), "# ABB-001 Agent summary\n");
    const page = path.join(sbb, "index.md");
    writeFileSync(page, readFileSync(page, "utf8") + "\n## Controls and Guardrails\n\n| Control | Description | Enforcement point | Mitigates |\n|---|---|---|---|\n| C-01 | One caller | 01 | LR-01 |\n");
    let r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "MOD-004" && f.file.endsWith("SBB-001-agent-on-lambda/index.md")), codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "MOD-005" && f.file.endsWith("ABB-001-agent/summary.md")), codes(r).join());
    assert.ok(r.findings.some((f) => f.code === "CTL-001" && f.file.endsWith("SBB-001-agent-on-lambda/index.md")), codes(r).join());
    assert.ok(r.findings.filter((f) => ["MOD-004", "MOD-005", "CTL-001"].includes(f.code)).every((f) => f.level === "warn"));
    writeFileSync(page, readFileSync(page, "utf8").replace("| Mitigates |\n|---|---|---|---|\n| C-01 | One caller | 01 | LR-01 |", "| Mitigates | Evidence |\n|---|---|---|---|---|\n| C-01 | One caller | 01 | LR-01 | none yet |"));
    r = run(ws);
    assert.ok(!codes(r).includes("CTL-001"), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a pattern step outside the use case it follows warns, and a missing name does not", () => {
  const { ws, root } = workspace();
  try {
    const uc = path.join(root, "demand/use-cases/UC-001-ask/index.md");
    const ap = path.join(root, "solution/patterns/AP-001-example/index.md");
    const original = readFileSync(ap, "utf8");
    const withSteps = (block) => original.replace(
      "serves: [UC-001]\n",
      "serves: [UC-001]\nscenarios:\n  - id: main\n    follows: UC-001/S1\n    steps:\n      - { step: \"1\", block: " + block + " }\n");
    writeFileSync(uc, readFileSync(uc, "utf8").replace(
      "realised_by: [AP-001, RA-001]\n",
      "realised_by: [AP-001, RA-001]\nsteps:\n  - { scenario: S1, step: \"1\", needs: ABB-001 }\n"));
    writeFileSync(ap, withSteps("ABB-009"));
    let r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "PAT-003" && f.message.includes("ABB-009")), codes(r).join("\n"));
    writeFileSync(ap, withSteps("ABB-001"));
    r = run(ws);
    assert.ok(!codes(r).includes("PAT-003"), codes(r).join());
    writeFileSync(uc, readFileSync(uc, "utf8").replace("steps:\n  - { scenario: S1, step: \"1\", needs: ABB-001 }\n", ""));
    r = run(ws);
    assert.ok(!codes(r).includes("PAT-003"), codes(r).join());
    writeFileSync(uc, readFileSync(uc, "utf8").replace(
      "realised_by: [AP-001, RA-001]\n",
      "realised_by: [AP-001, RA-001]\nsteps:\n  - { scenario: S1, step: \"1\", needs: ABB-001 }\n"));
    writeFileSync(ap, readFileSync(ap, "utf8").replace("steps:\n      - { step: \"1\", block: ABB-001 }\n", "steps:\n      - { step: \"1\" }\n"));
    r = run(ws);
    assert.ok(!codes(r).includes("PAT-003"), codes(r).join());
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("an omitted derived side is not a disagreement, and a present one that differs is", () => {
  const { ws, root } = workspace();
  try {
    const bc = path.join(root, "solution/contexts/BC-001-answering/index.md");
    const cap = path.join(root, "demand/capabilities/CAP-001-answering/index.md");
    writeFileSync(bc, readFileSync(bc, "utf8").replace("contains: [ABB-001]\n", ""));
    writeFileSync(cap, readFileSync(cap, "utf8").replace("realised_by_abbs: [ABB-001]\n", ""));
    let r = run(ws);
    assert.ok(!r.findings.some((f) => f.code === "REL-002" && (f.file.endsWith("BC-001-answering/index.md") || f.file.endsWith("CAP-001-answering/index.md"))), codes(r).join("\n"));
    const abb = readFileSync(path.join(root, "solution/abbs/ABB-001-agent/index.md"), "utf8");
    const dir = path.join(root, "solution/abbs/ABB-002-other");
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, "index.md"), abb.replaceAll("ABB-001", "ABB-002"));
    writeFileSync(bc, readFileSync(bc, "utf8").replace("part_of: PL-001\n", "part_of: PL-001\ncontains: [ABB-001]\n"));
    r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "REL-002" && f.file.endsWith("BC-001-answering/index.md") && f.message.includes("ABB-002")), r.findings.map((f) => `${f.code} ${f.message}`).join("\n"));
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a catalogue with no bounded contexts passes: the building block names its platform", () => {
  const { ws, root } = workspace();
  try {
    const edit = (rel, ...pairs) => {
      const f = path.join(root, rel);
      let t = readFileSync(f, "utf8");
      for (const [a, b] of pairs) { assert.ok(t.includes(a), `${rel}: ${a}`); t = t.replace(a, b); }
      writeFileSync(f, t);
    };
    rmSync(path.join(root, "solution/contexts/BC-001-answering"), { recursive: true });
    edit("solution/contexts.csv", ["BC-001,Answering,core,CAP-001,ABB-001,Team,,,active,contexts/BC-001-answering/index.md\n", ""]);
    edit("platform.md", ["contains_bounded_contexts: [BC-001]\n", ""]);
    edit("solution/abbs/ABB-001-agent/index.md", ["part_of: BC-001\n", "platform: PL-001\n"]);
    edit("solution/abbs.csv", ["Application,BC-001,", "Application,PL-001,"]);
    edit("runtime/services/SV-001-api/index.md", ["part_of: BC-001\n", ""]);
    edit("runtime/services.csv", ["function,BC-001,", "function,,"]);
    const r = run(ws);
    assert.deepEqual(r.findings.map((f) => `${f.code} ${f.file} ${f.message}`), []);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a bounded context may sit inside a product and hold solution building blocks", () => {
  const { ws, root } = workspace();
  try {
    const bc = path.join(root, "solution/contexts/BC-001-answering/index.md");
    const sbb = path.join(root, "solution/sbbs/SBB-001-agent-on-lambda/index.md");
    const abb = path.join(root, "solution/abbs/ABB-001-agent/index.md");
    const pl = path.join(root, "platform.md");
    writeFileSync(bc, readFileSync(bc, "utf8").replace("part_of: PL-001\n", "part_of: PRD-001\n").replace("contains: [ABB-001]", "contains: [SBB-001]"));
    writeFileSync(abb, readFileSync(abb, "utf8").replace("part_of: BC-001\n", "platform: PL-001\n"));
    writeFileSync(pl, readFileSync(pl, "utf8").replace("contains_bounded_contexts: [BC-001]\n", ""));
    let r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "REL-002" && f.message.includes("SBB-001")), codes(r).join("\n"));
    writeFileSync(sbb, readFileSync(sbb, "utf8").replace("realises: [ABB-001]\n", "part_of: BC-001\nrealises: [ABB-001]\n"));
    r = run(ws);
    assert.deepEqual(r.findings.filter((f) => f.code === "REL-002" || f.code.startsWith("FM")).map((f) => `${f.code} ${f.message}`), []);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("federated proxy ABBs and SBBs validate without duplicated internals and check their master namespace", () => {
  const { ws, root } = workspace();
  try {
    // Register an external catalogue namespace.
    const nsFile = path.join(root, "registers/identifier-namespaces.csv");
    writeFileSync(nsFile, readFileSync(nsFile, "utf8") + "ext,Enterprise Catalogue,no,https://ext.example.org/,,id/index.json,EA,Authoritative enterprise blocks\n");

    // Proxy ABB: carries assumed ports and federation.authoritative, omits mandatory_subabbs and realised_by (no CAL-001).
    const abbDir = path.join(root, "solution/abbs/ABB-002-api-gateway");
    mkdirSync(abbDir, { recursive: true });
    writeFileSync(path.join(abbDir, "index.md"), `---
kind: abb
id: ABB-002
title: "ABB-002 API Gateway"
${common()}category: "Integration"
part_of: BC-001
realises_capabilities: [CAP-001]
domains: [application, technology]
ports:
  - { id: "P01", name: "API ingress", direction: "provided", type: "request", contract: "HTTPS REST" }
federation:
  role: proxy
  authoritative: "ext:ABB-INT-001"
  authoritative_name: "API Gateway"
  owning_domain: "Enterprise Integration"
  owning_architect: "Lead EA"
  master_has_ports: false
  port_alignment: assumed
  redirect_on_publish: false
---

# ABB-002 API Gateway
`);
    writeFileSync(path.join(root, "solution/abbs.csv"), readFileSync(path.join(root, "solution/abbs.csv"), "utf8") + "ABB-002,API Gateway,APIGW,active,Integration,BC-001,,CAP-001,,,,abbs/ABB-002-api-gateway/index.md\n");

    // Proxy SBB: carries assumed ports and federation.authoritative, omits technologies and product_mapping.
    const sbbDir = path.join(root, "solution/sbbs/SBB-002-vault");
    mkdirSync(sbbDir, { recursive: true });
    writeFileSync(path.join(sbbDir, "index.md"), `---
kind: sbb
id: SBB-002
title: "SBB-002 HashiCorp Vault"
${common()}realises: [ABB-002]
ports:
  - { id: "P01", name: "Secret read", direction: "provided", type: "query", protocol: "HTTPS", contract: "KV v2" }
federation:
  role: proxy
  authoritative: "ext:SBB-SEC-002"
  authoritative_name: "HashiCorp Vault"
  master_has_ports: false
  port_alignment: assumed
  redirect_on_publish: true
---

# SBB-002 HashiCorp Vault
`);
    writeFileSync(path.join(root, "solution/sbbs.csv"), readFileSync(path.join(root, "solution/sbbs.csv"), "utf8") + "SBB-002,HashiCorp Vault,active,ABB-002,,,,,sbbs/SBB-002-vault/index.md\n");

    let r = run(ws);
    assert.deepEqual(r.findings.filter((f) => f.level === "error"), [], JSON.stringify(r.findings, null, 1));
    assert.ok(!r.findings.some((f) => f.code === "CAL-001" && f.file.includes("ABB-002")), "proxy ABB does not trigger CAL-001");

    // An extension keeps the full specification: role extends without technologies is an error.
    const sbbPath = path.join(sbbDir, "index.md");
    const proxySbb = readFileSync(sbbPath, "utf8");
    writeFileSync(sbbPath, proxySbb.replace("role: proxy", "role: extends"));
    r = run(ws);
    assert.ok(r.findings.some((f) => f.level === "error" && f.file.includes("SBB-002")), JSON.stringify(r.findings.filter((f) => f.file.includes("SBB-002")), null, 1));
    writeFileSync(sbbPath, proxySbb);

    // An unregistered namespace in federation.authoritative is caught as REL-003.
    const badPath = path.join(sbbDir, "index.md");
    writeFileSync(badPath, readFileSync(badPath, "utf8").replace("ext:SBB-SEC-002", "nope:SBB-SEC-002"));
    r = run(ws);
    assert.ok(r.findings.some((f) => f.code === "REL-003" && f.file.includes("SBB-002")), JSON.stringify(r.findings, null, 1));
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("architecture states: a good order passes, and each STA rule names what is wrong", () => {
  const { ws } = workspace();
  try {
    const root = path.join(ws, "docs", "architecture");
    const put = (id, fields, { status = "active" } = {}) => {
      const dir = path.join(root, "states", `${id}-s`);
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, "index.md"), `---\nkind: architecture-state\nid: ${id}\ntitle: "${id} State"\n${common().replace("status: active", `status: ${status}`)}${fields}---\n\n# ${id} State\n`);
    };
    const register = path.join(root, "states/states.csv");
    const empty = readFileSync(register, "utf8");
    writeFileSync(register, empty + "AST-001,State,baseline,,,active,AST-001-s/index.md\nAST-002,State,target,AST-001,,active,AST-002-s/index.md\n");
    const good = `position: target\nfollows: AST-001\nchanges:\n  - { id: AST-002-C1, element: SBB-009, change: add, title: "New block", capability: CAP-001 }\n  - { id: AST-002-C2, element: SBB-001, change: remove, replaced_by: SBB-009, after: [AST-002-C1] }\n`;
    put("AST-001", "position: baseline\n");
    const codes = (fields) => { put("AST-002", fields); return run(ws).findings.filter((f) => f.level === "error").map((f) => f.code); };
    assert.deepEqual(codes(good), []);
    for (const [code, from, to] of [
      ["STA-001", "follows: AST-001", "follows: AST-002"],
      ["STA-002", "position: target", "position: baseline"],
      ["STA-003", "id: AST-002-C2", "id: AST-003-C2"],
      ["STA-004", "after: [AST-002-C1]", "after: [AST-002-C7]"],
      ["STA-005", "element: SBB-001", "element: SBB-077"],
      ["STA-006", "capability: CAP-001", "capability: CAP-077"],
    ]) assert.ok(codes(good.replace(from, to)).includes(code), `${code} is reported`);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("products: one may depend on another by contract, and each PROD rule names what is wrong", () => {
  const { ws, root } = workspace();
  try {
    const home = path.join(root, "registers", "identifier-schemes.csv");
    writeFileSync(home, readFileSync(home, "utf8").replace("Product,demand/product.md", "Product,demand/{id}.md"));
    rmSync(path.join(root, "demand", "product.md"));
    const put = (id, fields) => writeFileSync(path.join(root, "demand", `${id}.md`), `---\nkind: product\nid: ${id}\ntitle: "${id} Example"\n${common()}platform: PL-001\n${fields}---\n\n# ${id}\n`);
    const user = `runs: [api]\nproduct_state: available\nofferings:\n  - { name: "Standard", outcome: "An answer", terms: "None", price: { amount: 0, reason: "A trial" } }\nports:\n  - { id: P01, direction: offered, contract: "answers", version: "1.0.0" }\n  - { id: P02, direction: needed, contract: "books", version: "2.0.0" }\ndepends_on:\n  - { product: PRD-002, version: "2.3.0", port: P02 }\nparts:\n  - { name: core, role: "Answers", elements: [SBB-001, api] }\nconnectors:\n  - { from: core, to: P01 }\n`;
    const supplier = `ports:\n  - { id: P01, direction: offered, contract: "books", version: "2.1.0" }\n`;
    const codes = (a, b) => { put("PRD-001", a); put("PRD-002", b); return run(ws).findings.map((f) => `${f.level} ${f.code}`); };
    assert.deepEqual(codes(user, supplier).filter((c) => /PROD|REL|FM/.test(c)), []);
    const now = (t) => t.replaceAll("direction: offered", "direction: provided").replaceAll("direction: needed", "direction: required");
    assert.deepEqual(codes(now(user), now(supplier)).filter((c) => /PROD|REL|FM/.test(c)), [], "provided and required are the words now");
    assert.deepEqual(codes(now(user), supplier).filter((c) => /PROD|REL|FM/.test(c)), [], "and either product may use the earlier ones");
    for (const [want, a, b] of [
      ["error PROD-001", user.replace("from: core", "from: shell"), supplier],
      ["error PROD-001", user.replace("id: P02", "id: P01"), supplier],
      ["error PROD-002", user, supplier.replace("ports:\n", "ports:\n  - { id: P02, direction: needed, contract: \"answers\", version: \"1.0.0\" }\n") + "depends_on:\n  - { product: PRD-001, version: \"1.0.0\", port: P02 }\n"],
      ["error PROD-003", user.replace("port: P02", "port: P01"), supplier],
      ["error PROD-003", user, supplier.replace('"books"', '"films"')],
      ["error PROD-003", user, supplier.replace("2.1.0", "3.0.0")],
      ["warn PROD-003", user.replace(/depends_on:\n.*\n/, ""), supplier],
      ["warn PROD-004", user.replace(/offerings:\n.*\n/, ""), supplier],
      ["error REL-001", user.replace("SBB-001, api", "SBB-077"), supplier],
      ["error REL-001", user.replace("product: PRD-002", "product: PRD-077"), supplier],
      ["error FM-003", user.replace(', reason: "A trial"', ""), supplier],
      ["error FM-003", user.replace("amount: 0", "amount: 5"), supplier],
    ]) assert.ok(codes(a, b).includes(want), `${want} is reported`);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("interfaces: a port names one that exists, and an SBB answers what its ABB provides", () => {
  const { ws, root } = workspace();
  try {
    const page = (dir) => path.join(root, dir, readdirSync(path.join(root, dir)).find((d) => d.startsWith("SBB-001") || d.startsWith("ABB-001")), "index.md");
    const [abb, sbb] = [page("solution/abbs"), page("solution/sbbs")];
    const [a0, s0] = [abb, sbb].map((f) => readFileSync(f, "utf8"));
    const withPorts = (text, ports) => text.replace(/^(ports|interfaces):\n(?:[ ]+.*\n)+/gm, "").replace(/\n---\n/, `\nports:\n${ports}\n---\n`);
    writeFileSync(path.join(root, "solution", "contracts.csv"), "id,name\nCT-001,Answers\n");
    const codes = (a, s) => { writeFileSync(abb, withPorts(a0, a)); writeFileSync(sbb, withPorts(s0, s)); return run(ws).findings.map((f) => `${f.level} ${f.code}`).filter((c) => /IFC|FM-003/.test(c)); };
    const offer = "  - { id: P01, name: answers, direction: provided, contract: CT-001 }";
    assert.deepEqual(codes(offer, offer), []);
    assert.deepEqual(codes(offer, offer.replace("P01", "P07")), [], "the same contract on another port is an answer");
    assert.deepEqual(codes(offer, "  - { id: P07, direction: provided, contract: other, abb_interface: P01 }"), [], "so is a port that names the ABB's");
    assert.deepEqual(codes(offer.replace("provided", "required"), offer.replace("P01", "P07").replace("CT-001", "other")), [], "an SBB may need less");
    assert.deepEqual(codes(offer, "  - { id: P07, direction: provided, contract: other }"), ["warn IFC-002"]);
    assert.deepEqual(codes(offer, offer.replace("CT-001", "CT-009")), ["error IFC-001"]);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});

test("a runtime agent's profile beside its service page is validated", () => {
  const { ws, root } = workspace();
  try {
    const file = path.join(root, "runtime/services/SV-001-api/agent-profile.yaml");
    const good = `agent_kind: runtime\nidentity: { id: api, name: "Answering agent" }\nmodel: { model: "any" }\nguardrails:\n  - { control: C-001, limit: "No more than 5 messages an hour", tier: T1, applies_to: action, change_path: human-approved }\n`;
    const codes = (text) => { writeFileSync(file, text); return run(ws).findings.filter((f) => f.code === "AGT-001").length; };
    assert.equal(codes(good), 0);
    assert.equal(codes(good.replace("control: C-001, limit: \"No more than 5 messages an hour\"", "standard_id: standard_P301_rate")), 0, "the earlier form is still read");
    assert.ok(codes(good.replace("tier: T1, ", "")) > 0);
    assert.ok(codes(good.replace("control: C-001, limit: \"No more than 5 messages an hour\", ", "")) > 0);
    assert.ok(codes("agent_kind: [") > 0);
  } finally { rmSync(ws, { recursive: true, force: true }); }
});
