import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Match,tossHand,serveBall,seeded,flight,legal,sample,BASE,BOX,SIDE,R,inZone,practiceFeedback} from '../src/match.mjs';
import {strokeIntent,measure,SwingReader,HandPointer,FrameMotion} from '../src/motion.mjs';
import {Replay} from '../src/replay.mjs';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' != '+b);
test('sparse tracked frames still detect direction without joining a long gap',()=>{
  for(const d of [-1,1]){
    const arm=x=>({x,y:0,z:0,width:1,elbow:x*.36});
    for(const gap of [208,228,264,315]){
      const reader=new SwingReader();reader.read(arm(-d),0);
      assert.equal(reader.read(arm(d),gap)?.dir,d);
    }
    const reader=new SwingReader();reader.read(arm(-d),0);
    assert.equal(reader.read(arm(d),480),undefined);
  }
});
test('simple mode ignores a static image and exposure jumps, mirrors both directions',()=>{
  const frame=(x,light=24)=>{
    const a=new Uint8Array(96*72*4).fill(light);
    for(let i=18;i<48;i++)a.fill(232,(96*i+x)*4,(96*i+x+11)*4);
    return a;
  };
  for(const direction of [-1,1]){
    const f=new FrameMotion();
    for(let i=0;i<12;i++)assert.equal(f.read(frame(36,i%2?90:24),i*50),undefined);
    f.read(frame(36-8*direction),600);
    assert.equal(f.read(frame(36-16*direction),660)?.dir,direction);
    assert.equal(f.read(frame(36),730),undefined);
  }
});
test('single and service boundaries count lines in, centre line is shared',()=>{
  assert.ok(legal(SIDE,BASE));assert.ok(!legal(4.4,2));
  assert.ok(!legal(0,BASE+.1));assert.ok(legal(-SIDE,-BOX,1));
  assert.ok(legal(0,BOX,1));assert.ok(!legal(1,BOX,1));assert.ok(!legal(-1,-6.5,1));
});
test('flight passes net, rebounds and arrives at second bounce',()=>{
  const f=flight({x:2,y:1,z:11},-2,-9,1.14);
  const a=sample(f,0),b=sample(f,f.time);
  close(a.x,2);close(b.x,-2);close(b.y,R);close(b.z,-9);close(sample(f,f.tn).z,0);
  assert.ok(f.clearance>0);assert.ok(sample(f,f.contact).y>.5);close(sample(f,f.second).y,R);
  assert.ok(flight({x:0,y:.42,z:11},1,-10,.45).clearance<0);
});
test('a let does not consume a serve; double fault gives exactly one point',()=>{
  const m=new Match();m.faulted('擦网重发',true);m.advance();assert.equal(m.fault,0);
  for(let i=0;i<2;i++){m.swing();m.update(1.49);if(!i){assert.equal(m.fault,1);m.advance()}}
  assert.deepEqual(m.scores,[0,1]);assert.equal(m.reason,'双误');m.advance();
  assert.equal(m.server,-1);assert.equal(m.fault,0);
});
test('unreturned keyboard serve and AI serve obey receivers and second bounce',()=>{
  const m=new Match({},()=>{},seeded(324));m.index=1;m.restart();m.update(2.4);
  assert.ok(m.incoming);m.update(2);assert.equal(m.phase,'point');assert.equal(m.winner,-1);
});
test('one swing per strike and replay rolls back uncompleted point only',()=>{
  const m=new Match();m.toss();m.update(.89);
  assert.equal(m.swing(-1),'armed');assert.equal(m.swing(1),undefined);
  m.update(.21);assert.equal(m.stats.hits,1);assert.equal(m.hitter,1);
  m.replay();assert.deepEqual(m.scores,[0,0]);assert.equal(m.stats.hits,0);assert.equal(m.phase,'setup');
  m.finish(1,'test');m.replay();assert.deepEqual(m.scores,[1,0]);assert.equal(m.index,1);
  m.replay();assert.deepEqual(m.scores,[1,0]);assert.equal(m.index,1);
});
test('tie at four ends at five',()=>{
  const m=new Match();m.scores=[4,4];m.index=8;m.finish(-1,'test');m.advance();assert.equal(m.phase,'end');
});
test('warp keeps the rally alive, changes courts five times and ends after 12 chances',()=>{
  for(const skip of [0,3,1]){
    let portals=0;
    const m=new Match({warp:true},(type,data)=>{if(type==='warp'&&data.swap)portals++},seeded(39));
    for(let i=0;i<8000&&m.phase!=='end';i++){
      if(m.left<.07&&(!skip||(m.stats.tries+1)%skip!==0))m.swing(i%2?1:-1,1);
      m.update(.016);
    }
    assert.equal(m.phase,'end');assert.equal(m.stats.tries,12);
    assert.equal(m.stats.legalReturns,skip===1?0:skip===3?8:12);
    assert.equal(portals,skip===1?0:skip===3?4:5);
    assert.equal(m.stats.streak,skip===1?0:skip===3?2:12);
    assert.equal(m.stats.points,skip===1?0:skip===3?1520:3060);
  }
});
test('warp tracking interruption keeps validated returns but no duplicate points',()=>{
  const m=new Match({warp:true});m.update(1.01);
  for(let i=0;i<1200&&m.stats.legalReturns<2;i++){if(m.left<.065)m.swing(0);m.update(.016)}
  const total=m.stats.points;assert.equal(m.stats.portals,1);
  m.replay();assert.equal(m.stats.points,total);assert.equal(m.stats.tries,2);assert.equal(m.stats.portals,1);
});
test('practice counts exact zone membership, not only lateral direction',()=>{
  assert.ok(inZone(-3,-9,-1));assert.ok(!inZone(-3,-5,-1));assert.ok(!inZone(-3,-9,1));
});
function run(opts,seed=1,answer=true,dt=1/60,policy=null){
  let points=0,fx=[],m=new Match(opts,(type,v)=>{if(type==='point')points++;if(type==='grade')fx.push(v)},seeded(seed));
  for(let i=0;i<450/dt&&m.phase!=='end';i++){
    if(m.ready)m.swing();
    if(answer&&m.left<.07)m.swing(policy?policy(m):m.target??(m.cpu.x>0?-1:1),1);
    m.update(dt);
    assert.ok(Number.isFinite(m.cpu.x+m.cpu.z+m.p.x+m.p.z));
    if(m.ball)assert.ok(Number.isFinite(m.ball.x+m.ball.y+m.ball.z));
  }
  assert.equal(m.phase,'end');assert.equal(points,m.scores[0]+m.scores[1]);
  assert.equal(fx.length,m.stats.hits);assert.ok(m.stats.hits<=m.stats.tries);
  return m;
}
test('ten-ball practice, all directions and zero input',()=>{
  for(const dt of [.016,.033,.05]){
    const m=run({practice:true},534,true,dt);
    assert.equal(m.stats.hits,10);assert.equal(m.stats.targets,6);assert.equal(m.index,10);
    const miss=run({practice:true},534,false,dt);
    assert.equal(miss.stats.hits,0);assert.equal(miss.stats.tries,10);assert.equal(miss.stats.targets,0);
  }
});
test('practice chart distinguishes a missed ball, a valid shot and the wrong target',()=>{
  const perfect=run({practice:true},73,true,.016);
  assert.equal(perfect.drills.length,10);assert.ok(perfect.drills.every(s=>s.success&&s.landed));
  assert.equal(perfect.stats.legalReturns,10);
  assert.match(practiceFeedback(perfect.drills),/全部/);
  const off=run({practice:true},73,true,.016,()=>-1);
  assert.equal(off.drills.filter(s=>s.outcome==='wide').length,4);
  assert.match(practiceFeedback(off.drills),/空格/);assert.match(practiceFeedback(off.drills,true),/手腕/);
  const missed=run({practice:true},73,false,.016);
  assert.ok(missed.drills.every(s=>s.outcome==='miss'));
  assert.equal(missed.stats.legalReturns,0);
  assert.match(practiceFeedback(missed.drills),/节奏/);
});
test('an out ball counts as contact but never as a valid return',()=>{
  const m=new Match({practice:true},()=>{},seeded(17));
  for(let i=0;i<600&&m.phase!=='point';i++){
    if(m.left<.38)m.swing(1,1);
    m.update(1/120);
  }
  assert.equal(m.stats.hits,1);assert.equal(m.stats.legalReturns,0);assert.equal(m.stats.targets,0);
  assert.equal(m.drills[0].outcome,'out');
});
test('hands, AI levels, frame rates, tour and matches terminate across seeds',()=>{
  for(let j=0;j<120;j++){
    const to=j%2?2:5;
    const m=run({to,hard:j%4<2,hand:j%7<3?-1:1,slow:j%5===0,motion:j%3===0},87+j,j%9!==0,[.0083,.016,.025,.05,.067][j%5]);
    assert.equal(Math.max(...m.scores),to);
    if(j%9===0)assert.equal(m.scores[0],0);
    else assert.equal(m.scores[0],to);
  }
});
test('alternating corners wins in fewer shots than centre on average',()=>{
  let center=0,attack=0;
  for(let i=1;i<=24;i++){
    center+=run({},i,true,.033,()=>0).stats.hits;attack+=run({},i,true,.033).stats.hits;
  }
  assert.ok(attack<center*.87,'corners='+attack+' centre='+center);
});
const landmark=(x,y,z=0)=>({x,y,z,visibility:.95});
test('landmarks use the raised anatomical hand, reject offscreen wrist',()=>{
  let a=[];a[11]=landmark(.65,.5);a[12]=landmark(.35,.5);a[14]=landmark(.34,.43);a[16]=landmark(.31,.21);
  const right=measure(a,1);assert.ok(right.x>0&&right.raise>.3);assert.equal(measure(a,-1),null);
  a[16].visibility=.12;assert.equal(measure(a,1),null);
});
test('left/right/centre and rapid retrieval generate one intentional event',()=>{
  for(const d of [-1,0,1]){
    for(const rate of [12,20,30,60]){
      const g=new SwingReader(),events=[];
      for(let i=0;i<rate*1.5;i++){
        const t=i/rate,u=Math.max(0,1-Math.abs(t-.42)/.22);
        const ev=g.read({width:.23,x:d*u*.35,y:d?0:u*.245,z:0,elbow:.12*d*u},t*1000);
        if(ev)events.push(ev.dir);
      }
      assert.deepEqual(events,[d]);
    }
  }
});
test('stationary jitter and occlusion are not gestures',()=>{
  let g=new SwingReader(),r=seeded(3);
  for(let i=0;i<240;i++)assert.equal(g.read(i===120?null:{width:.31,x:r()*.05,y:r()*.05,z:0,elbow:0},i*34),undefined);
});
test('a dwell waits for one button, resets after tracking loss and cannot repeat while held',()=>{
  const p=new HandPointer(),arm={x:0,y:0,width:.2};
  const move=(t,b)=>{p.move(arm,t);return p.dwell(b,t)};
  const confirmed=[];
  for(let t=0;t<3800;t+=50)if(move(t,1)===1)confirmed.push(t);
  assert.deepEqual(confirmed,[1050]);
  move(3800,0);
  for(let t=3850;t<4700;t+=50)assert.ok(move(t,1)<1);
  assert.equal(move(5500,1),0);assert.equal(move(5600,2),0);
  assert.deepEqual(p.move({x:-1,y:2,width:.1},6100),{x:.024,y:.024});
  p.reset(6400);assert.equal(move(6470,1),0);
});
test('a warp replay retains the correct venue on either side of the cut',()=>{
  const h=new Replay();let m;
  m=new Match({warp:true},(k)=>h.event(k,m),seeded(123));
  while(m.phase!=='end'&&m.clock<90){
    if(m.left<.065)m.swing(1);
    m.update(.016);if(m.phase==='flight')h.sample(m);
  }
  assert.equal(m.phase,'end');assert.ok(h.play());h.paused=true;
  const start=h.advance(1).portals;
  h.seek(.99);assert.equal(h.advance(0).portals,5);
  h.seek(0);assert.equal(h.advance(2).portals,start);assert.ok(start<5);
});
test('highlights keep only simulated state and stay bounded when scrubbing',()=>{
  let h=new Replay(),m;
  m=new Match({practice:true},(k)=>h.event(k,m),seeded(3));
  for(let i=0;i<380;i++){
    if(m.left<.1)m.swing();
    m.update(.016);if(m.phase==='flight')h.sample(m);
  }
  assert.ok(h.play());assert.equal(h.frames[0].lm,undefined);h.seek(2);assert.ok(h.advance(1));assert.equal(h.paused,true);
  h.seek(.4);assert.ok(h.advance(0).ball);assert.ok(h.pending.length<640);
});

