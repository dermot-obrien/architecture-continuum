#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
//
// generate-structuring-ontology.mjs — draw each diagram's SVG from its draw.io source, so the
// pictures are never edited by hand: standard/structuring-ontology.svg from
// standard/structuring-ontology.drawio, and guidance/background/landscape.svg from guidance/background/landscape.drawio.
//
//   node scripts/generate-structuring-ontology.mjs           write the SVGs
//   node scripts/generate-structuring-ontology.mjs --check   write nothing; exit 1 if one is stale
//
// Zero-dependency on purpose, like the repository's other checks. It reads the uncompressed
// draw.io file this repository keeps and draws the subset of draw.io the diagram uses:
// rounded boxes (optionally dashed) whose label is a bold title, an optional tag and lines of
// text; centred labels; free text; and straight-segment edges through their waypoints, from an
// exit point on the source to an entry point on the target, with a block arrow and optional
// dash, and an optional label at the point its labelX and labelY give. A cell with a style it does not know fails the run, so the source and the picture
// cannot drift apart unseen.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIAGRAMS = ['structuring-ontology', 'landscape'];
const FONT = 'Inter, Helvetica, Arial, sans-serif';

const unescape = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)=(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1], unescape(m[2] ?? m[3])]));
const styleOf = (s) => Object.fromEntries((s || '').split(';').filter(Boolean).map((kv) => {
  const i = kv.indexOf('=');
  return i < 0 ? [kv, true] : [kv.slice(0, i), kv.slice(i + 1)];
}));
const n = (v, d = 0) => (v === undefined ? d : Number(v));
const r = (v) => Math.round(v * 10) / 10;

function read(SRC) {
  const xml = fs.readFileSync(SRC, 'utf8');
  if (/compressed="true"/.test(xml)) throw new Error(`${SRC} is compressed; save it uncompressed`);
  const page = attrs(xml.match(/<mxGraphModel\b[^>]*>/)[0]);
  const name = attrs(xml.match(/<diagram\b[^>]*>/)[0]).name || 'Diagram';
  const cells = [];
  for (const m of xml.matchAll(/<mxCell\b([^>]*?)(\/>|>([\s\S]*?)<\/mxCell>)/g)) {
    const a = attrs(m[1]);
    if (a.id === '0' || a.id === '1') continue;
    const body = m[3] || '';
    const g = body.match(/<mxGeometry\b[^>]*>/);
    const geo = g ? attrs(g[0]) : {};
    const points = [...body.matchAll(/<mxPoint\b[^>]*?\/>/g)].map((p) => attrs(p[0]))
      .filter((p) => !p.as).map((p) => [n(p.x), n(p.y)]);
    cells.push({ ...a, style: styleOf(a.style), geo: { x: n(geo.x), y: n(geo.y), w: n(geo.width), h: n(geo.height) }, points });
  }
  return { page, name, cells };
}

// A box label: <div style="font-size:15px;font-weight:bold;line-height:18px">Title<span ...>tag</span></div>
// optionally followed by <div style="font-size:12px;color:#..;line-height:16px;margin-top:4px">a<br>b</div>.
function boxLabel(c) {
  const divs = [...c.value.matchAll(/<div style="([^"]*)">([\s\S]*?)<\/div>/g)];
  if (!divs.length) throw new Error(`${c.id}: a box label must be one or two <div> elements`);
  const css = (s) => Object.fromEntries(s.split(';').filter(Boolean).map((kv) => kv.split(':').map((x) => x.trim())));
  const px = (v, d) => (v ? parseFloat(v) : d);
  const x = c.geo.x + n(c.style.spacingLeft, 0);
  let top = c.geo.y + n(c.style.spacingTop, 0);
  const out = [];
  for (const [i, d] of divs.entries()) {
    const s = css(d[1]);
    const fs = px(s['font-size'], 12);
    const lh = px(s['line-height'], fs * 1.2);
    top += px(s['margin-top'], 0);
    const color = s.color || c.style.fontColor || '#000000';
    const weight = s['font-weight'] === 'bold' ? 700 : 400;
    for (const line of d[2].split(/<br\s*\/?>/)) {
      const base = top + (lh - fs) / 2 + fs * 0.82;
      const tag = line.match(/<span style="([^"]*)">([\s\S]*?)<\/span>/);
      const main = unescape(line.replace(/<span[\s\S]*<\/span>/, '').replace(/<[^>]+>/g, ''));
      let t = `<text x="${r(x)}" y="${r(base)}" font-size="${fs}" font-weight="${weight}" fill="${color}">${esc(main)}`;
      if (tag) {
        const ts = css(tag[1]);
        t += `<tspan font-size="${px(ts['font-size'], 11)}" font-weight="400" fill="${ts.color || color}">${esc(unescape(tag[2].replace(/<[^>]+>/g, '')))}</tspan>`;
      }
      out.push(`${t}</text>`);
      top += lh;
    }
  }
  return out.join('');
}

