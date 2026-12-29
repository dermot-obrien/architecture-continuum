// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0

/** Copies the stand-alone HTML pages (scenario walkthroughs, decks) into the build, at their own paths. */
const fs = require('node:fs');
const path = require('node:path');
const {pageRoots} = require('./repo-links.cjs');

module.exports = function htmlPages(_context, {root}) {
  return {
    name: 'html-pages',
    async postBuild({outDir}) {
      for (const base of pageRoots) {
        for (const rel of fs.readdirSync(path.join(root, base), {recursive: true})) {
          if (!rel.endsWith('.html')) continue;
          const to = path.join(outDir, base, rel);
          fs.mkdirSync(path.dirname(to), {recursive: true});
          fs.copyFileSync(path.join(root, base, rel), to);
        }
      }
    },
  };
};
