#!/usr/bin/env node
// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
// Part of the architecture-continuum framework: https://github.com/dermot-obrien/architecture-continuum
//
// generate-schema-diagram.mjs — draw the front matter schemas as one picture, standard/schema.svg,
// laid out where standard/continuum.drawio puts the same things, check the two agree, and write the
// tables of standard/schema.md that list every line and every difference. It also draws one small
// picture per element, standard/elements/<element>.svg: the element with what is one relationship
// away, for the element's section of standard/continuum.md
// and its own page, standard/elements/<element>.md, which holds the one definition of it.
//
// The kinds and the relationship fields are read from standard/schemas/v1.1.0/. The layout
// (where each box sits, how each line is routed) is declared below, because a readable picture
// needs it; what is drawn is not. Every relationship field in a schema must be drawn by exactly
// one line or listed as drawn otherwise, and every line must name only fields the schemas have,
// so the picture cannot drift from the schemas. The continuum's own picture is then compared
// line by line, and every difference must be one this file explains.
//
// Usage:
//   node scripts/generate-schema-diagram.mjs           write standard/schema.svg and the tables of standard/schema.md
//   node scripts/generate-schema-diagram.mjs --check   fail if either is stale or a difference is unexplained

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

if (process.argv.slice(2).some((a) => a === '-h' || a === '--help')) {
  console.log(`usage: node scripts/generate-schema-diagram.mjs [--check]

Draw the front matter schemas in standard/schemas/v1.1.0/ as standard/schema.svg, in the
layout of standard/continuum.drawio, compare the two pictures relationship by relationship,
write the tables of standard/schema.md, and draw each element with its direct relationships
in standard/elements/. Copy each element's definition from its page there into standard/continuum.md
and its schema, and write its fields and relationships into that page.

  --check     Write nothing. Exit 1 if standard/schema.svg or standard/schema.md is stale, if a
              schema field has no line, or if the pictures differ in a way not explained here
  -h, --help  Show this help`);
  process.exit(0);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCHEMA_DIR = path.join(ROOT, 'standard', 'schemas', 'v1.1.0');
const OUT = path.join(ROOT, 'standard', 'schema.svg');
const PAGE = path.join(ROOT, 'standard', 'schema.md');
const CONTINUUM = path.join(ROOT, 'standard', 'continuum.drawio');
const CHECK = process.argv.includes('--check');

// ------------------------------------------------------------------ the schemas

const envelope = JSON.parse(fs.readFileSync(path.join(SCHEMA_DIR, 'envelope.schema.json'), 'utf8'));
const KINDS = envelope.$defs.kindEnum.enum;

/** The $defs an identifier-valued schema node points at, through items and anyOf. */
function idRefs(node) {
  if (!node || typeof node !== 'object') return [];
  const out = [];
  if (node.$ref) {
    const m = /#\/\$defs\/(\w+Id)$/.exec(node.$ref);
    if (m) out.push(m[1]);
  }
  for (const k of ['items', 'anyOf', 'oneOf']) {
    const v = node[k];
    if (v) out.push(...(Array.isArray(v) ? v.flatMap(idRefs) : idRefs(v)));
  }
  return out;
}

/** Every field of every kind whose values are identifiers, as "kind.field" (nested as "kind.a.b"). */
function relationFields() {
  const fields = new Map();
  const walk = (node, kind, prefix) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach((n) => walk(n, kind, prefix));
    for (const [f, v] of Object.entries(node.properties || {})) {
      if (f === 'id') continue;
      const refs = idRefs(v).filter((r) => r !== 'numericServiceId');
      // consideration.affects names identifiers by pattern rather than by $ref
      if (refs.length || (kind === 'consideration' && f === 'affects')) fields.set(`${kind}.${prefix}${f}`, [...new Set(refs)]);
      const inner = v.items || v;
      if (inner.properties) walk(inner, kind, `${prefix}${f}.`);
    }
    for (const k of ['allOf', 'anyOf', 'oneOf']) if (node[k]) walk(node[k], kind, prefix);
    if (node.then) walk(node.then, kind, prefix);
  };
  for (const file of fs.readdirSync(SCHEMA_DIR).filter((f) => f.endsWith('.schema.json') && f !== 'envelope.schema.json')) {
    const schema = JSON.parse(fs.readFileSync(path.join(SCHEMA_DIR, file), 'utf8'));
    const kind = schema.allOf?.[1]?.properties?.kind?.const;
    if (KINDS.includes(kind)) walk(schema, kind, '');
  }
  return fields;
}

// ------------------------------------------------------------------ the layout

// Boxes sit where standard/continuum.drawio puts the same thing (`continuum` names its cell).
// kind: a kind of the schemas. concept: on the continuum but recorded as a field, not a kind.
const BOXES = {
  band: { kind: 'band', title: 'Enterprise and band', series: 'EN-NNN, BD-NNN', text: 'bands ordered from 0 at the bottom', x: 480, y: 68, w: 400, h: 48, continuum: '6' },
  platform: { kind: 'platform', title: 'Platform', series: 'PL-NNN', text: 'strategic_owner, order, layers, slos', self: 'depends on, read from the blocks', x: 480, y: 149, w: 400, h: 52, continuum: '7' },
  capability: { kind: 'capability', title: 'Capability', series: 'CAP-NNN', text: 'level, components, team, maturity, flows', self: 'parent', x: 480, y: 224, w: 400, h: 52, continuum: '8' },
  'bounded-context': { kind: 'bounded-context', title: 'Bounded context', series: 'BC-NNN', text: 'optional; ubiquitous_language', self: 'relationships.with', x: 70, y: 404, w: 340, h: 56, continuum: '9' },
  abb: { kind: 'abb', title: 'Architecture building block', series: 'ABB-NNN', text: 'layer, interfaces, domains, mandatory_subabbs', self: 'requires.abb', x: 480, y: 408, w: 400, h: 52, continuum: '10' },
  sbb: { kind: 'sbb', title: 'Solution building block', series: 'SBB-NNN', text: 'technologies, product_mapping, ports, connectors', self: 'parts.sbb', x: 480, y: 480, w: 400, h: 52, continuum: '11' },
  service: { kind: 'service', title: 'Service', series: 'slug, SV-NNN', text: 'runtime_type, operated_by, repo, module_path', x: 480, y: 592, w: 400, h: 52, continuum: '12' },
  'deployment-node': { kind: 'deployment-node', title: 'Deployment node', series: 'DN-NNN', text: 'account, region, runtime, scaling_model, run_as', self: 'parent', x: 480, y: 674, w: 400, h: 52, continuum: '13' },
  outcome: { kind: 'outcome', title: 'Outcome', series: 'OC-NNN', text: 'kpi, kpi_target, measures', x: 70, y: 147, w: 340, h: 48, continuum: '21' },
  'use-case': { kind: 'use-case', title: 'Use case', series: 'UC-NNN', text: 'primary_actor, scenario, success_criteria', x: 70, y: 228, w: 340, h: 48, continuum: '22' },
  domain: { concept: true, title: 'Domain and subdomain', series: 'not a kind', text: 'recorded as subdomain_kind on the context', x: 160, y: 326, w: 250, h: 52, continuum: '23' },
  feature: { kind: 'feature', title: 'Feature', series: 'FE-NNN', text: 'what; a register row or a page', x: 70, y: 480, w: 340, h: 52, continuum: '46' },
  product: { kind: 'product', title: 'Product', series: 'PRD-NNN', text: 'team, product_state, requires_flows', x: 70, y: 592, w: 340, h: 52, continuum: '24' },
  'build-artefact': { kind: 'build-artefact', title: 'Build artefact', series: 'BA-NNN', text: 'by digest', self: 'includes', selfBelow: true, x: 70, y: 664, w: 190, h: 52 },
  module: { concept: true, title: 'Code module', series: '', text: 'a package of code', x: 270, y: 664, w: 140, h: 52, continuum: '25' },
  iac: { concept: true, title: 'IaC root, e.g. Terraform', series: 'not a kind', text: 'deployed_by: tool, root and its module', x: 480, y: 760, w: 290, h: 52 },
  'deployment-record': { concept: true, title: 'Deployment record', series: 'evidence', text: 'per apply: node, IaC run, digests', x: 790, y: 760, w: 210, h: 52 },
  consideration: { kind: 'consideration', title: 'Consideration', series: 'CN-NNN', text: 'question, options, criteria', x: 950, y: 80, w: 165, h: 52, continuum: '32' },
  'decision-record': { kind: 'decision-record', title: 'Decision record', series: 'DR-NNN', text: 'y_statement, change_type', x: 1190, y: 80, w: 180, h: 52, continuum: '32' },
  'technical-debt': { kind: 'technical-debt', title: 'Technical debt', series: 'TD-NNN', text: 'debt_status, quadrant, interest', x: 1190, y: 158, w: 180, h: 48 },
  patterns: { group: true, kind: 'pattern', title: 'Pattern document', series: 'kind pattern', text: 'pattern_type, pattern_scope; abstraction is derived', x: 950, y: 336, w: 420, h: 210, continuum: '34' },
  'architecture-pattern': { kind: 'pattern', title: 'Architecture pattern', series: 'AP-NNN', text: 'ABBs and local roles; logical', x: 1030, y: 403, w: 324, h: 48, continuum: '35' },
  'reference-architecture': { kind: 'pattern', title: 'Reference architecture', series: 'RA-NNN', text: 'SBBs and technologies; physical', x: 1030, y: 482, w: 324, h: 48, continuum: '36' },
  interface: { kind: 'interface', title: 'Interface', series: 'CT-NNN', text: 'the contract; ports provide or require it', x: 1000, y: 588, w: 370, h: 48, continuum: '33' },
  store: { kind: 'store', title: 'Store', series: 'ST-NNN', text: 'store_type, technology; read_by, written_by', x: 1000, y: 673, w: 370, h: 52, continuum: '37' },
};

