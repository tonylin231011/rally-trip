import {Drill,DriveReader,incomingBall} from './drill.mjs';
import {Arena} from './arena.mjs';
import {Camera} from './camera.mjs';
import {Effects} from './sfx.mjs';
import {clamp} from './match.mjs';
const $=id=>document.getElementById(id),video=document.querySelector('video');
const lite=!document.createElement('canvas').getContext('webgl2');
const arena=new Arena($('court'),$('fx'),$('sky'),lite);
arena.setCourt(0);
const audio=new Effects(),opt={guide:true,still:matchMedia('(prefers-reduced-motion: reduce)').matches},m=new Drill(event);
arena.setLabView('high');
$('effects').textContent=opt.still?'特效关':'特效开';
let waiting=false,playing=false,mode='keys',last=performance.now(),fps=60,lastPose=0,prev,velocity=0,swipe;
let input=0,recognized=0,collision=0,draw=0,sound=0,stage='',msg='',until=0;
const records=[];
const reader=new DriveReader();
let split=[[0,0],[0,0]],armed=false;
function note(text,ms=760){msg=text;until=performance.now()+ms}
function event(k,v){
 const now=performance.now();
 if(k==='swing'){recognized=now;collision=draw=sound=0;v.velocity=velocity}
 if(k==='hit'){
   split[v.stroke===m.opt.hand?0:1][0]++;
   collision=now;
   const type=v.rim?'擦拍':v.sweet?'甜区':v.q>.72?'重击':'轻击';
   $('report').innerText=(v.stroke===m.opt.hand?'正手':'反手')+' · '+type+'  '+v.speed+' km/h\n'+(v.x<-.45?'左':v.x>.45?'右':'中')+'路  '+v.x.toFixed(1)+' / '+(-v.z).toFixed(1)+' m';
   note((v.save?'飞扑救回 · ':'')+type+'　'+(v.error>0?'早 ':'晚 ')+Math.round(Math.abs(v.error)*1000)+' ms',480);
 }
 if(k==='miss')note('挥空');
 if(k==='lost')note('未接到 · 准备下一球',490);
 if(k==='net')note('触网');
 if(k==='bounce'&&!v.good)note('出界');
 if(k==='lost')split[m.sideWanted===m.opt.hand?0:1][1]++;
 if(k==='feed'){arena.trail=[];armed=false;reader.reset();note((v.wide?'远角 · ':'')+(v.side===m.opt.hand?'正手':'反手')+'　'+v.speed+' km/h',420)}
 if(k==='land'&&!opt.still)arena.event('bounce',v,m);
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
 if(!playing)return;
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
  prev={stamp,x,y,z};
  if(m.incoming&&!m.missed&&m.left<=m.sweetSpot+.17){
    const intent=reader.read(prev,m.sideWanted,swing);
    if(intent&&!m.pending){input=stamp;m.swing(intent.dir,intent.power,intent)}
  }
  return;
 }
 if(mode==='simple'&&armed&&m.incoming&&!m.pending&&!m.missed){
  const hit=swing||camera.flow?.takeFallback(now);
  if(hit){input=stamp??now;m.swing(hit.dir,hit.power,hit)}
 }
}
function pause(){playing=false;$('play').textContent='继续练习';camera.suspend(true)}
function start(){
 audio.unlock();camera.suspend(false);playing=true;$('play').textContent='暂停';
 $('panel').hidden=true;until=0;
}
async function choose(next){
 pause();camera.stop();mode=next;waiting=next!=='keys';m.opt.motion=next!=='keys';m.opt.simple=next==='simple';
 m.wind=0;m.p.live=prev=null;reader.reset();split=[[0,0],[0,0]];m.resetFeed(.75);m.chain=0;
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
$('saves').onchange=()=>{m.saves=$('saves').value;$('saves').blur();note('下次发球生效',600)};
$('view').onchange=()=>{arena.setLabView($('view').value);note($('view').selectedOptions[0].text,500);$('view').blur()};
$('speed').oninput=()=>{$('pace').value=m.speedSetting=+$('speed').value};
for(const id of ['lane','depth','hand'])$(id).onchange=()=>{
 m.lane=$('lane').value;m.depth=+$('depth').value;m.opt.hand=camera.hand=+$('hand').value;
 camera.reader.reset();reader.reset();prev=null;split=[[0,0],[0,0]];m.resetFeed(.5);
};
$('effects').onclick=()=>{opt.still=!opt.still;$('effects').textContent=opt.still?'特效关':'特效开'};
$('sound').onclick=()=>{audio.mute(audio.enabled);audio.unlock();$('sound').textContent=audio.enabled?'声音开':'声音关';$('sound').classList.toggle('on',audio.enabled)};
$('debug').onclick=()=>{$('log').hidden=!$('log').hidden;$('debug').classList.toggle('on',!$('log').hidden)};
$('trace').onclick=()=>$('trace').classList.toggle('on');
function drawPath(){
 const c=arena.ctx,f=m.f;
 c.save();c.lineCap='round';c.lineJoin='round';
 const point=t=>{const b=incomingBall(f,t);return arena.project(b.x,b.y,b.z)};
 for(const [start,end,color] of [[0,f.time,'#baf2ff'],[f.time,f.contact,'#ffec76']]){
  c.beginPath();
  for(let i=0;i<=64;i++)c.lineTo(...point(start+(end-start)*i/64));
  c.lineWidth=4;c.strokeStyle='#0e284a77';c.stroke();
  c.lineWidth=2;c.strokeStyle=color;c.stroke();
 }
 for(const [t,label] of [[f.time,'落点'],[f.time+f.rise,'最高点'],[f.contact,'击球区']]){
  const [x,y]=point(t),dx=m.sideWanted===1?11:-11;
  c.beginPath();c.arc(x,y,4,0,2*Math.PI);c.fillStyle='#fff';c.fill();
  c.font='bold 13px system-ui';c.textAlign=dx>0?'left':'right';
  c.strokeStyle='#10233f';c.lineWidth=3;c.strokeText(label,x+dx,y+4);c.fillText(label,x+dx,y+4);
 }
 c.restore();
}
onresize=()=>arena.resize();
document.onvisibilitychange=()=>{if(document.hidden)pause()};
window.onpagehide=()=>camera.stop();
window.onkeydown=e=>{
 if(e.repeat||e.target.tagName==='SELECT')return;
 if(e.code==='KeyV'){$('view').value=arena.labView==='high'?'low':'high';$('view').onchange();return}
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
 if(!armed&&m.incoming&&m.left<=m.sweetSpot+.17){
   armed=true;camera.reader.rearm();camera.flow?.rearm();
 }
 arena.render(m,playing?dt:0,opt);
 if(m.incoming&&$('trace').classList.contains('on'))drawPath();
 if(collision&&!draw){
   draw=performance.now();
   const record=records[records.length-1];
   if(record?.k==='hit')record.draw=draw;
 }
 const c=arena.ctx,[x,y]=arena.project(0,2.05,-11);
 c.save();c.globalCompositeOperation='destination-over';c.translate(x,y);c.scale(arena.h/800,arena.h/800);
 const base=arena.project(0,0,-11)[1];
 c.fillStyle='#102943';c.beginPath();c.arc(0,1,7,0,7);c.fill();
 c.fillStyle='#ccfa54';c.fillRect(-15,-8,30,19);
 c.fillStyle='#102943';c.fillRect(-10,4,20,(base-y)*800/arena.h-4);c.restore();
 $('score').textContent='连击 '+m.chain+'　最佳 '+m.best;
 $('cue').textContent=now<until?msg:!playing?'点击开始 · Esc 暂停':lost?'请让肩膀和持拍手入镜':m.pending?'迎球':m.incoming?(m.timing?(Math.abs(m.left-m.sweetSpot)<.059?'挥拍！':'迎球'):m.missed?'晚了':'准备 · '+(m.sideWanted>0?'右路':'左路')):'回位';
 if(playing&&!lost&&m.incoming&&!m.pending&&m.t>=m.f.time&&m.left>m.window){
   $('cue').textContent=m.t<m.f.time+m.f.rise?'弹起 · 拉拍':m.wide?'远角 · 准备飞扑':'回落 · 蓄力';
 }
 stage=m.pending?'加速':m.p.hitAge<.065?(m.p.contact?'触球':'挥空'):m.p.hitAge<.3?'随挥':m.p.hitAge<.56?'恢复':m.p.wind>.25?'引拍':'准备';
 if(!$('log').hidden)$('log').innerText=[
 Math.round(fps)+' FPS   '+stage+'  '+(lite?'2D':'3D'),
 split.map(([hit,miss],i)=>(i?'反手 ':'正手 ')+hit+'/'+(hit+miss)).join('　'),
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
