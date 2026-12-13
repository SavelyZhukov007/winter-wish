
import fs from 'fs'; import zlib from 'zlib';
import * as kiwi from 'kiwi-schema';
const d=fs.readFileSync('canvas.fig');
let o=12; const chunks=[];
while(o<d.length){const l=d.readUInt32LE(o); chunks.push(d.subarray(o+4,o+4+l)); o+=4+l;}
function dec(b){ if(b[0]==0x28&&b[1]==0xb5&&b[2]==0x2f&&b[3]==0xfd) return zlib.zstdDecompressSync(b); try{return zlib.inflateRawSync(b);}catch(e){return zlib.inflateSync(b);} }
const schemaBin=dec(chunks[0]); const dataBin=dec(chunks[1]);
fs.writeFileSync('schema.bin',schemaBin); fs.writeFileSync('data.bin',dataBin);
const schema=kiwi.decodeBinarySchema(schemaBin);
const compiled=kiwi.compileSchema(schema);
const msg=compiled.decodeMessage(dataBin);
console.log(Object.keys(msg), msg.nodeChanges.length, msg.type);
fs.writeFileSync('message.json', JSON.stringify(msg,(k,v)=> v instanceof Uint8Array? (v.length===20?{__hex:Buffer.from(v).toString('hex')}:{__bytes:v.length}): v));
