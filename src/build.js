// Builds ../client.js from client.template.js + symbols.json (no dependencies).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, 'symbols.json'), 'utf8'));

const grads = ['fl-grad', 'fl-gold']
  .map((id) => {
    const m = data.defs.match(new RegExp('<linearGradient id="' + id + '"[\\s\\S]*?</linearGradient>'));
    if (!m) throw new Error('missing gradient ' + id);
    return m[0];
  })
  .join('');

let out = readFileSync(join(here, 'client.template.js'), 'utf8');
out = out.replace('/*__SYMBOLS__*/{}', JSON.stringify(data.symbols));
out = out.replace('/*__GRADS__*/\'\'', JSON.stringify(grads));
if (out.includes('/*__SYMBOLS__*/') || out.includes('/*__GRADS__*/')) throw new Error('marker replacement failed');
writeFileSync(join(here, '..', 'client.js'), out, 'utf8');
console.log('client.js written:', out.length, 'chars');