// One line per relationship, drawn from subject to object as the continuum reads it. `fields`
// are every schema field the line stands for, forward and inverse. `route` runs from the
// subject's edge to the object's edge. `continuum` names the matching edges of continuum.drawio
// as "source->target" cell ids.
const LINES = [
  { from: 'band', to: 'platform', label: 'holds, in order', fields: ['platform.band'], route: [[680, 116], [680, 149]], at: [680, 133], continuum: ['6->7'] },
  { from: 'platform', to: 'capability', label: 'provides', fields: ['platform.provides_capabilities', 'capability.provided_by_platform'], route: [[680, 201], [680, 224]], at: [680, 212], continuum: ['7->8'] },
  { from: 'product', to: 'bounded-context', label: 'may contain', fields: ['bounded-context.part_of', 'platform.contains_bounded_contexts'], route: [[70, 620], [44, 620], [44, 432], [70, 432]], at: [44, 540], rotate: true },
  { from: 'abb', to: 'platform', label: 'belongs to', fields: ['abb.platform'], route: [[880, 416], [916, 416], [916, 190], [880, 190]], at: [916, 380], rotate: true },
  { from: 'capability', to: 'abb', label: 'technology realised by', fields: ['capability.realised_by_abbs', 'abb.realises_capabilities'], route: [[680, 276], [680, 408]], at: [680, 345], continuum: ['8->10'] },
  { from: 'bounded-context', to: 'sbb', label: 'contains', fields: ['bounded-context.contains', 'sbb.part_of', 'abb.part_of'], route: [[410, 446], [450, 446], [450, 494], [480, 494]], at: [450, 478], continuum: ['9->11'] },
  { from: 'abb', to: 'sbb', label: 'realised by', fields: ['abb.realised_by', 'sbb.realises'], route: [[680, 460], [680, 480]], at: [680, 470], continuum: ['10->11'] },
  { from: 'sbb', to: 'service', label: 'realised by', fields: ['sbb.realised_by_services', 'service.realises'], route: [[680, 532], [680, 592]], at: [680, 562], continuum: ['11->12'] },
  { from: 'service', to: 'bounded-context', label: 'part of', fields: ['service.part_of', 'service.composes_contexts'], route: [[480, 598], [468, 598], [468, 432], [410, 432]], at: [468, 550], rotate: true },
  { from: 'service', to: 'deployment-node', label: 'deployed to', fields: ['service.deployed_to', 'deployment-node.hosts'], route: [[680, 644], [680, 674]], at: [680, 659], continuum: ['12->13'] },
  { from: 'outcome', to: 'platform', label: 'owned by', fields: ['outcome.owned_by_platform', 'platform.owns_outcomes'], route: [[410, 163], [480, 163]], at: [440, 163], continuum: ['21->7'] },
  { from: 'outcome', to: 'capability', label: 'requires', fields: ['outcome.requires_capabilities', 'capability.required_by_outcomes'], route: [[410, 183], [444, 183], [444, 238], [480, 238]], at: [444, 210], continuum: ['21->8'] },
  { from: 'use-case', to: 'outcome', label: 'supports', fields: ['use-case.supports_outcome', 'outcome.supported_by_use_cases'], route: [[240, 228], [240, 195]], at: [240, 211], continuum: ['22->21'] },
  { from: 'use-case', to: 'capability', label: 'requires', fields: ['use-case.requires_capabilities'], route: [[410, 256], [480, 256]], at: [433, 256], continuum: ['22->8'] },
  { from: 'use-case', to: 'patterns', label: 'realised by a pattern (serves)', fields: ['use-case.realised_by', 'pattern.serves'], route: [[410, 268], [424, 268], [424, 296], [972, 296], [972, 336]], at: [560, 296], continuum: ['34->22'] },
  { from: 'feature', to: 'use-case', label: 'fulfils', fields: ['feature.fulfils', 'use-case.fulfilled_by_features'], route: [[70, 496], [30, 496], [30, 250], [70, 250]], at: [30, 400], rotate: true, continuum: ['46->22'] },
  { from: 'feature', to: 'service', label: 'implemented by', fields: ['feature.implemented_by'], route: [[410, 512], [432, 512], [432, 606], [480, 606]], at: [432, 560], rotate: true, continuum: ['46->12'] },
  { from: 'product', to: 'feature', label: 'has', fields: ['product.features', 'feature.part_of'], route: [[240, 592], [240, 532]], at: [240, 562], continuum: ['24->46'] },
  { from: 'product', to: 'service', label: 'runs', fields: ['product.runs', 'service.run_by'], route: [[410, 622], [480, 622]], at: [445, 622], continuum: ['24->12'] },
  { from: 'product', to: 'platform', label: 'offered by', fields: ['product.platform'], route: [[70, 632], [16, 632], [16, 136], [456, 136], [456, 155], [480, 155]], at: [240, 136] },
  { from: 'product', to: 'capability', label: 'requires', fields: ['product.requires'], route: [[70, 608], [56, 608], [56, 286], [454, 286], [454, 270], [480, 270]], at: [300, 286] },
  { from: 'domain', to: 'bounded-context', label: 'maps to', concept: true, note: '`subdomain_kind` on the bounded context', fields: [], route: [[285, 378], [285, 404]], at: [285, 390], continuum: ['23->9'] },
  { from: 'service', to: 'module', label: 'contains', concept: true, note: '`module_path` and `packages` on the service', fields: [], route: [[480, 640], [458, 640], [458, 690], [410, 690]], at: [434, 690], continuum: ['12->25'] },
  { from: 'service', to: 'build-artefact', label: 'ships', fields: ['service.artefacts', 'build-artefact.ships'], route: [[480, 632], [444, 632], [444, 654], [165, 654], [165, 664]], at: [300, 654] },
  { from: 'service', to: 'iac', label: 'deployed by', concept: true, note: '`deployed_by` on the service, a reference to the root and module, not a kind', fields: [], route: [[520, 644], [520, 660], [468, 660], [468, 786], [480, 786]], at: [468, 740], rotate: true },
  { from: 'iac', to: 'deployment-node', label: 'creates resources on', concept: true, note: 'the resources it creates carry the node, service, SBB and artefact as tags (Deployment Traceability Standard)', fields: [], route: [[625, 760], [625, 726]], at: [625, 743] },
  { from: 'deployment-record', to: 'deployment-node', label: 'names', concept: true, note: 'the record of one apply names the node, the IaC run and each build\'s digest; it is release evidence, not front matter', fields: [], route: [[840, 760], [840, 726]], at: [840, 743] },
  { from: 'deployment-record', to: 'build-artefact', label: 'names the digest of a build of', concept: true, note: 'one build of the artefact, by digest', fields: [], route: [[895, 812], [895, 828], [165, 828], [165, 716]], at: [520, 828] },
  { from: 'consideration', to: 'capability', label: 'affects', dashed: true, fields: ['consideration.affects'], route: [[950, 106], [902, 106], [902, 236], [880, 236]], at: [902, 170], rotate: true, continuum: ['32->8'] },
  { from: 'consideration', to: 'decision-record', label: 'resolved by', fields: ['consideration.resolved_by', 'decision-record.resolves'], route: [[1115, 106], [1190, 106]], at: [1152, 106] },
  { from: 'decision-record', to: 'technical-debt', label: 'consequence, repays', fields: ['decision-record.consequences.technical_debt', 'technical-debt.consequence_of', 'decision-record.repays_debt', 'technical-debt.repaid_by'], route: [[1280, 132], [1280, 158]], at: [1280, 145] },
  { from: 'patterns', to: 'capability', label: 'realises', fields: ['pattern.realises'], route: [[950, 352], [930, 352], [930, 252], [880, 252]], at: [930, 300], rotate: true, continuum: ['34->8'] },
  { from: 'architecture-pattern', to: 'abb', label: 'composes', fields: ['pattern.composes', 'abb.composed_by'], route: [[1030, 427], [880, 427]], at: [990, 427], continuum: ['35->10'] },
  { from: 'reference-architecture', to: 'sbb', label: 'composes', fields: ['sbb.composed_by'], route: [[1030, 506], [880, 506]], at: [990, 506], continuum: ['36->11'] },
  { from: 'reference-architecture', to: 'architecture-pattern', label: 'applies', fields: ['pattern.implements', 'pattern.implemented_by'], route: [[1192, 482], [1192, 451]], at: [1192, 466], continuum: ['36->35'] },
  { from: 'abb', to: 'interface', label: 'provides, requires', fields: ['abb.ports.contract'], route: [[880, 450], [900, 450], [900, 574], [1060, 574], [1060, 588]], at: [980, 574], continuum: ['33->10'] },
  { from: 'service', to: 'interface', label: 'provides, requires', fields: ['service.provides_apis', 'service.consumes_apis'], route: [[880, 604], [1000, 604]], at: [940, 604] },
  { from: 'service', to: 'store', label: 'owns', fields: ['service.stores', 'store.owned_by', 'store.read_by', 'store.written_by'], route: [[880, 630], [920, 630], [920, 690], [1000, 690]], at: [960, 690], continuum: ['12->37'] },
  { from: 'store', to: 'deployment-node', label: 'hosted on', fields: ['store.hosted_on', 'deployment-node.hosts_stores'], route: [[1000, 712], [880, 712]], at: [940, 712], continuum: ['37->13'] },
  { from: 'store', to: 'bounded-context', label: 'part of', fields: ['store.part_of'], route: [[1360, 673], [1360, 646], [1385, 646], [1385, 556], [420, 556], [420, 418], [410, 418]], at: [1150, 556] },
];

