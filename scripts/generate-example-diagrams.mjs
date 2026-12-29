#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
//
// The picture beside the example on an element's page: standard/elements/<element>-example.svg.
//
// Each shows part of Harbour Books, the business in examples/thread. An element is named here by its
// identifier only and its name is read from that catalogue, so a picture cannot call it something
// else. A picture with text over a line, a box or other text is refused. Zero dependencies.
//
//   node scripts/generate-example-diagrams.mjs           write them
//   node scripts/generate-example-diagrams.mjs --check   fail when one is out of date or not shown

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ELEMENTS = path.join(ROOT, 'standard', 'elements');
const THREAD = path.join(ROOT, 'examples', 'thread');
const problems = [];
const lf = (f) => fs.readFileSync(f, 'utf8').replaceAll('\r\n', '\n');
const esc = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// ------------------------------------------------------------------ the names, from the catalogue

const names = new Map();
for (const f of fs.readdirSync(THREAD, { recursive: true })) {
  const text = /\.(md|csv)$/.test(f) ? lf(path.join(THREAD, f)) : '';
  const title = /^title: "([A-Z]+-\d{3}) (.+)"$/m.exec(text);
  if (title) names.set(title[1], title[2]);
  if (f.endsWith('.csv')) for (const [, id, name] of text.matchAll(/^((?:FE|ST|BA|DN|CT)-\d{3}),([^,]+),/gm)) names.set(id, name);
}
const nameOf = (id) => names.get(id) ?? (problems.push(`${id} is not in examples/thread`), id);

// ------------------------------------------------------------------ drawing

const STYLE = `
  svg { --bg: #FFFFFF; --ink: #1B2A4A; --muted: #5A6A86; --series: #2F55D4; --line: #3A4A6B; --centre: #E3EAFB; --group: #F5F7FB; }
  @media (prefers-color-scheme: dark) { svg { --bg: #121212; --ink: #BECBE6; --muted: #8F9CB8; --series: #8FA8FF; --line: #9AA8C4; --centre: #22304F; --group: #1A1E28; } }
  .bg { fill: var(--bg); } .g { fill: var(--group); stroke: var(--muted); stroke-width: 1.2; } .n { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; } .c { fill: var(--centre); stroke: var(--ink); stroke-width: 1.6; }
  .o { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-dasharray: 5 4; } .p { fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; } .q { fill: var(--bg); stroke: var(--ink); stroke-width: 1.4; }
  .t { fill: var(--ink); font-weight: bold; font-size: 13px; } .s { fill: var(--series); font-size: 11px; font-family: 'Courier New', monospace; } .m { fill: var(--muted); font-size: 12px; } .l { fill: var(--ink); font-size: 12px; }
  .r { fill: none; stroke: var(--line); stroke-width: 1.3; } .d { stroke-dasharray: 5 4; } .h { fill: var(--line); }
`;
const WIDE = { t: 7.3, s: 6.7, m: 6, l: 6 };

