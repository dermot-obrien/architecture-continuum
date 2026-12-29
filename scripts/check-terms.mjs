#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Check for retired terms: words, identifiers and links that the structuring ontology
 * (standard/structuring-ontology.md) or a rename replaced, still used as if current.
 *
 * The layering check (check-layering.mjs) asks whether a lower framework names a higher
 * one. This check asks a different question: whether any page, diagram, schema, script or
 * skill still describes the model the way it was before the change. It reads every file git
 * tracks in this repository, and with --delivery <dir> and --work <dir> every file in clones
 * of the two lower repositories too.
 *
 * A line is not reported when it says it is about the past: it contains "deprecated",
 * "superseded", "formerly", "retired" or "trademark". Anything else that stays is listed in
 * scripts/terms-allowlist.json with the reason it stays, by repository, file (a glob) and term.
 * An allowlist entry that no longer matches anything is reported too, so the list stays honest.
 *
 * Zero dependencies. Usage:
 *   node scripts/check-terms.mjs
 *   node scripts/check-terms.mjs --delivery ../delivery-planning --work ../ai-assisted-work
 * Exit 0 clean, 1 a retired term in use or a stale allowlist entry, 2 usage.
 */

import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALLOWLIST = path.join(ROOT, "scripts", "terms-allowlist.json");

/** Retired terms. `unless` is a pattern that, on the same line, shows the use is current. */
export const TERMS = [
  { id: "platform-landscape", re: /\bplatform[- ]landscape\b/i, why: "the enterprise and its bands replaced the platform landscape" },
  { id: "landscape-id", re: /\bLS-(?:[0-9]{3}|NNN)\b/, why: "the landscape kind is deprecated; an enterprise (EN-NNN) holds bands (BD-NNN)" },
  { id: "layer-id", re: /\bLY-(?:[0-9]+|n)\b/, why: "landscape layers are deprecated; a platform names its band" },
  { id: "landscape-field", re: /\bcontext\.landscape\b|^\s*landscape:\s/, why: "a design names context.enterprise and context.band; a platform names band" },
  { id: "landscape-ranking", re: /\b(?:down|up|across) the landscape\b|\blandscape'?s? (?:`?dependencies`?|layers?)\b|\blandscape layers?\b/i, why: "platforms are ranked by band, and their dependencies read from the context map" },
  { id: "layers-of-platforms", re: /\b(?:holds?|held), in layers\b|\blayers? of platforms\b|\bplatform layers?\b|\bplatformLayers\b|(?:platform|PL-)[^.]*\b(?:higher|lower) layers?\b|\b(?:higher|lower) layers?\b[^.]*(?:platform|PL-)/i, unless: /\b(?:its|a|the|one) platform'?s? (?:own )?layers?\b|\binside (?:a|the|its) platform\b|\bof its platform\b|\bontology\b/i, why: "platforms sit in bands; layers are inside a platform" },
  { id: "continuum-extends-work", re: /\bextends? (?:the |AAW's |AI-Assisted Work's )?work ontology\b/i, unless: /\bdeliver/i, why: "the continuum extends Delivery Planning, which extends the work ontology" },
  { id: "old-product-name", re: /\bAI-Assisted Architecture\b|\bAAA\b/, why: "the bundle is Architecture Continuum" },
  { id: "old-repository", re: /github\.com\/dermot-obrien\/ai-assisted-architecture\b/, why: "the repository is dermot-obrien/architecture-continuum" },
];

const PAST = /deprecated|superseded|formerly|retired|trademark/i;
const BINARY = /\.(?:png|jpe?g|gif|ico|pdf|woff2?|ttf|zip|gz|lock)$/i;

function args(argv) {
  const out = { repos: [["continuum", ROOT]] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--delivery" || a === "--work") {
      const dir = argv[++i];
      if (!dir || !existsSync(dir)) { console.error(`check-terms: ${a} needs a directory`); process.exit(2); }
      out.repos.push([a === "--delivery" ? "delivery" : "work", path.resolve(dir)]);
    } else if (a === "-h" || a === "--help") {
      console.log("usage: node scripts/check-terms.mjs [--delivery <dir>] [--work <dir>]"); process.exit(0);
    } else { console.error(`check-terms: unknown argument ${a}`); process.exit(2); }
  }
  return out;
}

function files(dir) {
  return execFileSync("git", ["-C", dir, "ls-files", "-z"], { encoding: "utf8", maxBuffer: 1 << 26 })
    .split("\0").filter((f) => f && !BINARY.test(f));
}

/** A glob: `*` within a folder, `**` across folders, `{a,b}` either. */
function glob(pattern) {
  let re = "";
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === "*" && pattern[i + 1] === "*") { re += ".*"; i++; if (pattern[i + 1] === "/") i++; }
    else if (c === "*") re += "[^/]*";
    else if (c === "{") re += "(?:";
    else if (c === "}") re += ")";
    else if (c === ",") re += "|";
    else re += c.replace(/[.+^$()|[\]\\?]/g, "\\$&");
  }
  return new RegExp(`^${re}$`);
}

export function scan(text, file) {
  const hits = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (PAST.test(line)) return;
    for (const t of TERMS) {
      if (t.re.test(line) && !(t.unless && t.unless.test(line))) hits.push({ file, line: i + 1, term: t.id, text: line.trim().slice(0, 160) });
    }
  });
  return hits;
}

function main() {
  const { repos } = args(process.argv.slice(2));
  const allow = JSON.parse(readFileSync(ALLOWLIST, "utf8")).allow.map((e) => ({ ...e, re: glob(e.path), used: false }));
  const failures = [];
  let count = 0;
  for (const [repo, dir] of repos) {
    const list = files(dir);
    count += list.length;
    for (const f of list) {
      let text;
      try { text = readFileSync(path.join(dir, f), "utf8"); } catch { continue; }
      for (const h of scan(text, f)) {
        const ok = allow.find((e) => e.repo === repo && e.re.test(f) && (!e.terms || e.terms.includes(h.term)));
        if (ok) ok.used = true; else failures.push({ repo, ...h });
      }
    }
    console.log(`check-terms: ${repo}: ${list.length} files read`);
  }
  const checked = new Set(repos.map(([r]) => r));
  const stale = allow.filter((e) => checked.has(e.repo) && !e.used);
  for (const h of failures) {
    const why = TERMS.find((t) => t.id === h.term).why;
    console.log(`${h.repo}:${h.file}:${h.line}: ${h.term}: ${why}\n    ${h.text}`);
  }
  for (const e of stale) console.log(`scripts/terms-allowlist.json: ${e.repo} ${e.path} matches nothing now; remove it`);
  if (failures.length || stale.length) {
    console.log(`check-terms: ${failures.length} retired term(s) in use, ${stale.length} stale allowlist entr${stale.length === 1 ? "y" : "ies"}, in ${count} files`);
    process.exit(1);
  }
  console.log(`check-terms: ok, ${count} files`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
