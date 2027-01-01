import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Drill} from '../src/drill.mjs';
import {SLAMS,ROSTER,SLAM_BY_ID,CHAR_BY_ID,profileFor} from '../src/slams.mjs';

function simulate(slam,char,{speed=90,depth=8,power=.75,error=0,saves='never',slice=false,lift=false,steps=1}={}){
 const events=[];
 const m=new Drill((k,v)=>events.push({k,...v}));
 m.surface=slam?slam.phys:null;m.profile=char?profileFor(char):null;
 m.speedSetting=speed;m.depth=depth;m.saves=saves;
 let attempted=0,hits=0;
 for(let i=0;i<30000&&hits<steps;i++){
  m.update(1/120);
  if(m.incoming&&attempted<m.count&&m.left<=m.sweetSpot+error){
   attempted=m.count;
   m.swing(0,power,{side:m.sideWanted,slice,lift});
  }
  hits=events.filter(e=>e.k==='hit').length;
 }
 return {m,events,hits:events.filter(e=>e.k==='hit')};
}
function signature(slam){
 const char=ROSTER[0],profile=profileFor(char);
 const feed=new Drill(()=>{});feed.surface=slam.phys;feed.profile=profile;
 feed.speedSetting=90;feed.depth=8;feed.saves='never';feed.resetFeed(0);feed.feed();
 const before={time:feed.f.time,peak:feed.f.height,resistance:feed.f.resistance,interceptY:feed.intercept.y};
 const {m,hits}=simulate(slam,char,{power:.85,steps:1});
 const f=m.f,h=hits[0];
 return {...before,returnTime:f.time,returnBounceHeight:f.bounceV*f.bounceV/(2*f.afterG),retained:f.retained,speed:h.speed,contactY:m.p.contact.y,landX:h.x,landZ:h.z};
}

test('four majors and eight selectable players have distinct identities and assets',()=>{
 assert.deepEqual(SLAMS.map(s=>s.id),['ao','rg','wim','uso']);
 assert.deepEqual(SLAMS.map(s=>s.short),['澳网','法网','温网','美网']);
 assert.equal(new Set(SLAMS.map(s=>s.accent)).size,4);
 assert.equal(new Set(SLAMS.map(s=>s.theme.paint)).size,4);
 for(const s of SLAMS){
  assert.ok(s.theme.surround.length===7);
  assert.ok(s.phys.pace>0&&s.phys.bounce>0&&s.phys.afterG>0&&s.phys.carry>0);
  assert.ok(s.surfaceLine.includes(s.surface));
  assert.equal(SLAM_BY_ID(s.id),s);
 }
 assert.equal(ROSTER.length,8);
 assert.deepEqual(ROSTER.map(r=>r.index),[0,2,3,4,5,6,7,8]);
 assert.equal(new Set(ROSTER.map(r=>r.name)).size,8);
 assert.equal(new Set(ROSTER.map(r=>r.tint)).size,8);
 for(const c of ROSTER){
  assert.equal(CHAR_BY_ID(c.id),c);
  assert.ok(c.stats.power>=65&&c.stats.power<=99);
  assert.ok(c.stats.control>=65&&c.stats.control<=99);
  assert.ok(c.stats.speed>=65&&c.stats.speed<=99);
  for(const k of ['skin','hair','hairLight','top','topDark','topLight','skirt','skirtUnder','accent','frame'])assert.ok(c.look[k],c.name+' missing '+k);
  const root=new URL('../assets/',import.meta.url);
  assert.ok(fs.existsSync(new URL('athlete'+c.index+'.webp',root)),'missing desktop athlete'+c.index);
  assert.ok(fs.existsSync(new URL('mobile/athlete'+c.index+'.png',root)),'missing mobile athlete'+c.index);
  assert.ok(fs.existsSync(new URL('portrait'+c.index+'.webp',root)),'missing portrait'+c.index);
  assert.ok(fs.statSync(new URL('athlete'+c.index+'.webp',root)).size>50000);
  assert.ok(fs.statSync(new URL('portrait'+c.index+'.webp',root)).size>1000);
 }
});

