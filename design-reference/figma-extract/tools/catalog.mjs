
import fs from 'fs';
const d=JSON.parse(fs.readFileSync('/workspace/fig-extract/extracted-design.json','utf8'));
const design=d.pages.find(p=>p.name==='Design');
const fills=o=>o.fills?o.fills.map(f=>f.color?(f.var?f.var+'='+f.color:f.color)+(f.opacity!==undefined?' @'+f.opacity:''):f.type+(f.imageHash?'('+f.imageHash.slice(0,8)+')':'')).join('+'):'';
const al=l=>l?('auto-layout '+(l.mode==='HORIZONTAL'?'row':'column')+' gap='+(l.gap??0)+' pad(t/r/b/l)='+[l.padT,l.padR,l.padB,l.padL].map(v=>v??0).join('/')+' primary='+(l.primaryAlign||'MIN')+' counter='+(l.counterAlign||'MIN')):'';
const dev=n=>n.name.split('/')[0];
function lines(n,ox,oy,depth,out){
  const x=depth===0?0:Math.round((ox+(n.x||0))*100)/100,y=depth===0?0:Math.round((oy+(n.y||0))*100)/100;
  if(n.name==='stars'){ const c={}; (function w(m){ if(m.text) c[m.text.chars]=(c[m.text.chars]||0)+1; (m.children||[]).forEach(w);})(n); out.push('  '.repeat(depth)+'- stars (decor) frame @'+x+','+y+' '+n.w+'x'+n.h+' glyph counts '+JSON.stringify(c)+' (positions: extracted-design.json node '+n.id+')'); return; }
  let s='  '.repeat(depth)+'- '+(n.type==='TEXT'?'TEXT':n.type==='INSTANCE'?'INSTANCE <'+n.component+'>':n.type)+' "'+n.name+'" @'+(depth===0?'':x+','+y+' ')+n.w+'x'+n.h;
  if(n.hidden) s+=' HIDDEN'; if(n.opacity!==undefined)s+=' opacity='+n.opacity;
  const f=fills(n); if(f)s+=' fill='+f; if(n.strokes)s+=' stroke='+n.strokes.map(q=>q.color).join(',')+' w='+n.strokeWeight; if(n.radius)s+=' radius='+n.radius; if(n.layout)s+=' ['+al(n.layout)+']';
  if(n.text){const t=n.text; s+=' text='+JSON.stringify(t.chars)+' font='+t.font+' '+t.style+' '+t.size+'px lh='+(t.lineHeight?t.lineHeight.value+(t.lineHeight.units==='PERCENT'?'%':'px'):'auto')+' ls='+(t.letterSpacing?t.letterSpacing.value+(t.letterSpacing.units==='PERCENT'?'%':'px'):'0')+(t.alignH?' align='+t.alignH:'');}
  out.push(s);
  // for tree instances / button instances don't recurse deeply into glyph-level
  for(const c of n.children||[]) lines(c,(n.type==='FRAME'||n.type==='INSTANCE'||n.type==='SYMBOL')?x:ox,(n.type==='FRAME'||n.type==='INSTANCE'||n.type==='SYMBOL')?y:oy,depth+1,out);
}
const byDev={Desktop:[],Tablet:[],Mobile:[]};
for(const f of design.children){ if(f.type!=='FRAME'||!byDev[dev(f)]) continue; const out=[]; out.push('### '+f.name+'  (node '+f.id+', '+f.w+'x'+f.h+')'); lines(f,0,0,0,out); byDev[dev(f)].push(out.join('\n')); }
const names={Desktop:'desktop',Tablet:'tablet',Mobile:'mobile'};
for(const k of Object.keys(byDev)){ const hdr='# Каталог экранов '+k+' (авто-выгрузка из Figma .fig)\n\nКоординаты дочерних элементов — абсолютные внутри экрана (px), вычислены из вложенных трансформаций Figma. Источник: extracted-design.json (node ids указаны). Размеры текстовых узлов — как в Figma.\n\n'; fs.mkdirSync('/workspace/winter-wish/design-reference/'+names[k],{recursive:true}); fs.writeFileSync('/workspace/winter-wish/design-reference/'+names[k]+'/screens.md',hdr+byDev[k].join('\n\n')+'\n'); console.log(k,byDev[k].length); }
