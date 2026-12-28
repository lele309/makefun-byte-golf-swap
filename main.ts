import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const input = readFileSync('/input/' + file, 'utf8');
  const output = input.replace(/([^\n])([^\n])/gu, '$2$1');
  writeFileSync('/output/' + file.slice(0, -2) + 'out', output);
}
