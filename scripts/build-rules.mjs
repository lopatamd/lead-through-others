import { readFileSync, writeFileSync } from 'node:fs';
import { compileRules } from '../../tmp/Game-Anything/harness/kits/genre-templates/branching-story/build-rules.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(readFileSync(path.join(root, 'game/data/rules.json'), 'utf8'));
const domain = readFileSync(path.join(root, 'game/data/domain.source.txt'), 'utf8');
writeFileSync(path.join(root, 'game/rules.js'), compileRules(config, domain));
console.log('Built game/rules.js');