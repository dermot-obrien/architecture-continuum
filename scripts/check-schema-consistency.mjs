#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Check that the front matter schemas are the one definition of what an artefact holds, and
 * that everything that names a kind or a field agrees with them.
 *
 *   1. Kinds: the envelope's list, one schema per kind (or a placeholder), the ontology's
 *      ArtefactKind and the kinds the architecture skill reads are the same list.
 *   2. Relations: both sides of every inverse the skill checks are fields of those kinds, and
 *      each side accepts the other kind's identifiers.
 *   3. Every field of a schema that holds another artefact's identifier is a relation the skill
 *      resolves, and every relation it resolves is a field of a schema.
 *   4. Every front matter example of the frontmatter standard, and every template, uses only
 *      fields its kind's schema has.
 *   5. Every field a skill flow, the traceability standard or the continuum's relationship
 *      table names exists in a schema.
 *
 * What is deliberately outside a schema is in ALLOWED below, each with its reason.
 *
 * Needs js-yaml, so it runs after `npm ci`. Usage: node scripts/check-schema-consistency.mjs
 */

import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as yaml from "js-yaml";
import { INVERSES, RELATION_FIELDS, SCHEME_KIND } from "../skills/architecture/src/continuum.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCHEMAS = path.join(ROOT, "standard", "schemas", "v1.1.0");
const read = (rel) => readFileSync(path.join(ROOT, rel), "utf8").replaceAll("\r\n", "\n");
const json = (abs) => JSON.parse(readFileSync(abs, "utf8"));

const ALLOWED = {
  /** Kinds with no schema of their own yet. */
  placeholderKinds: new Set(readdirSync(path.join(SCHEMAS, "_placeholders")).map((f) => f.replace(/\.schema\.json$/, ""))),
  /** Identifier fields the skill does not resolve, and why. */
  unresolved: {
    follows: "CAP-NNN/<flow> or UC-NNN/<scenario>: an identifier with a path, read by the stage flow and the PAT-003 check. On an architecture state, the state it comes after, read by STA-001",
  },
  /** Names a flow uses that are not front matter, and why. */
  names: {},
};

const problems = [];
const problem = (check, message) => problems.push(`${check}: ${message}`);

// ---------------------------------------------------------------- the schemas, read once

const envelope = json(path.join(SCHEMAS, "envelope.schema.json"));
const schemas = new Map([["envelope", envelope]]);
for (const f of readdirSync(SCHEMAS)) {
  if (f.endsWith(".schema.json") && f !== "envelope.schema.json") schemas.set(f.replace(".schema.json", ""), json(path.join(SCHEMAS, f)));
}

/** Resolve a $ref within the front matter schemas. */
function deref(node, doc) {
  let n = node, d = doc;
  while (n && n.$ref) {
    const [file, ptr = ""] = n.$ref.split("#");
    if (file) d = schemas.get(file.replace(".schema.json", ""));
    if (!d) return [null, null];
    n = ptr.split("/").filter(Boolean).reduce((x, k) => x?.[k], d);
  }
  return [n, d];
}

/** Every property a schema gives an object, through allOf, anyOf, oneOf, then and else: name to [node, doc] list. */
function properties(node, doc, out = new Map(), seen = new Set()) {
  const [n, d] = deref(node, doc);
  if (!n || seen.has(n)) return out;
  seen.add(n);
  for (const [k, v] of Object.entries(n.properties || {})) out.set(k, [...(out.get(k) || []), [v, d]]);
  for (const key of ["allOf", "anyOf", "oneOf"]) for (const sub of n[key] || []) properties(sub, d, out, seen);
  for (const key of ["then", "else"]) if (n[key]) properties(n[key], d, out, seen);
  return out;
}

const fieldsOf = new Map();
for (const [kind, s] of schemas) fieldsOf.set(kind, properties(s, s));
// The universal relations of the envelope hold on every kind (standard-frontmatter.md, 5.1).
const universal = Object.entries(envelope.$defs.universalRelations.properties);
for (const fields of fieldsOf.values()) for (const [name, node] of universal) if (!fields.has(name)) fields.set(name, [[node, envelope]]);

/** The identifier patterns a field accepts, at any depth of arrays and alternatives. */
function idPatterns(entries, depth = 0) {
  const out = new Set();
  for (const [node, doc] of entries) {
    const [n, d] = deref(node, doc);
    if (!n || depth > 6) continue;
    if (n.pattern) out.add(n.pattern);
    for (const key of ["allOf", "anyOf", "oneOf"]) for (const sub of n[key] || []) for (const p of idPatterns([[sub, d]], depth + 1)) out.add(p);
    if (n.items) for (const p of idPatterns([[n.items, d]], depth + 1)) out.add(p);
  }
  return out;
}