/** A picture being drawn: what is on it is kept, so it can be checked before it is written. */
class Picture {
  constructor(width, height) { Object.assign(this, { width, height, boxes: [], lines: [], texts: [], out: [[], [], [], []] }); }
  text(cls, t, x, y, anchor = 'middle') {
    const w = t.length * WIDE[cls], x1 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    this.texts.push({ t, box: [x1, y - 10, x1 + w, y + 3], cls });
    this.out[3].push(`<text class="${cls}" x="${x}" y="${y}"${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}>${esc(t)}</text>`);
    return this;
  }
  /** A box with its name in the middle. `what` is an identifier, or words of its own; `more` is a line of plain words under it. */
  box(what, x, y, w, h, { cls = 'n', more } = {}) {
    this.boxes.push({ box: [x, y, x + w, y + h], solid: true, what });
    this.out[1].push(`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`);
    const rows = this.rows(what, more), top = y + h / 2 - (rows.length * 17) / 2 + 12.5;
    rows.forEach(([c, t], i) => this.text(c, t, x + w / 2, top + i * 17));
    return this;
  }
  rows(what, more) {
    const isId = /^[A-Z]+-\d{3}$/.test(what);
    return [['t', isId ? nameOf(what) : what], ...(isId ? [['s', what]] : []), ...[more ?? []].flat().map((m) => ['m', m])];
  }
  /** A box that holds others, its name at the top left. */
  group(what, x, y, w, h, { cls = 'g', more } = {}) {
    this.boxes.push({ box: [x, y, x + w, y + h], solid: false, what });
    this.out[0].push(`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`);
    const isId = /^[A-Z]+-\d{3}$/.test(what), name = isId ? nameOf(what) : what;
    this.text('t', name, x + 14, y + 22, 'start');
    if (isId) this.text('s', what, x + 22 + name.length * WIDE.t, y + 22, 'start');
    if (more) this.text('m', more, x + 14, y + 39, 'start');
    return this;
  }
  line(points, label, { at, anchor = 'middle', dashed, both, plain } = {}) {
    this.lines.push(points);
    this.out[2].push(`<polyline class="r${dashed ? ' d' : ''}" points="${points.map((p) => p.join(',')).join(' ')}"${plain ? '' : ' marker-end="url(#a)"'}${both ? ' marker-start="url(#a)"' : ''}/>`);
    if (label) {
      const [a, b] = points, mid = at ?? [(a[0] + b[0]) / 2, a[1] - 7];
      [label].flat().forEach((t, i) => this.text('l', t, mid[0], mid[1] + i * 15, anchor));
    }
    return this;
  }
  /** A port on a boundary: filled where it is provided, open where it is required. */
  port(id, x, y, provided, dx = 0, dy = -11) {
    this.out[3].push(`<rect class="${provided ? 'p' : 'q'}" x="${x - 6}" y="${y - 6}" width="12" height="12"/>`);
    return this.text('s', id, x + dx, y + dy);
  }
  problems() {
    const out = [], hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    const inside = (a, b) => a[0] >= b[0] && a[2] <= b[2] && a[1] >= b[1] && a[3] <= b[3];
    const page = [0, 0, this.width, this.height];
    const segments = this.lines.flatMap((p) => p.slice(1).map((b, i) => [Math.min(p[i][0], b[0]), Math.min(p[i][1], b[1]), Math.max(p[i][0], b[0]), Math.max(p[i][1], b[1])]));
    this.boxes.forEach((a, i) => {
      if (!inside(a.box, page)) out.push(`${a.what} is off the page`);
      for (const b of this.boxes.slice(i + 1)) if (hit(a.box, b.box) && !(!a.solid && inside(b.box, a.box)) && !(!b.solid && inside(a.box, b.box))) out.push(`${a.what} and ${b.what} overlap`);
    });
    this.texts.forEach((t, i) => {
      if (!inside(t.box, page)) out.push(`"${t.t}" is off the page`);
      for (const b of this.boxes) if (hit(t.box, b.box) && !inside(t.box, b.box)) out.push(`"${t.t}" crosses the edge of ${b.what}`);
      for (const s of segments) if (hit(t.box, [s[0] - 1, s[1] - 1, s[2] + 1, s[3] + 1])) out.push(`"${t.t}" is over a line`);
      for (const u of this.texts.slice(i + 1)) if (hit(t.box, u.box)) out.push(`"${t.t}" is over "${u.t}"`);
    });
    for (const s of segments) for (const b of this.boxes) if (b.solid && hit([s[0] - 0.1, s[1] - 0.1, s[2] + 0.1, s[3] + 0.1], [b.box[0] + 1, b.box[1] + 1, b.box[2] - 1, b.box[3] - 1])) out.push(`a line crosses ${b.what}`);
    segments.forEach((a, i) => segments.slice(i + 1).forEach((b) => {
      const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
      if ((w > 1 && h > -4) || (h > 1 && w > -4)) out.push('two lines run along the same path');
    }));
    return [...new Set(out)];
  }
  svg(title) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}" viewBox="0 0 ${this.width} ${this.height}" font-family="Helvetica, Arial, sans-serif">
