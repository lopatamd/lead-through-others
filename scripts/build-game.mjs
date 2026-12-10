#!/usr/bin/env node
/**
 * Build game/rules.js from config, scenario pool, and domain logic.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const gen = spawnSync(process.execPath, [path.join(root, 'scripts/gen-scenarios.mjs')], {
  stdio: 'inherit',
});
if (gen.status !== 0) {
  process.exit(gen.status ?? 1);
}

const config = JSON.parse(readFileSync(path.join(root, 'game/data/rules.json'), 'utf8'));
const pool = JSON.parse(readFileSync(path.join(root, 'game/data/scenarios.json'), 'utf8'));
const domain = readFileSync(path.join(root, 'game/data/domain.source.txt'), 'utf8');

/**
 * @param {object} configJson
 * @param {unknown[]} poolJson
 * @param {string} domainBody
 */
function compileRules(configJson, poolJson, domainBody) {
  const body = domainBody.replace(/^\n/, '');
  return `// Built
(() => {
  const config = ${JSON.stringify(configJson)};

  const POOL = ${JSON.stringify(poolJson, null, 2)};

${body}})();
`;
}

const out = compileRules(config, pool, domain);
writeFileSync(path.join(root, 'game/rules.js'), out);
console.log('Built game/rules.js');