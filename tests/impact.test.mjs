import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Match,seeded} from '../src/match.mjs';
function drive(motion,power,offset=0){
  let impact,grade;
  const m=new Match({practice:true,motion},(type,v)=>{
    if(type==='hit'&&v.side===1)impact=v;
    if(type==='grade')grade=v;
  },seeded(17));
  for(let i=0;i<1200&&!impact;i++){
    if(m.incoming&&!m.queued&&m.left<=m.sweetSpot+offset)
      m.swing(0,power,motion?{range:.6}:{});
    m.update(1/240);
  }
  return {impact,grade,m};
}
test('white ring centre agrees with scoring for both input types',()=>{
  for(const motion of [false,true]){
    const {grade,impact}=drive(motion,.85);
    assert.equal(impact.sweet,true);
    assert.ok(Math.abs(grade.offset)<=5);
    assert.equal(drive(motion,.85,.09).impact.sweet,false);
  }
});
test('centred drive holds longer than block and off-centre drive',()=>{
  const hold=drive(false,.95).m.contactHold;
  assert.ok(hold>drive(false,.3).m.contactHold);
  assert.ok(hold>drive(false,.95,.09).m.contactHold);
});
test('clean practice return to next feed takes 1.4 seconds',()=>{
  const {m}=drive(false,.82);
  for(let i=0;i<500&&m.phase!=='point';i++)m.update(.005);
  assert.equal(m.winner,1);
  const t=m.clock;
  for(let i=0;i<400&&!m.incoming;i++)m.update(.005);
  assert.ok(Math.abs(m.clock-t-1.4)<.02);
});
