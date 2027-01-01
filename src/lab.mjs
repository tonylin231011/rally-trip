import {Drill,DriveReader,incomingBall} from './drill.mjs';
import {ProMatch} from './pro.mjs';
import {FORMATS} from './scoring.mjs';
import {Arena,media} from './arena.mjs';
import {Camera} from './camera.mjs';
import {Effects} from './sfx.mjs';
import {clamp} from './match.mjs';
import {SLAMS,ROSTER,SLAM_BY_ID,CHAR_BY_ID,profileFor,slamSky} from './slams.mjs';
const $=id=>document.getElementById(id),video=document.querySelector('video');
const lite=!document.createElement('canvas').getContext('webgl2');
const arena=new Arena($('court'),$('fx'),$('sky'),lite);
arena.setCourt(0);
const audio=new Effects(),opt={guide:true,still:matchMedia('(prefers-reduced-motion: reduce)').matches};
const state={slam:SLAMS[0],char:ROSTER[0],opp:ROSTER[1],format:'short'};
const PICK_KEY='rallyLab10Pick';
try{
 const saved=JSON.parse(localStorage.getItem(PICK_KEY)||'null');
 if(saved&&saved.slam)state.slam=SLAM_BY_ID(saved.slam);
 if(saved&&saved.char)state.char=CHAR_BY_ID(saved.char);
 if(saved&&saved.opp)state.opp=CHAR_BY_ID(saved.opp)||state.opp;
 if(saved&&saved.format&&FORMATS[saved.format])state.format=saved.format;
}catch(_){}
if(state.opp.id===state.char.id)state.opp=ROSTER.find(c=>c.id!==state.char.id)||ROSTER[1];
const drill=new Drill(onDrillEvent),match=new ProMatch(onMatchEvent);
let playMode='match',m=match;
drill.surface=match.surface=state.slam.phys;
drill.profile=match.profile=profileFor(state.char);
match.setOpponent(state.opp);
match.format=state.format;
arena.setLabView('high');
arena.setOpponentSprite(state.opp.index);
$('effects').textContent=opt.still?'特效关':'特效开';
document.body.classList.add('match-mode');
let waiting=false,playing=false,mode='keys',last=performance.now(),fps=60,lastPose=0,prev,velocity=0,swipe;
let input=0,recognized=0,collision=0,draw=0,sound=0,stage='准备',msg='',until=0,lastDebug=0;
let bannerUntil=0;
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
function record(k,v={}){
 const now=performance.now();
 records.push({k,at:Math.round(now),input:Math.round(input),recognized:Math.round(recognized),collision:Math.round(collision),sound:Math.round(sound),draw:0,fps:Math.round(fps),mode,play:playMode,...v});
 if(records.length>240)records.shift();
}
function showBanner(main,sub='',tone='',ms=1500){
 $('banMain').textContent=main;$('banSub').textContent=sub;
 const b=$('banner');b.classList.toggle('bad',tone==='bad');b.classList.add('on');
 bannerUntil=performance.now()+ms;
}
function reasonText(reason,winner){
 if(reason==='ACE')return '发球直接得分（ACE）';
 if(reason==='对手未接到')return '对手没接到';
 if(reason==='未接到球')return '你没接到';
 if(reason==='出界')return winner===1?'对手回球出界':'你回球出界';
 if(reason==='触网')return winner===1?'对手回球下网':'你回球下网';
 if(reason==='双误')return winner===1?'对手双误':'你发球双误';
 return reason||'';
}

function onDrillEvent(k,v={}){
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
  $('report').innerText=state.slam.short+' · '+state.char.name+'\n'+v.shot+' · '+type+'  '+v.speed+' km/h\n'+(v.x<-.45?'左':v.x>.45?'右':'中')+'路  '+v.x.toFixed(1)+' / '+(-v.z).toFixed(1)+' m';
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
 audio.play(k,v);
 if(k==='hit'&&audio.enabled&&audio.ctx?.state==='running'){sound=performance.now();push(latency.sound,sound-collision)}
 if(!opt.still&&k!=='land')arena.event(k,v,m);
 record(k,v);
}

