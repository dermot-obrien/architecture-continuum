// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
//
// The groups the elements are in, read from standard/elements/README.md: the sidebar and the home
// page show the same groups as that page, and none of them keeps its own list.
const fs = require('node:fs');
const path = require('node:path');

module.exports = (root) => {
  const text = fs.readFileSync(path.join(root, 'standard', 'elements', 'README.md'), 'utf8').replaceAll('\r\n', '\n');
  return text.split(/^## /m).slice(1).map((part) => ({
    name: part.split('\n')[0],
    says: part.split('\n\n')[1],
    elements: [...part.matchAll(/^\| \[([^\]]+)\]\(([a-z-]+)\.md\) \|/gm)].map(([, name, id]) => ({name, id})),
  })).filter((g) => g.elements.length);
};
