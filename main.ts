import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) {
  const input = readFileSync('/input/' + name, 'utf8');
  const output = input.replace(/([^\n])([^\n])/gu, '$2$1');
  writeFileSync('/output/' + name.slice(0, -2) + 'out', output);
}
