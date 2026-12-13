
import fs from 'fs';
export const roots=JSON.parse(fs.readFileSync('/workspace/fig-extract/document.json','utf8'));
export const all=new Map();
(function walk(n){all.set(n.id,n); n.children.forEach(walk);})(roots[0]);
export const doc=roots[0];
