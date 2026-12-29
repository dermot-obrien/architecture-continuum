#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Test standard/ontology/architecture.schema.json: its states, changes, teams and roles
 * accept and refuse what they should, and it refers to nothing outside this repository.
 *
 * Zero dependencies: it uses scripts/validate-bundle.mjs.
 *
 * Usage: node scripts/test-architecture-ontology.mjs
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Registry, validate } from "./validate-bundle.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = new Registry();
const MODULE = registry.addFile(path.join(ROOT, "standard", "ontology", "architecture.schema.json"));

let failed = 0;
function expect(label, value, ref, ok) {
  const r = registry.resolve(ref, null);
  if (!r) {
    failed++;
    console.log(` FAIL  ${label}: ${ref} does not resolve`);
    return;
  }
  const errors = validate(value, r.schema, registry, r.root);
  const pass = ok ? errors.length === 0 : errors.length > 0;
  console.log(`${pass ? "  ok  " : " FAIL "} ${label}`);
  if (!pass) {
    failed++;
    if (ok) for (const e of errors.slice(0, 10)) console.log(`        ${e.path}: ${e.message}`);
    else console.log("        was accepted, and should have been refused");
  }
}

// It stands alone: bundle.json extends no ontology, and every reference stays in this repository.
const bundle = JSON.parse(readFileSync(path.join(ROOT, "bundle.json"), "utf8"));
const outside = [...readFileSync(path.join(ROOT, bundle.ontology.path), "utf8").matchAll(/"\$ref":\s*"([^"#]+)/g)].map((m) => m[1]);
const alone = !bundle.ontology.extends?.length && outside.length === 0;
console.log(`${alone ? "  ok  " : " FAIL "} the ontology extends nothing and refers to nothing outside this repository`);
if (!alone) { failed++; console.log(`        ${JSON.stringify({ extends: bundle.ontology.extends, outside })}`); }

const STATE = `${MODULE}#/$defs/ArchitectureState`;
const change = { id: "AST-002-C1", element: "SBB-004", change: "add", title: "Managed identity provider", capability: "CAP-001" };
const state = { id: "AST-002", title: "One identity provider", position: "transitional", follows: "AST-001", scope: ["PL-001"], changes: [change, { id: "AST-002-C2", element: "PRD-001", change: "change", to_version: "2.0.0", after: ["AST-002-C1"] }] };
expect("a transitional state with a block added and a product changed is an ArchitectureState", state, STATE, true);
expect("a position outside the three is refused", { ...state, position: "planned" }, STATE, false);
expect("a state's id that is not AST-NNN is refused", { ...state, id: "2027-Q1" }, STATE, false);
const CHANGE = `${MODULE}#/$defs/ArchitectureChange`;
expect("a change names one element", (({ element, ...rest }) => rest)(change), CHANGE, false);
expect("a change is add, change or remove", { ...change, change: "migrate" }, CHANGE, false);
expect("a change's id carries its state's", { ...change, id: "C1" }, CHANGE, false);
expect("a team with a Team Topologies type", { id: "TM-1", name: "Identity", type: "platform" }, `${MODULE}#/$defs/Team`, true);
expect("a team type outside Team Topologies is refused", { id: "TM-1", name: "Identity", type: "tribe" }, `${MODULE}#/$defs/Team`, false);

const ROLE = `${MODULE}#/$defs/Role`;
const role = { id: "RL-001", name: "Product lead", product: "PRD-005", area: "strategy", kind: "product", reliance: "owned", finops_persona: "product", owns: ["OC-001", "identity-broker"], capabilities: [{ capability: "CAP-021", responsibility: "accountable" }] };
expect("a product role in one of the ten areas is a Role", role, ROLE, true);
expect("an area outside the ten is refused", { ...role, area: "marketing" }, ROLE, false);
expect("a role's product that is not PRD-NNN is refused", { ...role, product: "Identity" }, ROLE, false);
expect("a product role relied on as anything but owned is refused", { ...role, reliance: "contracted" }, ROLE, false);
expect("a platform role relied on through a contract is a Role", { ...role, id: "RL-002", name: "Edge", area: "operate", kind: "platform", reliance: "contracted", finops_persona: null, capabilities: [{ capability: "CAP-030", responsibility: "provides" }] }, ROLE, true);
expect("a platform role cannot be owned by the product", { ...role, id: "RL-002", kind: "platform", reliance: "owned" }, ROLE, false);
expect("a role id that is not RL-NNN is refused", { ...role, id: "lead" }, ROLE, false);
expect("a capability served with a responsibility outside the four is refused", { ...role, capabilities: [{ capability: "CAP-021", responsibility: "owns" }] }, ROLE, false);
expect("a role serves capabilities by CAP-NNN", { ...role, capabilities: [{ capability: "Identity", responsibility: "accountable" }] }, ROLE, false);
const ASSIGN = `${MODULE}#/$defs/RoleAssignment`;
expect("a team accountable for a role is a RoleAssignment", { role: "RL-001", team: "TM-1", accountability: "accountable", from: "2026-12-23" }, ASSIGN, true);
expect("an agent responsible for work in a role is a RoleAssignment", { role: "RL-001", agent: "agent-docs", accountability: "responsible", from: "2026-12-23" }, ASSIGN, true);
expect("an agent is never accountable", { role: "RL-001", agent: "agent-docs", accountability: "accountable", from: "2026-12-23" }, ASSIGN, false);
expect("an assignment names a team or an agent, not both", { role: "RL-001", team: "TM-1", agent: "agent-docs", accountability: "responsible", from: "2026-12-23" }, ASSIGN, false);
console.log(failed ? `\n${failed} failure(s).` : "\narchitecture.schema.json: all cases pass.");
process.exit(failed ? 1 : 0);