function returnShot(at,power,gesture={},hand=1){
  let grade;
  const m=new Match({motion:true,hand},(k,v)=>{if(k==='grade')grade=v},seeded(125));
  m.ball={x:0,y:1.32,z:-11.6};m.strike(-1,0,8.8,1.25,false,.7);
  while(m.left>at)m.update(.001);
  m.swing(0,power,gesture);
  while(m.queued)m.update(.001);
  return {speed:m.speed,shot:grade?.stroke,x:m.f.x,z:m.f.z,contact:m.f.from.z};
}
test('same incoming ball changes depth, speed, contact and angle with swing',()=>{
  const soft=returnShot(.065,.22),drive=returnShot(.065,.97);
  const early=returnShot(.21,.97,{side:1}),late=returnShot(-.075,.97,{side:1});
  assert.ok(drive.speed-soft.speed>25&&drive.z<soft.z-4);
  assert.ok(early.contact<drive.contact&&drive.contact<late.contact);
  assert.ok(early.x<-.6&&late.x>.6&&drive.speed>late.speed);
  assert.match(returnShot(.065,.97,{side:-1}).shot,/反手/);
  assert.match(returnShot(.065,.97,{side:-1},-1).shot,/正手/);
});
test('net player volleys before bounce, high lob clears them and serves must bounce',()=>{
  function intercept(z,time,serve=false){
    const m=new Match({},()=>{},seeded(12));m.p.z=4;m.p.net=true;
    m.ball={x:0,z:-10,y:1.3};m.strike(-1,0,z,time,serve,.7,{lob:time>1.6});
    return m.f;
  }
  const cut=intercept(9,1.15);
  assert.ok(cut.contact>cut.tn&&cut.contact<cut.time);
  for(const f of [intercept(10,2.2),intercept(5,1,true)])assert.ok(f.contact>f.time);
});
test('frame motion distinguishes the same sweep at two velocities',()=>{
  const sweep=delay=>{
    const flow=new FrameMotion();
    for(let i=0;i<3;i++){
      const pixels=new Uint8Array(96*72*4);
      for(let y=20;y<45;y++)pixels.fill(255,4*(y*96+60-i*9),4*(y*96+70-i*9));
      const shot=flow.read(pixels,i*delay);
      if(shot)return shot;
    }
  };
  assert.ok(sweep(45).power>sweep(135).power+.25);
  assert.equal(sweep(45).side,-1);
});

