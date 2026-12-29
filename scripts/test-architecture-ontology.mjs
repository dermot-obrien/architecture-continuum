#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Test standard/ontology/architecture.schema.json: the base ontology's worked example still
 * validates through it, entity by entity, and its profiles of the delivery layer accept a
 * work item, activity and increment that change architecture and refuse what they should.
 *
 * Zero dependencies: it uses scripts/validate-bundle.mjs, which resolves the work layer
 * and the delivery layer from scripts/vendor/ and the base ontology from standard/ontology/.
 *
 * Usage: node scripts/test-architecture-ontology.mjs
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Registry, validate } from "./validate-bundle.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = new Registry();
registry.addDir(path.join(ROOT, "scripts", "vendor"));
const BASE = registry.addFile(path.join(ROOT, "standard", "ontology", "ontology-schema.json"));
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

// The base ontology's worked example, whole and entity by entity through the module.
const example = JSON.parse(readFileSync(path.join(ROOT, "standard", "ontology", "example-identity-platform.json"), "utf8"));
// The test sets the version to the schema's const, so it does not depend on the example
// keeping pace with the base ontology's version.
const base = registry.byId.get(BASE);
expect("the worked example validates against the base ontology", { ...example, version: base.properties.version.const ?? example.version }, BASE, true);
const entities = {
  platform: "Platform",
  capability: "Capability",
  component: "Component",
  driver: "Driver",
  change: "Change",
  transition: "Transition",
  risk: "Risk",
  standard: "Standard",
  interface: "Interface",
};
for (const [key, def] of Object.entries(entities)) {
  (example[key] ?? []).forEach((item, i) => expect(`example ${key}[${i}] is an architecture ${def}`, item, `${MODULE}#/$defs/${def}`, true));
}

// Architecture work on the work layer.
const work = {
  schema_version: 3,
  version: 1,
  work_item_id: "WI-010",
  title: "Decide the identity broker",
  type: "architecture",
  status: "in_progress",
  work_item_level: "epic",
  advances_criterion_ids: ["OC-001-M1"],
  deliverables: [
    { id: "WI-010-D1", name: "Broker decision", state: "accepted", artefact_kind: "decision-record", artefact_ids: ["DR-004"] },
    { id: "WI-010-D2", name: "Broker building block", state: "drafted", artefact_kind: "abb", artefact_ids: ["ABB-012"] },
  ],
  activities: [
    { id: "WI-010-A1", title: "Record the decision", produces: "WI-010-D1", status: "completed" },
    { id: "WI-010-A2", title: "Specify the building block", produces: "WI-010-D2", status: "in_progress" },
  ],
};
const ARCH = `${MODULE}#/$defs/ArchitectureWork`;
const clone = () => JSON.parse(JSON.stringify(work));
expect("a work item producing a Decision Record and an ABB is ArchitectureWork", work, ARCH, true);

let x = clone();
x.deliverables[0].artefact_kind = "memo";
expect("an artefact kind the metamodel does not name is refused", x, ARCH, false);
x = clone();
x.advances_criterion_ids = ["OC-001"];
expect("a criterion that is not an outcome measure is refused", x, ARCH, false);
x = clone();
delete x.activities[1].produces;
expect("the work layer still applies: a schema version 3 activity must name what it produces", x, ARCH, false);
x = clone();
x.deliverables[1].state = "done";
expect("the work layer still applies: a product state it does not know is refused", x, ARCH, false);

// The architecture fields the work layer deprecated, held here as profiles of the delivery layer.
x = clone();
x.platform = "PL-003";
x.context_ids = ["orders", "BC-001"];
x.evidence_control_ids = ["C-12"];
x.activities[1].capability = "CAP-021";
x.activities[1].architecture_building_block = "ABB-012";
x.activities[1].solution_building_block = "SBB-004";
x.activities[1].deployable_unit_ids = ["identity-broker", "SV-002"];
x.activities[1].control_ids = ["C-3"];
expect("an epic and activity carrying their architecture fields are ArchitectureWork", x, ARCH, true);
x.platform = "Identity";
expect("an epic's platform that is not PL-NNN is refused", x, ARCH, false);
x = clone();
x.activities[1].capability = "identity";
expect("an activity's capability that is not CAP-NNN is refused", x, ARCH, false);
x = clone();
x.activities[1].deployable_unit_ids = ["Identity Broker"];
expect("a deployable unit that is neither a slug nor SV-NNN is refused", x, ARCH, false);
const INC = `${MODULE}#/$defs/ArchitectureIncrement`;
const increment = { id: "CI-2027-Q1-1", lane: "CAP-021", period: "2027-Q1", platform: "PL-003", epic_ids: ["WI-010"], initiative_ids: ["IN-002"], element_ids: ["ABB-012", "identity-broker"] };
expect("an increment with a capability lane, a platform and elements is an ArchitectureIncrement", increment, INC, true);
expect("an increment's platform that is not PL-NNN is refused", { ...increment, platform: "Identity" }, INC, false);
expect("the delivery layer still applies: an increment needs a period", (({ period, ...rest }) => rest)(increment), INC, false);
expect("a team, as the delivery layer defines it", { id: "TM-1", name: "Identity", type: "platform" }, `${MODULE}#/$defs/Team`, true);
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
