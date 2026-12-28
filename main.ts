import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input')) {
  const text = readFileSync('/input/' + value, 'utf8');
  writeFileSync('/output/' + value.slice(0, -3) + '.out', text.replace(/([^\n])([^\n])/gu, '$2$1'));
}
