#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Check the layering of the three frameworks: Architecture Continuum depends only on
 * Delivery Planning, Delivery Planning only on AI-Assisted Work, and a lower framework
 * names nothing of a higher one (standard/structuring-ontology.md, "Three frameworks, one direction of dependency").
 *
 * Always, from this repository alone:
 *   1. bundle.json extends only the delivery ontology, and the vendored copy in
 *      scripts/vendor/ satisfies the range.
 *   2. Every $ref from standard/ontology/architecture.schema.json to another framework goes to
 *      the delivery ontology, never to the work ontology, and names a $defs entry the
 *      vendored copy has.
 *   3. Every $ref from the vendored delivery ontology to the work ontology names a
 *      $defs entry the vendored work ontology has.
 *   4. Neither vendored lower ontology names a continuum concept, outside the parts it
 *      marks deprecated.
 *
 * With --delivery <dir> and --work <dir>, clones of the two lower repositories, it also
 * reads their docs and skills for a higher framework's terms and compares what it finds
 * with scripts/layering-baseline.json, file by file. A file with more matches than its
 * baseline fails; one with fewer is reported, so the baseline can be lowered with
 * --write-baseline. The baseline lists what is accepted for now and why. A line that
 * records history or a deprecation is not a use; nor, in a .json file, is a line in an
 * object marked "deprecated": true within three lines of it.
 *
 * Zero dependencies. Usage:
 *   node scripts/check-layering.mjs
 *   node scripts/check-layering.mjs --delivery ../delivery-planning --work ../ai-assisted-work [--write-baseline]
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DELIVERY = "pkg:generic/dermot-obrien/delivery-planning/delivery-ontology";
const WORK = "pkg:generic/dermot-obrien/ai-assisted-work/work-ontology";
const BASELINE = path.join(ROOT, "scripts", "layering-baseline.json");

/** Terms of the continuum that the two lower frameworks must not use. */
export const CONTINUUM_TERMS = [
  /architecture[- ]continuum/i,
  /AI-Assisted Architecture/,
  /\bPL-(?:[0-9]+|NNN)\b/,
  /\bCAP-(?:[0-9]+|NNN)\b/,
  /\b[AS]BB-(?:[0-9]+|NNN)\b/,
  /\bOC-(?:[0-9]+|NNN)\b/,
  /\bdefinition ladder\b/i,
  /\bbuilding blocks?\b/i,
  /\b[AS]BBs?\b/,
  /\bbounded contexts?\b/i,
  /\barchitecture (?:catalogue|elements?)\b/i,
];

/** Terms of Delivery Planning that AI-Assisted Work must not use. */
export const DELIVERY_TERMS = [
  /delivery[- ]planning/i,
  /\bquarter-planning\b/,
  /\bstage-grid\b/,
  /\bcapability increments?\b/i,
  /\b(?:budget|planned)_points\b/,
  /\bFRQ-(?:[0-9]+|NNN)\b/,
  /\bdeliverables\.yaml\b/,
  /\bcapacity\.yaml\b/,
];

/** Lines that only record history or a deprecation are not a use of a term. */
const EXEMPT_LINE = /deprecat|\bWas:/i;
/** Files that record history, not current behaviour. */
const EXEMPT_PATH = /(^|\/)(CHANGELOG\.md|NOTICE|LICENSE[^/]*|change\/|node_modules\/|vendor\/|\.git\/|docs\/about\/design-decisions\.md)/;

function parseArgs(argv) {
  const a = { delivery: null, work: null, writeBaseline: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--delivery") a.delivery = argv[++i];
    else if (argv[i] === "--work") a.work = argv[++i];
    else if (argv[i] === "--write-baseline") a.writeBaseline = true;
    else if (argv[i] === "-h" || argv[i] === "--help") { console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0]); process.exit(0); }
    else { console.error(`unknown argument ${argv[i]}`); process.exit(2); }
  }
  if (!!a.delivery !== !!a.work) { console.error("give --delivery and --work together"); process.exit(2); }
  return a;
}

const json = (p) => JSON.parse(readFileSync(p, "utf8"));
const versionOf = (id) => (id.match(/@([0-9]+)\.([0-9]+)\.([0-9]+)$/) || []).slice(1).map(Number);

/** Whether version v (three numbers) satisfies a caret range like ^1.7.0. */
export function satisfies(v, range) {
  const m = range.match(/^\^([0-9]+)\.([0-9]+)\.([0-9]+)$/);
  if (!m || v.length !== 3) return false;
  const r = m.slice(1).map(Number);
  if (v[0] !== r[0]) return false;
  if (r[0] === 0 && v[1] !== r[1]) return false;
  return v[1] > r[1] || (v[1] === r[1] && v[2] >= r[2]);
}

