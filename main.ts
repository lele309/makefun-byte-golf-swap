g=require('fs'),n=g.readdirSync('/input')[0]
g.writeFileSync('/output/'+n.slice(0,-2)+'out',(g.readFileSync('/input/'+n)+'').replace(/([^\n])([^\n])/gu,'$2$1'))
