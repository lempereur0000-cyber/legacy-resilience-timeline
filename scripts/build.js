#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const name of ['index.html', 'styles.css', 'js', 'assets', 'manus-routes.json']) {
  fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true });
}
console.log('Static game built in dist/ (no dependencies required).');