function refs(node, out = []) {
  if (Array.isArray(node)) node.forEach((n) => refs(n, out));
  else if (node && typeof node === "object") {
    if (typeof node.$ref === "string") out.push(node.$ref);
    Object.values(node).forEach((n) => refs(n, out));
  }
  return out;
}

/** Strings a schema says about itself, skipping any subtree marked deprecated. */
function schemaText(node, where, out = []) {
  if (Array.isArray(node)) node.forEach((n, i) => schemaText(n, `${where}/${i}`, out));
  else if (node && typeof node === "object") {
    if (node.deprecated === true) return out;
    for (const [k, v] of Object.entries(node)) {
      if (k === "$ref" || k === "$id") continue;
      if (typeof v === "string") out.push([`${where}/${k}`, v]);
      else schemaText(v, `${where}/${k}`, out);
      if (k !== "$defs" && k !== "properties") continue;
      for (const name of Object.keys(v || {})) if (!(v[name] && v[name].deprecated === true)) out.push([`${where}/${k}/${name}`, name]);
    }
  }
  return out;
}

const problems = [];
const notes = [];

function checkStructure() {
  const bundle = json(path.join(ROOT, "bundle.json"));
  const extendsList = (bundle.ontology && bundle.ontology.extends) || [];
  const delivery = json(path.join(ROOT, "scripts", "vendor", "delivery.schema.json"));
  const work = json(path.join(ROOT, "scripts", "vendor", "work.schema.json"));

  if (extendsList.length !== 1 || extendsList[0].purl !== DELIVERY) {
    problems.push(`bundle.json: the ontology must extend only ${DELIVERY}, found ${JSON.stringify(extendsList.map((e) => e.purl))}`);
  } else if (!satisfies(versionOf(delivery.$id), extendsList[0].range)) {
    problems.push(`scripts/vendor/delivery.schema.json is ${delivery.$id}, outside bundle.json's range ${extendsList[0].range}`);
  }

  const module = json(path.join(ROOT, bundle.ontology.path));
  for (const r of refs(module)) {
    if (!r.startsWith("pkg:")) continue;
    const [base, frag] = r.split("#");
    const def = (frag || "").replace(/^\/\$defs\//, "");
    if (base === WORK) problems.push(`${bundle.ontology.path}: ${r} reaches the work ontology directly; reach it through the delivery ontology`);
    else if (base !== DELIVERY) problems.push(`${bundle.ontology.path}: ${r} names a framework this bundle does not extend`);
    else if (!(delivery.$defs || {})[def]) problems.push(`${bundle.ontology.path}: ${r} names a type the vendored delivery ontology lacks`);
  }

  for (const r of refs(delivery)) {
    if (!r.startsWith("pkg:")) continue;
    const [base, frag] = r.split("#");
    const def = (frag || "").replace(/^\/\$defs\//, "");
    if (base !== WORK) problems.push(`vendored delivery ontology: ${r} names a framework other than the work ontology`);
    else if (!(work.$defs || {})[def]) problems.push(`vendored delivery ontology: ${r} names a type the vendored work ontology lacks`);
  }

  for (const [file, schema, terms] of [
    ["delivery.schema.json", delivery, CONTINUUM_TERMS],
    ["work.schema.json", work, [...CONTINUUM_TERMS, ...DELIVERY_TERMS]],
  ]) {
    for (const [where, text] of schemaText(schema, "")) {
      if (EXEMPT_LINE.test(text)) continue;
      const hit = terms.find((t) => t.test(text));
      if (hit) problems.push(`scripts/vendor/${file} ${where}: names a higher framework's concept (${hit.source})`);
    }
  }
}

const DEPRECATED_TRUE = /"deprecated"\s*:\s*true/;
const NEAR = 3;

/** Net change in brace depth across one line, ignoring braces inside JSON strings. */
function braceDelta(line) {
  let d = 0, inString = false;
  for (let k = 0; k < line.length; k++) {
    const ch = line[k];
    if (inString) {
      if (ch === "\\") k++;
      else if (ch === '"') inString = false;
    } else if (ch === '"') inString = true;
    else if (ch === "{") d++;
    else if (ch === "}") d--;
  }
  return d;
}

/**
 * Whether line i of a JSON file sits in an object marked "deprecated": true on a line within
 * NEAR lines of it, in the same object or an enclosing one. Simple on purpose: it reads brace
 * depth line by line between the two, so the enclosing object must not close between them.
 */
export function inDeprecatedJsonObject(lines, i) {
  for (let j = Math.max(0, i - NEAR); j <= Math.min(lines.length - 1, i + NEAR); j++) {
    if (j === i || !DEPRECATED_TRUE.test(lines[j])) continue;
    let depth = 0, same = true;
    if (j < i) {
      // From the marker down to line i: line i is inside the marked object unless it closes first.
      const m = DEPRECATED_TRUE.exec(lines[j]);
      depth = braceDelta(lines[j].slice(m.index + m[0].length));
      if (depth < 0) same = false;
      for (let k = j + 1; k < i && same; k++) { depth += braceDelta(lines[k]); if (depth < 0) same = false; }
    } else {
      // From line i down to the marker: the marker must be in line i's own object, not a child of it.
      for (let k = i + 1; k < j && same; k++) { depth += braceDelta(lines[k]); if (depth < 0) same = false; }
      if (depth !== 0) same = false;
    }
    if (same) return true;
  }
  return false;
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { if (!/^(\.git|node_modules|__pycache__|\.venv)$/.test(name)) walk(p, out); }
    else if (/\.(md|json|ya?ml|toml|mjs|js|py)$/.test(name)) out.push(p);
  }
  return out;
}

function scan(repo, label, terms) {
  const counts = {};
  for (const file of walk(repo)) {
    const rel = path.relative(repo, file).split(path.sep).join("/");
    if (EXEMPT_PATH.test(rel)) continue;
    let n = 0;
    const lines = readFileSync(file, "utf8").split("\n");
    const isJson = rel.endsWith(".json");
    for (const [i, line] of lines.entries()) {
      if (EXEMPT_LINE.test(line)) continue;
      if (isJson && inDeprecatedJsonObject(lines, i)) continue;
      for (const t of terms) n += (line.match(new RegExp(t.source, t.flags.includes("g") ? t.flags : t.flags + "g")) || []).length;
    }
    if (n) counts[`${label}/${rel}`] = n;
  }
  return counts;
}

function checkRepos(args) {
  for (const [dir, name] of [[args.delivery, "delivery-planning"], [args.work, "ai-assisted-work"]]) {
    if (!existsSync(path.join(dir, "bundle.json"))) { console.error(`${dir}: no bundle.json; give a clone of ${name}`); process.exit(2); }
  }
  const found = {
    ...scan(args.delivery, "delivery-planning", CONTINUUM_TERMS),
    ...scan(args.work, "ai-assisted-work", [...CONTINUUM_TERMS, ...DELIVERY_TERMS]),
  };
  const baseline = existsSync(BASELINE) ? json(BASELINE) : { files: {} };
  const files = baseline.files || {};
  if (args.writeBaseline) {
    const next = {};
    for (const [f, n] of Object.entries(found).sort()) next[f] = { count: n, why: (files[f] && files[f].why) || "TODO: say why this is accepted for now" };
    writeFileSync(BASELINE, JSON.stringify({ ...baseline, files: next }, null, 2) + "\n");
    console.log(`layering: wrote ${Object.keys(next).length} files to scripts/layering-baseline.json`);
    return;
  }
  for (const [f, n] of Object.entries(found)) {
    const allowed = files[f] ? files[f].count : 0;
    if (n > allowed) problems.push(`${f}: ${n} use(s) of a higher framework's terms, baseline ${allowed}`);
    else if (n < allowed) notes.push(`${f}: ${n} use(s), below the baseline ${allowed}; lower it with --write-baseline`);
  }
  for (const f of Object.keys(files)) if (!found[f]) notes.push(`${f}: no uses left; drop it with --write-baseline`);
  for (const [f, e] of Object.entries(files)) if (/^TODO/.test(e.why || "")) problems.push(`scripts/layering-baseline.json ${f}: give the reason it is accepted`);
}

const args = parseArgs(process.argv.slice(2));
checkStructure();
if (args.delivery) checkRepos(args);
for (const n of notes) console.log(`  note ${n}`);
for (const p of problems) console.log(`  FAIL ${p}`);
if (problems.length) { console.log(`layering: ${problems.length} problem(s)`); process.exit(1); }
console.log(args.delivery ? "layering: the chain holds, and the lower bundles add no new uses of a higher one's terms" : "layering: the chain holds in this repository and its vendored copies");