function draw({ page, name, cells }, base) {
  const W = n(page.pageWidth), H = n(page.pageHeight);
  const byId = Object.fromEntries(cells.map((c) => [c.id, c]));
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(name)}" font-family="${FONT}">`);
  out.push(`<!-- Generated by scripts/generate-structuring-ontology.mjs from ${base}.drawio. Do not edit by hand. -->`);
  out.push(`<title>${esc(name)}</title>`);
  const arrows = new Set(cells.filter((c) => c.edge === '1').map((c) => c.style.strokeColor || '#000000'));
  out.push('<defs>' + [...arrows].map((col, i) =>
    `<marker id="arrow${i}" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`).join('') + '</defs>');
  const arrowId = Object.fromEntries([...arrows].map((col, i) => [col, `arrow${i}`]));
  out.push(`<rect width="100%" height="100%" fill="${page.background && page.background !== 'none' ? page.background : '#FFFFFF'}"/>`);
  for (const c of cells) {
    const s = c.style, g = c.geo;
    if (c.edge === '1') {
      const src = byId[c.source], tgt = byId[c.target];
      if (!src || !tgt) throw new Error(`${c.id}: an edge needs a source and a target cell`);
      for (const k of ['exitX', 'exitY', 'entryX', 'entryY']) if (s[k] === undefined) throw new Error(`${c.id}: no ${k} in its style`);
      if (s.edgeStyle !== 'none') throw new Error(`${c.id}: edgeStyle must be none, so the lines are drawn as stored`);
      const p0 = [src.geo.x + n(s.exitX) * src.geo.w, src.geo.y + n(s.exitY) * src.geo.h];
      const p1 = [tgt.geo.x + n(s.entryX) * tgt.geo.w, tgt.geo.y + n(s.entryY) * tgt.geo.h];
      const pts = [p0, ...c.points, p1].map(([x, y]) => `${r(x)},${r(y)}`).join(' ');
      const col = s.strokeColor || '#000000';
      const dash = s.dashed === '1' ? ` stroke-dasharray="${(s.dashPattern || '5 4')}"` : '';
      out.push(`<polyline data-cell-id="${esc(c.id)}" points="${pts}" fill="none" stroke="${col}" stroke-width="${n(s.strokeWidth, 1)}"${dash} marker-end="url(#${arrowId[col]})"/>`);
      if (c.value) {
        if (s.labelX === undefined || s.labelY === undefined) throw new Error(`${c.id}: a labelled edge needs labelX and labelY in its style`);
        const fs = n(s.fontSize, 11), w = c.value.length * fs * 0.56 + 8;
        out.push(`<rect x="${r(n(s.labelX) - w / 2)}" y="${r(n(s.labelY) - fs * 0.7)}" width="${r(w)}" height="${r(fs * 1.4)}" fill="#FFFFFF"/>`);
        out.push(`<text x="${r(n(s.labelX))}" y="${r(n(s.labelY) + fs * 0.35)}" font-size="${fs}" fill="${s.fontColor || col}" text-anchor="middle">${esc(c.value)}</text>`);
      }
      continue;
    }
    if (s.text) {
      const fs = n(s.fontSize, 12);
      const anchor = s.align === 'center' ? 'middle' : s.align === 'right' ? 'end' : 'start';
      const x = anchor === 'middle' ? g.x + g.w / 2 : anchor === 'end' ? g.x + g.w : g.x;
      const weight = (n(s.fontStyle) & 1) ? 700 : 400;
      out.push(`<text data-cell-id="${esc(c.id)}" x="${r(x)}" y="${r(g.y + fs * 0.9)}" font-size="${fs}" font-weight="${weight}" fill="${s.fontColor || '#000000'}" text-anchor="${anchor}">${esc(c.value)}</text>`);
      continue;
    }
    if (s.rounded !== '1') throw new Error(`${c.id}: only rounded boxes, text and edges are drawn`);
    const rx = s.absoluteArcSize === '1' ? n(s.arcSize, 0) / 2 : Math.min(g.w, g.h) * n(s.arcSize, 10) / 100;
    const stroke = s.strokeColor && s.strokeColor !== 'none' ? ` stroke="${s.strokeColor}" stroke-width="${n(s.strokeWidth, 1)}"` : '';
    const dash = s.dashed === '1' ? ` stroke-dasharray="${s.dashPattern || '6 4'}"` : '';
    out.push(`<g data-cell-id="${esc(c.id)}"><rect x="${r(g.x)}" y="${r(g.y)}" width="${r(g.w)}" height="${r(g.h)}" rx="${r(rx)}" fill="${s.fillColor || 'none'}"${stroke}${dash}/>`);
    if (c.value) {
      if (c.value.startsWith('<div')) out.push(boxLabel(c));
      else {
        const fs = n(s.fontSize, 12);
        const ff = s.fontFamily ? ` font-family="${esc(s.fontFamily)}"` : '';
        out.push(`<text x="${r(g.x + g.w / 2)}" y="${r(g.y + g.h / 2 + fs * 0.35)}" font-size="${fs}"${ff} fill="${s.fontColor || '#000000'}" text-anchor="middle">${esc(c.value)}</text>`);
      }
    }
    out.push('</g>');
  }
  out.push('</svg>', '');
  return out.join('\n');
}

// Each picture lives beside the page that leads with it.
const FOLDER = { 'structuring-ontology': 'standard', landscape: 'guidance/background' };
let stale = 0;
for (const base of DIAGRAMS) {
  const src = path.join(ROOT, FOLDER[base], `${base}.drawio`), out = path.join(ROOT, FOLDER[base], `${base}.svg`);
  const svg = draw(read(src), base);
  if (process.argv.includes('--check')) {
    const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    if (have !== svg) { console.error(`${FOLDER[base]}/${base}.svg is stale; run node scripts/generate-structuring-ontology.mjs`); stale++; }
    else console.log(`diagrams: ${FOLDER[base]}/${base}.svg matches ${FOLDER[base]}/${base}.drawio`);
  } else {
    fs.writeFileSync(out, svg);
    console.log(`diagrams: wrote ${FOLDER[base]}/${base}.svg`);
  }
}
if (stale) process.exit(1);