test('upward, straight diagonal and arcing input have distinct outcomes',()=>{
  const intent=(...points)=>strokeIntent(points.map(([x,y])=>({x,y})),32);
  const arc=intent([0,0],[60,40],[120,10]);
  const up=intent([0,0],[8,60],[12,110]);
  const flat=intent([0,0],[60,40],[120,80]);
  assert.ok(arc.cross&&!arc.lift&&up.lift&&!up.cross&&!flat.cross&&!flat.lift);
  const lob=returnShot(.065,.25,up),cross=returnShot(.065,.24,arc);
  assert.ok(lob.z<-9&&lob.shot.includes('挑高'));
  assert.ok(cross.x>3&&cross.shot.includes('斜线'));
});
test('curved shots from either flank target the opposite corner and report actual direction',()=>{
  for(const lane of [-1,1]){
    let grade;
    const m=new Match({},(k,v)=>{if(k==='grade')grade=v},seeded(1));
    m.ball={x:0,z:-11,y:1.2};m.strike(-1,lane*2,9,1.35,false,.7);
    while(m.left>.12)m.update(.002);
    const gesture={dir:lane};m.swing(lane,.8,gesture);
    gesture.cross=true;
    while(m.queued)m.update(.002);
    assert.ok(m.f.x*lane<-3&&m.f.clearance>0);
    assert.equal(grade.dir,-lane);
  }
});
test('intentional lob overrides a high volley and clears the net player',()=>{
  const m=new Match({},()=>{},seeded(1));
  m.p.z=4;m.p.net=true;m.cpu.net=true;m.cpu.z=-4;
  m.ball={x:0,z:-10,y:1.3};m.strike(-1,0,9,1.2,false,.7);
  assert.ok(m.f.volley&&m.p.overhead);
  while(m.left>.07)m.update(.002);
  m.swing(0,.7,{lift:true});
  while(m.queued)m.update(.002);
  assert.ok(m.p.lob&&!m.p.overhead&&!m.f.volley&&m.f.z<-9);
  assert.ok(sample(m.f,m.f.time/2).y>5);
});
test('camera follows a curved swing through cooldown without a second strike',()=>{
  const flow=new FrameMotion(),shots=[];
  for(const [i,y] of [40,32,22,22,32,40].entries()){
    const pixels=new Uint8Array(96*72*4);
    for(let row=y;row<y+10;row++)pixels.fill(255,4*(row*96+70-i*10),4*(row*96+80-i*10));
    const shot=flow.read(pixels,i*50);
    if(shot)shots.push(shot);
  }
  assert.equal(shots.length,1);assert.ok(shots[0].cross&&!shots[0].lift);
});

