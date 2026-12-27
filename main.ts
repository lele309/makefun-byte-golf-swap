let fs=require('fs')
fs.readdirSync('/input').map(name=>{
let text=fs.readFileSync('/input/'+name,'utf8')
let output=text.replace(/([^\n])([^\n])/gu,'$2$1').replace(/([^\n])$/,'$1\n')
fs.writeFileSync('/output/'+name.replace('.in','.out'),output)
})
