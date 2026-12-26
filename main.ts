import*as f from'fs'
let n=f.readdirSync('/input')[0],o=f.readFileSync('/input/'+n,'utf8').split('\n').map(l=>l.replace(/([^])([^])/gu,'$2$1')).join('\n')
f.writeFileSync('/output/'+n.slice(0,-2)+'out',o.endsWith('\n')||!o?o:o+'\n')