function readDrive(dx,dy,step,mirror=1){
  const reader=new SwingReader();
  let g;
  for(let i=0;i<=4;i++){
    const x=mirror*(-.85+dx*i/4);
    const hit=reader.read({width:1,x,y:-.7+dy*i/4,z:0,elbow:x*.42},step*i);
    if(hit)g=hit;
  }
  assert.ok(g);
  return g;
}
test('rising backhands stay drives on both sides, vertical swings still lob',()=>{
  for(const hand of [-1,1]){
    for(const rise of [.6,1.2,1.65]){
      const g=readDrive(1,rise,50,hand);
      assert.equal(g.lift,false);
      assert.match(returnShot(.065,g.power,g,hand).shot,/反手(?!挑高)/);
    }
    assert.ok(readDrive(.1,1.6,50,hand).lift);
  }
  assert.equal(strokeIntent([{x:0,y:0},{x:90,y:135}],32).lift,false);
});
test('extent and speed independently affect actual ball speed',()=>{
  const drive=(x,y,ms)=>{
    const g=readDrive(x,y,ms);
    return returnShot(.065,g.power,g);
  };
  const small=drive(.72,.48,60),big=drive(1.85,1.25,60);
  assert.ok(big.speed>small.speed+20 && big.z<small.z-1);
  assert.ok(drive(1.24,.83,30).speed>drive(1.24,.83,70).speed+5);
});
test('queued swing uses power through contact and ignores follow-through afterwards',()=>{
  const m=new Match({motion:true},()=>{},seeded(125));
  m.ball={x:0,y:1.32,z:-11.6};m.strike(-1,0,8.8,1.25,false,.7);
  while(m.left>.15)m.update(.001);
  const gesture={power:.26};m.swing(0,gesture.power,gesture);
  gesture.power=.98;
  while(m.queued)m.update(.001);
  assert.ok(m.speed>85 && m.p.swingRate>1);
  const speed=m.speed;gesture.power=.2;m.update(.016);
  assert.equal(m.speed,speed);
});
test('simple camera distinguishes a backhand with upward travel from a lob',()=>{
  function swing(dx,dy){
    const flow=new FrameMotion();
    let g;
    for(let i=0;i<5;i++){
      const pixels=new Uint8Array(96*72*4),x=70-dx*i,y=49-dy*i;
      for(let j=y;j<y+9;j++)pixels.fill(255,4*(j*96+x),4*(j*96+x+9));
      const hit=flow.read(pixels,i*50);
      if(hit)g=hit;
    }
    return g;
  }
  assert.equal(swing(7,9).lift,false);
  assert.equal(swing(1,9).lift,true);
  assert.ok(swing(10,3).power>swing(5,2).power);
});