// Fields drawn in a box rather than by a line: a relation of a kind to itself, or to any kind.
const IN_A_BOX = {
  'capability.parent': 'capability', 'bounded-context.relationships.with': 'bounded-context', 'abb.requires.abb': 'abb',
  'sbb.parts.sbb': 'sbb', 'deployment-node.parent': 'deployment-node',
  'decision-record.affects_artefacts': 'any kind', 'technical-debt.affects': 'any kind',
  // A solution architecture names the reference architectures it realises, and composed_by names
  // the patterns that use this one. Both stay inside the pattern group rather than as new lines.
  'build-artefact.includes': 'build-artefact',
  // Derived, through the ABBs that the blocks inside the context realise: no line of its own.
  'bounded-context.realises_capabilities': 'bounded context',
  // A value stream is an identifier with no page and no schema, as on a use case.
  'capability.enables_value_stream_stages.value_stream': 'value stream, with no page',
  // The products a product depends on, and the elements its parts and designs name.
  'product.ports.contract': 'interface, drawn in the picture of each', 'sbb.ports.contract': 'interface, drawn in the picture of each',
  'product.depends_on.product': 'product', 'product.parts.elements': 'any kind', 'product.designs': 'any kind',
  'product.value_streams': 'value stream, with no page', 'product.product_portfolio': 'product portfolio, drawn in the picture of each',
  'pattern.primary_ra': 'reference architecture', 'pattern.realises_ras': 'reference architecture', 'pattern.composed_by': 'pattern',
};

// Fields of the deprecated platform landscape, still read so existing repositories stay valid,
// and drawn nowhere: the enterprise and its bands replace them.
const DEPRECATED = new Set(['landscape.layers.platforms', 'platform.layer', 'platform.landscape',
  'landscape.dependencies.consumer', 'landscape.dependencies.provider']);

// Lines of the continuum's picture that the schemas draw differently, and why.
const CONTINUUM_ONLY = {};
// Lines of this picture the continuum leaves out to stay readable, and why that is fine.
const SCHEMA_ONLY = {
  'product->bounded-context': 'in the continuum\'s text and relationship table: a context sits inside one product or platform',
  'abb->platform': 'in the continuum\'s text and relationship table; left out of its picture to keep the spine readable',
  'service->bounded-context': 'stated in the continuum\'s text (a service lives in one bounded context, where contexts are used)',
  'store->bounded-context': 'stated in the continuum\'s text (a store sits in one context, where contexts are used)',
  'product->platform': 'stated in the continuum\'s text (a platform offers products)',
  'product->capability': 'stated in the continuum\'s text and relationship table',
  'consideration->decision-record': 'one box in the continuum',
  'decision-record->technical-debt': 'beside the continuum, in its text and relationship table; the picture keeps decisions to one box',
  'service->interface': 'stated in the continuum\'s relationship table; its picture draws the building block\'s link only',
  'service->build-artefact': 'beside the continuum, in its text and relationship table: what a deployment runs, which the deployment record and resource tags trace back to the service',
  'service->iac': 'beside the continuum, in its text: infrastructure as code is a reference on the service, not a kind',
  'iac->deployment-node': 'beside the continuum, in the Deployment Traceability Standard',
  'deployment-record->deployment-node': 'beside the continuum, in the Deployment Traceability Standard: the record is evidence, not front matter',
  'deployment-record->build-artefact': 'beside the continuum, in the Deployment Traceability Standard',
};

// ------------------------------------------------------------------ agreement

