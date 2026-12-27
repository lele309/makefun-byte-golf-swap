var f = require('fs'), n = f.readdirSync('/input')[0]
var text = f.readFileSync('/input/' + n, 'utf8')
f.writeFileSync('/output/' + n.slice(0, -2) + 'out',
  text.split`\n`.map(l => l.replace(/([^])([^])/gu, '$2$1')).join`\n`)
