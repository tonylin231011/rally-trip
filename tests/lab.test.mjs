import test from 'node:test';
import assert from 'node:assert/strict';
import {Drill} from '../src/drill.mjs';
function simulate(n,{speed=60,depth=8,power=.75,error=0,dir=0,wrong=false,motion=false}={}){
 const events=[];
 const m=new Drill((k,v)=>events.push({k,...v}));
 m.speedSetting=speed;m.depth=depth;m.opt.motion=motion;
 let attempted=0;
 for(let i=0;i<n*900&&m.count<=n;i++){
   m.update(1/120);
   if(m.incoming&&attempted<m.count&&m.left<=m.sweetSpot+error){
     attempted=m.count;
     const f=m.f;
     m.swing(dir,power,{side:m.sideWanted*(wrong?-1:1)});
     if(wrong)assert.equal(m.f,f);
   }
 }
 return {m,events,hits:events.filter(v=>v.k==='hit')};
}
test('20 returns at each pace and depth, one hit per ball',()=>{
 for(const speed of [48,60,72])for(const depth of [7,8,9]){
 const {m,hits}=simulate(20,{speed,depth,motion:true});
 assert.equal(hits.length,20);
 assert.equal(m.chain,20);
 assert.ok(hits.every((h,i)=>h.sweet&&h.stroke===(i%2?-1:1)));
 }
});
test('wrong side leaves flight intact and silent',()=>assert.equal(simulate(5,{wrong:true}).hits.length,0));
test('power timing and direction affect output',()=>{
 const hit=o=>simulate(1,o).hits[0];
 assert.ok(hit({power:1}).speed>hit({power:.2}).speed);
 assert.ok(hit({dir:-1}).x<hit({dir:1}).x);
 assert.ok(hit({error:.13}).rim);
 assert.ok(hit({error:.08}).x<hit({error:-.06}).x);
});
