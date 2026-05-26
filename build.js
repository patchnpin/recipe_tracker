#!/usr/bin/env node
// ─────────────────────────────────────────────
// Recipe index builder
// Run with:  node build.js
// ─────────────────────────────────────────────

const fs   = require('fs');
const path = require('path');

const RECIPES_DIR  = path.join(__dirname, 'recipes');
const INDEX_FILE   = path.join(RECIPES_DIR, 'index.json');
const IGNORE_FILES = ['index.json', '_TEMPLATE.json'];

// Grab every .json file that isn't the index or template
const files = fs.readdirSync(RECIPES_DIR)
  .filter(f => f.endsWith('.json') && !IGNORE_FILES.includes(f))
  .sort();                          // alphabetical, for tidy diffs

if (files.length === 0) {
  console.log('⚠️  No recipe files found in recipes/');
  process.exit(0);
}

// Optional: validate that each file is valid JSON and has a title
let errors = 0;
files.forEach(file => {
  try {
    const raw  = fs.readFileSync(path.join(RECIPES_DIR, file), 'utf8');
    const data = JSON.parse(raw);
    if (!data.title) {
      console.warn(`  ⚠️  ${file} is missing a "title" field`);
    }
  } catch (e) {
    console.error(`  ❌ ${file} has invalid JSON: ${e.message}`);
    errors++;
  }
});

if (errors > 0) {
  console.error(`\n❌ Fix the ${errors} JSON error(s) above before continuing.`);
  process.exit(1);
}

// Write the index
fs.writeFileSync(INDEX_FILE, JSON.stringify(files, null, 2) + '\n');

console.log(`✅ index.json updated — ${files.length} recipe${files.length === 1 ? '' : 's'}:`);
files.forEach(f => console.log(`   • ${f}`));
