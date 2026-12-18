import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {Fold,scene,script} from './model.mjs';

const seed=new Set(['']);
assert.equal(Fold.step(seed,'E').size,4);
const first=Fold.step(seed,'F');
assert.equal(first.size,10);
assert(first.has('AN') && !first.has('NA'));
assert.equal(seed.size,1);
const tree=Fold.full();
assert.equal(tree.size,364);
let paths=first;
for(let n=1;n<5;n++)paths=Fold.step(paths,'F');
assert.equal(paths.size,tree.size);
for(const p of paths)assert(tree.has(p));
for(const p of tree){
  const {formula}=Fold.describe(p,'S','A','C');
  assert.equal(formula.length,3*p.length+1);
}
assert.equal(Fold.describe('AC','S','Alice','factual').formula,'C(A(S))');
assert.equal(Fold.describe('CA','S','Alice','factual').formula,'A(C(S))');
for(const f of [0,.76,1]){
  const {pos,svg}=scene(tree,'AC',f,-.53,.62,1,1024,768);
  assert.equal(pos.size,364);
  assert(!/NaN|Infinity|undefined/.test(svg));
}
const buf=readFileSync(new URL('recursive-fold.glb',import.meta.url));
assert.equal(buf.toString('ascii',0,4),'glTF');
assert.equal(buf.readUInt32LE(8),buf.length);
const doc=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)));
assert.equal(doc.nodes.length,727);
for(const node of doc.nodes){
  if(node.rotation)assert(Math.abs(Math.hypot(...node.rotation)-1)<1e-6);
  else assert(tree.has(node.name==='S'?'':node.name));
}

// Drive the real UI handlers with minimal stand-ins for browser elements.
const elements={},ops=[...'ACN'].map(op=>({dataset:{op}}));
const get=id=>elements[id]??={value:'',style:{},append(){},replaceChildren(){},
  clientWidth:800,clientHeight:680,setPointerCapture(){},getBoundingClientRect(){return {left:0,top:0}}};
const document={getElementById:get,createElement:()=>({}),querySelectorAll:()=>ops,addEventListener(){}};
get('fold').value='76';
get('text').value='I heard you.';
get('who').value='Eve';
get('kind').value='conjecture';
runInNewContext(script('controls'),{document,Fold,scene,ResizeObserver:class{observe(){}},
  requestAnimationFrame:cb=>cb()});
assert.equal(get('formula').textContent,'C(A(S))');
get('restart').onclick();
get('stepF').onclick();
assert.equal(get('counts').textContent,'10 nodes · 9 edges');
ops[1].onclick();ops[0].onclick();
assert.equal(get('formula').textContent,'A(C(S))');
assert(get('sentence').textContent.includes('I heard you.'));
get('space').onpointerdown({pointerId:1,clientX:400,clientY:340});
get('space').onpointerup({clientX:400,clientY:340});
assert.equal(get('formula').textContent,'S');
get('all').onclick();
assert(get('stepE').disabled && get('stepF').disabled);
console.log('Passed model, projection, GLB and control tests.');