test('court surfaces change pace, bounce height, rebound and landing speed',()=>{
 const ao=signature(SLAMS[0]),rg=signature(SLAMS[1]),wim=signature(SLAMS[2]),uso=signature(SLAMS[3]);
 // red clay slows the ball, holds it up in the air and produces the highest bounce
 assert.ok(rg.time>ao.time*1.04&&rg.time>wim.time*1.08);
 assert.ok(rg.peak>ao.peak*1.06&&rg.peak>wim.peak*1.25);
 assert.ok(rg.interceptY>ao.interceptY&&rg.interceptY>wim.interceptY+.2);
 assert.ok(rg.returnTime>ao.returnTime*1.04&&rg.speed<ao.speed*0.96);
 assert.ok(rg.returnBounceHeight>ao.returnBounceHeight*1.15);
 // grass skids through low and fast, with a longer skid after the bounce
 assert.ok(wim.time<ao.time*0.985&&wim.peak<ao.peak*0.90);
 assert.ok(wim.returnTime<ao.returnTime*.97&&wim.speed>ao.speed*1.03);
 assert.ok(wim.returnBounceHeight<ao.returnBounceHeight*0.72);
 assert.ok(wim.retained>ao.retained*1.04&&rg.retained<ao.retained*.96);
 // night-session hard court sits between AO and RG: slightly quicker, higher bounce than AO
 assert.ok(uso.time<ao.time&&uso.time>wim.time);
 assert.ok(uso.peak>ao.peak&&uso.peak<rg.peak);
 assert.ok(uso.speed>ao.speed&&uso.speed<wim.speed);
 assert.ok(uso.returnTime<ao.returnTime&&uso.returnTime>wim.returnTime);
 assert.ok(uso.returnBounceHeight>ao.returnBounceHeight&&uso.returnBounceHeight<rg.returnBounceHeight);
 assert.ok(uso.interceptY>ao.interceptY&&uso.interceptY<rg.interceptY);
});

test('all 32 venue-player combinations sustain 20 clean returns',()=>{
 for(const slam of SLAMS)for(const char of ROSTER){
  const {m,events,hits}=simulate(slam,char,{power:.75,steps:20});
  assert.equal(hits.length,20,slam.id+' / '+char.name);
  assert.equal(events.filter(e=>e.k==='miss').length,0,slam.id+' / '+char.name);
  assert.ok(hits.every(h=>h.sweet&&!h.rim),slam.id+' / '+char.name);
  assert.ok(m.chain>=19,slam.id+' / '+char.name+' chain='+m.chain);
 }
});

test('every surface keeps drives, slides, dives and smashes inside reachable contact heights',()=>{
 for(const slam of SLAMS){
  let normalMin=9,normalMax=0,smashMin=9,smashMax=0,seen=0;
  for(const speed of [48,60,72,78,84,90,96,104])for(const depth of [7,8,9])for(const lane of [1,-1]){
   const m=new Drill(()=>{});m.surface=slam.phys;m.profile=profileFor(ROSTER[0]);
   m.speedSetting=speed;m.depth=depth;m.lane=lane;m.saves='never';m.resetFeed(0);m.feed();
   const y=m.intercept.y;
   assert.ok(y>.27&&y<1.9,slam.id+' normal intercept '+y);
   normalMin=Math.min(normalMin,y);normalMax=Math.max(normalMax,y);
  }
  for(const speed of [48,72,90,104])for(const depth of [7,8,9])for(const lane of [1,-1]){
   const m=new Drill(()=>{});m.surface=slam.phys;m.profile=profileFor(ROSTER[0]);
   m.speedSetting=speed;m.depth=depth;m.lane=lane;m.saves='smash';m.resetFeed(0);m.feed();
   const y=m.intercept.y;
   assert.ok(y>2.3&&y<3.72,slam.id+' smash intercept '+y);
   smashMin=Math.min(smashMin,y);smashMax=Math.max(smashMax,y);
  }
  for(const char of ROSTER){
   const {hits}=simulate(slam,char,{power:.8,saves:'showcase',steps:8});
   assert.equal(hits.length,8);
   for(const h of hits){
    seen++;
    if(h.overhead){assert.ok(h.position.y>2.3&&h.position.y<3.72);assert.equal(h.shot,'腾空扣杀')}
    else{assert.ok(h.position.y>.27&&h.position.y<1.9);assert.ok(h.shot==='正手'||h.shot==='反手')}
    if(h.action==='dive'||h.action==='slide')assert.equal(h.save,true);
   }
  }
  assert.ok(seen===64);
 }
});

