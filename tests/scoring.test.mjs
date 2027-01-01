import test from 'node:test';
import assert from 'node:assert/strict';
import {FORMATS,TennisScore} from '../src/scoring.mjs';
import {ProMatch} from '../src/pro.mjs';
import {SLAMS,ROSTER,profileFor} from '../src/slams.mjs';
import {drivePath,incomingBall} from '../src/drill.mjs';

function mulberry(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

test('score engine: games, deuce, advantage and server rotation',()=>{
 const s=new TennisScore('short',0);
 assert.equal(s.currentServer,0);
 assert.equal(s.pointText,'0 - 0');
 for(let i=0;i<3;i++){const r=s.award(0);assert.equal(r.gameWon,false)}
 assert.equal(s.pointText,'40 - 0');
 const g=s.award(0);assert.equal(g.gameWon,true);assert.equal(s.games[0],1);assert.equal(s.server,1);
 // a new game is 0-0 and the server is the other player
 assert.equal(s.pointText,'0 - 0');
 // deuce and advantage
 for(let i=0;i<3;i++){s.award(0);s.award(1)}
 assert.equal(s.pointText,'40 - 40');
 assert.ok(!s.award(0).gameWon);
 assert.equal(s.pointText,'AD - 40');
 s.award(1);assert.equal(s.pointText,'40 - 40');
 s.award(1);s.award(1);assert.equal(s.games[1],1);
});

test('score engine: short format goes to a tie-break at 3-3 and ends the match',()=>{
 const s=new TennisScore('short',0);
 let guard=0;
 while(s.games[0]<3||s.games[1]<3){
  // alternate game winners to reach 3-3
  const w=(s.games[0]<=s.games[1])?0:1;
  while(!s.award(w).gameWon&&guard++<1000){}
 }
 assert.equal(s.games[0],3);assert.equal(s.games[1],3);
 assert.ok(s.tiebreak,'tiebreak should start at 3-3');
 assert.equal(FORMATS.short.tiebreakAt,3);
 const first=s.currentServer;
 s.award(first);
 assert.equal(s.currentServer,1-first,'after the first tie-break point service changes (A, then B for 2-3)');
 s.award(first);s.award(first);s.award(first);s.award(first);s.award(first);
 // 6-0 in the tie-break
 assert.equal(s.points[first],6);
 const r=s.award(first);
 assert.equal(r.matchWon,true);assert.ok(s.finished);
 assert.ok(/抢七/.test(s.summary()));
});

test('score engine: standard format reaches 6 games and reports match summaries',()=>{
 const s=new TennisScore('standard',1);
 assert.equal(s.currentServer,1);
 let guard=0;
 while(!s.finished&&guard++<2000){s.award(0);}
 assert.equal(s.games[0],6);assert.equal(s.games[1],0);assert.ok(s.finished);
 assert.equal(s.summary(),'6-0');
 assert.equal(s.winner,0);
 assert.equal(FORMATS.standard.games,6);
});

function playMatch(slam,me,opp,{format='short',seed=7,power=.68,serveAim=()=>0,dirs=[-1,0,1],aggro=false}={}){
 const events=[];
 const m=new ProMatch((k,v)=>events.push({k,...v}),mulberry(seed));
 m.surface=slam.phys;m.profile=profileFor(me);m.setOpponent(opp);
 m.resetMatch(format,0);
 let steps=0,swings=0,lastPhase='setup';
 while(m.phase!=='end'&&steps++<120*60*30){
  m.update(1/120);
  if(m.phase==='ready'&&m.serveSide===1){m.swing(serveAim(),power,{})}
  else if(m.phase==='toss'&&m.serveSide===1&&!m.pending&&m.left<=m.sweetSpot+.002){m.swing(serveAim()*.7,power,{})}
  else if(m.incoming&&!m.pending&&!m.missed&&m.left<=m.sweetSpot+.002){
   swings++;
   const d=dirs[(swings*7+m.rallyHits)%dirs.length];
   const g={};
   if(aggro&&swings%9===0)g.slice=true;else if(aggro&&swings%11===0)g.lift=true;
   m.swing(d,power*(aggro?1:.68),g);
  }
 }
 return {m,events};
}

test('ProMatch: a real short-format match runs to completion with legal scoring and events',()=>{
 const all=[];
 for(const [si,mi,oi,seed] of [[0,0,1,1],[2,2,3,3],[3,5,4,5]]){
  const slam=SLAMS[si];
  const {m,events}=playMatch(slam,ROSTER[mi],ROSTER[oi],{format:'short',seed});
  assert.equal(m.phase,'end');
  assert.equal(m.scorer.finished,true);
  assert.ok(m.scorer.games[0]===4||m.scorer.games[1]===4||m.scorer.games[0]===3&&m.scorer.games[1]===3);
  const end=events.find(e=>e.k==='end');assert.ok(end);assert.ok(end.summary);
  const points=events.filter(e=>e.k==='point');
  assert.ok(points.length>=m.scorer.games[0]+m.scorer.games[1],'at least one point per game');
  assert.ok(points.every(p=>p.winner===1||p.winner===-1));
  assert.ok(points.some(p=>p.rally>=2),'there should be real rallies');
  assert.ok(m.matchStats.humanHits>=4&&m.matchStats.cpuHits>=2);
  // points are separated by reset phases; scoring history is coherent
  assert.equal(m.scorer.games[0]+m.scorer.games[1],points.filter(p=>p.result.gameWon).length);
  all.push(...points);
 }
 // A perfect-timing bot can blank a single opponent, but across surfaces and
 // opponents the CPU must take points through winners, aces or forced misses.
 assert.ok(all.some(p=>p.winner===1)&&all.some(p=>p.winner===-1),'both sides should win points across the tour');
});

test('ProMatch: CPU serves are legal most of the time and fault / second-serve rules work',()=>{
 let legal=0,faults=0,df=0,n=0;
 for(let seed=1;seed<=60;seed++){
  const {m,events}=playMatch(SLAMS[0],ROSTER[0],ROSTER[1],{format:'short',seed,dirs:[0]});
  const cpuServes=events.filter(e=>e.k==='hit'&&e.serve&&e.side===-1);
  legal+=events.filter(e=>e.k==='bounce'&&e.serve&&e.good).length;
  faults+=events.filter(e=>e.k==='fault').length;
  df+=events.filter(e=>e.k==='doubleFault').length;
  n++;
 }
 assert.ok(legal>n,'CPU should land serves');
 assert.ok(faults>=n*0.2,'some first serves should miss');
 assert.ok(df<n*1.5,'double faults should be rare, not automatic');
});

test('ProMatch: human serve miss, let and double fault are handled with explicit events',()=>{
 const events=[];const m=new ProMatch((k,v)=>events.push({k,...v}),mulberry(2));
 m.surface=SLAMS[0].phys;m.profile=profileFor(ROSTER[0]);m.setOpponent(ROSTER[1]);m.resetMatch('short',0);
 // start the toss twice, but never swing during the toss (late / no contact)
 for(let i=0;i<120*12;i++){
  m.update(1/120);
  if(m.phase==='ready')m.swing(0,.68,{});
 }
 const f=events.filter(e=>e.k==='fault'||e.k==='doubleFault');
 assert.ok(f.length>=2,'missing the toss twice should be a double fault');
 assert.equal(m.scorer.points[1],1);
 assert.ok(events.some(e=>e.k==='point'&&e.reason==='双误'));
});

test('angled drives are met at the sideline and stay inside a playable reach on every surface',()=>{
 for(const slam of SLAMS){
  const prof=profileFor(ROSTER[3]);
  for(const tx of [-3.7,-3.2,3.2,3.7])for(const tz of [5.9,7.5,9.8])for(const q of [.55,.9]){
   const f=drivePath({x:0,y:.9,z:-12},tx,tz,q,false,false,false,false,prof,slam.phys);
   const it=incomingBall(f,f.contact);
   assert.ok(Math.abs(it.x)<=3.95,`${slam.id} tx=${tx} meets at x=${it.x.toFixed(2)}`);
   assert.ok(it.y>=.15&&it.y<=3.35,`${slam.id} angled ball contact height ${it.y.toFixed(2)}`);
  }
 }
});

test('ProMatch: a high rebound is taken as an overhead smash instead of a whiff',()=>{
 const events=[];const m=new ProMatch((k,v)=>events.push({k,...v}),mulberry(9));
 m.surface=SLAMS[1].phys;m.profile=profileFor(ROSTER[5]);m.setOpponent(ROSTER[2]);m.resetMatch('short',0);
 m.phase='flight';m.hitter=-1;m.t=.9;m.rallyHits=2;m.cpuSwung=true;
 const b={x:1.2,y:2.38,z:12.15};
 m.ball={...b};m.p.x=b.x-1.14;m.p.z=b.z+.47;m.sideWanted=1;m.missed=false;
 m.pending={side:1,dir:.4,power:.82,error:0,start:m.t-.02,at:m.t,g:{}};
 m.humanContact();
 const hit=events.find(e=>e.k==='hit'&&e.side===1);
 assert.ok(hit,'the ball must be struck');
 assert.equal(hit.overhead,true);assert.equal(hit.shot,'高压扣杀');
 assert.ok(m.f.launch>=26,'smash leaves the racket faster than a drive');
 assert.ok(m.f.time<m.f.contact,'the smash is a short punched flight');
});