function onMatchEvent(k,v={}){
 const now=performance.now();
 if(k==='matchStart'){showBanner('比赛开始',state.char.name+' vs '+state.opp.name+' · '+FORMATS[state.format].label,'',1700)}
 if(k==='setup'){
  $('endCard').hidden=true;
  if(v.serveAgain)note(v.trial===2?'二发':'重新发球',700);
  updateBoard();
 }
 if(k==='serveReady'){note('你发球 · 按 空格 / S 抛球',900);updateBoard()}
 if(k==='toss'){note(v.side===1?'抛球 · 再按一次击球':'对手发球',620)}
 if(k==='swing'){
  input=now;recognized=now;collision=draw=sound=0;stats.swings++;v.velocity=+velocity.toFixed(1);
  if(input>0)push(latency.recognition,0);
 }
 if(k==='hit'){
  collision=now;
  if(v.side===1){
   stats.hits++;if(v.rim)stats.rim++;if(v.sweet)stats.sweet++;
   split[(v.stroke===m.opt.hand)?0:1][0]++;
   const type=v.serve?(v.trial===2?'二发':'一发'):v.rim?'擦拍':v.sweet?'甜区':v.q>.72?'重击':'轻击';
   v.type=type;
   if(v.serve)note((v.aimEarly??'')+'发球 '+type+'  '+v.speed+' km/h  '+(v.error>0?'早 ':v.error<0?'晚 ':'')+Math.abs(v.error*1000).toFixed(0)+' ms',650);
   else note((v.save?'救球 · ':'')+v.shot+' · '+type+'　'+(v.error>0?'早 ':'晚 ')+Math.round(Math.abs(v.error)*1000)+' ms',560);
   if(input>0)push(latency.total,now-input);
   if(recognized>0)push(latency.contact,now-recognized);
  }else note('对手 '+v.shot+'  '+v.speed+' km/h',520);
  $('report').innerText=state.slam.short+' · '+state.char.name+' vs '+state.opp.name+'\n'+
   (v.side===1?'你':'对手')+' · '+v.shot+' · '+(v.type||'')+'  '+v.speed+' km/h\n'+
   (v.x<-.45?'左':v.x>.45?'右':'中')+'路  '+v.x.toFixed(1)+' / '+(-v.z).toFixed(1)+' m';
 }
 if(k==='miss'){if(v.side===1){stats.whiffs++;note(v.reason==='未够到球'?'未够到球 · 球路不变':'挥空 · 球路不变',560)}else note('对手没够到',520)}
 if(k==='net'){stats.net++;note((v.side===1?'你':'对手')+'回球触网',600)}
 if(k==='slide'){if(!opt.still)arena.event('launch',{side:v.side},m)}
 if(k==='bounce'){if(!v.good&&v.serve)note(v.side===1?'发球出界':'对手发球出界',560)}
 if(k==='fault'){note('一发失误 · '+v.reason,900);showBanner('一发失误',v.reason+' · 还有二发','bad',1150)}
 if(k==='let'){note('擦网重发',900);showBanner('擦网重发','不消耗发球次数','',1150)}
 if(k==='doubleFault'){note('双误',900);showBanner('双误',v.side===1?'二发'+(v.reason||'失误')+' · 对手得分':'对手双误 · 你得分',v.side===1?'bad':'',1400)}
 if(k==='point'){
  const win=reasonText(v.reason,v.winner);
  showBanner(v.winner===1?'你得分':'对手得分',win+(v.rally>1?' · '+v.rally+' 回合':''),v.winner===1?'':'bad',1850);
  if(v.result?.context)note(v.result.context,900);
  updateBoard();
 }
 if(k==='end'){
  showEnd(v);
 }
 audio.play(k,v);
 if(k==='hit'&&audio.enabled&&audio.ctx?.state==='running'){sound=performance.now();push(latency.sound,sound-collision)}
 if(k==='doubleFault')audio.play('fault',{});
 if(k==='let')audio.play('click',{});
 if(k!=='matchStart')arena.event(k,v,m);
 record(k,v);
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
  const mix=dt>.2?1:clamp(.62+velocity*.10,.62,.97);
  const live=m.p.live||{x,y,z};
  for(const [k,val] of Object.entries({x,y,z}))live[k]+=mix*(val-live[k]);
  m.p.live=live;m.wind=clamp(.3+Math.abs(x)*.58,.3,1);
  if(!m.pending&&Math.abs(x)>.28&&m.p.hitAge>.5)m.p.sideHit=Math.sign(x);
  const point={stamp,x,y,z};prev=point;
  if(m.versus){
   if(m.ready&&!m.pending){if(swing){input=stamp;m.swing(swing.dir??0,swing.power??.68,swing)}return}
   if(m.phase==='toss'&&m.serveSide===1&&!m.pending&&m.left<=m.window+.07){
    if(swing){input=stamp;m.swing(swing.dir??0,swing.power??.68,swing)}
    return;
   }
  }
  if(m.incoming&&!m.missed&&m.left<=m.sweetSpot+.17*m.prof.control){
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
function pause(){
 playing=false;
 $('play').textContent=playMode==='match'?(match.phase==='end'?'开始比赛':'继续比赛'):'继续练习';
 camera.suspend(true);
}
function start(){
 audio.unlock();camera.suspend(false);playing=true;$('play').textContent='暂停';
 $('panel').hidden=true;until=0;
 if(pickerOpen)closePicker(false);
 $('endCard').hidden=true;
}
let pickerOpen=false,wasPlaying=false,pickerBuilt=false;
function rosterInner(c,kind){
 const bar=(k,v)=>`<i>${k}<b><s style="width:${clamp((v-65)*3.2,8,100)}%"></s></b></i>`;
 return `<button type="button" class="playerCard" data-${kind}="${c.id}" style="--tint:${c.tint}">
   <img class="avatar" src="${media('portrait'+c.index+'.webp')}" alt="${c.name}">
   <span class="pInfo"><span class="pName"><strong>${c.name}</strong><em>${c.flag}</em></span><span class="pStyle">${c.style}</span>
   <span class="bars">${bar('力',c.stats.power)}${bar('控',c.stats.control)}${bar('速',c.stats.speed)}</span><span class="pBio">${c.bio}</span></span>
  </button>`;
}
function buildPicker(){
 if(pickerBuilt)return;pickerBuilt=true;
 $('slamCards').innerHTML=SLAMS.map((s,i)=>`<button type="button" class="slamCard" data-slam="${s.id}" style="--a:${s.accent};--b:${s.accent2}">
  <span class="slamBg" style="background-image:url('${slamSky(s)}')"></span><span class="slamShade"></span>
  <span class="slamBody"><span class="slamTop"><b>0${i+1}</b><em>${s.surface}</em></span><strong>${s.short} · ${s.city}</strong><span class="en">${s.en}</span><span class="city">${s.venue} · ${s.time}</span><span class="meta">${s.surfaceLine}</span></span>
 </button>`).join('');
 $('rosterCards').innerHTML=ROSTER.map(c=>rosterInner(c,'char')).join('');
 $('oppCards').innerHTML=ROSTER.map(c=>rosterInner(c,'opp')).join('');
 $('formatCards').innerHTML=Object.values(FORMATS).map(f=>`<button type="button" class="formatCard" data-format="${f.id}"><b>${f.label}</b><span>${f.rule}</span></button>`).join('');
 $('slamCards').querySelectorAll('[data-slam]').forEach(b=>b.onclick=()=>{
  const s=SLAM_BY_ID(b.dataset.slam);if(s.id===state.slam.id)return;
  if(playing)pause();applySlam(s);
 });
 const charClick=(sel,fn)=>$(sel).querySelectorAll('[data-char],[data-opp]').forEach(b=>b.onclick=()=>fn(b.dataset.char||b.dataset.opp));
 charClick('rosterCards',id=>{const c=CHAR_BY_ID(id);if(c.id===state.char.id)return;if(playing)pause();applyChar(c)});
 charClick('oppCards',id=>{const c=CHAR_BY_ID(id);if(c.id===state.opp.id)return;if(playing)pause();applyOpp(c)});
 $('formatCards').querySelectorAll('[data-format]').forEach(b=>b.onclick=()=>{
  if(b.dataset.format===state.format)return;if(playing)pause();applyFormat(b.dataset.format);
 });
 $('enterCourt').onclick=enterCourt;
 syncPicker();
}
function syncPicker(){
 if(!pickerBuilt)return;
 $('slamCards').querySelectorAll('[data-slam]').forEach(b=>{const on=b.dataset.slam===state.slam.id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
 $('rosterCards').querySelectorAll('[data-char]').forEach(b=>{const on=b.dataset.char===state.char.id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
 $('oppCards').querySelectorAll('[data-opp]').forEach(b=>{const on=b.dataset.opp===state.opp.id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
 $('formatCards').querySelectorAll('[data-format]').forEach(b=>{const on=b.dataset.format===state.format;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
 $('nowSlam').textContent=state.slam.short+' · '+state.slam.city;
 $('nowChar').textContent=state.char.name+' · '+state.char.style;
 $('nowOpp').textContent='对手：'+state.opp.name+' · '+state.opp.style;
 $('pickHint').textContent=state.slam.surfaceLine+' ｜ '+state.char.name+' vs '+state.opp.name+' ｜ '+FORMATS[state.format].label+'：'+FORMATS[state.format].rule;
 $('venueTag').textContent=state.slam.short+' · '+state.slam.city;
}
function openPicker(){
 if(pickerOpen)return;
 wasPlaying=playing;if(playing)pause();
 pickerOpen=true;buildPicker();syncPicker();$('slamPicker').hidden=false;$('slamBtn').classList.add('on');
 const wrap=$('slamPicker').querySelector('.pickWrap');if(wrap)wrap.scrollTop=0;
}
function closePicker(resume=true){
 if(!pickerOpen)return;
 pickerOpen=false;$('slamPicker').hidden=true;$('slamBtn').classList.remove('on');
 if(resume&&wasPlaying)start();
}
function enterCourt(){
 closePicker(false);
 if(playMode==='drill'){if(!playing)start();return}
 beginMatch();
}
function savePick(){try{localStorage.setItem(PICK_KEY,JSON.stringify({slam:state.slam.id,char:state.char.id,opp:state.opp.id,format:state.format}))}catch(_){}}
function hardReset(message){
 drill.resetFeed(.85);drill.chain=drill.best=0;drill.p.live=prev=null;reader.reset();camera.reader.reset();armed=false;resetRun();
 if(message)note(message,1300);
}
function applySlam(slam){
 state.slam=slam;drill.surface=match.surface=slam.phys;
 arena.setSlam(slam,slamSky(slam));
 audio.setVenue(slam);
 document.documentElement.style.setProperty('--accent',slam.accent);
 document.documentElement.style.setProperty('--accent2',slam.accent2);
 if(playMode==='drill'){if(playing||pickerOpen)hardReset(slam.short+' · '+slam.surfaceLine);$('report').innerText=slam.short+' · '+slam.venue+'\n'+state.char.name+' · '+state.char.style}
 syncPicker();savePick();
}
function applyChar(char){
 state.char=char;drill.profile=match.profile=profileFor(char);
 arena.setPlayerLook(char.look);arena.setPlayerSprite(char.index);
 if(state.opp.id===char.id){const other=ROSTER.find(c=>c.id!==char.id);if(other)applyOpp(other)}
 if(playMode==='drill'){if(playing||pickerOpen)hardReset(char.name+' · '+char.style);$('report').innerText=state.slam.short+' · '+state.slam.venue+'\n'+char.name+' · '+char.style}
 syncPicker();savePick();updateBoard();
}
function applyOpp(char){
 state.opp=char;match.setOpponent(char);
 arena.setOpponentLook(char.look);arena.setOpponentSprite(char.index);
 syncPicker();savePick();updateBoard();
}
function applyFormat(id){
 if(!FORMATS[id])return;state.format=id;match.format=id;
 syncPicker();savePick();updateBoard();
}
function beginMatch(){
 playMode='match';m=match;
 document.body.classList.add('match-mode');
 $('modeMatch').classList.add('on');$('modeDrill').classList.remove('on');
 $('board').hidden=false;$('report').hidden=false;$('endCard').hidden=true;
 closePicker(false);
 match.surface=state.slam.phys;match.profile=profileFor(state.char);match.setOpponent(state.opp);match.format=state.format;
 resetRun();match.resetMatch(state.format,0);
 updateBoard();audio.unlock();start();
 showBanner('比赛开始',state.char.name+' vs '+state.opp.name+' · '+FORMATS[state.format].label,'',1800);
}
function setPlayMode(next){
 if(next===playMode){if(next==='drill'&&!playing)start();return}
 pause();
 playMode=next;m=next==='match'?match:drill;
 document.body.classList.toggle('match-mode',playMode==='match');
 $('modeMatch').classList.toggle('on',playMode==='match');$('modeDrill').classList.toggle('on',playMode==='drill');
 $('board').hidden=playMode!=='match';$('endCard').hidden=true;
 resetRun();
 if(playMode==='match'){beginMatch()}
 else{
  $('report').hidden=false;
  drill.resetFeed(.85);drill.chain=drill.best=0;drill.p.live=prev=null;reader.reset();camera.reader.reset();armed=false;
  setSfxForMode();audio.unlock();start();
  note('手感练习 · 09 发球机',1100);
 }
}
function setSfxForMode(){audio.setVenue(state.slam)}
async function choose(next){
 if(mode===next&&camera.active)return;
 pause();camera.stop();mode=next;waiting=next!=='keys';drill.opt.motion=next!=='keys';drill.opt.simple=next==='simple';match.opt.motion=next!=='keys';match.opt.simple=next==='simple';
 m.wind=0;m.p.live=prev=null;reader.reset();
 if(playMode==='drill'){drill.resetFeed(.75);drill.chain=0}
 resetRun();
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
$('modeMatch').onclick=()=>setPlayMode('match');
$('modeDrill').onclick=()=>setPlayMode('drill');
$('play').onclick=()=>{
 if(playing)pause();
 else if(pickerOpen)enterCourt();
 else if(playMode==='match'&&match.phase==='end')beginMatch();
 else if(mode!=='keys'&&!camera.active)choose(mode);
 else start();
};
$('machine').onclick=()=>$('panel').hidden=!$('panel').hidden;
$('saves').onchange=()=>{
 drill.saves=$('saves').value;$('saves').blur();drill.resetFeed(.35);reader.reset();prev=null;armed=false;
 note('下一球：'+$('saves').selectedOptions[0].text,900);
};
$('view').onchange=()=>{arena.setLabView($('view').value);note($('view').selectedOptions[0].text,500);$('view').blur()};
$('speed').oninput=()=>{$('pace').value=drill.speedSetting=+$('speed').value};
for(const id of ['lane','depth','hand'])$(id).onchange=()=>{
 drill.lane=$('lane').value;drill.depth=+$('depth').value;
 const hand=+$('hand').value;
 drill.opt.hand=hand;match.opt.hand=hand;camera.hand=hand;
 camera.reader.reset();reader.reset();prev=null;split=[[0,0],[0,0]];if(playMode==='drill')drill.resetFeed(.5);
};
$('effects').onclick=()=>{opt.still=!opt.still;$('effects').textContent=opt.still?'特效关':'特效开'};
$('sound').onclick=()=>{audio.mute(audio.enabled);audio.unlock();$('sound').textContent=audio.enabled?'声音开':'声音关';$('sound').classList.toggle('on',audio.enabled)};
$('debug').onclick=()=>{$('log').hidden=!$('log').hidden;$('debug').classList.toggle('on',!$('log').hidden);lastDebug=0};
$('trace').onclick=()=>$('trace').classList.toggle('on');
$('slamBtn').onclick=()=>pickerOpen?closePicker(true):openPicker();
$('endAgain').onclick=()=>{beginMatch()};
$('endPick').onclick=()=>{$('endCard').hidden=true;openPicker()};

function drawPath(){
 const c=arena.ctx,f=m.f;
 if(!f)return;
 c.save();c.lineCap='round';c.lineJoin='round';
 const point=t=>{const b=incomingBall(f,t);return arena.project(b.x,b.y,b.z)};
 for(const [start,end,color] of [[0,f.time,'#baf2ff'],[f.time,f.contact,'#ffec76']]){
  c.beginPath();
  for(let i=0;i<=64;i++)c.lineTo(...point(start+(end-start)*i/64));
  c.lineWidth=4;c.strokeStyle='#0e284a77';c.stroke();
  c.lineWidth=2;c.strokeStyle=color;c.stroke();
 }
 for(const [t,label] of [[f.time,'落点'],[f.time+f.rise,'最高点'],[f.contact,f.jump?'扣杀点':'击球区']]){
  const [x,y]=point(t),dx=(m.sideWanted||1)===1?11:-11;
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
 if(r.k==='point')return r.at+' 得分 '+(r.winner===1?'你':'对手')+' '+r.reason+' ('+r.rally+')';
 if(r.k==='fault')return r.at+' 一发失误 '+r.reason;
 if(r.k==='doubleFault')return r.at+' 双误';
 if(r.k==='let')return r.at+' 擦网重发';
 return r.at+' '+r.k;
}
function updateBoard(){
 if(playMode!=='match'){$('board').hidden=true;return}
 $('board').hidden=false;
 const sc=match.scorer,s=sc.snapshot(),labs=sc.pointLabels(),fmt=FORMATS[state.format];
 $('bYouName').textContent='你 · '+state.char.name;
 $('bOppName').textContent=state.opp.name;
 $('bYouGames').textContent=s.games[0];$('bOppGames').textContent=s.games[1];
 $('bYouPts').textContent=labs[0];$('bOppPts').textContent=labs[1];
 $('bYouTag').textContent=sc.currentServer===0?'发球':'';$('bYouTag').hidden=sc.currentServer!==0;
 $('bOppTag').textContent=sc.currentServer===1?'发球':'';$('bOppTag').hidden=sc.currentServer!==1;
 $('bYou').classList.toggle('serving',sc.currentServer===0);$('bOpp').classList.toggle('serving',sc.currentServer===1);
 $('bYou').classList.toggle('active',!sc.finished&&sc.currentServer===0);$('bOpp').classList.toggle('active',!sc.finished&&sc.currentServer===1);
 $('bFormat').textContent=fmt.label+' · '+fmt.rule;
 $('bInfo').textContent=sc.finished?'已结束':sc.tiebreak?'抢七 '+sc.points[0]+'-'+sc.points[1]:'第 '+(s.games[0]+s.games[1]+1)+' 局';
 const ctx=[sc.contextFor(0),sc.contextFor(1)].filter(Boolean);
 $('bContext').textContent=sc.finished?'比赛结束':(sc.tiebreak?'抢七 · ':ctx.length?ctx.join(' / '):(sc.currentServer===0?'你的发球局':'对手发球局'));
 $('bRally').textContent='回合 '+(match.rallyHits||0)+' · 最佳 '+(match.matchStats.bestRally||0);
}
function showEnd(v){
 const st=match.matchStats,youWin=v.winner===1;
 bannerUntil=0;$('banner').classList.remove('on');
 $('endCard').hidden=false;
 $('endTitle').textContent=youWin?'你赢了！':'对手获胜';
 $('endScore').textContent=v.summary;
 $('endSub').textContent=state.slam.short+' · '+FORMATS[state.format].label+' · '+state.char.name+' vs '+state.opp.name;
 const row=(a,b)=>`<div>${a}<b>${b}</b></div>`;
 $('endStats').innerHTML=[
  row('你 / 对手 总得分',st.points[0]+' : '+st.points[1]),
  row('你 / 对手 击球数',st.humanHits+' : '+st.cpuHits),
  row('ACE（你 / 对手）',st.aces+' : '+st.cpuAces),
  row('双误（你 / 对手）',st.doubleFaults+' : '+st.cpuDoubleFaults),
  row('主动失误（你 / 对手）',st.humanErrors+' : '+st.cpuErrors),
  row('最长回合',st.bestRally+' 拍')
 ].join('');
 playing=false;$('play').textContent='再来一场';camera.suspend(true);
}
function renderMetrics(){
 const names={keys:'按键/触屏',cam:'手腕体感',simple:'免校准'};
 const head=playMode==='match'
  ?[Math.round(fps)+' FPS · '+stage+' · '+(lite?'2D':'3D')+' · '+names[mode]+' · 比赛 '+state.char.name+' vs '+state.opp.name,
    state.slam.short+' · '+state.slam.surfaceLine+' ｜ '+FORMATS[state.format].label+' · '+match.scorer.summary()+' · 发球 '+(match.scorer.currentServer===0?'你':'对手'),
    '你 挥拍 '+stats.swings+' · 击球 '+match.matchStats.humanHits+' · 甜区 '+stats.sweet+' · 擦拍 '+stats.rim+' · 挥空 '+stats.whiffs+' ｜ 对手击球 '+match.matchStats.cpuHits+' · ACE '+match.matchStats.aces+' · 双误 '+match.matchStats.doubleFaults]
  :[Math.round(fps)+' FPS · '+stage+' · '+(lite?'2D':'3D')+' · '+names[mode]+' · '+({normal:'基础球',slide:'滑步',smash:'扣杀',dive:'飞扑'}[drill.action]||''),
    state.slam.short+' · '+state.slam.surfaceLine+' ｜ '+state.char.name+' · '+state.char.style+' · 甜区±'+(drill.sweetRange*100).toFixed(1)+'cm',
    '挥拍 '+stats.swings+' · 有效 '+stats.hits+' · 甜区 '+stats.sweet+' · 擦拍 '+stats.rim+' · 挥空 '+stats.whiffs+' · 未接 '+stats.lost+' · 触网 '+stats.net];
 $('metrics').textContent=[...head,
  '端到端 输入→触球 最近 '+msv(collision,input)+' · 均值 '+(avg(latency.total)??'–')+' ms',
  '识别 '+msv(recognized,input)+' · 对齐 '+msv(collision,recognized)+' · 绘制 '+msv(draw,collision)+' · 音频调度 '+msv(sound,collision)+' ms',
  '最近事件：',
  ...records.slice(-8).map(eventLine)
 ].join('\n');
}
function diagnosis(){
 return {
  version:'10',when:new Date().toISOString(),playMode,mode,
  settings:{slam:state.slam.id,character:state.char.id,opponent:state.opp.id,format:state.format,surfaceLine:state.slam.surfaceLine,style:state.char.style,speed:drill.speedSetting,depth:drill.depth,lane:drill.lane,saves:drill.saves,hand:match.opt.hand,effects:!opt.still},
  tuning:{phys:state.slam.phys,profile:profileFor(state.char),opponent:match.oppProfile,sweetRange:match.sweetRange,window:match.window},
  score:playMode==='match'?{summary:match.scorer.summary(),snapshot:match.scorer.snapshot(),stats:match.matchStats}:null,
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
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download='rally-lab-10-diagnosis.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);done(false);
 }
};
onresize=()=>arena.resize();
document.onvisibilitychange=()=>{if(document.hidden)pause()};
window.onpagehide=()=>camera.stop();
window.onkeydown=e=>{
 if(pickerOpen){
  if(e.code==='Escape'||e.code==='KeyG'){e.preventDefault();closePicker(true);return}
  if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();enterCourt();return}
  const pick={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3}[e.code];
  if(pick!=null){e.preventDefault();const s=SLAMS[pick];if(s.id!==state.slam.id){if(playing)pause();applySlam(s)}return}
  return;
 }
 if(!$('endCard').hidden){
  if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Escape'){e.preventDefault();beginMatch();return}
  if(e.code==='KeyG'){e.preventDefault();$('endCard').hidden=true;openPicker();return}
 }
 if(e.repeat||e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return;
 if(e.code==='KeyG'){e.preventDefault();openPicker();return}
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
 if(bannerUntil&&now>bannerUntil){bannerUntil=0;$('banner').classList.remove('on')}
 if(!armed&&m.incoming&&m.left<=m.sweetSpot+.17*m.prof.control){
  armed=true;camera.reader.rearm();camera.flow?.rearm();
 }
 arena.render(m,playing?dt:0,opt);
 if(playMode==='drill'&&m.incoming&&$('trace').classList.contains('on'))drawPath();
 if(collision&&!draw){
  draw=performance.now();
  for(let i=records.length-1;i>=0;i--)if(records[i].k==='hit'&&!records[i].draw){
   records[i].draw=Math.round(draw);push(latency.draw,draw-collision);break;
  }
 }
 const p=m.p;
 stage=p.dive&&p.dive.extension>.1?'飞扑':p.air>.15?'腾空':p.slide>.15?'滑步':m.pending?'加速挥拍':p.hitAge<.065?(p.contact?'击球':'挥空'):p.hitAge<.3?'随挥':p.hitAge<.56?'恢复':p.wind>.25?'引拍':'准备';
 if(playMode==='match'){
  updateBoard();
  $('score').textContent='比赛';
  let cue='';
  if(!$('endCard').hidden)cue='';
  else if(now<until)cue=msg;
  else if(!playing)cue='按「开始比赛 / 继续比赛」或点击「再来一场」';
  else if(lost)cue='请让肩膀和持拍手入镜';
  else if(m.phase==='setup')cue='准备发球…';
  else if(m.phase==='ready')cue='你发球 · 按 空格 / S 抛球（A / D 选方向，W 重、Shift 轻）';
  else if(m.phase==='toss')cue=m.serveSide===1?(m.left<=m.window+.06?'抛球 · 再按一次击球！':'抛球中…'):'对手发球…';
  else if(m.phase==='fault'||m.phase==='let')cue=m.phase==='fault'?'一发失误 · 准备二发':'擦网重发…';
  else if(m.phase==='point')cue='';
  else if(m.phase==='end')cue='';
  else if(m.incoming)cue=m.missed?'晚了 · 等下一分':(Math.abs(m.left-m.sweetSpot)<m.sweetRange?'挥拍！':'迎球 · '+(m.sideWanted>0?'右路':'左路'));
  else cue='回位 · 准备接球';
  $('cue').textContent=cue;
 }else{
  const f=m.f;
  $('score').textContent='连击 '+m.chain+'　最佳 '+m.best;
  $('cue').textContent=now<until?msg:!playing?'点击开始 · Esc 暂停':lost?'请让肩膀和持拍手入镜':m.pending?'迎球':m.incoming?(m.timing?(Math.abs(m.left-m.sweetSpot)<m.sweetRange?(f.jump?'挥拍扣杀！':'挥拍！'):'迎球'):m.missed?'晚了':'准备 · '+(m.sideWanted>0?'右路':'左路')):'回位';
  if(playing&&!lost&&m.incoming&&!m.pending&&m.t>=f.time&&m.left>m.window){
   $('cue').textContent=m.t<m.f.time+m.f.rise?(f.jump?'高球上升 · 等最高点':'弹起 · 拉拍'):f.jump?'最高点 · 按 W 扣杀':m.action==='dive'?'远角 · 准备飞扑':m.action==='slide'?'边线 · 准备滑步':'回落 · 蓄力';
  }
 }
 if(!$('log').hidden&&now-lastDebug>90){lastDebug=now;renderMetrics()}
 requestAnimationFrame(loop);
}
applySlam(state.slam);
applyChar(state.char);
applyOpp(state.opp);
document.body.classList.add('match-mode');
$('board').hidden=false;
resetRun();match.resetMatch(state.format,0,{silent:true});updateBoard();
$('play').textContent='开始比赛';
globalThis.__rallyLab={get m(){return m},drill,match,arena,audio,opt,state,openPicker,closePicker,enterCourt,applySlam,applyChar,applyOpp,applyFormat,beginMatch,setPlayMode,ROSTER,SLAMS,FORMATS,diagnosis,records,stats};
openPicker();
requestAnimationFrame(loop);
