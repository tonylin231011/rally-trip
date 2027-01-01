import test from 'node:test';
import assert from 'node:assert/strict';
import {FullMatch} from '../src/drill.mjs';
import {sample} from '../src/match.mjs';
import {Replay} from '../src/replay.mjs';

function play(options,stop,hit=true){
  const events=[];
  const m=new FullMatch(options,(k,v)=>events.push([k,v]),()=>.65);
  for(let i=0;i<10000&&!stop(m);i++){
    if(hit&&(m.ready||m.left<=m.sweetSpot))m.swing(m.target||0,.8);
    m.update(1/60);
    if(m.ball)assert.ok(Number.isFinite(m.ball.y));
  }
  assert.ok(stop(m));
  return {m,events};
}
for(const [mode,n] of [['practice',10],['warp',12]]){
  test(mode+' scores every drive and recovers after each dive',()=>{
    const {m,events}=play({[mode]:true,motion:true,simple:true,hand:-1},m=>m.phase==='end');
    assert.equal(m.stats.hits,n);
    assert.equal(events.filter(([k,v])=>k==='hit'&&v.save).length,Math.floor(n/3));
    assert.equal(events.filter(([k])=>k==='land').length,Math.floor(n/3));
    assert.ok(m.stats.fast>140);
    if(m.practice)assert.equal(m.stats.legalReturns,n);
  });
}
for(const to of [2,5]){
  test('duel to '+to+' keeps service rules and sustains a rally',()=>{
    const {m,events}=play({to},m=>m.rally>=16&&m.high);
    assert.ok(events.some(([k,v])=>k==='hit'&&v.serve));
    const f=m.f,b=sample(f,f.time+f.rise);
    assert.ok(b.y>1.35&&b.z>f.z+3);
    assert.ok(f.contact<=f.time+f.rise);
    assert.ok(f.afterZ/f.vz>.72&&f.afterZ/f.vz<1);
    assert.ok(f.bounceV<f.g*f.time-f.vy);
    assert.equal(f.afterG,f.g);
    assert.ok(Math.abs((b.x-f.x)*f.vz-(b.z-f.z)*f.vx)<1e-6);
    assert.ok(f.clearance>0);
  });
}
test('dives require a swing and replay keeps only game movement',()=>{
  const {m}=play({practice:true},m=>m.p.dive?.extension>.9,false);
  const replay=new Replay();
  m.p.live={x:1};
  replay.sample(m);
  const frame=replay.pending[0];
  assert.equal(frame.p.live,null);
  assert.notEqual(frame.p.dive,m.p.dive);
  for(let i=0;i<60;i++)m.update(1/60);
  assert.equal(m.stats.hits,0);
  assert.equal(m.p.dive,null);
});

test('sprint, dive and overhead alternate without changing the ball path',()=>{
  const m=new FullMatch({practice:true});
  const actions=[];
  let peakSpeed=0;
  for(let i=0;i<1600&&actions.length<4;i++){
    if(m.high&&m.f.slide)peakSpeed=Math.max(peakSpeed,Math.abs(m.p.dx));
    if(m.high&&m.left<=m.sweetSpot&&!m.queued)m.swing(0,1);
    const before=m.stats.hits;
    m.update(1/120);
    if(before===m.stats.hits)continue;
    const p=m.p;
    actions.push(p.air>.95?'jump':p.slide>.9?'slide':p.dive?'dive':'drive');
    if(p.air>.95){
      assert.ok(p.contact.y>2.9&&m.speed>150);
      assert.ok(p.overhead);
    }
  }
  assert.ok(peakSpeed>9);
  assert.deepEqual(actions,['drive','slide','dive','jump']);
});
test('harder rallies shorten the exchange and kick higher on both sides',()=>{
  function drive(power){
    const {m}=play({warp:true},m=>m.high,false);
    while(m.left>m.sweetSpot)m.update(1/120);
    m.swing(0,power);
    while(m.incoming)m.update(1/120);
    const out=m.f;
    while(!m.incoming&&m.clock<6)m.update(1/120);
    return [out,m.f];
  }
  const soft=drive(.42),hard=drive(.95);
  for(const [i,f] of hard.entries()){
    assert.ok(f.height>soft[i].height);
    assert.ok(f.contact<soft[i].contact);
    assert.ok(f.contact<.85);
    assert.ok(f.bounceV<f.g*f.time-f.vy);
  }
});
test('clay carries less than grass and kicks higher with the same input',()=>{
  const feeds=[.92,1,1.05].map(pace=>play({pace,practice:true},m=>m.high,false).m.f);
  for(let i=1;i<feeds.length;i++){
    assert.ok(feeds[i].afterZ>feeds[i-1].afterZ);
    assert.ok(feeds[i].height<feeds[i-1].height);
  }
});