const problems = [];
const fields = relationFields();
const drawn = new Map();
for (const line of LINES) for (const f of line.fields) {
  if (!fields.has(f)) problems.push(`line ${line.from} -> ${line.to} names ${f}, which no schema has`);
  if (drawn.has(f)) problems.push(`${f} is drawn twice`);
  drawn.set(f, line);
}
// The structuring kinds and their links are drawn in standard/structuring-ontology.drawio, the page
// that leads the continuum, rather than here: each is named by its cell there, and the cell must exist.
const STRUCTURING_SRC = path.join(ROOT, 'standard', 'structuring-ontology.drawio');
const STRUCTURING = {
  // The portfolio sits beside the product there, and has no line in the picture of the continuum.
  kinds: { enterprise: 'enterprise', 'organisation-unit': 'orgunit', 'architecture-state': 'state' },
  fields: {
    'enterprise.bands': 'e-has-bands', 'band.part_of': 'e-has-bands', 'organisation-unit.part_of': 'e-ou-part-of',
    'organisation-unit.platforms': 'e-groups',
    'architecture-state.follows': 'e-follows', 'architecture-state.scope': 'e-moves',
    'architecture-state.changes.element': 'e-moves', 'architecture-state.changes.capability': 'e-moves',
    'architecture-state.changes.replaced_by': 'e-moves', 'architecture-state.changes.decided_by': 'e-lists',
  },
};
const structuringCells = new Set([...fs.readFileSync(STRUCTURING_SRC, 'utf8').matchAll(/<mxCell\b[^>]*?\bid="([^"]*)"/g)].map((m) => m[1]));
for (const [k, c] of [...Object.entries(STRUCTURING.kinds), ...Object.entries(STRUCTURING.fields)]) {
  if (!structuringCells.has(c)) problems.push(`${k} is said to be drawn as ${c} in standard/structuring-ontology.drawio, which has no such cell`);
}
for (const f of Object.keys(STRUCTURING.fields)) if (!fields.has(f)) problems.push(`${f} is listed as drawn in the structuring ontology, but no schema has it`);
for (const f of Object.keys(IN_A_BOX)) if (!fields.has(f)) problems.push(`${f} is listed as drawn in a box, but no schema has it`);
for (const f of DEPRECATED) if (!fields.has(f)) problems.push(`${f} is listed as deprecated, but no schema has it`);
for (const f of fields.keys()) if (!drawn.has(f) && !IN_A_BOX[f] && !STRUCTURING.fields[f] && !DEPRECATED.has(f)) problems.push(`${f} has no line: add one to LINES, list it in IN_A_BOX or in STRUCTURING`);
// Kinds with nothing to draw in the whole picture.
const NO_BOX = { api: 'deprecated: replaced by the interface', 'product-portfolio': 'drawn in the product\'s own picture: one field on the product names it', view: 'placeholder', event: 'placeholder', candidate: 'not an artefact: a possible pattern, noted until it is promoted', landscape: 'deprecated: replaced by the enterprise and its bands' };
for (const k of KINDS) if (!NO_BOX[k] && !STRUCTURING.kinds[k] && !Object.values(BOXES).some((b) => b.kind === k)) problems.push(`kind ${k} has no box`);

const edges = [...fs.readFileSync(CONTINUUM, 'utf8').matchAll(/<mxCell\b[^>]*?\bedge="1"[^>]*>/g)].map((m) => {
  const a = (n) => (new RegExp(`\\b${n}="([^"]*)"`).exec(m[0]) || [])[1];
  return `${a('source')}->${a('target')}`;
});
const matched = new Set(LINES.flatMap((l) => l.continuum || []));
const continuumOnly = edges.filter((e) => !matched.has(e));
for (const e of continuumOnly) if (!CONTINUUM_ONLY[e]) problems.push(`continuum.drawio draws ${e}, which no line here matches or explains`);
for (const e of matched) if (!edges.includes(e)) problems.push(`a line here claims continuum.drawio draws ${e}, which it does not`);
const schemaOnly = LINES.filter((l) => !l.continuum).map((l) => `${l.from}->${l.to}`);
for (const k of schemaOnly) if (!SCHEMA_ONLY[k]) problems.push(`${k} is not drawn in continuum.drawio and is not explained`);

// ------------------------------------------------------------------ the picture

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const textWidth = (s, size) => s.length * size * 0.56;

function box(id, b) {
  const cls = b.group ? 'group' : b.concept ? 'concept' : b.placeholder ? 'placeholder' : ['band', 'platform', 'capability', 'abb', 'sbb', 'service', 'deployment-node'].includes(id) ? 'spine' : 'side';
  const out = [`<g id="box-${id}">`, `<rect class="${cls}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6"/>`];
  const tx = b.x + 10;
  const ty = b.y + (b.group ? 20 : 20);
  out.push(`<text class="title" x="${tx}" y="${ty}">${esc(b.title)}<tspan class="series" dx="6">${esc(b.series)}</tspan></text>`);
  out.push(`<text class="note" x="${tx}" y="${ty + 17}">${esc(b.text)}</text>`);
  if (b.self) out.push(`<text class="self" x="${b.x + b.w - 8}" y="${b.selfBelow ? ty + 17 : ty}" text-anchor="end">↻ ${esc(b.self)}</text>`);
  out.push('</g>');
  return out.join('');
}

const tip = (l) => `<title>${esc(l.fields.join(', ') || 'not a field: ' + l.label)}</title>`;

function line(l) {
  const pts = l.route.map(([x, y]) => `${x},${y}`).join(' ');
  const cls = l.concept ? 'rel concept' : l.dashed ? 'rel dashed' : 'rel';
  return `<g id="line-${l.from}-${l.to}">${tip(l)}<polyline class="${cls}" points="${pts}" marker-end="url(#arrow)"/></g>`;
}

// Labels are drawn after the boxes, so none is hidden. A label on a vertical lane is turned to run along it.
function label(l) {
  const [lx, ly] = l.at;
  const w = textWidth(l.label, 11) + 8;
  const turn = l.rotate ? ` transform="rotate(-90 ${lx} ${ly})"` : '';
  return [
    `<g id="label-${l.from}-${l.to}"${turn}>${tip(l)}`,
    `<rect class="label-bg" x="${(lx - w / 2).toFixed(1)}" y="${ly - 7}" width="${w.toFixed(1)}" height="14" rx="3"/>`,
    `<text class="label" x="${lx}" y="${ly + 4}" text-anchor="middle">${esc(l.label)}</text></g>`,
  ].join('');
}

const W = 1400;
const H = 1000;
const legend = [
  'Every box with a series is a kind of the front matter schemas in standard/schemas/v1.1.0; every line is one or more of their identifier fields, forward and inverse (hover a line for its fields).',
  'A dashed box is not a kind: a field on another kind (code module, IaC root such as Terraform) or evidence kept outside front matter (deployment record). ↻ marks a field that relates a kind to itself. Decision records and technical debt also name affected artefacts of any kind.',
  'Solid arrow: a relationship recorded in front matter. Dashed arrow: may point at more than one level. Boxes sit where the continuum puts them; its Contracts is the interface here, and technical debt is added.',
  'Generated by scripts/generate-schema-diagram.mjs from the schemas, which also checks the picture against continuum.drawio. Do not edit by hand.',
];

const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica, Arial, sans-serif">`,
  '<title>The front matter schemas on the continuum</title>',
  `<style>
  svg { --bg: #FFFFFF; --ink: #1B2A4A; --muted: #5A6A86; --series: #2F55D4; --line: #3A4A6B; --demand: #EEF2FA; --solution: #EEF6F2; --runtime: #FDF3E7; --group: #F6F7FA; --legend: #D6DAE3; }
  @media (prefers-color-scheme: dark) { svg { --bg: #121212; --ink: #BECBE6; --muted: #8F9CB8; --series: #8FA8FF; --line: #9AA8C4; --demand: #1A2030; --solution: #172420; --runtime: #2A2118; --group: #1C1F27; --legend: #3A4150; } }
  .bg { fill: var(--bg); }
  .band { stroke: none; } .band.demand { fill: var(--demand); } .band.solution { fill: var(--solution); } .band.runtime { fill: var(--runtime); }
  .band-title { fill: var(--muted); font-size: 12px; }
  .heading { fill: var(--ink); font-size: 18px; font-weight: bold; } .subheading { fill: var(--muted); font-size: 12px; }
  rect.spine { fill: var(--bg); stroke: var(--ink); stroke-width: 1.4; }
  rect.side { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; }
  rect.placeholder, rect.concept { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; stroke-dasharray: 5 3; }
  rect.group { fill: var(--group); stroke: var(--muted); stroke-width: 1.2; stroke-dasharray: 5 3; }
  .title { fill: var(--ink); font-size: 14px; font-weight: bold; } .series { fill: var(--series); font-size: 11px; font-weight: normal; font-family: 'Courier New', monospace; }
  .note { fill: var(--muted); font-size: 11px; } .self { fill: var(--muted); font-size: 10px; font-style: italic; }
  .rel { fill: none; stroke: var(--line); stroke-width: 1.2; } .rel.dashed { stroke-dasharray: 5 3; } .rel.concept { stroke-dasharray: 2 3; }
  .label-bg { fill: var(--bg); } .label { fill: var(--ink); font-size: 11px; }
  .arrowhead { fill: var(--line); }
  rect.legend { fill: var(--bg); stroke: var(--legend); } .legend-title { fill: var(--ink); font-size: 14px; font-weight: bold; } .legend-text { fill: var(--muted); font-size: 12px; }
</style>`,
  '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrowhead" d="M0,0 L10,5 L0,10 z"/></marker></defs>',
  `<rect class="bg" width="${W}" height="${H}"/>`,
  '<text class="heading" x="24" y="24">The front matter schemas on the continuum</text>',
  '<text class="subheading" x="24" y="41">Generated from standard/schemas/v1.1.0. Same places as the continuum picture: demand space, solution space, runtime.</text>',
  '<rect class="band demand" x="8" y="48" width="1384" height="240" rx="8"/><text class="band-title" x="20" y="66">DEMAND SPACE</text>',
  '<rect class="band solution" x="8" y="304" width="1384" height="248" rx="8"/><text class="band-title" x="20" y="322">SOLUTION SPACE</text>',
  '<rect class="band runtime" x="8" y="565" width="1384" height="273" rx="8"/><text class="band-title" x="20" y="583">RUNTIME</text>',
  ...Object.entries(BOXES).filter(([, b]) => b.group).map(([id, b]) => box(id, b)),
  ...LINES.map(line),
  ...Object.entries(BOXES).filter(([, b]) => !b.group).map(([id, b]) => box(id, b)),
  ...LINES.map(label),
  `<rect class="legend" x="8" y="850" width="1384" height="${H - 858}" rx="8"/>`,
  '<text class="legend-title" x="20" y="872">Reading the picture</text>',
  ...legend.map((t, i) => `<text class="legend-text" x="20" y="${894 + i * 20}">${esc(t)}</text>`),
  '</svg>',
  '',
].join('\n');

// ------------------------------------------------------------------ the page's tables