/** The field a dotted path reaches, as entries. */
function fieldAt(kind, dotted) {
  let fields = fieldsOf.get(kind);
  let entries = null;
  for (const part of dotted.split(".")) {
    entries = fields?.get(part);
    if (!entries) return null;
    fields = new Map();
    for (const [node, doc] of entries) for (const [k, v] of properties(node, doc)) fields.set(k, [...(fields.get(k) || []), ...v]);
  }
  return entries;
}

// ------------------------------------------------------------------------- 1. the kinds

const same = (label, a, b) => {
  for (const x of a) if (!b.has(x)) problem("kinds", `${x} is in the envelope and not in ${label}`);
  for (const x of b) if (!a.has(x)) problem("kinds", `${x} is in ${label} and not in the envelope`);
};
const kindNode = deref(fieldsOf.get("envelope").get("kind")[0][0], envelope)[0];
const KINDS = new Set(kindNode.enum);
const ownSchema = new Set([...schemas].filter(([, s]) => fieldsOf.get([...schemas].find(([, x]) => x === s)[0]).get("kind")?.some(([n]) => n.const)).map(([k]) => k));
same("the schemas and their placeholders", KINDS, new Set([...ownSchema, ...ALLOWED.placeholderKinds]));
const ontology = json(path.join(ROOT, "standard", "ontology", "architecture.schema.json"));
same("the ontology's ArtefactKind", KINDS, new Set(ontology.$defs.ArtefactKind.enum));
same("the kinds the architecture skill reads", KINDS, new Set(Object.values(SCHEME_KIND)));

// --------------------------------------------------------------------- 2. the inverses

