
import fs from 'fs';
const msg=JSON.parse(fs.readFileSync('message.json','utf8'));
const id=g=>g?g.sessionID+':'+g.localID:null;
const nodes=new Map();
for(const n of msg.nodeChanges){ n.id=id(n.guid); n.children=[]; nodes.set(n.id,n);}
const roots=[];
for(const n of nodes.values()){ const p=n.parentIndex?nodes.get(id(n.parentIndex.guid)):null; if(p) p.children.push(n); else roots.push(n);}
for(const n of nodes.values()) n.children.sort((a,b)=>(a.parentIndex.position<b.parentIndex.position?-1:1));
fs.writeFileSync('document.json', JSON.stringify(roots));
const types={}; for(const n of nodes.values()) types[n.type]=(types[n.type]||0)+1;
console.log(types);
function show(n,d,max){ console.log(' '.repeat(d*2)+n.id+' '+n.type+' "'+(n.name||'')+'"'+(n.size?' '+Math.round(n.size.x)+'x'+Math.round(n.size.y):'')+' ch='+n.children.length); if(d<max) n.children.forEach(c=>show(c,d+1,max)); }
for(const r of roots) show(r,0,2);
