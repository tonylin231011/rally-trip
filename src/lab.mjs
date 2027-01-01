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
m.saves=$('saves').value;
arena.setLabView('high');
$('effects').textContent=opt.still?'特效关':'特效开';
let waiting=false,playing=false,mode='keys',last=performance.now(),fps=60,lastPose=0,prev,velocity=0,swipe;
let input=0,recognized=0,collision=0,draw=0,sound=0,stage='准备',msg='',until=0,lastDebug=0;
const records=[],latency={total:[],recognition:[],contact:[],draw:[],sound:[]};
const stats={swings:0,hits:0,rim:0,sweet:0,whiffs:0,lost:0,net:0,out:0};
const reader=new DriveReader();
let split=[[0,0],[0,0]],armed=false;
const push=(a,v)=>{if(Number.isFinite(v)&&v>=0){a.push(v);if(a.length>24)a.shift()}};
const avg=a=>a.length?Math.round(a.reduce((n,v)=>n+v,0)/a.length):null;
function note(text,ms=760){msg=text;until=performance.now()+ms}
function resetRun(){
 input=recognized=collision=draw=sound=0;split=[[0,0],[0,0]];records.length=0;
 for(const k of Object.keys(stats))stats[k]=0;
 for(const k of Object.keys(latency))latency[k].length=0;
}
function event(k,v={}){
 const now=performance.now();
 if(k==='swing'){
   recognized=now;collision=draw=sound=0;stats.swings++;v.velocity=+velocity.toFixed(1);
   if(input>0)push(latency.recognition,recognized-input);
 }
 if(k==='hit'){
   collision=now;split[v.stroke===m.opt.hand?0:1][0]++;stats.hits++;
   if(v.rim)stats.rim++;if(v.sweet)stats.sweet++;
   const type=v.rim?'擦拍':v.sweet?'甜区':v.q>.72?(v.overhead?'重扣':'重击'):'轻击';
   v.type=type;
   $('report').innerText=v.shot+' · '+type+'  '+v.speed+' km/h\n'+(v.x<-.45?'左':v.x>.45?'右':'中')+'路  '+v.x.toFixed(1)+' / '+(-v.z).toFixed(1)+' m';
   note((v.action==='slide'?'滑步救回 · ':v.wide?'救球 · ':'')+type+'　'+(v.error>0?'早 ':'晚 ')+Math.round(Math.abs(v.error)*1000)+' ms',560);
   if(input>0)push(latency.total,now-input);
   if(recognized>0)push(latency.contact,now-recognized);
 }
 if(k==='miss'){stats.whiffs++;note('挥空 · 球路不变',520)}
 if(k==='lost'){stats.lost++;split[m.sideWanted===m.opt.hand?0:1][1]++;note('未接到 · 下一球',520)}
 if(k==='net'){stats.net++;note('触网',580)}
 if(k==='bounce'&&!v.good){stats.out++;note('出界',580)}
 if(k==='feed'){
   arena.trail=[];armed=false;reader.reset();
   const lead=v.action==='smash'?'高球 · 等最高点扣杀':v.action==='slide'?'边线 · 准备滑步':v.action==='dive'?'远角 · 准备飞扑':'';
   note(lead||((v.side===m.opt.hand?'正手':'反手')+'　'+v.speed+' km/h'),500);
 }
 if(k==='land'&&!opt.still)arena.event('bounce',v,m);
 // Ball direction has already changed in Drill.contact(); these calls are the
 // same event handler, so contact FX and sound schedule on the same frame.
 audio.play(k,v);
 if(k==='hit'&&audio.enabled&&audio.ctx?.state==='running'){sound=performance.now();push(latency.sound,sound-collision)}
 if(!opt.still)arena.event(k,v,m);
 records.push({k,at:Math.round(now),input:Math.round(input),recognized:Math.round(recognized),collision:Math.round(collision),sound:Math.round(sound),draw:0,fps:Math.round(fps),mode,...v});
 if(records.length>240)records.shift();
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
  // Visual wrist only. Input detection below reads the raw landmark path.
  const mix=dt>.2?1:clamp(.62+velocity*.10,.62,.97);
  const live=m.p.live||{x,y,z};
  for(const [k,val] of Object.entries({x,y,z}))live[k]+=mix*(val-live[k]);
  m.p.live=live;m.wind=clamp(.3+Math.abs(x)*.58,.3,1);
  if(!m.pending&&Math.abs(x)>.28&&m.p.hitAge>.5)m.p.sideHit=Math.sign(x);
  const point={stamp,x,y,z};prev=point;
  if(m.incoming&&!m.missed&&m.left<=m.sweetSpot+.17){
    const intent=reader.read(point,m.sideWanted,swing);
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
 m.wind=0;m.p.live=prev=null;reader.reset();m.resetFeed(.75);m.chain=0;resetRun();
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
$('saves').onchange=()=>{
 m.saves=$('saves').value;$('saves').blur();m.resetFeed(.35);reader.reset();prev=null;armed=false;
 note('下一球：'+$('saves').selectedOptions[0].text,900);
};
$('view').onchange=()=>{arena.setLabView($('view').value);note($('view').selectedOptions[0].text,500);$('view').blur()};
$('speed').oninput=()=>{$('pace').value=m.speedSetting=+$('speed').value};
for(const id of ['lane','depth','hand'])$(id).onchange=()=>{
 m.lane=$('lane').value;m.depth=+$('depth').value;m.opt.hand=camera.hand=+$('hand').value;
 camera.reader.reset();reader.reset();prev=null;split=[[0,0],[0,0]];m.resetFeed(.5);
};
$('effects').onclick=()=>{opt.still=!opt.still;$('effects').textContent=opt.still?'特效关':'特效开'};
$('sound').onclick=()=>{audio.mute(audio.enabled);audio.unlock();$('sound').textContent=audio.enabled?'声音开':'声音关';$('sound').classList.toggle('on',audio.enabled)};
$('debug').onclick=()=>{$('log').hidden=!$('log').hidden;$('debug').classList.toggle('on',!$('log').hidden);lastDebug=0};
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
 for(const [t,label] of [[f.time,'落点'],[f.time+f.rise,'最高点'],[f.contact,f.jump?'扣杀点':'击球区']]){
  const [x,y]=point(t),dx=m.sideWanted===1?11:-11;
  c.beginPath();c.arc(x,y,4,0,2*Math.PI);c.fillStyle='#fff';c.fill();
  c.font='bold 13px system-ui';c.textAlign=dx>0?'left':'right';
  c.strokeStyle='#10233f';c.lineWidth=3;c.strokeText(label,x+dx,y+4);c.fillText(label,x+dx,y+4);
 }
 c.restore();
}
const msv=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&a>0&&b>0?Math.round(a-b):'–';
function eventLine(r){
 if(r.k==='hit')return r.at+' 击球 '+r.type+' '+r.speed+' km/h '+Math.abs(r.x).toFixed(1)+'/'+(-r.z).toFixed(1)+'m';
 if(r.k==='swing')return r.at+' 挥拍 力度 '+Math.round((r.power??0)*100)+'%';
 if(r.k==='feed')return r.at+' 发球机 '+r.action+' '+r.speed+' km/h';
 if(r.k==='bounce')return r.at+' 落点 '+(r.good?'界内':'出界');
 if(r.k==='miss')return r.at+' 挥空';
 if(r.k==='lost')return r.at+' 未接';
 if(r.k==='slide')return r.at+' 滑步';
 if(r.k==='launch')return r.at+' 飞扑';
 return r.at+' '+r.k;
}
function renderMetrics(){
 const names={keys:'按键/触屏',cam:'手腕体感',simple:'免校准'};
 const windows={normal:'基础球',slide:'滑步',smash:'扣杀',dive:'飞扑'};
 const last=records.slice().reverse().find(r=>r.k==='hit');
 $('metrics').textContent=[
  Math.round(fps)+' FPS · '+stage+' · '+(lite?'2D':'3D')+' · '+names[mode]+' · '+windows[m.action],
  '挥拍 '+stats.swings+' · 有效 '+stats.hits+' · 甜区 '+stats.sweet+' · 擦拍 '+stats.rim+' · 挥空 '+stats.whiffs+' · 未接 '+stats.lost+' · 触网 '+stats.net,
  split.map(([hit,miss],i)=>(i?'反手 ':'正手 ')+hit+'/'+(hit+miss)).join('　')+' · 腕速 '+velocity.toFixed(1)+' 肩宽/s',
  '端到端 输入→触球 最近 '+msv(collision,input)+' · 均值 '+(avg(latency.total)??'–')+' ms',
  '识别 '+msv(recognized,input)+' · 对齐 '+msv(collision,recognized)+' · 绘制 '+msv(draw,collision)+' · 音频调度 '+msv(sound,collision)+' ms',
  '最近事件：',
  ...records.slice(-8).map(eventLine)
 ].join('\n');
}
function diagnosis(){
 return {
  version:'08',when:new Date().toISOString(),mode,
  settings:{speed:m.speedSetting,depth:m.depth,lane:m.lane,saves:m.saves,hand:m.opt.hand,effects:!opt.still},
  env:{ua:navigator.userAgent,size:[innerWidth,innerHeight],dpr:devicePixelRatio,webgl2:!lite},
  stats:{...stats},latency:{total:avg(latency.total),recognition:avg(latency.recognition),contact:avg(latency.contact),draw:avg(latency.draw),sound:avg(latency.sound)},
  records:records.slice(-120)
 };
}
$('copyLog').onclick=async()=>{
 const text=JSON.stringify(diagnosis(),null,2);
 const done=ok=>{note(ok?'诊断已复制':'诊断已下载',1100);$('copyLog').textContent=ok?'已复制':'已下载';setTimeout(()=>$('copyLog').textContent='复制诊断',1200)};
 try{
  if(!navigator.clipboard?.writeText)throw new Error('clipboard');
  await navigator.clipboard.writeText(text);done(true);
 }catch(_){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download='rally-lab-08-diagnosis.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);done(false);
 }
};
onresize=()=>arena.resize();
document.onvisibilitychange=()=>{if(document.hidden)pause()};
window.onpagehide=()=>camera.stop();
window.onkeydown=e=>{
 if(e.repeat||e.target.tagName==='SELECT')return;
 if(e.code==='KeyV'){$('view').value=arena.labView==='high'?'low':'high';$('view').onchange();return}
 if(e.code==='Escape'){$('play').click();return}
 const dirs={KeyA:-1,KeyD:1,KeyS:0,ArrowLeft:-1,ArrowRight:1,Space:0,ArrowUp:0,KeyW:0,KeyQ:0,KeyZ:0};
 if(!(e.code in dirs))return;
 e.preventDefault();if(!playing)return;
 input=performance.now();
 const slice=e.code==='KeyQ'||e.code==='KeyZ';
 m.swing(dirs[e.code],e.shiftKey?.22:e.code==='KeyW'?1:slice?.58:.68,{lift:e.code==='ArrowUp',slice});
};
$('court').onpointerdown=e=>{swipe={x:e.clientX,y:e.clientY,t:performance.now()};$('court').setPointerCapture(e.pointerId)};
$('court').onpointerup=e=>{
 if(!playing||!swipe)return;
 input=performance.now();const dx=e.clientX-swipe.x,dy=swipe.y-e.clientY;
 m.swing(Math.abs(dx)>20?clamp(dx/120,-1,1):Math.round(e.clientX/innerWidth*2-1),clamp(.33+Math.hypot(dx,dy)/Math.max(30,input-swipe.t)*.5,.33,1),{lift:dy>90});swipe=null;
};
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
  for(let i=records.length-1;i>=0;i--)if(records[i].k==='hit'&&!records[i].draw){
   records[i].draw=Math.round(draw);push(latency.draw,draw-collision);break;
  }
 }
 const c=arena.ctx,[x,y]=arena.project(0,2.05,-11);
 c.save();c.globalCompositeOperation='destination-over';c.translate(x,y);c.scale(arena.h/800,arena.h/800);
 const base=arena.project(0,0,-11)[1];
 c.fillStyle='#102943';c.beginPath();c.arc(0,1,7,0,7);c.fill();
 c.fillStyle='#ccfa54';c.fillRect(-15,-8,30,19);
 c.fillStyle='#102943';c.fillRect(-10,4,20,(base-y)*800/arena.h-4);c.restore();
 const p=m.p,f=m.f;
 stage=p.dive&&p.dive.extension>.1?'飞扑':p.air>.15?'腾空':p.slide>.15?'滑步':m.pending?'加速挥拍':p.hitAge<.065?(p.contact?'击球':'挥空'):p.hitAge<.3?'随挥':p.hitAge<.56?'恢复':p.wind>.25?'引拍':'准备';
 $('score').textContent='连击 '+m.chain+'　最佳 '+m.best;
 $('cue').textContent=now<until?msg:!playing?'点击开始 · Esc 暂停':lost?'请让肩膀和持拍手入镜':m.pending?'迎球':m.incoming?(m.timing?(Math.abs(m.left-m.sweetSpot)<.059?(f.jump?'挥拍扣杀！':'挥拍！'):'迎球'):m.missed?'晚了':'准备 · '+(m.sideWanted>0?'右路':'左路')):'回位';
 if(playing&&!lost&&m.incoming&&!m.pending&&m.t>=f.time&&m.left>m.window){
  $('cue').textContent=m.t<m.f.time+m.f.rise?(f.jump?'高球上升 · 等最高点':'弹起 · 拉拍'):f.jump?'最高点 · 按 W 扣杀':m.action==='dive'?'远角 · 准备飞扑':m.action==='slide'?'边线 · 准备滑步':'回落 · 蓄力';
 }
 if(!$('log').hidden&&now-lastDebug>90){lastDebug=now;renderMetrics()}
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