const SAMPLE = {};
for (const kind of KINDS) {
  // The kind's own pattern, not the envelope's, which accepts any kind's.
  const patterns = [...idPatterns((fieldsOf.get(kind)?.get("id") || []).filter(([, doc]) => doc !== envelope))];
  SAMPLE[kind] = patterns;
}
/** An identifier of a kind, made from its pattern: PREFIX-001, or a slug. */
function sample(kind) {
  for (const p of SAMPLE[kind] || []) {
    const m = p.match(/^\^(?:\(\?:)?([A-Z]+)-/);
    if (m) return `${m[1]}-001`;
  }
  return "a-slug";
}
for (const [a, fa, b, fb] of INVERSES) {
  for (const [kind, field, other] of [[a, fa, b], [b, fb, a]]) {
    const entries = fieldAt(kind, field);
    if (!entries) { problem("inverses", `${kind} has no field ${field}, which the skill pairs with ${other}`); continue; }
    const patterns = [...idPatterns(entries)];
    const ids = other === "pattern" ? ["AP-001", "RA-001", "CL-001", "SA-001"] : other === "decision-record" ? ["DR-001", "ADR-001"] : other === "service" ? ["a-slug", "SV-001"] : [sample(other)];
    if (patterns.length && !ids.some((id) => patterns.some((p) => new RegExp(p).test(id)))) {
      problem("inverses", `${kind}.${field} does not accept a ${other} (${ids.join(", ")}): ${patterns.join(" ")}`);
    }
  }
}

// ----------------------------------------------------------- 3. identifiers and relations

const relationRoots = new Set([...RELATION_FIELDS].map((f) => f.split(".")[0]));
const artefactId = /\^\(?\??:?(?:PL|CAP|BC|ABB|SBB|OC|UC|PRD|FE|DN|ST|BA|DR|ADR|CN|TD|AP|RA|EN|BD|OU|LS|AST)\b/;
for (const [kind, fields] of fieldsOf) {
  for (const [name, entries] of fields) {
    if (name === "id" || name === "numeric_id") continue;
    if ([...idPatterns(entries)].some((p) => artefactId.test(p)) && !relationRoots.has(name) && !ALLOWED.unresolved[name]) {
      problem("relations", `${kind}.${name} holds identifiers and the skill never resolves them`);
    }
  }
}
for (const f of RELATION_FIELDS) {
  if (![...fieldsOf.keys()].some((kind) => fieldAt(kind, f))) problem("relations", `the skill resolves ${f}, which no schema has`);
}

// ------------------------------------------------------------- 4. examples and templates

function checkExample(where, fm) {
  if (!fm || typeof fm !== "object" || !SCHEME_KIND[fm.kind]) return;
  const known = fieldsOf.get(SCHEME_KIND[fm.kind]);
  if (!known) return;
  for (const k of Object.keys(fm)) if (!known.has(k) && !fieldsOf.get("envelope").has(k)) problem("examples", `${where}: ${fm.kind} has no field ${k}`);
}
/** YAML keeps a choice written a | b | c as its first value, so an example of choices parses. */
const firstChoice = (t) => t.split("\n").map((l) => l.replace(/^(\s*[\w-]+:\s*)([^#\n]*?)(\s+\|\s+[^#\n]+)(#.*)?$/, "$1$2")).join("\n");
const standard = read("standard/standard-frontmatter.md");
for (const m of standard.matchAll(/```yaml\n([\s\S]*?)```/g)) {
  const line = standard.slice(0, m.index).split("\n").length;
  const text = firstChoice(m[1].replace(/^---\n/, "").replace(/\n---[\s\S]*$/, "\n"));
  if (!/^kind:/m.test(text)) continue;
  if (/^\.\.\.$/m.test(text)) continue; // an excerpt
  try { checkExample(`standard-frontmatter.md:${line}`, yaml.load(text)); }
  catch (e) { problem("examples", `standard-frontmatter.md:${line} does not parse: ${e.reason}`); }
}
const templates = path.join(ROOT, "skills", "architecture", "assets", "templates");
for (const f of readdirSync(templates).filter((x) => x.endsWith(".md"))) {
  const fm = readFileSync(path.join(templates, f), "utf8").replaceAll("\r\n", "\n").match(/^---\n([\s\S]*?)\n---/)?.[1];
  if (!fm) continue;
  // A template serves the kinds its name says: the pattern's, or both building blocks'.
  const known = new Set((f.startsWith("pattern") ? ["pattern"] : ["abb", "sbb"]).flatMap((k) => [...fieldsOf.get(k).keys()]));
  for (const m of fm.matchAll(/^(?:# )?([a-z][a-z_]*):(?=\s|$)/gm)) if (!known.has(m[1])) problem("examples", `template ${f}: no schema it serves has ${m[1]}`);
}

// building_block says what a block is: every exemplar and template uses the schema's words.
const words = { ABB: null, SBB: null };
for (const k of ["abb", "sbb"]) words[k.toUpperCase()] = deref(...fieldAt(k, "building_block.abstraction")[0])[0].const;
for (const [rel, type, word] of blockWords()) {
  if (word.includes("|") ? word !== `${words.ABB} | ${words.SBB}` : word !== words[type]) problem("examples", `${rel}: building_block.abstraction ${word} for type ${type}; the schemas say ${words.ABB} for an ABB and ${words.SBB} for an SBB`);
}
function* blockWords() {
  const walk = function* (dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) yield* walk(path.join(dir, e.name));
      else if (e.name.endsWith(".md")) yield path.join(dir, e.name);
    }
  };
  for (const base of ["standard", "examples", "skills/architecture/assets"]) for (const abs of walk(path.join(ROOT, base))) {
    const m = readFileSync(abs, "utf8").replaceAll("\r\n", "\n").match(/^building_block:\n\s+type: "?<?([^">\n]+?)>?"?\n\s+abstraction: "?<?([^">#\n]+?)>?"?\s*(?:#.*)?$/m);
    if (m) yield [path.relative(ROOT, abs).replaceAll("\\", "/"), m[1], m[2]];
  }
}

// ----------------------------------------------------------------- 5. fields named in prose

const names = new Set();
const collect = (node) => {
  if (Array.isArray(node)) { node.forEach(collect); return; }
  if (!node || typeof node !== "object") return;
  for (const [k, v] of Object.entries(node)) {
    if (k === "properties") Object.keys(v).forEach((p) => names.add(p));
    if (k === "enum" || k === "const") [v].flat().forEach((x) => names.add(String(x)));
    collect(v);
  }
};
for (const s of schemas.values()) collect(s);
collect(ontology);
collect(json(path.join(ROOT, "standard", "ontology", "ontology-schema.json")));
for (const f of readdirSync(path.join(ROOT, "standard", "assessment", "schemas"))) collect(json(path.join(ROOT, "standard", "assessment", "schemas", f)));
const flows = "skills/architecture/references/flows";
const prose = [...readdirSync(path.join(ROOT, flows)).map((f) => `${flows}/${f}`), "skills/architecture/SKILL.md", "skills/architecture/references/traceability.md",
  "standard/standard-traceability.md", "standard/contexts/standard-bounded-context.md", "standard/continuum.md", "standard/structuring-ontology.md"];
for (const rel of prose) {
  const seen = new Set();
  for (const m of read(rel).matchAll(/`([a-z]+(?:_[a-z]+)+)(?:\[\])?(?:[.:][^`]*)?`/g)) {
    if (names.has(m[1]) || ALLOWED.names[m[1]] || seen.has(m[1])) continue;
    seen.add(m[1]);
    problem("prose", `${rel} names ${m[1]}, which no schema has`);
  }
}

if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`\n${problems.length} disagreement${problems.length === 1 ? "" : "s"} with the schemas`);
  process.exit(1);
}
console.log(`the schemas, the ontology, the skill, its flows and templates, and the standards agree: ${KINDS.size} kinds, ${INVERSES.length} inverse relations, ${RELATION_FIELDS.size} relation fields`);
