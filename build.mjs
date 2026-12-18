// Dependency-free glTF 2.0 export. Reuse two meshes in four materials.
import {writeFileSync} from 'node:fs';
import {Fold} from './model.mjs';
const doc={asset:{version:'2.0',generator:'Recursive Fold'},scene:0,scenes:[{nodes:[]}],
  nodes:[],materials:[],meshes:[],accessors:[],buffers:[],bufferViews:[]};
const chunks=[];
function accessor(data){
  const buf=Buffer.from(new Float32Array(data.flat()).buffer);
  const offset=chunks.reduce((n,b)=>n+b.length,0);
  const view=doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:buf.length,target:34962})-1;
  chunks.push(buf);
  const bounds=fn=>[0,1,2].map(i=>fn(...data.map(v=>v[i])));
  return doc.accessors.push({bufferView:view,componentType:5126,count:data.length,type:'VEC3',
    min:bounds(Math.min),max:bounds(Math.max)})-1;
}
function surface(ball){
  const positions=[],normals=[],rings=ball?10:1,segments=ball?16:8;
  for(let i=0;i<rings;i++)for(let j=0;j<segments;j++){
    const vertex=(u,v)=>{
      const a=u*2*Math.PI/segments,b=(v/rings-.5)*Math.PI;
      const x=Math.cos(a),y=Math.sin(a),r=Math.cos(b);
      const normal=ball?[x*r,y*r,Math.sin(b)]:[x,y,0];
      normals.push(normal);
      positions.push(ball?normal:[x,y,v]);
    };
    if(!ball||i>0){vertex(j,i);vertex(j+1,i);vertex(j+1,i+1)}
    if(!ball||i<rings-1){vertex(j,i);vertex(j+1,i+1);vertex(j,i+1)}
  }
  return {POSITION:accessor(positions),NORMAL:accessor(normals)};
}
const surfaces=[surface(true),surface(false)];
for(const [name,hex] of Object.entries(Fold.colors)){
  const rgb=hex.slice(1).match(/../g).map(h=>(parseInt(h,16)/255)**2.2);
  const material=doc.materials.push({name,pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor:.18,roughnessFactor:.38},emissiveFactor:rgb.map(c=>.23*c)})-1;
  for(const attributes of surfaces)doc.meshes.push({primitives:[{attributes,material}]});
}
function add(node){doc.scenes[0].nodes.push(doc.nodes.push(node)-1)}
function location(p){
  // Screen coordinates have positive y down. Mirror y to put the model in glTF space.
  const [x,y,z]=Fold.point(p,.76);
  return [x,-y,z];
}
for(const p of Fold.full()){
  const translation=location(p),mesh='ACNS'.indexOf(p.at(-1)||'S')*2;
  const r=p.length ? .032*.78**(p.length-1):.054;
  add({name:p||'S',mesh,translation,scale:[r,r,r],extras:{formula:Fold.describe(p,'S','Alice','conjecture').formula}});
  if(!p)continue;
  const start=location(p.slice(0,-1));
  const delta=translation.map((v,i)=>v-start[i]),len=Math.hypot(...delta);
  const [x,y,z]=delta.map(v=>v/len);
  const q=[-y,x,0,1+z],m=Math.hypot(...q);
  add({name:'edge-'+p,mesh:mesh+1,translation:start,scale:[r*.19,r*.19,len],
    rotation:m<1e-10?[1,0,0,0]:q.map(v=>v/m)});
}
const bin=Buffer.concat(chunks);
doc.buffers.push({byteLength:bin.length});
const json=Buffer.from(JSON.stringify(doc));
const padded=Buffer.alloc(Math.ceil(json.length/4)*4,32);
json.copy(padded);
const uint=n=>{const b=Buffer.alloc(4);b.writeUInt32LE(n);return b};
writeFileSync(new URL('recursive-fold.glb',import.meta.url),Buffer.concat([
  Buffer.from('glTF'),uint(2),uint(28+padded.length+bin.length),
  uint(padded.length),Buffer.from('JSON'),padded,uint(bin.length),Buffer.from('BIN\0'),bin
]));
