/** @deprecated Use scripts/build-game.mjs */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = spawnSync(process.execPath, [path.join(root, 'scripts/build-game.mjs')], { stdio: 'inherit' });
process.exit(r.status ?? 0);