
import {all,doc} from './lib.mjs'; import fs from 'fs';
const gid=g=>g?g.sessionID+':'+g.localID:null;
const hex=c=>{const h=v=>Math.round(v*255).toString(16).padStart(2,'0'); return '#'+h(c.r)+h(c.g)+h(c.b)+(c.a<1?h(c.a):'');};
const vars=new Map(); for(const n of all.values()) if(n.type==='VARIABLE'||n.type==='VARIABLE_SET') vars.set(n.id,n);
function varVal(v,seen=0){ const e=v.variableDataValues?.entries?.[0]; if(!e) return null; const d=e.variableData.value; if(d.alias){const t=vars.get(gid(d.alias.guid)); return t?varVal(t,seen+1):null;} if(d.colorValue) return hex(d.colorValue); if('floatValue' in d) return d.floatValue; if('textValue' in d) return d.textValue; return JSON.stringify(d);}
const varName=a=>{const v=vars.get(gid(a?.value?.alias?.guid)); return v?v.name:undefined;};
export const variableList=[...vars.values()].filter(v=>v.type==='VARIABLE'&&!v.isSoftDeleted).map(v=>{const set=vars.get(gid(v.variableSetID.guid)); const e=v.variableDataValues.entries[0].variableData.value; return {id:v.id,set:set?.name,name:v.name,type:v.variableResolvedType,value:varVal(v),alias:e.alias?(vars.get(gid(e.alias.guid))||{}).name:undefined,scopes:v.variableScopes};});
function paint(p){ if(!p||p.visible===false) return null; const o={type:p.type}; if(p.type==='SOLID'){o.color=hex(p.color); if(p.opacity!==undefined&&p.opacity!==1)o.opacity=p.opacity; const vn=varName(p.colorVar); if(vn)o.var=vn;} else if(p.type==='IMAGE'){ o.imageHash=p.image?.hash?p.image.hash.__hex:undefined; o.scaleMode=p.imageScaleMode; if(p.opacity!==1)o.opacity=p.opacity;} else { o.stops=(p.stops||[]).map(s=>({pos:s.position,color:hex(s.color)})); o.transform=p.transform; if(p.opacity!==1)o.opacity=p.opacity;} return o;}
const paints=a=>(a||[]).map(paint).filter(Boolean);
const r2=v=>typeof v==='number'?Math.round(v*100)/100:v;
function base(n){
  const o={id:n.id,type:n.type,name:n.name};
  if(n.transform){o.x=r2(n.transform.m02);o.y=r2(n.transform.m12); const {m00,m01,m10,m11}=n.transform; if(m00!==1||m01!==0||m10!==0||m11!==1)o.matrix=[m00,m01,m10,m11].map(r2);}
  if(n.size){o.w=r2(n.size.x);o.h=r2(n.size.y);}
  if(n.visible===false)o.hidden=true; if(n.opacity!==undefined&&n.opacity!==1)o.opacity=n.opacity;
  if(n.blendMode&&n.blendMode!=='NORMAL'&&n.blendMode!=='PASS_THROUGH')o.blend=n.blendMode;
  const f=paints(n.fillPaints); if(f.length)o.fills=f;
  const s=paints(n.strokePaints); if(s.length){o.strokes=s; o.strokeWeight=n.strokeWeight; o.strokeAlign=n.strokeAlign; if(n.dashPattern?.length)o.dash=n.dashPattern; if(n.borderStrokeWeightsIndependent)o.strokeWeights=[n.borderTopWeight,n.borderRightWeight,n.borderBottomWeight,n.borderLeftWeight];}
  if(n.cornerRadius)o.radius=n.cornerRadius; if(n.rectangleTopLeftCornerRadius!==undefined&&n.rectangleCornerRadiiIndependent)o.radii=[n.rectangleTopLeftCornerRadius,n.rectangleTopRightCornerRadius,n.rectangleBottomRightCornerRadius,n.rectangleBottomLeftCornerRadius];
  if(n.effects?.length)o.effects=n.effects.map(e=>({type:e.type,color:e.color&&hex(e.color),offset:e.offset,radius:e.radius,spread:e.spread,visible:e.visible}));
  if(n.stackMode&&n.stackMode!=='NONE'){o.layout={mode:n.stackMode,gap:n.stackSpacing,padL:n.stackHorizontalPadding??n.stackPaddingLeft,padR:n.stackPaddingRight??n.stackHorizontalPadding,padT:n.stackVerticalPadding??n.stackPaddingTop,padB:n.stackPaddingBottom??n.stackVerticalPadding,primaryAlign:n.stackPrimaryAlignItems,counterAlign:n.stackCounterAlignItems,primarySizing:n.stackPrimarySizing,counterSizing:n.stackCounterSizing,wrap:n.stackWrap,counterGap:n.stackCounterSpacing};}
  if(n.stackChildAlignSelf&&n.stackChildAlignSelf!=='AUTO')o.alignSelf=n.stackChildAlignSelf; if(n.stackChildPrimaryGrow)o.grow=n.stackChildPrimaryGrow; if(n.stackPositioning==='ABSOLUTE')o.absolute=true;
  if(n.horizontalConstraint&&n.horizontalConstraint!=='MIN')o.hConstraint=n.horizontalConstraint; if(n.verticalConstraint&&n.verticalConstraint!=='MIN')o.vConstraint=n.verticalConstraint;
  if(n.frameMaskDisabled===false||n.resizeToFit===false) {} if(n.frameMaskDisabled===false) o.clip=true;
  if(n.layoutGrids?.length)o.grids=n.layoutGrids.map(g=>({type:g.type,axis:g.axis,count:g.numSections,offset:g.offset,size:g.sectionSize,gutter:g.gutterSize,pattern:g.pattern}));
  if(n.type==='TEXT'){ const t=o.text={chars:n.textData?.characters,font:n.fontName?.family,style:n.fontName?.style,size:n.fontSize,lineHeight:n.lineHeight,letterSpacing:n.letterSpacing,alignH:n.textAlignHorizontal,alignV:n.textAlignVertical,autoResize:n.textAutoResize,case:n.textCase,decoration:n.textDecoration}; if(n.textData?.characterStyleIDs&&n.textData.styleOverrideTable?.length)t.styleOverrides=n.textData.styleOverrideTable.map(x=>({styleID:x.styleID,font:x.fontName?.family,style:x.fontName?.style,size:x.fontSize,fill:paints(x.fillPaints)}));
    if(n.fontSize===undefined)delete t.size; const va=Object.entries(n.variableConsumptionMap?.entries?[]:[]);}
  const vc=n.variableConsumptionMap?.entries?.filter(e=>e.variableData?.value?.alias).map(e=>e.variableField+'='+((vars.get(gid(e.variableData.value.alias.guid))||{}).name)); if(vc?.length)o.vars=vc;
  if(n.description)o.description=n.description;
  if(n.componentPropertyDefinitions?.length)o.propDefs=n.componentPropertyDefinitions.map(p=>({name:p.name,type:p.type,default:p.initialValue,id:gid(p.id)}));
  if(n.variantPropSpecs?.length)o.variantProps=n.variantPropSpecs;
  if(n.componentPropertyReferences)o.propRefs=n.componentPropertyReferences;
  if(n.componentPropertyAssignments?.length)o.propAssign=n.componentPropertyAssignments.map(p=>({defId:gid(p.defID),value:p.value}));
  if(n.type==='CONNECTOR'){o.connector={start:gid(n.connectorStart?.endpointNodeID),end:gid(n.connectorEnd?.endpointNodeID)};}
  if(n.type==='SHAPE_WITH_TEXT'){o.shapeText=n.nodeGenerationData?.overlappingTransforms?undefined:undefined;}
  return o;
}
function ovrKey(arr){return arr.map(gid).join('/');}
function applyOv(o,ov,src){ // ov is override entry
  if(ov.textData?.characters!==undefined && o.text) o.text.chars=ov.textData.characters;
  if(ov.fillPaints) o.fills=paints(ov.fillPaints);
  if(ov.visible!==undefined) {o.hidden=ov.visible===false?true:undefined; if(ov.visible) delete o.hidden;}
  if(ov.fontSize!==undefined&&o.text)o.text.size=ov.fontSize;
  if(ov.fontName&&o.text){o.text.font=ov.fontName.family;o.text.style=ov.fontName.style;}
  if(ov.size){o.w=r2(ov.size.x);o.h=r2(ov.size.y);}
  if(ov.name)o.name=ov.name;
}
function conv(n,ovmap,prefix,depth){
  const o=base(n);
  if(n.type==='INSTANCE'){
    const sym=all.get(gid(n.symbolData?.symbolID)); o.component=sym?sym.name:null; o.componentId=gid(n.symbolData?.symbolID);
    const m={}; for(const ov of n.symbolData?.symbolOverrides||[]){ if(!ov.guidPath?.guids?.length) continue; const k=ovrKey(ov.guidPath.guids); (m[k]=m[k]||[]).push(ov);} 
    const dm={}; for(const d of n.derivedSymbolData||[]){ if(d.guidPath?.guids) dm[ovrKey(d.guidPath.guids)]=d; }
    // root override on symbol itself
    if(sym){ for(const ov of (m[gid(sym.guid)]||[])) applyOv(o,ov); o.children=sym.children.map(c=>conv2(c,m,dm,[],depth+1)); }
    return o;
  }
  if(n.children?.length) o.children=n.children.map(c=>conv(c,ovmap,'',depth+1));
  return o;
}
function conv2(n,ovmap,dm,chain,depth){
  const o=base(n); const key=[...chain,gid(n.guid)].join('/');
  for(const ov of ovmap[key]||[]) applyOv(o,ov);
  const d=dm[key]; if(d){ if(d.size){o.w=r2(d.size.x);o.h=r2(d.size.y);} if(d.transform){o.x=r2(d.transform.m02);o.y=r2(d.transform.m12);} if(d.fontSize&&o.text)o.text.size=d.fontSize; if(d.derivedTextData?.baselines&&o.text){} }
  if(n.type==='INSTANCE'){
    const sym=all.get(gid(n.symbolData?.symbolID)); o.component=sym?sym.name:null; o.componentId=gid(n.symbolData?.symbolID);
    const nc=[...chain,gid(n.guid)]; const m={...ovmap};
    for(const ov of n.symbolData?.symbolOverrides||[]){ if(!ov.guidPath?.guids?.length) continue; const kk=[...nc,...ov.guidPath.guids.map(gid)].join('/'); (m[kk]=m[kk]||[]).unshift(ov); }
    if(sym&&depth<10) o.children=sym.children.map(c=>conv2(c,m,dm,nc,depth+1));
    return o;
  }
  if(n.children?.length)o.children=n.children.map(c=>conv2(c,ovmap,dm,chain,depth+1));
  return o;
}
const out={source:'НГ сайт.fig',exportedAt:'2026-12-13T13:51:39Z',variables:variableList,pages:[]};
for(const page of doc.children){ out.pages.push({id:page.id,name:page.name,children:page.children.filter(c=>!['VARIABLE','VARIABLE_SET'].includes(c.type)).map(c=>conv(c,{},'',0))}); }
fs.writeFileSync('extracted-design.json',JSON.stringify(out));
console.log('size',fs.statSync('extracted-design.json').size, 'vars',variableList.length);