<!-- Generated by scripts/generate-example-diagrams.mjs. Do not edit by hand. -->
<title>${esc(title)}</title>
<style>${STYLE}</style>
<defs><marker id="a" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="bg" width="${this.width}" height="${this.height}"/>
${this.out.flat().join('\n')}
</svg>
`;
  }
}

// ------------------------------------------------------------------ the pictures

const PORTS = 'A filled square is a port that provides a contract, an open one a port that requires it.';
const BANDS = [['BD-004', 'PL-004', 'What customers and staff touch'], ['BD-003', 'PL-001', 'The books, the stock, the orders'], ['BD-002', 'PL-002', 'Needed by several, built once'], ['BD-001', 'PL-003', 'What everything else runs on']];

const pictures = {
  band: ['Four bands stacked by order. The Online Shop in the top band depends on Stock Availability in the band below it, and nothing depends upwards', () => {
    const p = new Picture(860, 482), offers = ['Online Shop', 'Stock Availability, Book Catalogue'];
    p.text('m', 'Order', 36, 22).text('m', 'Band', 74, 22, 'start').text('m', 'Its platform, and the products it offers', 372, 22, 'start');
    BANDS.forEach(([band, platform, says], i) => {
      const y = 34 + i * 112;
      p.text('t', String(3 - i), 36, y + 48).group(band, 60, y, 640, 86, { cls: 'c', more: says }).group(platform, 372, y + 10, 312, 66, { cls: 'n', more: offers[i] });
    });
    p.line([[440, 110], [440, 156]], 'depends on', { at: [450, 137], anchor: 'start' });
    p.line([[776, 58], [776, 440]]).text('m', 'Dependencies', 776, 46).text('m', 'point down only', 776, 460);
    return p;
  }],
  'organisation-unit': ['Two organisation units as columns across four bands as rows, each platform where its unit and band meet', () => {
    const p = new Picture(860, 420);
    p.group('OU-001', 230, 16, 300, 388, { cls: 'c' }).group('OU-002', 546, 16, 300, 388, { cls: 'c' });
    BANDS.forEach(([band, platform], i) => {
      const y = 56 + i * 86;
      p.text('t', nameOf(band), 16, y + 32, 'start').text('s', band, 16, y + 49, 'start');
      p.box(platform, i < 2 ? 246 : 562, y, 268, 70);
    });
    return p;
  }],
  platform: ['The Bookselling platform, holding the capabilities it provides, the products it offers and the building blocks that realise its capabilities', () => {
    const p = new Picture(860, 330);
    p.group('PL-001', 16, 16, 828, 298, { cls: 'c', more: 'Owned by the Shop Systems team, answered for by the Head of Retail' });
    [['Provides', ['CAP-001', 'CAP-002']], ['Offers', ['PRD-001', 'PRD-002']], ['Holds', ['ABB-001', 'ABB-002']]].forEach(([head, ids], i) => {
      p.group(head, 32 + i * 268, 72, 260, 226);
      ids.forEach((id, k) => p.box(id, 46 + i * 268, 108 + k * 92, 232, 76));
    });
    return p;
  }],
  capability: ['A map of five capabilities: Selling, with Stock availability and Online ordering inside it, Taking payment and Running systems', () => {
    const p = new Picture(860, 190);
    p.group('CAP-001', 16, 16, 432, 158, { cls: 'c', more: 'Level 1' });
    p.box('CAP-002', 32, 72, 192, 86, { more: 'Level 2' }).box('CAP-003', 240, 72, 192, 86, { more: 'Level 2' });
    p.group('CAP-004', 464, 16, 182, 158, { cls: 'c', more: 'Level 1' }).group('CAP-005', 662, 16, 182, 158, { cls: 'c', more: 'Level 1' });
    return p;
  }],
  domain: ['The bookselling domain, holding three subdomains: Stock, which is core, Catalogue, which is supporting, and Payments, which is generic', () => {
    const p = new Picture(860, 180);
    p.group('Bookselling', 16, 16, 828, 148, { cls: 'c', more: 'The domain' });
    p.box('Stock', 32, 72, 260, 76, { more: ['Core', 'Where it hopes to beat larger shops'] });
    p.box('Catalogue', 300, 72, 260, 76, { more: ['Supporting', 'Needed, but not why people choose it'] });
    p.box('Payments', 568, 72, 260, 76, { more: ['Generic', 'Bought in'] });
    return p;
  }],
  'product-portfolio': ['One portfolio holding three products that two platforms offer', () => {
    const p = new Picture(860, 250);
    p.group('PF-001', 16, 16, 828, 118, { cls: 'c' });
    ['PRD-003', 'PRD-001', 'PRD-002'].forEach((id, i) => p.box(id, 32 + i * 268, 50, 260, 68));
    p.box('PL-004', 32, 184, 260, 50).box('PL-001', 300, 184, 528, 50);
    for (const [x, label] of [[162, 'offers'], [430, 'offers'], [698, 'offers']]) p.line([[x, 184], [x, 118]], label, { at: [x + 10, 160], anchor: 'start' });
    return p;
  }],
  product: [`Stock Availability with its three ports on its boundary and its parts inside, between the products and people that use it and the product it needs. ${PORTS}`, () => {
    const p = new Picture(900, 384);
    p.group('PRD-001', 250, 16, 400, 352, { cls: 'c' });
    p.box('Intake', 350, 50, 200, 62, { more: 'Takes what the tills sold' }).box('Ledger', 350, 168, 200, 62, { more: 'Holds every movement' }).box('Screen', 350, 286, 200, 62, { more: 'Corrects a count' });
    p.box('PRD-003', 16, 168, 170, 62).box('Branch staff', 16, 286, 170, 62).box('PRD-002', 714, 286, 170, 62);
    p.line([[186, 199], [244, 199]]).line([[256, 199], [350, 199]], 'counts');
    p.line([[186, 317], [244, 317]]).line([[256, 317], [350, 317]], 'a correction');
    p.line([[550, 317], [644, 317]], 'book details').line([[656, 317], [714, 317]]);
    p.line([[450, 112], [450, 168]], 'sales', { at: [460, 144], anchor: 'start' }).line([[450, 286], [450, 230]], 'corrections', { at: [460, 262], anchor: 'start' });
    p.port('P01', 250, 199, true, -18, -10).port('P02', 250, 317, true, -18, -10).port('P03', 650, 317, false, 18, -10);
    return p;
  }],
  'bounded-context': ['Two contexts inside the Bookselling platform. A book is a stock number with copies in one, and a work with editions in the other. The ISBN passes between them', () => {
    const p = new Picture(860, 262);
    p.group('PL-001', 16, 16, 828, 230);
    p.group('BC-001', 32, 52, 300, 178, { cls: 'c' }).group('BC-002', 528, 52, 300, 178, { cls: 'c' });
    p.box('Book', 48, 88, 268, 58, { more: 'A stock number with copies of it' }).box('Movement', 48, 158, 268, 58, { more: 'A sale, a delivery or a correction' });
    p.box('Book', 544, 88, 268, 58, { more: 'A work by an author' }).box('Edition', 544, 158, 268, 58, { more: 'One published form, with an ISBN' });
    p.line([[528, 140], [332, 140]], 'title and edition, by ISBN');
    return p;
  }],
  abb: [`The Stock ledger as an architecture building block, with two ports and no technology. ${PORTS}`, () => {
    const p = new Picture(860, 176);
    p.box('Whatever records a change', 16, 58, 200, 60).box('Whatever asks for a count', 644, 58, 200, 60);
    p.group('ABB-001', 310, 16, 240, 144, { cls: 'c' }).text('m', 'Records every movement', 430, 84).text('m', 'and works out from them', 430, 101).text('m', 'how many copies are left', 430, 118);
    p.line([[216, 88], [304, 88]], 'a movement', { at: [254, 108] }).line([[644, 88], [556, 88]], 'a question', { at: [602, 108] });
    p.port('P02', 310, 88, true, -18, -10).port('P01', 550, 88, true, 18, -10);
    return p;
  }],
  sbb: [`The Stock ledger on PostgreSQL as a solution building block: the same two ports, now with protocols, and named technologies inside. ${PORTS}`, () => {
    const p = new Picture(860, 200);
    p.box('SBB-002', 16, 72, 180, 60).box('PRD-003', 664, 72, 180, 60);
    p.group('SBB-001', 285, 16, 290, 168, { cls: 'c' });
    p.box('Service', 340, 66, 180, 46, { more: 'Python 3.13' }).box('Database', 340, 124, 180, 46, { more: 'PostgreSQL 17' });
    p.line([[430, 112], [430, 124]]);
    p.line([[196, 89], [279, 89]], 'REST', { at: [234, 109] }).line([[664, 89], [581, 89]], 'REST', { at: [624, 109] });
    p.line([[291, 89], [340, 89]]).line([[569, 89], [520, 89]]);
    p.port('P02', 285, 89, true, -18, -10).port('P01', 575, 89, true, 18, -10);
    return p;
  }],
  interface: [`The Stock availability interface in the middle. The Online Shop requires it. The product Stock Availability, the Stock ledger and the Stock ledger on PostgreSQL each provide it. ${PORTS}`, () => {
    const p = new Picture(870, 260);
    p.box('PRD-003', 16, 100, 180, 60).box('CT-001', 330, 16, 200, 228, { cls: 'c', more: ['Copies of a book,', 'by branch', 'OpenAPI, 1.2.0'] });
    p.line([[202, 130], [330, 130]], 'requires').port('P02', 196, 130, false, 18, -10);
    [['PRD-001', 'as a product'], ['ABB-001', 'no protocol yet'], ['SBB-001', 'over REST']].forEach(([id, more], i) => {
      const y = 16 + i * 80;
      p.box(id, 640, y, 214, 68, { more }).line([[634, y + 34], [530, y + 34]], 'provides', { at: [574, y + 26] }).port('P01', 640, y + 34, true, -18, -10);
    });
    return p;
  }],
  'architecture-pattern': ['The pattern as two architecture building blocks in a row: sales go into Sale intake, which passes movements to the Stock ledger, which answers with a count', () => {
    const p = new Picture(860, 160);
    p.group('AP-001', 130, 16, 600, 128, { cls: 'c' }).box('ABB-002', 160, 58, 200, 66).box('ABB-001', 500, 58, 200, 66);
    p.line([[16, 91], [160, 91]], 'what was sold', { at: [70, 84] }).line([[360, 91], [500, 91]], 'movements').line([[700, 91], [844, 91]], 'a count', { at: [790, 84] });
    return p;
  }],
  'reference-architecture': ['The same arrangement with products chosen, and two things left open: how often sales arrive, and how long movements are kept', () => {
    const p = new Picture(860, 226);
    p.group('RA-001', 130, 16, 600, 194, { cls: 'c' }).box('SBB-002', 160, 58, 200, 66).box('SBB-001', 480, 58, 220, 66);
    p.line([[16, 91], [160, 91]], 'what was sold', { at: [70, 84] }).line([[360, 91], [480, 91]], 'movements').line([[700, 91], [844, 91]], 'a count', { at: [790, 84] });
    p.box('How often?', 160, 150, 200, 44, { cls: 'o', more: 'left open' }).box('Kept how long?', 480, 150, 220, 44, { cls: 'o', more: 'left open' });
    p.line([[260, 150], [260, 124]], null, { plain: true, dashed: true }).line([[590, 150], [590, 124]], null, { plain: true, dashed: true });
    return p;
  }],
  'solution-architecture': ['The same arrangement again, for one consumer, the Online Shop, with both open choices settled: once a night, and seven years', () => {
    const p = new Picture(900, 226);
    p.group('SA-001', 110, 16, 580, 194, { cls: 'c' }).box('SBB-002', 130, 58, 200, 66).box('SBB-001', 450, 58, 220, 66).box('PRD-003', 754, 58, 130, 66);
    p.line([[16, 91], [130, 91]], 'what was sold', { at: [60, 84] }).line([[330, 91], [450, 91]], 'movements').line([[670, 91], [754, 91]], 'a count', { at: [722, 84] });
    p.box('Once a night', 130, 150, 200, 44, { more: 'the tills can do it' }).box('Seven years', 450, 150, 220, 44, { more: 'the accounts need it' });
    p.line([[230, 150], [230, 124]], null, { plain: true, dashed: true }).line([[560, 150], [560, 124]], null, { plain: true, dashed: true });
    return p;
  }],
  collaboration: ['A till, a logical block, a built block and a web page in one picture, from a sale to what a customer reads', () => {
    const p = new Picture(900, 176);
    p.group('CL-001', 16, 16, 868, 144, { cls: 'c' });
    p.box('A till', 32, 62, 110, 74, { more: 'in a branch' }).box('ABB-002', 226, 62, 150, 74, { more: 'logical' }).box('SBB-001', 480, 62, 200, 74, { more: 'as built' }).box('A book page', 758, 62, 110, 74, { more: 'online' });
    p.line([[142, 99], [226, 99]], 'a sale').line([[376, 99], [480, 99]], 'a movement').line([[680, 99], [758, 99]], 'a count');
    return p;
  }],
  module: ['Three modules in one codebase. Both services use stock.ledger, and each uses one more of its own', () => {
    const p = new Picture(860, 232);
    p.group('The code', 16, 126, 828, 90, { cls: 'c' });
    p.box('stock/api', 32, 160, 240, 42).box('stock.ledger', 310, 160, 240, 42).box('stock.imports', 588, 160, 240, 42);
    p.box('SV-001', 92, 16, 240, 56).box('SV-002', 528, 16, 240, 56);
    p.line([[152, 72], [152, 160]], 'uses', { at: [142, 104], anchor: 'end' }).line([[290, 72], [290, 100], [390, 100], [390, 160]], 'uses', { at: [340, 94] });
    p.line([[708, 72], [708, 160]], 'uses', { at: [718, 104], anchor: 'start' }).line([[570, 72], [570, 100], [470, 100], [470, 160]], 'uses', { at: [520, 94] });
    return p;
  }],
  'build-artefact': ['The code is built into one image, named by its digest, which two services run with different commands', () => {
    const p = new Picture(860, 176);
    p.box('The code', 16, 58, 150, 60, { more: 'one commit' }).box('BA-001', 270, 44, 220, 88, { cls: 'c', more: 'sha256:9f2c...' }).box('SV-001', 624, 16, 220, 60).box('SV-002', 624, 100, 220, 60);
    p.line([[166, 88], [270, 88]], 'built into').line([[490, 66], [624, 66]], 'run by', { at: [556, 59] }).line([[490, 112], [624, 112]], 'run by', { at: [556, 105] });
    return p;
  }],
  'deployment-node': ['The shop server running two services and hosting one store', () => {
    const p = new Picture(860, 176);
    p.group('DN-001', 16, 16, 828, 144, { cls: 'c', more: 'One virtual machine' });
    p.box('SV-002', 32, 76, 200, 66, { more: 'once a night' }).box('SV-001', 330, 76, 200, 66, { more: 'all the time' }).box('ST-001', 628, 76, 200, 66, { more: 'PostgreSQL 17' });
    p.line([[232, 109], [330, 109]], 'movements').line([[530, 109], [628, 109]], 'writes');
    return p;
  }],
  store: ['Till import sends its sales to the Stock API, which is the only service that writes to the store', () => {
    const p = new Picture(860, 92);
    p.box('SV-002', 16, 16, 200, 60).box('SV-001', 330, 16, 200, 60).box('ST-001', 644, 16, 200, 60, { cls: 'c' });
    p.line([[216, 46], [330, 46]], 'asks it to').line([[530, 46], [644, 46]], 'alone writes');
    return p;
  }],
  team: ['Digital depends on Shop Systems, which depends on Catalogue, because their products depend on each other', () => {
    const p = new Picture(860, 190);
    [['Digital', 'PRD-003'], ['Shop Systems', 'PRD-001'], ['Catalogue', 'PRD-002']].forEach(([team, product], i) => p.group(team, 16 + i * 304, 16, 220, 118, { cls: 'c', more: 'answers for' }).box(product, 32 + i * 304, 66, 188, 52));
    p.line([[220, 92], [336, 92]], 'needs', { at: [278, 85] }).line([[524, 92], [640, 92]], 'needs', { at: [582, 85] });
    p.line([[126, 134], [126, 162], [410, 162], [410, 134]], 'so depends on (derived)', { at: [268, 179], dashed: true }).line([[450, 134], [450, 162], [734, 162], [734, 134]], 'so depends on (derived)', { at: [592, 179], dashed: true });
    return p;
  }],
  'architecture-state': ['Two states. In the baseline the tills send their sales once a night. In the target, which follows it, the import is changed to take each sale as it is made, and the count is right to within a minute', () => {
    const p = new Picture(900, 336);
    [['AST-001', 'Baseline', 'once a night', ['a count,', 'hours old'], undefined], ['AST-002', 'Target', 'as it is sold', ['a count, right', 'to a minute'], 'changed by AST-002-C1']].forEach(([id, position, how, count, more], i) => {
      const y = 16 + i * 176, mid = y + 84;
      p.group(id, 16, y, 868, 128, { more: position });
      p.box('Tills', 32, y + 50, 90, 68).box('SBB-002', 246, y + 50, 190, 68, { cls: i ? 'c' : 'n', more }).box('SBB-001', 510, y + 50, 210, 68);
      p.line([[122, mid], [246, mid]], how).line([[436, mid], [510, mid]]).line([[720, mid], [868, mid]], count, { at: [790, mid - 22] });
    });
    p.line([[450, 192], [450, 144]], 'follows', { at: [460, 172], anchor: 'start' });
    return p;
  }],
};

// ------------------------------------------------------------------ writing and checking

const files = Object.entries(pictures).map(([id, [title, draw]]) => {
  const picture = draw();
  for (const o of picture.problems()) problems.push(`${id}: ${o}`);
  const page = path.join(ELEMENTS, `${id}.md`);
  if (!lf(page).includes(`](${id}-example.svg)`)) problems.push(`standard/elements/${id}.md does not show ${id}-example.svg`);
  return [path.join(ELEMENTS, `${id}-example.svg`), picture.svg(title)];
});
for (const f of fs.readdirSync(ELEMENTS)) if (f.endsWith('-example.svg') && !pictures[f.slice(0, -12)]) problems.push(`standard/elements/${f} is drawn by nothing here`);

const only = process.argv.includes('--draft');
if (problems.length) {
  for (const p of [...new Set(problems)]) console.error(`example diagrams: ${p}`);
  if (!only) process.exit(1);
}
if (process.argv.includes('--check')) {
  const stale = files.filter(([f, t]) => !fs.existsSync(f) || lf(f) !== t).map(([f]) => path.basename(f));
  if (stale.length) { console.error(`example diagrams: ${stale.join(', ')} out of date; run node scripts/generate-example-diagrams.mjs`); process.exit(1); }
  console.log(`example diagrams: ${files.length} pictures agree with examples/thread`);
} else {
  for (const [f, t] of files) fs.writeFileSync(f, t);
  console.log(`example diagrams: wrote ${files.length} pictures in standard/elements/`);
}
