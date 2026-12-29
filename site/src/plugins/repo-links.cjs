// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/**
 * Links to files that are not pages of the site become links to GitHub.
 *
 * The Markdown is written to read on GitHub, where a relative link can point at anything in the
 * tree: a schema, a draw.io source, a script, a folder. On the site only the pages exist. This
 * plugin rewrites a relative link to anything else into a link to the same path on GitHub, and a
 * link to a folder into its index page when it has one. It runs before Docusaurus resolves
 * links, so what is left is pages, pictures and the few files served as they are.
 */
const fs = require('node:fs');
const path = require('node:path');

const PAGE_ROOTS = ['standard/', 'guidance/', 'examples/'];
const PAGE_FILES = ['CONTRIBUTING.md', 'CHANGELOG.md'];
// A folder with both an index.md and a README.md has one page, the index.
const NOT_PAGES = ['examples/assessment/servicenow-knowledge-agent/end-to-end/README.md'];
const ASSETS = new Set(['.png', '.svg', '.jpg', '.jpeg', '.gif', '.webp', '.pdf']);

const isPage = (rel) => rel.endsWith('.md') && !NOT_PAGES.includes(rel) && (PAGE_FILES.includes(rel) || PAGE_ROOTS.some((r) => rel.startsWith(r)));
const isRelative = (url) => url && !/^[a-z][a-z0-9+.-]*:/i.test(url) && !url.startsWith('/') && !url.startsWith('#');

function walk(node, fn) {
  fn(node);
  for (const child of node.children ?? []) walk(child, fn);
}

module.exports = function repoLinks({root, repoUrl, baseUrl, branch = 'main'}) {
  // A link this repository's pages make to their own GitHub address stays on the site.
  const own = new RegExp(`^${repoUrl.replace(/[.]/g, '\\.')}/(?:blob|tree)/${branch}/([^#?]*)`);
  return (tree, file) => {
    // An anchor written inside a heading would be repeated inside its link in the page's contents,
    // a link within a link. It becomes the heading's own id.
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const at = node.children.findIndex((c) => c.type === 'html' && /^<a id="[^"]+">$/.test(c.value));
      if (at < 0 || node.children[at + 1]?.value !== '</a>') continue;
      const [open] = node.children.splice(at, 2);
      node.data = {...node.data, hProperties: {...node.data?.hProperties, id: /"([^"]+)"/.exec(open.value)[1]}};
    }
    const from = path.dirname(file.path);
    walk(tree, (node) => {
      if (node.type !== 'link' && node.type !== 'definition' && node.type !== 'image') return;
      const [target, hash] = String(node.url).split('#');
      const anchor = hash ? `#${hash}` : '';
      const mine = own.exec(target);
      if (!mine && !isRelative(node.url)) return;
      const bare = target.split('?')[0];
      if (!bare) return;
      const abs = mine ? path.join(root, decodeURI(mine[1])) : path.resolve(from, decodeURI(bare));
      if (!fs.existsSync(abs)) {
        // A template's example row, such as ../CAP-NNN/, names no page: keep the words, drop the link.
        if (/\b[A-Z]{2,3}-NNN\b/.test(bare)) Object.assign(node, {type: 'emphasis', url: undefined});
        return;
      }
      const rel = path.relative(root, abs).split(path.sep).join('/');
      if (rel.startsWith('..')) return;
      const here = (p) => {
        const r = path.relative(from, path.join(root, p)).split(path.sep).join('/');
        return r.startsWith('.') ? r : `./${r}`;
      };
      if (fs.statSync(abs).isDirectory()) {
        const index = ['index.md', 'README.md'].map((n) => path.posix.join(rel, n)).find((p) => fs.existsSync(path.join(root, p)));
        node.url = index && isPage(index) ? here(index) + anchor : `${repoUrl}/tree/${branch}/${rel}`;
      } else if (isPage(rel) || (node.type !== 'link' && ASSETS.has(path.extname(rel).toLowerCase()) && PAGE_ROOTS.some((r) => rel.startsWith(r)))) {
        // A picture is served by the site only where a page shows it. Docusaurus would end a text link
        // to one with a slash, which names no file, so such a link falls through to GitHub.
        node.url = here(rel) + anchor;
      } else if (rel.endsWith('.html') && PAGE_ROOTS.some((r) => rel.startsWith(r))) {
        // A page of its own, copied into the build beside the page that links to it (html-pages.cjs).
        node.url = `pathname://${baseUrl}${rel}`;
      } else if (rel === 'README.md') {
        node.url = `pathname://${baseUrl}`;
      } else {
        node.url = `${repoUrl}/blob/${branch}/${rel}${anchor}`;
      }
    });
  };
};
module.exports.notPages = NOT_PAGES;
module.exports.pageRoots = PAGE_ROOTS;
