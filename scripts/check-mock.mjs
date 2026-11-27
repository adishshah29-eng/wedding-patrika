/* Fails if anything from a real invitation, or any real-looking phone number, is in the project.
   The list of real strings lives in scripts/banned.local.txt, which is ignored by git and by hosting.
   One entry per line; "re:" starts a regular expression; "#" starts a comment. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const listFile = join(root, 'scripts', 'banned.local.txt');
if (!existsSync(listFile)) {
  console.error('check-mock: scripts/banned.local.txt is missing, so nothing can be verified. Restore it before committing.');
  process.exit(1);
}
const SPECIAL = new Set('.*+?^${}()|[]' + String.fromCharCode(92));
const escape = (t) => [...t].map((c) => (SPECIAL.has(c) ? String.fromCharCode(92) + c : c)).join('');
const rules = readFileSync(listFile, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  .map((l) => ({ label: l, re: l.startsWith('re:') ? new RegExp(l.slice(3), 'i') : new RegExp(escape(l), 'i') }));
/* an Indian mobile number that is not the all-zero sample */
rules.push({ label: 'a real-looking phone number', re: /(?<![\w.#])[6-9]\d{4}[ -]?\d{5}(?![\w.])/ });

const skip = new Set(['.git', 'node_modules', '.taste-skill', 'shots', 'banned.local.txt']);
const hits = [];
let files = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    files++;
    const rel = relative(root, p).replace(/\\/g, '/');
    const text = /\.(png|jpe?g|webp|woff2?|ico)$/i.test(name) ? '' : readFileSync(p, 'utf8');
    for (const r of rules) {
      if (r.re.test(rel)) hits.push(`${rel}: file name matches "${r.label}"`);
      text.split('\n').forEach((line, i) => { if (r.re.test(line)) hits.push(`${rel}:${i + 1}: matches "${r.label}"`); });
    }
  }
})(root);

if (hits.length) { console.error(`check-mock: FAILED\n${hits.join('\n')}`); process.exit(1); }
console.log(`check-mock: OK (${files} files, ${rules.length} rules, no real data)`);
