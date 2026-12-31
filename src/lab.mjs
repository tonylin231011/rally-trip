import {Drill} from './drill.mjs';
import {Arena} from './arena.mjs';
import {Camera} from './camera.mjs';
import {Effects} from './sfx.mjs';
import {clamp} from './match.mjs';
const $=id=>document.getElementById(id),video=document.querySelector('video');
const lite=!document.createElement('canvas').getContext('webgl2');
const arena=new Arena($('court'),$('fx'),$('sky'),lite);
arena.setCourt(0);
const audio=new Effects(),opt={guide:true,still:true},m=new Drill(event);
let waiting=false,playing=false,mode='keys',last=performance.now(),fps=60,lastPose=0,prev,velocity=0,swipe;
let input=0,recognized=0,collision=0,draw=0,sound=0,stage='',msg='',until=0;
const records=[];
function note(text,ms=760){msg=text;until=performance.now()+ms}
function event(k,v){
 const now=performance.now();
 if(k==='swing'){recognized=now;collision=draw=sound=0;v.velocity=velocity}
 if(k==='hit'){
   collision=now;
   const type=v.rim?'擦拍':v.sweet?'甜区':v.q>.72?'重击':'轻击';
   $('report').innerText=(v.stroke===m.opt.hand?'正手':'反手')+' · '+type+'  '+v.speed+' km/h\n'+(v.x<-.45?'左':v.x>.45?'右':'中')+'路  '+v.x.toFixed(1)+' / '+(-v.z).toFixed(1)+' m';
   note(type+'　'+(v.error>0?'早 ':'晚 ')+Math.round(Math.abs(v.error)*1000)+' ms',480);
 }
 if(k==='miss')note('挥空');
 if(k==='lost')note('未接到 · 准备下一球',490);
 if(k==='net')note('触网');
 if(k==='bounce'&&!v.good)note('出界');
 if(k==='feed'){arena.trail=[];note((v.side===m.opt.hand?'正手':'反手')+'　'+v.speed+' km/h',450)}
 audio.play(k,v);
 if(k==='hit'&&audio.enabled&&audio.ctx?.state==='running')sound=performance.now();
 if(!opt.still)arena.event(k,v,m);
 records.push({k,now,input,recognized,collision,sound,fps,...v});
 if(records.length>160)records.shift();
}
const camera=new Camera(video,frame,error=>{pause();note(error,9000)});
camera.onStatus=s=>note(s,15000);
function frame({a,swing,stamp,now}){
 if(mode==='keys')return;
 if(waiting&&camera.active&&!document.hidden){waiting=false;start()}
 if(a){
  lastPose=now;
  const x=a.x/a.width,y=a.y/a.width,z=a.z/a.width;
  const dt=prev?(stamp-prev.stamp)/1000:1;
  velocity=dt>0&&dt<.2?Math.hypot(x-prev.x,y-prev.y)/dt:0;
  const mix=dt>.2?1:clamp(.44+velocity*.105,.44,.96);
  const live=m.p.live||{x,y,z};
  for(const [k,val] of Object.entries({x,y,z}))live[k]+=mix*(val-live[k]);
  m.p.live=live;m.wind=clamp(.3+Math.abs(x)*.58,.3,1);
  if(!m.pending&&Math.abs(x)>.28&&m.p.hitAge>.5)m.p.sideHit=Math.sign(x);
  prev={stamp,x,y};
 }
 if(swing&&playing){
  // Ignore outward preparation when the hand is still moving away from the torso.
  if(a&&swing.dir===m.sideWanted&&a.x*m.sideWanted>a.width*.58&&!swing.lift){
    camera.reader.rearm();return;
  }
  input=stamp??now;m.swing(swing.dir,swing.power,swing)
 }
}
function pause(){playing=false;$('play').textContent='继续练习';camera.suspend(true)}
function start(){
 audio.unlock();camera.suspend(false);playing=true;$('play').textContent='暂停';
 $('panel').hidden=true;until=0;
}
async function choose(next){
 pause();camera.stop();mode=next;waiting=next!=='keys';m.opt.motion=next!=='keys';m.opt.simple=next==='simple';
 m.wind=0;m.p.live=prev=null;m.resetFeed(.75);m.chain=0;
 for(const id of ['keys','simple','cam'])$(id).classList.toggle('on',mode===id);
 video.hidden=next==='keys';audio.unlock();
 if(next!=='keys'){
   camera.hand=m.opt.hand;
   await camera.start(next==='simple');
   if(mode!==next||!camera.active)return;
 }
 waiting=false;start();
}
for(const id of ['keys','simple','cam'])$(id).onclick=()=>choose(id);
$('play').onclick=()=>playing?pause():mode!=='keys'&&!camera.active?choose(mode):start();
$('machine').onclick=()=>$('panel').hidden=!$('panel').hidden;
$('speed').oninput=()=>{$('pace').value=m.speedSetting=+$('speed').value};
for(const id of ['lane','depth','hand'])$(id).onchange=()=>{
 m.lane=$('lane').value;m.depth=+$('depth').value;m.opt.hand=camera.hand=+$('hand').value;
 camera.reader.reset();prev=null;m.resetFeed(.5);
};
$('effects').onclick=()=>{opt.still=!opt.still;$('effects').textContent=opt.still?'特效关':'特效开'};
$('sound').onclick=()=>{audio.mute(audio.enabled);audio.unlock();$('sound').textContent=audio.enabled?'声音开':'声音关';$('sound').classList.toggle('on',audio.enabled)};
$('debug').onclick=()=>{$('log').hidden=!$('log').hidden;$('debug').classList.toggle('on',!$('log').hidden)};
onresize=()=>arena.resize();
document.onvisibilitychange=()=>{if(document.hidden)pause()};
window.onpagehide=()=>camera.stop();
window.onkeydown=e=>{
 if(e.repeat||e.target.tagName==='SELECT')return;
 if(e.code==='Escape'){ $('play').click();return }
 const dirs={KeyA:-1,KeyD:1,KeyS:0,ArrowLeft:-1,ArrowRight:1,Space:0,ArrowUp:0,KeyW:0};
 if(!(e.code in dirs))return;
 e.preventDefault();if(!playing)return;
 input=performance.now();m.swing(dirs[e.code],e.shiftKey?.22:e.code==='KeyW'?1:.68,{lift:e.code==='ArrowUp'});
};
$('court').onpointerdown=e=>{swipe={x:e.clientX,y:e.clientY,t:performance.now()};$('court').setPointerCapture(e.pointerId)};
$('court').onpointerup=e=>{
 if(!playing||!swipe)return;
 input=performance.now();const dx=e.clientX-swipe.x,dy=swipe.y-e.clientY;
 m.swing(Math.abs(dx)>20?clamp(dx/120,-1,1):Math.round(e.clientX/innerWidth*2-1),clamp(.33+Math.hypot(dx,dy)/Math.max(30,input-swipe.t)*.5,.33,1),{lift:dy>90});swipe=null;
};
const ms=(a,b)=>a&&b?Math.round(a-b):'–';
function loop(now){
 const dt=Math.min(.075,(now-last)/1000);last=now;
 fps+=.08*(1/Math.max(.005,dt)-fps);
 const lost=mode==='cam'&&now-lastPose>450;
 if(playing&&!lost)m.update(dt);
 arena.render(m,playing?dt:0,opt);
 if(collision&&!draw){
   draw=performance.now();
   const record=records[records.length-1];
   if(record?.k==='hit')record.draw=draw;
 }
 const c=arena.ctx,[x,y]=arena.project(0,1.65,-11);
 c.save();c.translate(x,y);c.scale(arena.h/800,arena.h/800);
 const base=arena.project(0,0,-11)[1];
 c.fillStyle='#102943';c.fillRect(-10,4,20,(base-y)*800/arena.h-4);
 c.fillStyle='#ccfa54';c.fillRect(-15,-8,30,19);
 c.fillStyle='#102943';c.beginPath();c.arc(0,1,7,0,7);c.fill();c.restore();
 $('score').textContent='连击 '+m.chain+'　最佳 '+m.best;
 $('cue').textContent=now<until?msg:!playing?'点击开始 · Esc 暂停':lost?'请让肩膀和持拍手入镜':m.pending?'迎球':m.incoming?(m.timing?(Math.abs(m.left-m.sweetSpot)<.047?'挥拍！':'迎球'):m.missed?'晚了':'准备 · '+(m.sideWanted>0?'右路':'左路')):'回位';
 stage=m.pending?'加速':m.p.hitAge<.065?(m.p.contact?'触球':'挥空'):m.p.hitAge<.3?'随挥':m.p.hitAge<.56?'恢复':m.p.wind>.25?'引拍':'准备';
 if(!$('log').hidden)$('log').innerText=[
 Math.round(fps)+' FPS   '+stage+'  '+(lite?'2D':'3D'),
 '腕速 '+velocity.toFixed(1)+' 肩宽/s',
 '输入 '+Math.round(input)+' ms',
 '识别 '+ms(recognized,input)+' ms',
 '识别→碰撞 '+ms(collision,recognized)+' ms',
 '碰撞→绘制 '+ms(draw,collision)+' ms',
 '碰撞→音频调度 '+ms(sound,collision)+' ms',
 ...records.slice(-5).map(r=>Math.round(r.now)+' '+r.k+' '+(r.speed||'')+' '+(r.dir??r.x?.toFixed(1)??''))].join('\n');
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