test('serve carries the ball with the free hand then crosses to the racket',()=>{
  for(const hand of [-1,1]){
    const m=new Match({hand,motion:true});m.toss();
    for(const t of [0,.17,.34]){
      const b=serveBall(m.p,t),free=tossHand(t/.51);
      close(b.x,m.p.x+hand*free.x);close(b.y,free.y+.1);
    }
    assert.ok(serveBall(m.p,.76).y>2.58);
    m.update(.84);m.swing(0,.95,{side:-hand});m.update(.16);
    assert.equal(m.hitter,1);assert.equal(m.p.swingSide,hand);
    close(m.f.from.y,2.33);close(m.f.from.x,m.p.x+.55*hand);
    assert.ok(m.contactHold>0);
    m.update(.08);assert.ok(m.ball.z<m.f.from.z);
  }
});
test('an overhead downward stroke works after a preparation swing',()=>{
  const reader=new SwingReader();reader.overhead=true;
  const arm=y=>({x:.42,y,width:1,z:0,elbow:.25});
  reader.read(arm(.2),0);assert.ok(reader.read(arm(1.3),90));
  reader.rearm();assert.ok(reader.read(arm(.4),190));
  reader.reset();reader.read(arm(1.3),0);
  assert.equal(reader.read(arm(.4),90),undefined);
});
test('a camera swing can switch sides early and plant at the backhand contact',()=>{
  const m=new Match({motion:true},()=>{},seeded(125));
  m.ball={x:0,y:1.32,z:-11.6};m.strike(-1,0,8.8,1.25,false,.7);
  while(m.left>.35)m.update(.001);
  const gesture={range:1,power:.85,side:1};
  m.swing(1,.85,gesture);gesture.side=-1;
  while(m.queued)m.update(.001);
  assert.equal(m.p.swingSide,-1);assert.match(m.p.shot,/反手/);
  assert.ok(Math.abs(m.f.from.x-m.p.x+1.15)<.1);
  assert.equal(m.stats.hits,1);
});

