#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
// Checks the foundation's risk and control register against the building
// blocks it is harvested from. Node built-ins only.
//
//   node scripts/check-risk-control-register.mjs [--root foundation]
//
// It fails when an id is malformed or repeated, when a row names a block that
// is not in the foundation, when a statement is not on its block's page word
// for word, when a NIST SP 800-53 id is malformed, when a risk and a control do
// not name each other, or when a foundation page cites a C-NNN or R-NNN the
// register does not hold.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const rootArg = args.indexOf("--root");
const root = resolve(rootArg >= 0 ? args[rootArg + 1] : "examples/foundation");
const dir = join(root, "risks-and-controls");

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((c) => c !== "")) rows.push(row);
      row = [];
    } else cell += ch;
  }
  if (cell !== "" || row.length) { row.push(cell); if (row.some((c) => c !== "")) rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, j) => [h, r[j] ?? ""])));
}

function blockPages(root) {
  const pages = new Map();
  for (const kind of ["architecture-building-blocks", "solution-building-blocks"]) {
    const base = join(root, "building-blocks", kind);
    if (!existsSync(base)) continue;
    for (const id of readdirSync(base)) {
      const page = join(base, id, "index.md");
      if (existsSync(page)) pages.set(id, readFileSync(page, "utf8"));
    }
  }
  return pages;
}

const list = (s) => s.split(";").map((x) => x.trim()).filter(Boolean);

export function check(root) {
  const errors = [];
  const d = join(root, "risks-and-controls");
  const controls = parseCsv(readFileSync(join(d, "controls.csv"), "utf8"));
  const risks = parseCsv(readFileSync(join(d, "risks.csv"), "utf8"));
  const pages = blockPages(root);
  const seen = new Set();

  const rowCheck = (row, pattern, kind) => {
    if (!pattern.test(row.id)) errors.push(`${kind} ${row.id || "(blank)"}: the id is not ${kind === "control" ? "C-NNN" : "R-NNN"}`);
    if (seen.has(row.id)) errors.push(`${kind} ${row.id}: the id is repeated`);
    seen.add(row.id);
    const page = pages.get(row.block);
    if (!page) errors.push(`${kind} ${row.id}: block ${row.block || "(blank)"} is not in the foundation`);
    else if (!row.statement || !page.includes(row.statement)) errors.push(`${kind} ${row.id}: the statement is not on ${row.block}'s page word for word`);
  };

  const riskIds = new Set(risks.map((r) => r.id));
  const controlIds = new Set(controls.map((c) => c.id));
  for (const c of controls) {
    rowCheck(c, /^C-\d{3}$/, "control");
    const ids = list(c.nist_800_53);
    if (!ids.length) errors.push(`control ${c.id}: no NIST SP 800-53 id`);
    for (const n of ids) if (!/^[A-Z]{2}-\d{1,2}(\(\d{1,2}\))?$/.test(n)) errors.push(`control ${c.id}: ${n} is not a NIST SP 800-53 id`);
    if (!["proposed", "confirmed"].includes(c.mapping)) errors.push(`control ${c.id}: mapping is ${c.mapping || "(blank)"}, not proposed or confirmed`);
    for (const r of list(c.mitigates)) if (!riskIds.has(r)) errors.push(`control ${c.id}: mitigates ${r}, which is not in risks.csv`);
  }
  for (const r of risks) {
    rowCheck(r, /^R-\d{3}$/, "risk");
    const by = list(r.mitigated_by);
    if (!by.length) errors.push(`risk ${r.id}: no control mitigates it`);
    for (const c of by) {
      const row = controls.find((x) => x.id === c);
      if (!row) errors.push(`risk ${r.id}: mitigated by ${c}, which is not in controls.csv`);
      else if (!list(row.mitigates).includes(r.id)) errors.push(`risk ${r.id}: ${c} does not name it in mitigates`);
    }
  }
  for (const c of controls) for (const r of list(c.mitigates)) {
    const row = risks.find((x) => x.id === r);
    if (row && !list(row.mitigated_by).includes(c.id)) errors.push(`control ${c.id}: ${r} does not name it in mitigated_by`);
  }

  for (const [id, text] of pages) {
    for (const m of text.matchAll(/(?<![A-Z0-9-])([CR])-(\d{3})(?!\d)/g)) {
      const cited = `${m[1]}-${m[2]}`;
      if (!(m[1] === "C" ? controlIds : riskIds).has(cited)) errors.push(`${id} cites ${cited}, which the register does not hold`);
    }
  }
  return { errors, controls: controls.length, risks: risks.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!existsSync(dir)) { console.error(`no register at ${dir}`); process.exit(1); }
  const { errors, controls, risks } = check(root);
  for (const e of errors) console.error(`error: ${e}`);
  console.log(`${controls} control(s), ${risks} risk(s), ${errors.length} error(s)`);
  process.exit(errors.length ? 1 : 0);
}