const name = (id) => BOXES[id].title;
const fieldList = (l) => (l.fields.length ? l.fields.map((f) => `\`${f}\``).join(', ') : `not a relationship: ${l.note}`);
const kindRows = Object.entries(BOXES).filter(([, b]) => b.kind && !b.group).map(([, b]) => {
  const file = `${b.kind}.schema.json`;
  const where = fs.existsSync(path.join(SCHEMA_DIR, file)) ? `[\`${file}\`](schemas/v1.1.0/${file})` : `[\`_placeholders/${file}\`](schemas/v1.1.0/_placeholders/${file})`;
  return `| ${b.title} | \`${b.series}\` | ${where} | ${b.self ? `↻ ${b.self}` : ''} |`;
});
const tables = [
  '<!-- generated: the tables below are written by scripts/generate-schema-diagram.mjs -->',
  '',
  '## The kinds',
  '',
  '| Kind | Identifier | Schema | Relates to itself through |',
  '|---|---|---|---|',
  ...[...new Set(kindRows)],
  '',
  `Not drawn: ${Object.keys(NO_BOX).filter((k) => NO_BOX[k] === 'placeholder').map((k) => `\`${k}\``).join(' and ')}, placeholders with no relationship fields yet${Object.entries(NO_BOX).filter(([, v]) => v !== 'placeholder').map(([k, v]) => `; \`${k}\`, ${v}`).join('')}. Two fields name artefacts of any kind and are not drawn as lines: ${Object.entries(IN_A_BOX).filter(([, v]) => v === 'any kind').map(([f]) => `\`${f}\``).join(' and ')}.`,
  '',
  `The structuring kinds, ${Object.keys(STRUCTURING.kinds).map((k) => `\`${k}\``).join(', ')}, and their fields, ${Object.keys(STRUCTURING.fields).map((f) => `\`${f}\``).join(', ')}, are drawn in [the structuring ontology](structuring-ontology.md), which leads the continuum, and are checked against its draw.io source rather than drawn here.`,
  '',
  '## The lines',
  '',
  'Each line, read from subject to object as the continuum reads it, with every field it stands for and whether the continuum picture draws it.',
  '',
  '| From | Relationship | To | Fields | In the continuum picture |',
  '|---|---|---|---|---|',
  ...LINES.map((l) => `| ${name(l.from)} | ${l.label} | ${name(l.to)} | ${fieldList(l)} | ${l.continuum ? 'Yes' : `No: ${SCHEMA_ONLY[`${l.from}->${l.to}`]}`} |`),
  '',
  '## Drawn in the continuum picture only',
  '',
  ...(continuumOnly.length ? continuumOnly.map((e) => `- ${CONTINUUM_ONLY[e]}`) : ['Nothing.']),
  '',
  '<!-- end generated -->',
].join('\n');
const pageNow = fs.readFileSync(PAGE, 'utf8');
const marked = /<!-- generated:[^]*?<!-- end generated -->/;
if (!marked.test(pageNow)) problems.push('standard/schema.md has no generated section to write');
const page = pageNow.replace(marked, () => tables);

// ------------------------------------------------------------------ one picture per element

// Each element at the centre with everything one relationship away, half on each side, the
// arrows showing which way each relationship reads, and the relationships between those elements in
// a second colour. Drawn from LINES above, so they agree with the schemas,
// plus the relationships below, which the whole picture leaves out or draws in a box.
const TITLES = {
  ...Object.fromEntries(Object.entries(BOXES).filter(([k]) => k !== 'band').map(([k, b]) => [k, [b.title, b.kind || b.concept ? b.series.replace(', placeholder', '') : '']])),
  patterns: ['Pattern, of any type', 'AP, RA, CL, SA'],
  enterprise: ['Enterprise', 'EN-NNN'], band: ['Band', 'BD-NNN'], 'organisation-unit': ['Organisation unit', 'OU-NNN'],
  'architecture-state': ['Architecture state', 'AST-NNN'], team: ['Team', 'not a page'], layer: ['Layer', 'a field'],
  'product-portfolio': ['Product portfolio', 'PF-NNN'],
  'solution-architecture': ['Solution architecture', 'SA-NNN'], collaboration: ['Collaboration', 'CL-NNN'], any: ['Any element', ''],
};
// [from, relationship, to, the fields that record it]. A field in no schema fails the run.
const LOCAL = [
  ['enterprise', 'has, in order', 'band', ['enterprise.bands', 'band.part_of']],
  ['organisation-unit', 'part of', 'enterprise', ['organisation-unit.part_of']],
  ['organisation-unit', 'groups', 'platform', ['organisation-unit.platforms']],
  ['organisation-unit', 'part of', 'organisation-unit', ['organisation-unit.part_of']],
  ['platform', 'has, in order', 'layer', ['platform.layers']],
  ['abb', 'sits in', 'layer', ['abb.layer']],
  ['platform', 'may contain', 'bounded-context', ['platform.contains_bounded_contexts', 'bounded-context.part_of']],
  ['platform', 'depends on (derived)', 'platform', []],
  ['capability', 'part of', 'capability', ['capability.parent']],
  ['capability', 'people, process, policy owned by', 'team', ['capability.team']],
  ['product', 'answered for by', 'team', ['product.team']],
  ['product', 'funded and prioritised in', 'product-portfolio', ['product.product_portfolio']],
  ['product', 'depends on, by contract', 'product', ['product.depends_on.product']],
  ['platform', 'owned by', 'team', ['envelope.owner']],
  ['service', 'operated by', 'team', ['service.operated_by']],
  ['team', 'depends on (derived)', 'team', []],
  ['bounded-context', 'relates to', 'bounded-context', ['bounded-context.relationships.with']],
  ['bounded-context', 'realises, through its blocks', 'capability', ['bounded-context.realises_capabilities']],
  ['abb', 'requires', 'abb', ['abb.requires.abb']],
  ['sbb', 'has as parts', 'sbb', ['sbb.parts.sbb']],
  ['product', 'provides, requires', 'interface', ['product.ports.contract']],
  ['sbb', 'provides, requires', 'interface', ['sbb.ports.contract']],
  ['architecture-pattern', 'composes', 'architecture-pattern', ['pattern.composes']],
  ['reference-architecture', 'composes', 'reference-architecture', ['pattern.composes']],
  ['solution-architecture', 'realises', 'reference-architecture', ['pattern.primary_ra', 'pattern.realises_ras']],
  ['collaboration', 'composes', 'architecture-pattern', ['pattern.composes']],
  ['collaboration', 'composes', 'reference-architecture', ['pattern.composes']],
  ['build-artefact', 'includes', 'build-artefact', ['build-artefact.includes']],
  ['deployment-node', 'inside', 'deployment-node', ['deployment-node.parent']],
  ['consideration', 'affects', 'abb', ['consideration.affects']],
  ['consideration', 'affects', 'sbb', ['consideration.affects']],
  ['consideration', 'affects', 'patterns', ['consideration.affects']],
  ['decision-record', 'affects', 'any', ['decision-record.affects_artefacts']],
  ['technical-debt', 'carried by', 'any', ['technical-debt.affects']],
  ['architecture-state', 'follows', 'architecture-state', ['architecture-state.follows']],
  ['architecture-state', 'adds, changes or removes', 'any', ['architecture-state.changes.element']],
  ['architecture-state', 'has changes that serve', 'capability', ['architecture-state.changes.capability']],
  ['architecture-state', 'has changes decided by', 'decision-record', ['architecture-state.changes.decided_by']],
];
/** Whether a schema has the field, at any depth: "kind.a.b". */
function hasField(dotted) {
  const [kind, ...parts] = dotted.split('.');
  const file = path.join(SCHEMA_DIR, `${kind}.schema.json`);
  if (!fs.existsSync(file)) return false;
  const find = (node, [head, ...rest]) => {
    if (!node || typeof node !== 'object') return false;
    if (Array.isArray(node)) return node.some((x) => find(x, [head, ...rest]));
    const own = node.properties?.[head];
    if (own && (!rest.length || find(own.items || own, rest))) return true;
    return ['allOf', 'anyOf', 'oneOf', 'then', 'items'].some((k) => find(node[k], [head, ...rest]));
  };
  return find(JSON.parse(fs.readFileSync(file, 'utf8')), parts);
}
for (const [from, , to, fs_] of LOCAL) {
  for (const id of [from, to]) if (!TITLES[id]) problems.push(`element pictures: ${id} has no title`);
  for (const f of fs_) if (!hasField(f)) problems.push(`element pictures: ${from} -> ${to} names ${f}, which no schema has`);
}
// What each element's picture is called in the page, and the elements that share the pattern group's lines.
const CENTRES = ['enterprise', 'band', 'organisation-unit', 'platform', 'domain', 'capability', 'product-portfolio', 'product', 'bounded-context', 'abb', 'sbb', 'interface',
  'architecture-pattern', 'reference-architecture', 'solution-architecture', 'collaboration', 'service', 'build-artefact', 'deployment-node', 'module', 'outcome', 'use-case', 'feature',
  'store', 'team', 'consideration', 'decision-record', 'technical-debt', 'architecture-state'];
const PATTERNS = new Set(['architecture-pattern', 'reference-architecture', 'solution-architecture', 'collaboration']);
const KINDS_DRAWN = new Set(CENTRES.map((c) => (PATTERNS.has(c) ? 'pattern' : c)));
for (const k of KINDS) if (!['placeholder', 'landscape', 'candidate', 'api'].includes(NO_BOX[k] === 'placeholder' ? 'placeholder' : k) && !BOXES[k]?.placeholder && !KINDS_DRAWN.has(k)) problems.push(`kind ${k} has no picture of its own: add it to CENTRES`);

const RELATIONS = [
  ...LINES.map((l) => ({ from: l.from, label: l.label, to: l.to, fields: l.fields, note: l.fields.length ? '' : l.note.split('`')[1] ?? '' })),
  ...LOCAL.map(([from, label, to, f]) => ({ from, label, to, fields: f, note: '' })),
];
/** The relations of one element: the lines that end on it, or on the pattern group it belongs to. */
function neighbours(id) {
  const me = (x) => x === id || (x === 'patterns' && PATTERNS.has(id));
  const into = [], out = [];
  for (const r of RELATIONS) {
    // Realising a use case and composing building blocks are said once each, in the words of the subject.
    if (me(r.from)) out.push({ ...r, other: r.to, outward: true });
    else if (me(r.to)) into.push({ ...r, other: r.from });
  }
  // What points at the element first, so it reads left to right wherever the two sides allow it.
  const all = [...into, ...out], half = Math.ceil(all.length / 2);
  return { left: all.slice(0, half), right: all.slice(half) };
}
const short = (r) => {
  if (!r.fields.length) return r.note;
  const own = r.fields.find((f) => f.startsWith(`${r.from}.`)) ?? r.fields[0];
  return own.replace(/^envelope\./, '').replace(`${r.from}.`, '');
};
/** The relations between the elements around one element: one entry per pair and direction. */
function between(id) {
  const { left, right } = neighbours(id);
  const nodes = [...new Set([...left, ...right].map((r) => r.other))].filter((n) => n !== id);
  // A relation of the pattern group holds for each type in it, and the group stands for its types.
  const is = (n, x) => n === x || (x === 'patterns' && PATTERNS.has(n)) || (n === 'patterns' && PATTERNS.has(x));
  const found = new Map();
  for (const r of RELATIONS) for (const a of nodes) for (const b of nodes) {
    if (a === b || !is(a, r.from) || !is(b, r.to)) continue;
    if ((a === 'patterns' || b === 'patterns') && PATTERNS.has(r.from) && PATTERNS.has(r.to)) continue;
    const key = `${a}>${b}`, label = r.label.replace(' a pattern (serves)', '');
    const had = found.get(key);
    if (!had) found.set(key, { from: a, to: b, labels: [label], derived: /derived/.test(label) });
    else if (!had.labels.includes(label)) { had.labels.push(label); had.derived &&= /derived/.test(label); }
  }
  return [...found.values()].map((l) => ({ ...l, label: l.labels.join(', ') }));
}
/**
 * Which side each neighbour is on and in what order, so that related ones are next to each other:
 * every even split, and every order of each side, by the length of the lines it needs.
 */
