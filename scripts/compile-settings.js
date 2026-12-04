#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const folder = path.join(root, 'research', 'settings');
const worlds = fs.readdirSync(folder).filter(name => name.endsWith('.json')).map(name => JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8'))).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
const content = '// Verified starting worlds. Characters and scenes are fictional.\nconst LEGACY_WORLDS = ' + JSON.stringify(worlds, null, 2) + ';\n\nif (typeof module !== "undefined" && module.exports) module.exports = LEGACY_WORLDS;\n';
fs.writeFileSync(path.join(root, 'js', 'settings.js'), content);
console.log(`Compiled ${worlds.length} sourced worlds into js/settings.js.`);