test('roster stats and traits change window, drive speed, slice depth and smash power',()=>{
 for(const c of ROSTER){
  const p=profileFor(c);
  assert.ok(p.power>0.97&&p.power<1.04);
  assert.ok(p.control>0.985&&p.control<1.04);
  assert.ok(p.speed>0.97&&p.speed<1.04);
  assert.equal(p.slice,c.trait==='slice'?1.10:1);
  assert.equal(p.smash,c.trait==='smash'?1.06:1);
  assert.equal(p.flat,c.trait==='flat'?1.02:1);
  assert.equal(p.slide,c.trait==='slide'?1.06:1);
 }
 const by=id=>ROSTER.find(c=>c.id===id);
 const make=char=>{const m=new Drill(()=>{});m.surface=SLAMS[0].phys;m.profile=profileFor(char);return m};
 const rin=make(by('rin')),naomi=make(by('naomi'));
 assert.ok(rin.sweetRange>naomi.sweetRange*1.03);
 assert.ok(rin.window>naomi.window);
 // higher power / flat trait produce faster drives on the same incoming ball
 const drive=c=>simulate(SLAMS[0],c,{power:1,steps:1}).hits[0];
 const grace=drive(by('grace')),naomiHit=drive(by('naomi')),rinHit=drive(by('rin'));
 assert.ok(grace.speed>rinHit.speed+8);
 assert.ok(naomiHit.speed>rinHit.speed+6);
 // slice specialist lands clearly shorter than an all-rounder
 const slice=c=>simulate(SLAMS[0],c,{power:.7,slice:true,steps:1}).hits[0];
 const camilleSlice=slice(by('camille')),linxiaSlice=slice(by('linxia'));
 assert.ok(camilleSlice.slice&&linxiaSlice.slice);
 assert.ok(camilleSlice.z>linxiaSlice.z+0.4);
 const linxiaDrive=simulate(SLAMS[0],by('linxia'),{power:.7,steps:1}).hits[0];
 assert.ok(camilleSlice.z>linxiaDrive.z+2&&camilleSlice.speed<linxiaDrive.speed);
 // smash specialist hits a heavier overhead than the all-rounder
 const smash=c=>simulate(SLAMS[0],c,{power:1,saves:'smash',steps:1}).hits[0];
 assert.ok(smash(by('naomi')).speed>smash(by('linxia')).speed);
});

test('lab page, build script and framework wire the slam picker',()=>{
 const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
 const html=read('lab.html'),lab=read('src/lab.mjs'),build=read('build-lab.mjs');
 for(const id of ['slamPicker','slamCards','rosterCards','slamBtn','enterCourt','venueTag','nowSlam','nowChar'])assert.ok(html.includes('id="'+id+'"'),'lab.html missing '+id);
 assert.ok(html.includes('09')&&html.includes('四大满贯'));
 assert.ok(lab.includes("from './slams.mjs'")&&lab.includes('media(')&&lab.includes('applySlam')&&lab.includes('applyChar'));
 assert.ok(build.indexOf("'src/slams.mjs'")>0&&build.indexOf("'src/slams.mjs'")<build.indexOf("'src/lab.mjs'"));
});