function arrange(rels, links) {
  const n = rels.length, size = Math.ceil(n / 2), index = rels.map((r) => r.other);
  const pairs = links.map((l) => [index.indexOf(l.from), index.indexOf(l.to)]);
  const best = new Map();
  const orderOf = (set) => {
    const key = set.join();
    if (best.has(key)) return best.get(key);
    const inside = pairs.filter(([a, b]) => set.includes(a) && set.includes(b));
    let top = { cost: Infinity, order: set };
    const at = [];
    const walk = (left_, order) => {
      if (!left_.length) {
        let cost = 0;
        for (const [a, b] of inside) { const d = Math.abs(at[a] - at[b]); cost += d === 1 ? 1 : 2 + d; }
        if (cost < top.cost) top = { cost, order };
        return;
      }
      for (const x of left_) { at[x] = order.length; walk(left_.filter((y) => y !== x), [...order, x]); }
    };
    if (inside.length) walk(set, []); else top = { cost: 0, order: set };
    best.set(key, top);
    return top;
  };
  let top = { cost: Infinity };
  const split = (from, set) => {
    if (set.length === size) {
      const rest = rels.map((_, i) => i).filter((i) => !set.includes(i));
      const across = pairs.filter(([a, b]) => set.includes(a) !== set.includes(b)).length;
      if (9 * across >= top.cost) return;
      const l = orderOf(set), r = orderOf(rest), cost = l.cost + r.cost + 9 * across;
      if (cost < top.cost) top = { cost, left: l.order, right: r.order };
      return;
    }
    for (let i = from; i <= n - (size - set.length); i++) split(i + 1, [...set, i]);
  };
  split(0, []);
  return { left: top.left.map((i) => rels[i]), right: top.right.map((i) => rels[i]) };
}
function elementSvg(id) {
  const links = between(id), first = neighbours(id);
  const { left, right } = arrange([...first.left, ...first.right], links);
  const [BW, GAP, CW, ROW, BH, PAD, LANE] = [208, 204, 160, links.length ? 84 : 62, 48, 16, 26];
  const rows = Math.max(left.length, right.length, 1);
  const place = new Map();
  for (const [side, rels] of [['left', left], ['right', right]]) rels.forEach((r, i) => { if (r.other !== id) place.set(r.other, { side, row: i + (rows - rels.length) / 2 }); });

  // The lines between neighbours. Next to each other on one side: straight, in the space between.
  // Otherwise by a lane outside the boxes, and round the top or bottom to reach the other side.
  const direct = [], lanes = { left: [], right: [] }, round = { top: [], bottom: [] };
  const joined = new Set();
  for (const l of links) {
    const a = place.get(l.from), b = place.get(l.to);
    if (a.side === b.side) {
      const pair = [l.from, l.to].sort().join();
      if (Math.abs(a.row - b.row) === 1 && !joined.has(pair)) { joined.add(pair); direct.push({ ...l, a, b }); } else lanes[a.side].push({ l, lo: Math.min(a.row, b.row), hi: Math.max(a.row, b.row), ends: [[l.from, b.row], [l.to, a.row]] });
    } else {
      const over = a.row + b.row <= rows - 1 ? 'top' : 'bottom', far = over === 'top' ? -1 : rows;
      round[over].push(l);
      for (const [n, q] of [[l.from, a], [l.to, b]]) lanes[q.side].push({ l, lo: Math.min(far, q.row), hi: Math.max(far, q.row), ends: [[n, far]], round: over });
    }
  }
  const count = {};
  for (const side of ['left', 'right']) {
    const used = [];
    lanes[side].sort((x, y) => !!x.round - !!y.round || (x.hi - x.lo) - (y.hi - y.lo));
    for (const s of lanes[side]) {
      let k = 0;
      while (used[k]?.some((u) => u.lo <= s.hi && s.lo <= u.hi)) k++;
      (used[k] ??= []).push(s); s.lane = k;
    }
    count[side] = used.length;
  }
  const outer = Object.fromEntries(['left', 'right'].map((k) => [k, count[k] ? count[k] * LANE + 14 : 0]));
  const above = round.top.length * LANE + (round.top.length ? 6 : 0), below = round.bottom.length * LANE + (round.bottom.length ? 6 : 0);
  const caption = links.length ? 22 : 0;
  const x0 = PAD + outer.left, cx = x0 + BW + GAP, xr = cx + CW + GAP;
  const width = xr + BW + outer.right + PAD, H2 = 2 * PAD + above + rows * ROW + below + caption;
  const top = PAD + above + (ROW - BH) / 2, ch = (rows - 1) * ROW + BH;
  const yOf = (row) => top + row * ROW;
  const [title, series] = TITLES[id];

  // Where each lane's line meets a box: lines going up above lines going down, so that none cross at the box.
  const port = new Map();
  for (const side of ['left', 'right']) for (const [n, q] of place) {
    if (q.side !== side) continue;
    const here = lanes[side].flatMap((s) => s.ends.filter(([m]) => m === n).map(([, to]) => ({ s, up: to < q.row })));
    here.sort((x, y) => y.up - x.up || (x.up ? x.s.lane - y.s.lane : y.s.lane - x.s.lane));
    here.forEach(({ s }, i) => port.set(`${links.indexOf(s.l)} ${n}`, yOf(q.row) + ((i + 1) * BH) / (here.length + 1)));
  }
  const laneX = (side, k) => (side === 'left' ? x0 - 14 - k * LANE : xr + BW + 14 + k * LANE);
  const edge = (side) => (side === 'left' ? x0 : xr + BW);
  const stubs = { left: [], right: [] };
  for (const side of ['left', 'right']) for (const s of lanes[side]) for (const [n] of s.ends) stubs[side].push({ lane: s.lane, y: port.get(`${links.indexOf(s.l)} ${n}`) });
  const lines = [], labels = [];
  const tag = (l, x, y, turn) => labels.push(`<text class="m" x="${x}" y="${y}" text-anchor="middle"${turn ? ` transform="rotate(-90 ${x} ${y})"` : ''}>${esc(l.label)}</text>`);
  const draw = (l, points) => lines.push(`<polyline class="o${l.derived ? ' d' : ''}" points="${points.map((q) => q.join(',')).join(' ')}" marker-end="url(#b)"/>`);
  for (const l of direct) {
    const down = l.b.row > l.a.row, x = (l.a.side === 'left' ? x0 : xr) + 24;
    draw(l, down ? [[x, yOf(l.a.row) + BH], [x, yOf(l.b.row)]] : [[x, yOf(l.a.row)], [x, yOf(l.b.row) + BH]]);
    labels.push(`<text class="m" x="${x + 9}" y="${yOf(Math.min(l.a.row, l.b.row)) + BH + (ROW - BH) / 2 + 4}">${esc(l.label)}</text>`);
  }
  for (const side of ['left', 'right']) for (const s of lanes[side].filter((q) => !q.round)) {
    const i = links.indexOf(s.l), x = laneX(side, s.lane), y1 = port.get(`${i} ${s.l.from}`), y2 = port.get(`${i} ${s.l.to}`);
    draw(s.l, [[edge(side), y1], [x, y1], [x, y2], [edge(side), y2]]);
    // The label goes in the longest stretch no other line crosses.
    const cuts = [Math.min(y1, y2), ...stubs[side].filter((q) => q.lane > s.lane && q.y > Math.min(y1, y2) && q.y < Math.max(y1, y2)).map((q) => q.y).sort((a, b) => a - b), Math.max(y1, y2)];
    let at = 0;
    for (let k = 1; k < cuts.length - 1; k++) if (cuts[k + 1] - cuts[k] > cuts[at + 1] - cuts[at]) at = k;
    tag(s.l, x + 4, (cuts[at] + cuts[at + 1]) / 2, true);
  }
  for (const over of ['top', 'bottom']) round[over].forEach((l, k) => {
    const i = links.indexOf(l), a = place.get(l.from), b = place.get(l.to);
    const y = over === 'top' ? PAD + 8 + k * LANE : PAD + above + rows * ROW + 6 + k * LANE;
    const lane = (side) => laneX(side, lanes[side].find((s) => s.l === l).lane);
    const [y1, y2] = [port.get(`${i} ${l.from}`), port.get(`${i} ${l.to}`)];
    draw(l, [[edge(a.side), y1], [lane(a.side), y1], [lane(a.side), y], [lane(b.side), y], [lane(b.side), y2], [edge(b.side), y2]]);
    tag(l, cx + CW / 2, y + 4);
  });

  const cell = (x, y, w, h, t, s, cls) => {
    // The centre is narrow, so its name takes as many lines as it needs, one fewer where the box is short.
    const mid = y + h / 2, size = cls === 'centre' && h > BH ? 15 : 12, room = h > BH ? 15 : 99;
    const words = t.split(' ').reduce((ls, w_) => { if (ls.length && `${ls.at(-1)} ${w_}`.length <= room) ls.push(`${ls.pop()} ${w_}`); else ls.push(w_); return ls; }, []);
    return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`
      + words.map((l, i) => `<text class="t" x="${x + w / 2}" y="${(s ? mid - 3 : mid + 5) - (words.length - 1 - i) * 18}" text-anchor="middle" font-size="${size}">${esc(l)}</text>`).join('')
      + (s ? `<text class="s" x="${x + w / 2}" y="${mid + 14}" text-anchor="middle">${esc(s)}</text>` : '');
  };
  const side = (rels, isLeft) => rels.map((r, i) => {
    const y = yOf((rows - rels.length) / 2 + i), mid = y + BH / 2;
    const x = isLeft ? x0 : xr;
    const ends = isLeft ? [cx, x0 + BW] : [cx + CW, x];
    const [x1, x2] = r.outward ? ends : ends.reverse();
    const [t, s] = TITLES[r.other];
    const derived = /derived/.test(r.label);
    return `<polyline class="r${derived ? ' d' : ''}" points="${x1},${mid} ${x2},${mid}" marker-end="url(#a)"/>`
      + `<text class="l" x="${(x1 + x2) / 2}" y="${mid - 6}" text-anchor="middle">${esc(r.label.replace(' a pattern (serves)', ''))}</text>`
      + (short(r) ? `<text class="f" x="${(x1 + x2) / 2}" y="${mid + 13}" text-anchor="middle">${esc(short(r))}</text>` : '')
      + cell(x, y, BW, BH, r.other === id ? `Another ${({ abb: 'ABB', sbb: 'SBB' })[id] ?? title.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}` : t, s, 'n');
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${H2}" viewBox="0 0 ${width} ${H2}" font-family="Helvetica, Arial, sans-serif">
<!-- Generated by scripts/generate-schema-diagram.mjs from the schemas. Do not edit by hand. -->
<title>${esc(title)}, what it relates to directly, and how those relate to each other</title>
<style>
  svg { --bg: #FFFFFF; --ink: #1B2A4A; --muted: #5A6A86; --series: #2F55D4; --line: #3A4A6B; --other: #A35A00; --centre: #E3EAFB; }
  @media (prefers-color-scheme: dark) { svg { --bg: #121212; --ink: #BECBE6; --muted: #8F9CB8; --series: #8FA8FF; --line: #9AA8C4; --other: #E0A050; --centre: #22304F; } }
  .bg { fill: var(--bg); } .centre { fill: var(--centre); stroke: var(--ink); stroke-width: 1.8; } .n { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; }
  .t { fill: var(--ink); font-weight: bold; } .s { fill: var(--series); font-size: 11px; font-family: 'Courier New', monospace; }
  .r { fill: none; stroke: var(--line); stroke-width: 1.3; } .d { stroke-dasharray: 5 4; } .l { fill: var(--ink); font-size: 12px; } .f { fill: var(--muted); font-size: 10px; font-family: 'Courier New', monospace; } .h { fill: var(--line); }
  .o { fill: none; stroke: var(--other); stroke-width: 1; } .m { fill: var(--other); font-size: 11px; paint-order: stroke; stroke: var(--bg); stroke-width: 4px; } .g { fill: var(--other); }
</style>
<defs><marker id="a" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker><marker id="b" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="g" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="bg" width="${width}" height="${H2}"/>
${[lines.join('\n'), side(left, true), side(right, false), labels.join('\n')].filter(Boolean).join('\n')}
${cell(cx, top, CW, ch, title, series, 'centre')}
${links.length ? `<text class="m" x="${cx + CW / 2}" y="${H2 - PAD + 4}" text-anchor="middle">Orange lines: how the elements around ${esc(/^[A-Z][a-z]/.test(title) ? title[0].toLowerCase() + title.slice(1) : title)} relate to each other</text>\n` : ''}</svg>
`;
}
for (const id of CENTRES) {
  const seen = new Set();
  for (const r of [...neighbours(id).left, ...neighbours(id).right]) { if (seen.has(r.other)) problems.push(`element pictures: ${id} has two relations with ${r.other}: give them one line, so it is drawn once`); seen.add(r.other); }
}
const ELEMENTS = path.join(ROOT, 'standard', 'elements');
/** Text over a box, a line or other text, or two lines along the same path: what makes a picture hard to read. */
function overlaps(svg) {
  const num = (t, k) => Number(new RegExp(` ${k}="(-?[\\d.]+)"`).exec(t)?.[1]);
  const boxes = [...svg.matchAll(/<rect class="(?:n|centre)"[^>]*>/g)].map(([t]) => [num(t, 'x'), num(t, 'y'), num(t, 'x') + num(t, 'width'), num(t, 'y') + num(t, 'height')]);
  const paths = [...svg.matchAll(/<polyline [^>]*points="([^"]+)"/g)].map((m) => m[1].split(' ').map((q) => q.split(',').map(Number)));
  const segments = paths.flatMap((q, i) => q.slice(1).map((b, k) => ({ i, box: [Math.min(q[k][0], b[0]), Math.min(q[k][1], b[1]), Math.max(q[k][0], b[0]), Math.max(q[k][1], b[1])] })));
  const texts = [...svg.matchAll(/<text class="([lfm])" x="([\d.]+)" y="([\d.]+)"([^>]*)>([^<]*)</g)].map(([, c, x, y, more, t]) => {
    const w = t.replace(/&\w+;/g, '&').length * { l: 5.9, f: 6, m: 5.4 }[c], h = c === 'f' ? 8 : 9, turned = more.includes('rotate');
    const [px, py] = [Number(x), Number(y)], x1 = more.includes('middle') ? px - w / 2 : px;
    return { t, box: turned ? [px - h, py - w / 2, px + 2, py + w / 2] : [x1, py - h, x1 + w, py + 2] };
  });
  const out = [];
  for (const [, x, size, t] of svg.matchAll(/<text class="t" x="([\d.]+)"[^>]*font-size="(\d+)">([^<]*)</g)) {
    const w = t.length * size * 0.56, box = boxes.find((b) => Math.abs((b[0] + b[2]) / 2 - Number(x)) < 1);
    if (box && w > box[2] - box[0] - 6) out.push(`"${t}" is wider than its box`);
  }
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const wide = ([a, b, c, d]) => [a - 0.5, b - 0.5, c + 0.5, d + 0.5];
  texts.forEach((t, i) => {
    if (boxes.some((b) => hit(t.box, b))) out.push(`"${t.t}" is over a box`);
    const lines = new Set(segments.filter((q) => hit(t.box, wide(q.box))).map((q) => q.i));
    // A label sits on its own line, and on no other.
    if (lines.size > 1) out.push(`"${t.t}" is over a line that is not its own`);
    for (const u of texts.slice(i + 1)) if (hit(t.box, u.box)) out.push(`"${t.t}" is over "${u.t}"`);
  });
  segments.forEach((a, i) => segments.slice(i + 1).forEach((b) => {
    const [w, h] = [Math.min(a.box[2], b.box[2]) - Math.max(a.box[0], b.box[0]), Math.min(a.box[3], b.box[3]) - Math.max(a.box[1], b.box[1])];
    if (a.i !== b.i && ((w > 1 && h > -5) || (h > 1 && w > -5))) out.push('two lines run along the same path');
  }));
  for (const q of segments) if (boxes.some((b) => hit([b[0] + 1, b[1] + 1, b[2] - 1, b[3] - 1], wide(q.box)))) out.push('a line crosses a box');
  return out;
}
const elementSvgs = problems.length ? [] : CENTRES.map((id) => [path.join(ELEMENTS, `${id}.svg`), elementSvg(id)]);
for (const [f, svg] of elementSvgs) for (const o of new Set(overlaps(svg))) problems.push(`element pictures: ${path.basename(f)}: ${o}`);

// ------------------------------------------------------------------ one definition per element
//
// standard/elements/<element>.md is where an element is defined. Its sections down to the generated
// one are written by hand. From it, and never the other way, this writes the element's fields and
// relationships into the page itself, its definition into the continuum's page, and the first
// paragraph of that definition into the description of its schema.

const GITHUB = 'https://github.com/dermot-obrien/architecture-continuum/blob/main/standard';
const SECTIONS = ['Definition', 'Example', 'Source', 'Where we differ', 'Nearest in ArchiMate'];
const lf = (f) => fs.readFileSync(f, 'utf8').replaceAll('\r\n', '\n');
const cellText = (t) => String(t ?? '').replace(/\s*\n\s*/g, ' ').replaceAll('|', '\\|');
const defs = new Map(fs.readdirSync(SCHEMA_DIR).filter((f) => f.endsWith('.schema.json')).map((f) => [f, JSON.parse(lf(path.join(SCHEMA_DIR, f)))]));
const refOf = (ref, file) => {
  const [f, ptr] = ref.split('#');
  return ptr.split('/').filter(Boolean).reduce((o, k) => o?.[k], defs.get(f || file));
};
/** What a field holds, in a few words. */
function holds(node, file) {
  if (!node) return '';
  if (node.$ref) { const t = refOf(node.$ref, file); return /^\^\(?([A-Z|?]+)/.test(t?.pattern ?? '') && !/\|/.test(t.pattern) ? `an identifier, \`${t.pattern.replace(/[\^$]/g, '').replace(/\\d\{3\}/, 'NNN')}\`` : /Id$/.test(node.$ref) ? 'an identifier' : holds(t, file); }
  if (node.enum) return `one of ${node.enum.filter((v) => v !== null).map((v) => `\`${v}\``).join(', ')}`;
  if (node.type === 'array' && node.items) return `a list: ${holds(node.items, file) || 'values'}`;
  if (node.properties) return `${Object.keys(node.properties).map((k) => `\`${k}\`${node.required?.includes(k) ? '' : ' (optional)'}`).join(', ')}`;
  if (node.anyOf || node.oneOf) return [...new Set((node.anyOf || node.oneOf).map((n) => holds(n, file)).filter((t) => t && t !== 'null'))].join(', or ');
  return ({ string: 'text', object: 'a set of named values', integer: 'a whole number', number: 'a number', boolean: 'true or false' })[[node.type].flat()[0]] ?? '';
}
function fieldTable(kind) {
  const file = `${kind}.schema.json`, own = defs.get(file).allOf[1], required = new Set(own.required);
  const rows = Object.entries(own.properties).filter(([f]) => !['id', 'kind'].includes(f))
    .map(([f, v]) => `| \`${f}\` | ${required.has(f) ? 'Yes' : ''} | ${cellText(holds(v, file))} | ${cellText(v.description ?? v.items?.description ?? '')} |`);
  return [`Kind \`${kind}\`, checked by [\`${file}\`](../schemas/v1.1.0/${file}). Every element also carries [the common front matter](${GITHUB}/standard-frontmatter.md).`, '',
    '| Field | Required | Holds | Meaning |', '|---|---|---|---|', ...rows];
}
const pageLink = (id) => (CENTRES.includes(id) && fs.existsSync(path.join(ELEMENTS, `${id}.md`)) ? `[${TITLES[id][0]}](${id}.md)` : TITLES[id][0]);
const CONTINUUM_PAGE = path.join(ROOT, 'standard', 'continuum.md');
let continuumPage = lf(CONTINUUM_PAGE);
const defined = [];
for (const id of CENTRES) {
  const file = path.join(ELEMENTS, `${id}.md`), name_ = `standard/elements/${id}.md`;
  if (!fs.existsSync(file)) { problems.push(`${name_} is missing: every element has one page that defines it`); continue; }
  const text = lf(file);
  const section = (h) => new RegExp(`^## ${h}\\n\\n([^]*?)(?=\\n+(?:## |<!-- |!\\[))`, 'm').exec(text)?.[1].trim();
  for (const h of SECTIONS) if (!section(h)) problems.push(`${name_} has no ${h} section, or an empty one`);
  if (!text.includes(`](${id}.svg)`)) problems.push(`${name_} does not show ${id}.svg`);
  // The example is from the one worked business, and names only what that catalogue really holds.
  const example = new RegExp('^## Example\\n\\n([^]*?)(?=\\n+## )', 'm').exec(text)?.[1] ?? '';
  const linked = [...example.matchAll(/\[([^\]]+)\]\(\.\.\/\.\.\/examples\/thread\/([^)]+)\)/g)];
  if (!linked.length) problems.push(`${name_}: its example links to nothing in examples/thread`);
  for (const [, words, target] of linked) {
    const at = path.join(ROOT, 'examples', 'thread', target), called = /^([A-Z]+-\d{3}) (.+)$/.exec(words);
    if (!fs.existsSync(at)) { problems.push(`${name_}: its example links to examples/thread/${target}, which does not exist`); continue; }
    if (!called) continue;
    const held = target.endsWith('.csv') ? lf(at).includes(`${called[1]},${called[2]},`) : lf(at).includes(`title: "${called[1]} ${called[2]}"`);
    if (!held) problems.push(`${name_}: its example says "${words}", which is not what examples/thread/${target} calls it`);
  }
  const definition = section('Definition');
  if (!definition) continue;
  const kind = PATTERNS.has(id) ? 'pattern' : defs.has(`${id}.schema.json`) ? id : null;
  const rels = [...neighbours(id).left, ...neighbours(id).right];
  const generated = ['<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->', '',
    '## Fields', '', ...(kind ? fieldTable(kind) : ['It has no page of its own in a catalogue, so it has no fields. The relationships below name the fields of other elements that record it.']), '',
    '## Relationships', '', '| From | Relationship | To | Recorded in |', '|---|---|---|---|',
    ...rels.map((r) => `| ${pageLink(r.from)} | ${r.label.replace(' a pattern (serves)', '')} | ${pageLink(r.to)} | ${r.fields.length ? r.fields.map((f) => `\`${f}\``).join(', ') : r.note ? `\`${r.note}\`` : 'derived, never stored'} |`),
    '', '<!-- end generated -->'].join('\n');
  if (!/<!-- generated[^]*<!-- end generated -->/.test(text)) problems.push(`${name_} has no generated section to write`);
  defined.push([file, text.replace(/<!-- generated[^]*<!-- end generated -->/, () => generated)]);
  const slot = new RegExp(`(<!-- definition: ${id} -->\\n)[^]*?(<!-- end definition -->)`);
  if (!slot.test(continuumPage)) problems.push(`standard/continuum.md has no place for the definition of ${id}`);
  continuumPage = continuumPage.replace(slot, (_, a, b) => `${a}${definition}\n\n[Where this comes from, its fields and its relationships](${GITHUB}/elements/${id}.md)\n${b}`);
  if (kind && kind !== 'pattern') {
    const f = path.join(SCHEMA_DIR, `${kind}.schema.json`), raw = lf(f);
    const plain = definition.split('\n\n')[0].replaceAll('`', '');
    defined.push([f, raw.replace(/^  "description": "(?:[^"\\]|\\.)*"/m, () => `  "description": ${JSON.stringify(`${plain} Defined in standard/elements/${kind}.md.`)}`)]);
  }
}
for (const f of fs.readdirSync(ELEMENTS)) if (f.endsWith('.md') && f !== 'README.md' && !CENTRES.includes(f.slice(0, -3))) problems.push(`standard/elements/${f} defines no element drawn here`);
// The groups on standard/elements/README.md are the site's too, so each element is in exactly one.
const groupsPage = lf(path.join(ELEMENTS, 'README.md'));
for (const id of CENTRES) {
  const n = groupsPage.split('\n').filter((l) => l.startsWith('| [') && l.includes(`](${id}.md) |`)).length;
  if (n !== 1) problems.push(`standard/elements/README.md lists ${id} in ${n} groups: it belongs in one`);
}
defined.push([CONTINUUM_PAGE, continuumPage]);
// Every picture is shown on the continuum's page, so none is drawn and forgotten.
for (const id of CENTRES) if (!continuumPage.includes(`standard/elements/${id}.svg)`)) problems.push(`standard/continuum.md does not show standard/elements/${id}.svg`);

if (problems.length) {
  for (const p of problems) console.error(`schema diagram: ${p}`);
  process.exit(1);
}
if (CHECK) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  const stale = [current !== svg && 'standard/schema.svg', page !== pageNow && 'standard/schema.md',
    ...[...elementSvgs, ...defined].filter(([f, t]) => !fs.existsSync(f) || lf(f) !== t).map(([f]) => path.relative(ROOT, f).split(path.sep).join('/'))].filter(Boolean);
  if (stale.length) {
    console.error(`schema diagram: ${stale.join(', ')} not what the schemas draw; run node scripts/generate-schema-diagram.mjs`);
    process.exit(1);
  }
  console.log(`schema diagram: ${LINES.length} lines over ${fields.size} fields agree with the schemas and with continuum.drawio`);
} else {
  fs.writeFileSync(OUT, svg);
  fs.writeFileSync(PAGE, page);
  fs.mkdirSync(ELEMENTS, { recursive: true });
  for (const [f, t] of [...elementSvgs, ...defined]) fs.writeFileSync(f, t);
  console.log(`schema diagram: wrote standard/schema.svg and the tables of standard/schema.md (${LINES.length} lines, ${fields.size} fields), and ${elementSvgs.length} pictures in standard/elements/`);
}
