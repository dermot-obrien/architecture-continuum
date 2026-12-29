// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
// @ts-check
//
// The website. The repository's Markdown is the site: the pages under standard/, guidance/ and
// examples/ are published by being written, and nothing is copied into a second tree.
import path from 'node:path';
import {createRequire} from 'node:module';
import {themes} from 'prism-react-renderer';

// Docusaurus always runs from the site folder, and the pages are one folder up.
const siteDir = process.cwd();
const root = path.resolve(siteDir, '..');
const require = createRequire(`${siteDir}/`);
const repoLinks = require('./src/plugins/repo-links.cjs');

const elementGroups = require('./src/plugins/element-groups.cjs');

const repoUrl = 'https://github.com/dermot-obrien/architecture-continuum';
const baseUrl = process.env.SITE_BASE_URL || '/architecture-continuum/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Architecture Continuum',
  tagline: 'One coherent structure for architecture, blended from the best of the broader standards, that agents can use easily',

  // The Pages workflow passes the origin and base path the repository's settings report.
  url: process.env.SITE_URL || 'https://dermot-obrien.github.io',
  baseUrl,
  organizationName: 'dermot-obrien',
  projectName: 'architecture-continuum',
  trailingSlash: true,
  favicon: 'img/logo.svg',

  // The Rust bundler and minifiers: the same site, built in a fraction of the time.
  future: {v4: true, faster: true},

  // Strict: a link, an anchor or a picture that does not resolve fails the build.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: {
    // The pages are CommonMark, as GitHub renders them.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },

  customFields: {elementGroups: elementGroups(root)},
  clientModules: ['./src/client/zoom.js'],

  plugins: [['./src/plugins/html-pages.cjs', {root}]],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '..',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: ({docPath}) => `${repoUrl}/edit/main/${docPath}`,
          include: ['site/home.mdx', 'standard/**/*.md', 'guidance/**/*.md', 'examples/**/*.md', 'CONTRIBUTING.md', 'CHANGELOG.md'],
          exclude: ['**/node_modules/**', ...repoLinks.notPages],
          beforeDefaultRemarkPlugins: [[repoLinks, {root, repoUrl, baseUrl}]],
        },
        blog: false,
        theme: {customCss: ['./src/css/custom.css']},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, indexBlog: false, docsRouteBasePath: '/', docsDir: '..', highlightSearchTermsOnTargetPage: true},
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      navbar: {
        title: 'Architecture Continuum',
        logo: {alt: '', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'standard', label: 'Standard', position: 'left'},
          {type: 'docSidebar', sidebarId: 'mappings', label: 'Mappings', position: 'left'},
          {type: 'docSidebar', sidebarId: 'skills', label: 'Skills', position: 'left'},
          {type: 'docSidebar', sidebarId: 'guidance', label: 'Guidance', position: 'left'},
          {type: 'docSidebar', sidebarId: 'examples', label: 'Examples', position: 'left'},
          {href: repoUrl, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        links: [
          {
            title: 'Start',
            items: [
              {label: 'Quick start', to: '/guidance/getting-started/quick-start/'},
              {label: 'The continuum', to: '/standard/continuum/'},
              {label: 'Playbook', to: '/guidance/playbooks/playbook/'},
            ],
          },
          {
            title: 'Works with',
            items: [
              {label: 'Delivery Planning', href: 'https://github.com/dermot-obrien/delivery-planning'},
              {label: 'AI-Assisted Work', href: 'https://github.com/dermot-obrien/ai-assisted-work'},
            ],
          },
          {
            title: 'Project',
            items: [
              {label: 'Contributing', to: '/CONTRIBUTING/'},
              {label: 'Changelog', to: '/CHANGELOG/'},
            ],
          },
        ],
        copyright: 'Copyright © 2026 Dermot O’Brien. Content under CC BY 4.0, code under Apache 2.0.',
      },
      prism: {theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'powershell', 'json', 'toml']},
    }),
};

export default config;
