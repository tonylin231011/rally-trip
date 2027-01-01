import test from 'node:test';
import assert from 'node:assert/strict';
import {Drill,DriveReader,returnBall,incomingBall} from '../src/drill.mjs';
function simulate(n,{speed=60,depth=8,power=.75,error=0,dir=0,wrong=false,motion=false,saves='mixed',slice=false,lob=false}={}){
 const events=[];
 const m=new Drill((k,v)=>events.push({k,...v}));
 m.speedSetting=speed;m.depth=depth;m.opt.motion=motion;m.saves=saves;
 let attempted=0;
 for(let i=0;i<n*900&&m.count<=n;i++){
   m.update(1/120);
   if(m.incoming&&attempted<m.count&&m.left<=m.sweetSpot+error){
     attempted=m.count;
     const f=m.f;
     m.swing(dir,power,{side:m.sideWanted*(wrong?-1:1),slice,lift:lob});
     if(wrong)assert.equal(m.f,f);
   }
 }
 return {m,events,hits:events.filter(v=>v.k==='hit')};
}
test('20 returns at each pace and depth, one hit per ball',()=>{
 for(const speed of [48,60,72,78,90,96,104])for(const depth of [7,8,9]){
 const {m,hits}=simulate(20,{speed,depth,motion:true});
 assert.equal(hits.length,20);
 assert.equal(m.chain,20);
 assert.ok(hits.every((h,i)=>h.sweet&&h.stroke===(i%2?-1:1)));
 }
});
test('wrong side leaves flight intact and silent',()=>assert.equal(simulate(5,{wrong:true}).hits.length,0));
test('both hands dive on both sides, stretch before contact and recover after landing',()=>{
 for(const hand of [-1,1])for(const lane of [-1,1])for(const strike of [true,false]){
  const events=[];
  const m=new Drill((k,v)=>events.push({k,...v}));
  m.saves='always';m.opt.hand=hand;m.lane=lane;m.resetFeed(0);
  let peak=0,attempted=false;
  for(let i=0;i<500;i++){
    m.update(1/120);
    if(m.p.dive)peak=Math.max(peak,m.p.dive.air);
    if(!attempted&&strike&&m.incoming&&m.left<=m.sweetSpot){
      assert.ok(m.p.dive.extension>.98);
      m.swing(0,.83,{side:lane});attempted=true;
    }
    if(peak&& !m.p.dive)break;
  }
  assert.ok(peak>.99);assert.equal(m.p.dive,null);
  assert.deepEqual(events.filter(v=>['launch','hit','land'].includes(v.k)).map(v=>v.k),
    strike?['launch','hit','land']:['launch','land']);
  if(strike)assert.equal(events.find(v=>v.k==='hit').save,true);
 }
});
test('mixed dives on every third ball, never mode stays grounded',()=>{
 for(const saves of ['mixed','never']){
  const wide=[];const m=new Drill((k,v)=>{if(k==='feed')wide.push(v.wide)});
  m.saves=saves;
  for(let i=0;i<3000&&wide.length<6;i++)m.update(.01);
  assert.deepEqual(wide,[false,false,saves==='mixed',false,false,saves==='mixed']);
 }
});
test('feeds keep their heading and travel diagonally through the bounce',()=>{
 for(const speed of [48,60,72,78,90,96,104])for(const depth of [7,8,9])for(const lane of [-1,1]){
  const m=new Drill(()=>{});Object.assign(m,{speedSetting:speed,depth,lane});m.resetFeed(0);m.feed();
  const f=m.f,at=t=>incomingBall(f,f.time+t),landing=at(0),peak=at(f.rise);
  assert.ok(f.clearance>.1&&Math.abs(landing.y-.065)<1e-6);
  assert.ok(Math.abs(at(-.000001).z-landing.z)<.0001);
  assert.ok(f.afterZ<f.vz&&Math.abs(f.afterX/f.afterZ-f.vx/f.vz)<1e-9);
  assert.ok(peak.z-landing.z>3&&lane*(peak.x-landing.x)>.48);
  assert.ok(m.intercept.z-landing.z>4.8&&lane*m.intercept.x>3.0);
  let prev=landing;
  for(let i=1;i<=100;i++){
    const point=at((f.contact-f.time)*i/100);
    assert.ok(point.z>prev.z&&lane*(point.x-prev.x)>0);
    prev=point;
  }
 }
});
test('mirrored drives trigger with no full classifier, preparation stays silent',()=>{
 for(const side of [1,-1])for(const hz of [15,30,60]){
   const r=new DriveReader();
   const frame=(i,x,z=0)=>r.read({stamp:i*1000/hz,x:x*side,y:0,z},side);
   for(let i=0;i<6;i++)assert.equal(frame(i,.2+i*.1),undefined);
   for(let i=6;i<6+hz;i++)assert.equal(frame(i,.7),undefined);
   let found;
   for(let i=0;i<5;i++)found??=frame(6+hz+i,.7-i*5/hz);
   assert.equal(found?.side,side);
   r.reset();frame(0,.6);
   assert.equal(frame(2,.62,.39)?.side,side);
 }
});
test('simple mode accepts reversed side estimate',()=>{
 const m=new Drill(()=>{});m.opt.motion=m.opt.simple=true;
 for(let i=0;i<7200&&m.count<17;i++){
   m.update(1/120);
   if(m.incoming&&m.left<m.sweetSpot)m.swing(0,.9,{side:-m.sideWanted});
 }
 assert.equal(m.chain,16);
});
test('hard drive reaches 90 km/h',()=>assert.ok(simulate(1,{power:1}).hits[0].speed>=90));
test('actual return follows a natural bounce arc and shoulder-height descent',()=>{
 for(const speed of [48,90,104])for(const depth of [7,8,9])for(const motion of [true,false]){
  const m=new Drill(()=>{});m.speedSetting=speed;m.depth=depth;m.opt.motion=motion;m.feed();
  const bounce=m.f.time,origin=m.clock,rise=m.f.rise;
  let peak=0,at=0,armedAt=0;
  for(let i=0;i<400&&m.incoming;i++){
   m.update(1/120);
   if(m.t>bounce&&m.ball.y>peak){peak=m.ball.y;at=m.t-bounce}
   if(!m.pending&&m.incoming&&m.left<=m.sweetSpot){
    armedAt=m.clock;assert.ok(m.p.wind>.85);
    m.swing(0,1);
   }
  }
  assert.ok(peak>.7&&peak<1.8,peak+' m apex');
  assert.ok(m.clock-origin-bounce>.2&&m.clock-origin-bounce<.8, 'bounce to contact '+ (m.clock-origin-bounce).toFixed(2));
  assert.ok(m.clock-armedAt<.065);
  assert.ok(m.p.contact.y>.27&&m.p.contact.y<1.9);
 }
});
test('early preparation does not arm shots or add a contact delay',()=>{
 for(const motion of [false,true]){
  const m=new Drill(()=>{});m.opt.motion=motion;m.feed();
  while(m.left>.7)m.update(.004);
  assert.ok(m.p.wind>.15&&!m.pending);
  while(m.left>m.sweetSpot)m.update(.004);
  const t=m.clock;m.swing(0,1);
  while(m.pending)m.update(.004);
  assert.ok(m.p.contact&&m.clock-t<.06);
  assert.ok(returnBall(m.f,m.f.time+.29).y>.7);
 }
});
test('higher bounce keeps wrist contact in range from shallow to deep',()=>{
 for(const speed of [48,78,90,104])for(const depth of [7,8,9]){
  const m=new Drill(()=>{});m.speedSetting=speed;m.depth=depth;m.opt.motion=true;m.feed();
  assert.ok(m.intercept.y> .6&&m.intercept.y<1.6);
  while(m.left>.098)m.update(.004);
  m.swing(0,1);while(m.pending)m.update(.004);
  assert.ok(m.p.contact.y>.27&&m.p.contact.y<1.9);
  assert.ok(returnBall(m.f,m.f.time+.29).y>.65);
 }
});
test('drive clears net early, lands inside and stays visible after bounce',()=>{
 for(const depth of [7,8,9])for(const speed of [90,104]){
  const m=new Drill(()=>{});m.speedSetting=speed;m.depth=depth;m.opt.motion=true;m.feed();
  while(m.left>.098)m.update(.004);
  m.swing(0,1);while(m.pending)m.update(.004);
  const f=m.f;
  assert.ok(m.speed>80&&f.netTime<.45);
  assert.ok(Math.abs(returnBall(f,f.netTime).z)<1e-6);
  assert.ok(returnBall(f,f.netTime).y>1);
  assert.ok(Math.abs(returnBall(f,f.time).z-f.z)<1e-6);
  assert.ok(returnBall(f,f.time+.30).z>-17);
  assert.ok(f.second>f.time+.30);
 }
});
test('power timing and direction affect output',()=>{
 const hit=o=>simulate(1,o).hits[0];
 assert.ok(hit({power:1}).speed>hit({power:.2}).speed);
 assert.ok(hit({dir:-1}).x<hit({dir:1}).x);
 assert.ok(hit({error:.13}).rim);
 assert.ok(hit({error:.08}).x<hit({error:-.06}).x);
});
test('sweet-spot swing contacts immediately instead of waiting for animation',()=>{
 for(const motion of [false,true]){
  const m=new Drill(()=>{});m.opt.motion=motion;m.saves='never';m.feed();
  while(m.left>m.sweetSpot+.004)m.update(.002);
  while(m.left>m.sweetSpot)m.update(.004);
  const t=m.clock;m.swing(0,.8,{side:m.sideWanted});
  assert.equal(m.pending.at,m.t);
  let n=0;while(!m.p.contact&&n++<5)m.update(.004);
  assert.ok(m.p.contact&&m.clock-t<.03);
 }
});
test('showcase cycle alternates normal, slide, smash and dive with real actions',()=>{
 const events=[];
 const m=new Drill((k,v)=>events.push({k,...v}));m.saves='showcase';m.opt.motion=true;
 const peak={slide:0,air:0,dive:0};let attempted=0,hits=0;
 for(let i=0;i<15000&&hits<12;i++){
  m.update(1/120);
  peak.slide=Math.max(peak.slide,m.p.slide);peak.air=Math.max(peak.air,m.p.air);
  if(m.p.dive)peak.dive=Math.max(peak.dive,m.p.dive.extension||0);
  if(m.incoming&&attempted<m.count&&m.left<=m.sweetSpot){attempted=m.count;m.swing(0,1,{side:m.sideWanted})}
  hits=events.filter(v=>v.k==='hit').length;
 }
 assert.deepEqual(events.filter(v=>v.k==='feed').slice(0,8).map(v=>v.action),
  ['normal','slide','smash','dive','normal','slide','smash','dive']);
 const got=events.filter(v=>v.k==='hit');assert.equal(got.length,12);
 const slides=got.filter(v=>v.action==='slide'),smash=got.filter(v=>v.action==='smash'),dives=got.filter(v=>v.action==='dive');
 assert.equal(slides.length,3);assert.ok(slides.every(v=>v.save&&(v.shot==='正手'||v.shot==='反手')));
 assert.ok(smash.every(v=>v.overhead&&v.shot==='腾空扣杀'&&v.position.y>2.3&&v.speed>125));
 assert.ok(dives.every(v=>v.save&&!v.overhead));
 assert.ok(peak.slide>.95&&peak.air>.95&&peak.dive>.99);
});
test('slice, lob and smash produce distinct speeds and landing depths',()=>{
 const d=simulate(1,{power:.7,saves:'never'}).hits[0];
 const s=simulate(1,{power:.7,saves:'never',slice:true}).hits[0];
 const l=simulate(1,{power:.7,saves:'never',lob:true}).hits[0];
 assert.ok(d&&s&&l);
 assert.ok(s.slice&&s.shot==='切削放短'&&s.speed<d.speed&&s.z>d.z+2);
 assert.ok(l.lob&&l.shot==='挑高球'&&l.speed<d.speed);
 const sm=simulate(1,{power:1,saves:'smash'}).hits[0],hard=simulate(1,{power:1,saves:'never'}).hits[0];
 assert.ok(sm.overhead&&sm.speed>hard.speed&&sm.speed>125);
});
test('camera reader separates a downward chop from a forward drive',()=>{
 const read=pts=>{const r=new DriveReader();let out;for(const [i,x,y,z] of pts)out=r.read({stamp:i*1000/60,x,y,z},1)||out;return out};
 const chop=read([[0,.6,0,0],[1,.6,-.08,0],[2,.6,-.16,0],[3,.6,-.24,0],[4,.6,-.32,0]]);
 const drive=read([[0,.6,0,0],[1,.55,.02,.06],[2,.5,.02,.12],[3,.44,.02,.19],[4,.38,.02,.25]]);
 assert.ok(chop?.slice);assert.ok(drive&&!drive.slice);
});
test('five-minute mixed feed loop stays finite without runaway physics',()=>{
 const m=new Drill(()=>{});m.saves='showcase';m.opt.motion=true;
 const attempted=new Set();let swings=0;
 for(let i=0;i<5*60*120;i++){
  if(i%2400===0){m.speedSetting=[48,72,90,104][i/2400%4];m.depth=[7,8,9][i/2400%3]}
  m.update(1/120);
  if(m.ball){
   assert.ok(Number.isFinite(m.ball.x+m.ball.y+m.ball.z));
   assert.ok(Math.abs(m.ball.x)<11&&m.ball.y>-2&&m.ball.y<8);
  }
  if(m.incoming&&!attempted.has(m.count)&&m.count%5!==3&&m.left<=m.sweetSpot){
   attempted.add(m.count);m.swing(0,.75,{side:m.sideWanted});swings++;
  }
 }
 assert.ok(swings>50&&m.count>60);
});
