// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const C = '/standard/continuum/';
const spaces = [
  {
    key: 'demand', name: 'Demand space', says: 'Who owns what, and what must be possible',
    elements: [['Enterprise and band', '#enterprise-band-and-organisation-unit'], ['Platform', '#platform'], ['Outcome', '#beside-the-continuum'], ['Use case', '#beside-the-continuum'], ['Capability', '#capability']],
  },
  {
    key: 'solution', name: 'Solution space', says: 'How it is structured and built',
    elements: [['Architecture building block', '#architecture-building-block'], ['Solution building block', '#solution-building-block'], ['Bounded context', '#bounded-context'], ['Architecture pattern', '#architecture-pattern-and-reference-architecture']],
  },
  {
    key: 'runtime', name: 'Runtime', says: 'What runs, and where',
    elements: [['Product', '#product'], ['Service', '#service-the-deployable-unit'], ['Deployment node', '#deployment-node'], ['Store', '#beside-the-continuum']],
  },
];

const parts = [
  ['The standard', '/standard/', [['Every element defined', C], ['Relationships and cardinalities', '/standard/structuring-ontology/'], ['Mapped to TOGAF, ArchiMate and C4', '/standard/mappings/']]],
  ['The skills', '/guidance/skills/', [['Write each element', '/guidance/skills/architecture/capability/'], ['Check a whole architecture', '/guidance/skills/architecture/check/'], ['Assess a design', '/guidance/skills/architecture/assess/']]],
  ['The guidance', '/guidance/', [['Quick start', '/guidance/getting-started/quick-start/'], ['Playbooks', '/guidance/playbooks/playbook/'], ['Working with SAFe', '/guidance/playbooks/playbook-safe/']]],
  ['The examples', '/examples/', [['A building block in full', '/examples/elements/abb/ABB-952/'], ['A solution, outcome to technology', '/examples/elements/solutions/'], ['A starter catalogue', '/examples/foundation/']]],
];

export default function Home() {
  return (
    <Layout title="Home" description="One coherent structure for architecture, blended from the best of the broader standards, that agents can use easily">
      <main className={styles.page}>
        <header className={styles.hero}>
          <h1>Architecture your agents can write and check</h1>
          <p className={styles.lead}>
            One coherent structure for describing an architecture, from the enterprise down to what runs. It blends the
            best of TOGAF, ArchiMate, domain-driven design, C4 and Team Topologies, and comes with the skills that let an
            agent apply it.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/guidance/getting-started/quick-start/">Quick start</Link>
            <Link className="button button--secondary button--lg" to={C}>Read the definitions</Link>
          </div>
        </header>

        <h2>The elements</h2>
        <div className={styles.spine}>
          {spaces.map((s) => (
            <section key={s.key} className={`${styles.space} ${styles[s.key]}`}>
              <div><strong>{s.name}</strong><small>{s.says}</small></div>
              <div className={styles.elements}>{s.elements.map(([n, a]) => <Link key={n} to={C + a}>{n}</Link>)}</div>
            </section>
          ))}
        </div>

        <h2>What is here</h2>
        <div className={styles.parts}>
          {parts.map(([name, to, links]) => (
            <section key={name}>
              <h3><Link to={to}>{name}</Link></h3>
              <ul>{links.map(([n, l]) => <li key={n}><Link to={l}>{n}</Link></li>)}</ul>
            </section>
          ))}
        </div>

        <h2>Architecture only</h2>
        <p className={styles.frameworks}>
          The continuum describes the target: an architecture in its current, transitional or target state.{' '}
          <Link to="https://github.com/dermot-obrien/delivery-planning">Delivery Planning</Link> covers the delivery that
          moves it from one state to the next, and{' '}
          <Link to="https://github.com/dermot-obrien/ai-assisted-work">AI-Assisted Work</Link> covers the work itself.
        </p>
      </main>
    </Layout>
  );
}