function simpleFrame(x,size,contrast,light=73){
  const a=new Uint8Array(96*72*4).fill(light);
  for(let j=27;j<27+size;j++)a.fill(light+contrast,4*(j*96+x),4*(j*96+x+size));
  return a;
}
test('small, low contrast, fast and sparse motion on a tablet',()=>{
  for(const [size,contrast,points,gap] of [[4,75,[20,29,40],60],[7,17,[20,28,39],60],
    [9,85,[20,51,51],145],[8,72,[20,30,39],320],[8,72,[20,30,39],65]]){
    const reader=new FrameMotion(),hits=[];
    points.forEach((x,i)=>{
      const g=reader.read(simpleFrame(x,size,contrast),i*gap);
      if(g)hits.push(g);
    });
    const fallback=reader.takeFallback(2*gap+98);
    if(fallback)hits.push(fallback);
    assert.equal(hits.length,1);
    assert.equal(hits[0].dir,points[1]===points[2]?0:-1);
    assert.equal(reader.takeFallback(2*gap+150),undefined);
  }
});
test('no assisted strokes on still frames, global brightness or stale pairs',()=>{
  const flow=new FrameMotion();
  for(let i=0;i<32;i++){
    assert.equal(flow.read(simpleFrame(30,8,35,i%2?33:123),i*100),undefined);
    assert.equal(flow.takeFallback(i*100),undefined);
  }
  flow.read(simpleFrame(30,8,35,33),3200);
  flow.read(simpleFrame(51,8,35,33),3300);
  flow.rearm();
  assert.equal(flow.takeFallback(3500),undefined);
});
test('simple camera toss accepts early or delayed signals but never serves by itself',()=>{
  for(const t of [.25,.56,.85,1.08]){
    const m=new Match({motion:true,simple:true},()=>{},seeded(7));
    m.toss();
    while(m.t<t)m.update(.002);
    assert.equal(m.swing(0,.65,{range:.2}),'armed');
    m.update(.89);
    assert.equal(m.stats.hits,1);
    assert.ok(m.f.clearance>0&&legal(m.f.x,m.f.z,m.boxSide));
  }
  const still=new Match({motion:true,simple:true});
  still.toss();still.update(2.1);
  assert.equal(still.stats.hits,0);
});

test('no shots from scattered low-light sensor noise',()=>{
  for(const noise of [6,8,10,12,15]){
    const flow=new FrameMotion(),r=seeded(48);
    for(let i=0;i<100;i++){
      const a=new Uint8Array(96*72*4);
      for(let j=0;j<a.length;j+=4)a.fill(85+noise*(2*r()-1),j,j+4);
      assert.equal(flow.read(a,i*70),undefined);
      assert.equal(flow.takeFallback(i*70),undefined);
    }
  }
});

test('small continuous desktop strokes work across webcam frame rates',()=>{
 for(const fps of [10,15,24,30,60]){
  const flow=new FrameMotion(),hits=[];
  for(let t=0;t<=450;t+=1000/fps){
   const x=20+Math.min(10,Math.floor(t*.03));
   const g=flow.read(simpleFrame(x,9,42),t)||flow.takeFallback(t);
   if(g)hits.push(g.dir);
  }
  assert.deepEqual(hits,[-1]);
 }
});
test('simple receivers can return wide serves even near the end of the window',()=>{
 for(const at of [.55,.45,.3,.15,.05,-.05,-.14]){
  for(let i=0;i<120;i++){
   const m=new Match({motion:true,simple:true,hard:i%2},()=>{},seeded(i*77));
   m.index=1;m.restart();
   for(let j=0;j<500&&!(m.incoming&&m.left<=at);j++)m.update(.01);
   assert.ok(m.incoming&&m.f.serve);
   const g={side:i%3-1,dir:i%3-1,range:.25,power:.74};
   m.swing(g.dir,g.power,g);while(m.queued)m.update(.002);
   assert.equal(m.hitter,1);
   assert.ok(m.f.clearance>0&&legal(m.f.x,m.f.z));
  }
 }
});
