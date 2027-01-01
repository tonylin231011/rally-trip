import {SLAMS,slamSky} from './slams.mjs';
/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import {FullMatch as Match,DriveReader} from './drill.mjs';
import { clamp, practiceFeedback } from './match.mjs';
import { stampImage } from './seals.mjs';
import { Arena, courts, media } from './arena.mjs';
import { Camera } from './camera.mjs';
import { HandPointer, strokeIntent } from './motion.mjs';
import { Effects } from './sfx.mjs';
import { postcard } from './card.mjs';
import { Replay } from './replay.mjs';
import { $, button, icon, I, setText, setHTML, toast, read, save, drawBones } from './ui.mjs';
const opts = {
  hand: 1,
  hard: false,
  guide: true,
  slow: false,
  compact: false,
  lite: false,
  still: matchMedia('(prefers-reduced-motion: reduce)').matches,
  sound: true,
  ...read('options', {})
};
function softwareGPU() {
  try {
    const probe = document.createElement('canvas').getContext('webgl2', {
      powerPreference: 'high-performance'
    });
    if (!probe) return true;
    const dbg = probe.getExtension('WEBGL_debug_renderer_info');
    const slow = dbg && /SwiftShader|llvmpipe|software|basic render/i.test(probe.getParameter(dbg.UNMASKED_RENDERER_WEBGL));
    const lose = probe.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return !!slow;
  } catch (e) {
    return true;
  }
}
// GPU 探测延后到选输入方式/开赛时，顶层执行在弱平板上可能拖死首页初始化
let useLite = false,
  gpuChecked = false;
function ensureGPU() {
  if (!gpuChecked) {
    gpuChecked = true;
    useLite = globalThis.RALLY_TOUCH || softwareGPU();
  }
  return useLite;
}
const stored=read('passport',{});
const log=stored && typeof stored==='object' && !Array.isArray(stored)?stored:{};
for(const key of ['0','1','2','major0','major1','major2','major3']){
  if(!(key in log))continue;
  const value=log[key];
  if(!value||typeof value!=='object'||Array.isArray(value)){delete log[key];continue}
  for(const field of ['plays','wins','best'])if(!Number.isFinite(value[field]))value[field]=0;
}
if(!Number.isFinite(log.warpBest))log.warpBest=0;
opts.hand=opts.hand===-1?-1:1;
const sfx = new Effects();
const majors=[
  ['澳网','MELBOURNE','墨尔本','硬地',0,'#087dd4','#005197',1],
  ['法网','PARIS','巴黎','红土',2,'#d16a41','#9c4226',.92],
  ['温网','LONDON','伦敦','草地',0,'#50984e','#266742',1.05],
  ['美网','NEW YORK','纽约','硬地',1,'#304897','#26786c',1.02]
].map(([name,en,tag,time,index,paint,ground,pace],id)=>({id,name,en,tag,time,index,paint,ground,pace,zone:'公开赛'}));
const cast=[
  ['可可','#753728','#ff514b',0],['桃兔','#f793b8','#f0418d',305],
  ['薄荷熊','#54c9b5','#00a8ac',165],['星莓猫','#a08bea','#9155ee',254],
  ['蜜糖团','#ffb84f','#ee8423',32]
].map(([name,hair,top,hue],id)=>({id,name,hair,top,hue}));
if(!Number.isInteger(opts.avatar)||!cast[opts.avatar])opts.avatar=0;
let stage=0,firstStage=0;
function roster(){
  return '<div class="roster" aria-label="选择球员">'+cast.map(({name,hair,top,id})=>{
    const accessory=[
      '<circle cy="19" r="12"/>',
      '<ellipse cy="15" rx="7" ry="15" transform="rotate(-15)"/>',
      '<circle cy="21" r="11"/><circle cy="21" r="6" fill="#ffcdcc"/>',
      '<path d="M-9 29L-7 6Q-4 4 11 23Z"/>',
      '<circle cy="16" r="12"/><circle cy="15" r="6" fill="#fff4ba"/>'
    ][id];
    return `<button data-avatar="${id}" aria-pressed="${opts.avatar===id}"><svg viewBox="0 0 84 80" aria-hidden="true">
      <circle cx="42" cy="44" r="35" fill="${top}" opacity=".3"/>
      <g fill="${hair}">${id?[20,64].map(x=>'<g transform="translate('+x+' 0) scale('+(x===20?1:-1)+' 1)">'+accessory+'</g>').join(''):'<circle cx="42" cy="15" r="13"/>'}
      <rect x="10" y="15" width="64" height="52" rx="26"/></g>
      <ellipse cx="42" cy="47" rx="27" ry="22" fill="#ffe0cb"/>
      <path d="M14 40Q16 12 42 18T70 40Q52 40 45 28Q34 40 14 40" fill="${hair}"/>
      <path d="M23 78Q42 57 61 78" fill="${top}"/>
      ${[31,53].map(x=>'<g transform="translate('+x+' 48)"><ellipse rx="4.6" ry="6.3" fill="#402542"/><circle cx="-1" cy="-2" r="2" fill="white"/><ellipse cy="9" rx="6" ry="2.5" fill="#ffa4a2"/></g>').join('')}
      <path d="M38 55Q42 60 46 55" stroke="#91465a" fill="none" stroke-width="2"/></svg>${name}</button>`
  }).join('')+'</div>';
}
const modes = {
  slam:'四大公开赛',
  quick: '快速赛',
  practice: '练习场',
  tour: '环球赛',
  warp: '一球穿越'
};
let court = 0,
  mode = 'quick',
  control = '',
  screen = 'home',
  panel = '',
  match,
  arena,
  rows = [],
  firstCourt = 0;
let previous = 0,
  gradeUntil = 0,
  wait = 0,
  lastPose = 0,
  restore = false,
  cameraLock = false,
  helpBack = '',
  reconnect = false;
let calStep = 0,
  calAt = 0,
  gestureButton = null,
  menuCalibration = false;
const pointer = new HandPointer();
let slowFrames = 0,
  fastFrames = 0,
  swipe = null;
const driveReader=new DriveReader();
const camera = new Camera($('camera'), onPose, cameraError);
window.__rallyAssetError = t => toast(t);
window.__rallyGraphicsBlank = () => {
  if (useLite || screen !== 'play') return;
  useLite = true;
  const place = arena ? arena.index : court;
  releaseScene();
  prepareCourt(place);
  toast('3D画面未渲染，已切换简易模式');
};
camera.onStatus = t => {
  const el = $('calinfo');
  if (el) el.textContent = t;
};
camera.onPrompt = stage => {
  const box=$('cameraHelp');
  if(!box)return;
  box.hidden=stage==='stream';
  if(!box.hidden)box.innerHTML=stage==='play'
    ? buttons(button('playVideo','点击开启摄像头画面','primary','camera'))
    : '<p>没有弹窗？请检查设备摄像头开关、系统相机权限，以及地址栏里本站的摄像头权限。返回后可继续等待。</p>'+buttons(button('basicCamera','试用默认镜头','primary','camera'));
};
const fallbackControl=()=>matchMedia('(pointer:coarse)').matches||globalThis.RALLY_TOUCH?'touch':'keys';
const directLabel = () => fallbackControl()==='touch' ? '改用触屏游玩' : '改用按键';
const replay = new Replay();
let freeze = false,
  handPauseAt = 0,
  calibrationRange = [],
  lastTrackUpdate = 0;
camera.hand = opts.hand;
camera.compact = opts.compact;
sfx.mute(!opts.sound);
const sceneName = () => mode==='slam'?majors[stage].name:courts[court].name;
const summary = () => mode==="slam"?"四站各抢 3 分 · 全胜夺取大满贯": mode === 'warp' ? '12 球挑战 · 每连回 2 球穿越一次，完美击球额外加 80 分' : mode === 'quick' ? '先得 5 分获胜 · 逐分轮换发球' : mode === 'tour' ? '环游三座球场 · 每站先得 2 分获胜' : '十球练习 · 先接四球，再瞄准六次';
const inputName = () => control === 'motion' ? '体感' : control === 'touch' ? '触控' : '按键';
const buttons = (...items) => '<div class="footer">' + items.join('') + '</div>';
const title = (en, cn) => '<div class="kicker">' + en + '</div><h2 id="panelTitle">' + cn + '</h2>';
const close = '<button class="close" data-act="back" aria-label="关闭">' + I('close') + '</button>';
const option = (a, ic, name, desc, best = false) => '<button class="option ' + (best ? 'best' : '') + '" data-act="' + a + '">' + I(ic) + '<div><strong>' + name + '</strong><small>' + desc + '</small></div>' + I('right') + '</button>';
const all = sel => Array.from(document.querySelectorAll(sel));
all('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const originalVenues = courts.map((t, i) => '<button data-court="' + i + '" class="venue"><img alt="" src="' + media('sky' + i + '.png') + '">' + I('check') + '<b>' + t.name + '</b></button>').join('');
function setCourt(i, play = true) {
  const major=mode==='slam';
  if(major)stage=(i+4)%4;
  court = major?majors[stage].index:(i + 3) % 3;
  const c = major?majors[stage]:courts[court];
  const selected=major?stage:court;
  sfx.court = court;
  if (play) sfx.play('swap');
  all('#covers img').forEach((el, n) => el.classList.toggle('selected', n === court));
  all('.venue').forEach((el, n) => {
    el.classList.toggle('selected', n === selected);
    el.setAttribute('aria-pressed', n === selected);
  });
  setText('courtNo', '0' + (selected + 1));
  setText('courtEn', c.en);
  setText('courtName', c.name);
  setText('place', c.tag);
  setText('time', c.time + '  ' + c.zone);
  $('sun').innerHTML = icon(court === 1 ? 'moon' : 'sun');
  $('heroText').classList.remove('arrive');
  void $('heroText').offsetWidth;
  $('heroText').classList.add('arrive');
}
function setMode(m) {
  mode = m;
  $('venues').classList.toggle('majors',m==='slam');
  $('venues').innerHTML=m==='slam'?majors.map(c=>`<button class="venue" data-court="${c.id}" style="--edge:${c.ground};--court:${c.paint}"><b>${c.name}</b><small>${c.time}${log['major'+c.id]?.wins?' · ★':''}</small></button>`).join(''):originalVenues;
  setCourt(m==='slam'?stage:court,false);
  all('[data-mode]').forEach(el => {
    el.classList.toggle('selected', el.dataset.mode === m);
    el.setAttribute('aria-pressed', el.dataset.mode === m);
  });
  $('start').querySelector('strong').textContent = m==='slam'?'挑战四大公开赛':m === 'warp' ? '开启穿越' : m === 'tour' ? '出发环游' : m === 'practice' ? '开始练习' : '开始比赛';
}
function reflect() {
  save('options', opts);
  camera.hand = opts.hand;
  camera.compact = opts.compact;
  sfx.mute(!opts.sound);
  document.querySelector('[data-icon="sound"]').innerHTML = icon(opts.sound ? 'sound' : 'mute');
  $('game').classList.toggle('still', opts.still);
}
setCourt(0, false);
setMode('quick');
reflect();
if (window.__rallyReady) window.__rallyReady();
function modal(name, html, wide = false, closable = true) {
  var _d$querySelector;
  clearPointer();
  if ($('mirror')) $('mirror').srcObject = null;
  const d = $('dialog');
  panel = name;
  $('veil').hidden = false;
  $('home').inert = true;
  $('stage').inert = true;
  d.innerHTML = (closable ? close : '') + html;
  d.classList.toggle('wide', wide);
  d.setAttribute('aria-labelledby', 'panelTitle');
  d.scrollTop = 0;
  (_d$querySelector = d.querySelector('.primary,.option')) === null || _d$querySelector === void 0 || _d$querySelector.focus({
    preventScroll: true
  });
}
function hide() {
  clearPointer();
  if ($('mirror')) $('mirror').srcObject = null;
  panel = '';
  $('veil').hidden = true;
  $('dialog').innerHTML = '';
  $('home').inert = false;
  $('stage').inert = false;
  $('cursor').hidden = true;
}
function selectInput() {
  ensureGPU();
  const portable = matchMedia('(pointer:coarse)').matches;
  modal('input', title(modes[mode] + '   /   ' + (mode==='slam'?majors[stage].en:courts[court].en), '选择球员与操作方式') + roster() + '<p>' + sceneName() + '　·　' + summary() + '</p>' + option('simple', 'camera', '免校准开打', '摄像头感应动作 · 绿圈亮时挥手，不用举手或试挥', true) + option('motion', 'camera', '精准体感', '识别人体骨架 · 支持左右手和隔空操作', false) + option('direct', 'key', portable ? '触屏游玩' : '键盘 / 鼠标', portable ? '轻触抛球，点击画面左、中、右选择击球方向' : '按空格抛球，按 ←、空格、→ 击向左、中、右') + '<div class="line"><span>惯用手</span>' + pick('hand', '左手', '右手') + '</div>' + (mode === 'warp' ? '<div class="line">个人最高分 <strong>' + Number(log.warpBest || 0) + '</strong></div>' : mode === 'practice' ? '' : '<div class="line"><span>对手难度</span>' + pick('hard', '轻松', '竞技') + '</div>') + '<button class="link" data-act="help">查看玩法 ' + I('right') + '</button>');
}
function pick(key, l, r) {
  const yes = key === 'hand' ? opts.hand === 1 : opts[key];
  return '<div class="pick"><button data-opt="' + key + '" data-value="0" class="' + (!yes ? 'selected' : '') + '">' + l + '</button><button data-opt="' + key + '" data-value="1" class="' + (yes ? 'selected' : '') + '">' + r + '</button></div>';
}
function settings() {
  ensureGPU();
  const line = (k, label, desc) => '<div class="line"><div>' + label + '<small>' + desc + '</small></div><button class="toggle ' + (opts[k] ? 'on' : '') + '" aria-label="' + label + '" aria-pressed="' + opts[k] + '" data-opt="' + k + '"></button></div>';
  modal('settings', title('SETTINGS', '偏好设置') + line('sound', '游戏音效', '击球、落地与得分反馈') + line('guide', '辅助提示', '显示落点、时机圈和节奏条') + line('slow', '慢速来球', '降低飞行速度，留出更多反应时间') + line('compact', '小幅挥拍', '提高短距离挥拍的灵敏度') + line('still', '减少动态效果', '关闭镜头推进、环境粒子和击球闪光') + (screen === 'home' && !useLite ? line('lite', '流畅优先', '使用预渲染动作，给体感识别留出更多性能') : '') + buttons(button('back', '完成', 'primary', 'check')));
}
function help() {
  helpBack = panel;
  modal('help', title('HOW TO PLAY', '第一拍，从这里开始') + '<div class="guide"><i>1</i><div><b>原地站好，角色自动追球</b><p>正对镜头，留足挥臂空间。「免校准开打」直接感应画面里的运动，请固定镜头、避开走动的人。「精准体感」举惯用手，向左、向右各试挥一次。</p></div>' + '<i>2</i><div><b>看球上的圆圈，变绿时挥拍</b><p>体感模式自动抛球。用惯用手从一侧向另一侧挥过身前，右手持拍时，从右往左是正手，从左往右是反手。左手持拍时相反。发球等抛球后再挥。快挥打深，轻挡放短。斜向上挥打正常回球，持续竖直上挑打高球，横向画弧打对角，触屏也能上划、画弧。白圈时击球最佳，橙圈偏晚。键盘按住 Shift 击球放短，↑ 挑高。</p></div>' + '<i>3</i><div><b>控制线路，调动对手</b><p>键盘按空格抛球，按 ←、空格、→ 直接回球。鼠标或触屏可点画面左、中、右区域。提前太多会出界，错过两次发球丢一分。</p></div>' + '<i>4</i><div><b>四种玩法</b><p>快速赛抢 5 分。环球赛每站抢 2 分，三站赢两站夺冠。练习场后六球瞄准发光圆。一球穿越共 12 球，每连回 2 球换景。按 Esc 或右上角按钮暂停，精准体感还可双手举过肩一秒暂停。</p></div></div>' + buttons(button('back', '知道了', 'primary', 'check')));
}
function passport() {
  const stamps = courts.map((t, i) => {
    const r = log[i];
    return '<div class="stamp ' + (!r ? 'dim' : r.wins ? 'done' : '') + '"><div class="stampView"><img class="stampSky" src="' + media('sky' + i + '.png') + '" alt="">' + (r !== null && r !== void 0 && r.wins ? stampImage(i) : '') + '</div><b>' + t.name + '</b><small>' + (r ? (r.wins ? '已集章 · ' + r.wins + ' 胜' : '已到访') + (r.best ? '<br>最长 ' + r.best + ' 拍' : '') : '尚未到访') + '</small></div>';
  }).join('');
  const n = courts.filter((t, i) => {
    var _log$i;
    return (_log$i = log[i]) === null || _log$i === void 0 ? void 0 : _log$i.wins;
  }).length;
  modal('passport', title('RALLY TRIP   /   PASSPORT', '旅行护照') + '<p>收集进度 ' + n + ' / 3　·　' + (n === 3 ? '三座球场的纪念章都收齐了！' : '赢下快速赛或环球赛中的一站，收集对应印章。') + '</p><div class="stamps">' + stamps + '</div>' + '<p class="logNote">一球穿越最高分　<b>' + Number(log.warpBest || 0) + '</b>　 ·　记录仅保存在当前浏览器</p>' + buttons(button('back', '返回'), button('goTour', '参加环球赛', 'primary', 'go')), true);
}
function indicateHands(active) {
  const hands = $('hands'),
    label = active ? '关闭体感' : '体感选场';
  hands.classList.toggle('active', active);
  hands.querySelector('b').innerText = label;
  hands.title = active ? '关闭摄像头' : '用摄像头隔空选场';
  hands.setAttribute('aria-label', label);
  hands.setAttribute('aria-pressed', active);
  $('motionHint').hidden = !active;
}
function home(keep = false) {
  $('hud').hidden = false;
  $('replayHud').hidden = true;
  replay.reset();
  freeze = false;
  hide();
  screen = 'home';
  reconnect = false;
  cameraLock = false;
  $('portal').hidden = true;
  menuCalibration = false;
  $('tracker').trail = [];
  $('tracker').getContext('2d').clearRect(0, 0, $('tracker').width, $('tracker').height);
  if (keep && camera.active) {
    control = 'motion';
    lastPose = performance.now();
    camera.reader.reset();
  } else {
    camera.stop();
    control = '';
  }
  indicateHands(control === 'motion');
  $('home').hidden = false;
  $('stage').hidden = true;
  $('rotate').hidden = true;
  match = null;
  rows = [];
  if(mode==="slam")setMode(mode);else setCourt(court,false);
  $('start').focus({
    preventScroll: true
  });
}
function back() {
  if (panel === 'lost') {
    home();
    return;
  }
  if (panel === 'help') {
    if (helpBack === 'input') selectInput();else if (helpBack === 'pause') pause();else hide();
    return;
  }
  if (panel === 'settings' && screen === 'play') {
    pause();
    return;
  }
  if (panel === 'pause') {
    resume();
    return;
  }
  if (panel === 'cal' || panel === 'cameraError') {
    camera.stop();
    if (menuCalibration) {
      home();
      return;
    }
    if (reconnect) pause();else selectInput();
    return;
  }
  if (panel === 'finish' || panel === 'error') {
    home();
    return;
  }
  hide();
}
function cameraError(text) {
  camera.stop();
  cameraLock = false;
  reconnect = screen === 'play';
  if (screen === 'home' && control === 'motion') {
    control = '';
    indicateHands(false);
    menuCalibration = true;
  }
  if ((match === null || match === void 0 ? void 0 : match.phase) === 'end' || screen === 'clip') {
    control = fallbackControl();
    clearPointer();
    if (panel === 'finish') showResult();
    toast(control==='touch'?'摄像头已断开，可继续用触屏游玩':'摄像头已断开，可继续用按键游玩');
    return;
  }
  const simple=camera.requestedSimple;
  const retry=simple?button('basicCamera','默认镜头重试','primary','camera'):button('motion','重新连接摄像头','secondary','camera');
  const alternative=simple?button('simple','重试前置镜头','secondary','retry'):button('simple','免校准开打','primary','camera');
  modal('cameraError', title('CAMERA', text.includes('权限')?'需要相机权限':'摄像头未连接')+'<p id="deviceError"></p>'+buttons(retry,alternative)+buttons(menuCalibration?button('home','返回选场','secondary','home'):button('direct',directLabel(),'secondary','key')));
  setText('deviceError', text.includes('权限')?'请打开设备摄像头开关，并在系统隐私设置和浏览器地址栏的网站权限中允许使用摄像头。':text);
}
function calibrate(forMenu = false) {
  menuCalibration = forMenu;
  reconnect = screen === 'play';
  calStep = 0;
  calAt = 0;
  restore = false;
  lastPose = performance.now();
  calibrationRange = [];
  camera.reader.gain = 1;
  modal('cal', title('MOTION   /   ' + (opts.hand === 1 ? '右手' : '左手'), '空手试挥') + '<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">显示取景</button></div><h3 id="calinfo">正在连接摄像头…</h3><p id="calhint">让肩膀和手腕入镜。看不到动作时可直接免校准开打。</p>' + buttons(button('simple', '免校准开打', 'primary', 'camera')) + buttons(forMenu ? button('home', '返回选场', 'secondary', 'home') : button('direct', directLabel(), 'secondary', 'key'), button('switchHand', '切换惯用手', 'secondary', 'retry')) + '<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">仅在本机识别，不录制、不上传</p>');
  drawBones(null, opts.hand);
  camera.hand = opts.hand;
  camera.start();
}
function simpleStart(basic=false) {
  reconnect = screen === 'play';
  menuCalibration = false;
  modal('cal', title('MOTION', '免校准开打') + '<h3 id="calinfo">正在连接摄像头…</h3><p>允许摄像头后直接开始。保持镜头稳定，绿圈亮时在胸前横向挥手。仅本机处理。</p><div id="cameraHelp" hidden></div>' + buttons(button('direct', directLabel(), 'secondary', 'key')));
  if (basic || !camera.useSimple()) camera.start(true,basic);
}
function onPose({
  lm,
  a,
  other,
  swing,
  now,
  stamp=now,
  simple,
  activity
}) {
  if (simple) {
    lastPose = now;
    if (panel === 'cal' || panel === 'lost') {
      control = 'motion';
      if (reconnect || match && screen === 'play') {
        match.opt.motion = true;
        resume(true);
      } else launch();
      return;
    }
    if (screen !== 'play' || panel || !match || !$('rotate').hidden) return;
    const meter=$('live');
    const level=Math.max(Math.sqrt(activity), (meter.level||0)*Math.exp(-(now-(meter.last||0))/240));
    meter.last=now;
    meter.level=level;
    meter.style.setProperty('--motion',Math.round(level*100)+'%');
    if(!$('tracker').hidden && camera.surface){
      const el=$('tracker'),ctx=el.getContext('2d');
      ctx.setTransform(-1,0,0,1,el.width,0);
      ctx.drawImage(camera.surface.canvas,0,0,el.width,el.height);
      ctx.setTransform(1,0,0,1,0,0);
    }
    acceptSwing(swing,camera.flow);
    return;
  }
  if (panel === 'cal') {
    var _other$raise, _a$raise;
    const chosen = calStep === 0 && ((_other$raise = other === null || other === void 0 ? void 0 : other.raise) !== null && _other$raise !== void 0 ? _other$raise : -2) > ((_a$raise = a === null || a === void 0 ? void 0 : a.raise) !== null && _a$raise !== void 0 ? _a$raise : -2) ? -opts.hand : opts.hand;
    drawBones(lm, chosen, 'calview', {
      step: calStep,
      now,
      still: opts.still,
      hold: calAt ? Math.min(1, (now - calAt) / 480) : 0
    });
    all('.cal-steps b').forEach((el, i) => el.classList.toggle('done', i < calStep));
    setText('latency', '本机识别　·　' + Math.round(camera.fps) + ' 帧/秒　·　处理 ' + Math.round(camera.latency) + ' ms');
    if (calStep === 3) return;
    if (!a && !(calStep === 0 && (other === null || other === void 0 ? void 0 : other.raise) > .18)) {
      if (calStep === 0) calAt = 0;
      setText('calinfo', lm ? '请让惯用手和双肩完整入镜' : '请站到取景框中央');
      setText('calhint', '可点「显示取景」检查站位，或直接点「免校准开打」。');
      return;
    }
    if (calStep === 0) {
      var _a$raise2, _other$raise2;
      setText('calinfo', '惯用手举到肩膀上方，保持半秒');
      if (((_a$raise2 = a === null || a === void 0 ? void 0 : a.raise) !== null && _a$raise2 !== void 0 ? _a$raise2 : -2) > .18 || ((_other$raise2 = other === null || other === void 0 ? void 0 : other.raise) !== null && _other$raise2 !== void 0 ? _other$raise2 : -2) > .18) {
        if (!calAt) calAt = now;
        if (now - calAt > 480) {
          var _other$raise3, _a$raise3;
          if (((_other$raise3 = other === null || other === void 0 ? void 0 : other.raise) !== null && _other$raise3 !== void 0 ? _other$raise3 : -2) > ((_a$raise3 = a === null || a === void 0 ? void 0 : a.raise) !== null && _a$raise3 !== void 0 ? _a$raise3 : -2)) opts.hand *= -1;
          reflect();
          calStep = 1;
          camera.reader.reset();
          calAt = now;
          $('dialog').querySelector('.kicker').textContent = 'MOTION   /   ' + (opts.hand === 1 ? '右手' : '左手');
        }
      } else calAt = 0;
      return;
    }
    const dir = calStep === 1 ? -1 : 1;
    setText('calinfo', calStep === 1 ? '01 / 02　向左挥拍 ←' : '02 / 02　向右挥拍 →');
    setText('calhint', calAt && now - calAt > 6100 ? '试着加快手腕移动，沿箭头挥过胸前。' : '用' + (opts.hand === 1 ? '右手' : '左手') + '沿箭头挥过身前，挥完稍停。');
    if (swing && swing.dir === dir && now - calAt > 180) {
      calibrationRange.push(swing.range);
      calStep++;
      calAt = now;
      sfx.play('hit', {
        position: {
          x: 0
        },
        side: 1,
        q: .83
      });
      if (calStep === 3) {
        camera.reader.gain = clamp(.67 / Math.min(...calibrationRange), .97, 1.34);
        setText('calinfo', '试挥成功！');
        setText('calhint', menuCalibration ? '移动惯用手，指向球场或按钮，停留一秒确认。' : '绿圈亮起就挥拍。双手举过肩并保持一秒可暂停。');
        const session = camera.id;
        setTimeout(() => {
          if (panel !== 'cal' || calStep !== 3 || session !== camera.id) return;
          control = 'motion';
          lastPose = performance.now();
          if (menuCalibration) home(true);else if (reconnect) {
            match.opt.motion = true;
            match.opt.hand = opts.hand;
            resume(true);
          } else launch();
        }, 1270);
      }
    }
    return;
  }
  if (control !== 'motion') return;
  if (a) lastPose = now;else if (now - lastPose > 260 && !$('cursor').hidden) clearPointer();
  if (panel) {
    if (panel === 'lost') {
      if (a) {
        if (!restore) restore = now;
        if (now - restore > 840) {
          restore = false;
          resume(true);
        }
      } else restore = false;
    } else if (a && ['finish', 'pause', 'settings', 'help', 'passport'].includes(panel)) gesture(a, now);
    return;
  }
  if (screen === 'home') {
    if (a) gesture(a, now);
    return;
  }
  if (screen === 'play' && now - lastTrackUpdate > 40) {
    drawBones(lm, opts.hand, 'tracker', {
      now,
      still: opts.still
    });
    lastTrackUpdate = now;
    if ((a === null || a === void 0 ? void 0 : a.raise) > .42 && (other === null || other === void 0 ? void 0 : other.raise) > .42 && wait <= 0) {
      handPauseAt || (handPauseAt = now);
      if (now - handPauseAt > 1000) {
        handPauseAt = 0;
        pause();
        return;
      }
    } else handPauseAt = 0;
  }
  if (screen === 'clip' && a) gesture(a, now);
  if(screen==='play' && a && !handPauseAt){
    if(match.high && !match.queued && !match.missed && a.width>0){
      const pt={x:a.x/a.width,y:a.y/a.width,z:a.z/a.width,stamp};
      const live=match.p.live||{...pt};
      const dt=(stamp-live.stamp)/1000;
      const velocity=Math.hypot(pt.x-live.x,pt.y-live.y)/dt;
      const mix=dt>0&&dt<.2?clamp(.44+velocity*.105,.44,.96):1;
      for(const k of ['x','y','z'])live[k]+=mix*(pt[k]-live[k]);
      live.stamp=stamp;
      match.p.live=live;
      if(match.left<=match.inputLimit){
        swing=driveReader.read(pt,match.sideWanted,swing)||swing;
      }
    }
    acceptSwing(swing,camera.reader);
  }
}
// Preparation and recovery are not attempts. Do not let either consume
// the sensor's cooldown for the next playable ball.
let sensedUntil=0;
function acceptSwing(swing,reader){
  if(!swing || !match || match.queued || !$('rotate').hidden)return;
  if(wait>0 || match.missed || match.left>match.inputLimit ||
    !(match.incoming || match.phase==='toss' && match.server===1)){
    reader.rearm();
    return;
  }
  const accepted=match.swing(swing.dir,swing.power,swing);
  if(camera.simple && accepted==='armed')sensedUntil=performance.now()+500;
}
function clearPointer() {
  gestureButton === null || gestureButton === void 0 || gestureButton.classList.remove('aimed');
  gestureButton = null;
  pointer.reset(performance.now());
  $('cursor').hidden = true;
}
function gesture(a, now) {
  var _document$elementFrom;
  if (document.hidden) return;
  const pos = pointer.move(a, now),
    x = pos.x * innerWidth,
    y = pos.y * innerHeight;
  const cursor = $('cursor');
  cursor.hidden = false;
  cursor.style.left = x + 'px';
  cursor.style.top = y + 'px';
  const el = (_document$elementFrom = document.elementFromPoint(x, y)) === null || _document$elementFrom === void 0 ? void 0 : _document$elementFrom.closest('button');
  if (gestureButton !== el) {
    gestureButton === null || gestureButton === void 0 || gestureButton.classList.remove('aimed');
    gestureButton = el;
    el === null || el === void 0 || el.classList.add('aimed');
  }
  const f = pointer.dwell(el, now);
  cursor.style.setProperty('--f', f * 100 + '%');
  if (f === 1) el.click();
}
function releaseScene() {
  var _old$renderer, _old$renderer2, _old$renderer3;
  const old = arena,
    gl = $('gl');
  arena = null;
  old === null || old === void 0 || old.cancelTransition();
  gl.removeEventListener('webglcontextlost', graphicsLost);
  gl.replaceWith(gl.cloneNode());
  old === null || old === void 0 || (_old$renderer = old.renderer) === null || _old$renderer === void 0 || _old$renderer.dispose();
  if (!(old !== null && old !== void 0 && (_old$renderer2 = old.renderer) !== null && _old$renderer2 !== void 0 && _old$renderer2.getContext().isContextLost())) old === null || old === void 0 || (_old$renderer3 = old.renderer) === null || _old$renderer3 === void 0 || _old$renderer3.forceContextLoss();
}
function prepareCourt(index) {
  if (arena && !!arena.lite !== (useLite || opts.lite)) releaseScene();
  if (!arena) {
    arena = new Arena($('gl'), $('fx'), $('sky'), useLite || opts.lite);
    if (!arena.lite) $('gl').addEventListener('webglcontextlost', graphicsLost);
  }
  if(!arena.lite)arena.setLabView('high');
  arena.cancelTransition();
  $('portal').hidden = true;
  arena.major=mode==='slam'?majors[stage]:null;
  arena.avatar=cast[opts.avatar];
  if(!arena.lite)arena.p.outfit(arena.avatar);
  if(arena.major)arena.setSlam(SLAMS[stage],slamSky(SLAMS[stage]));
  else arena.setCourt(index);
  arena.resize();
  if (mode === 'warp') arena.warm();
}
function graphicsLost(e) {
  if (e.currentTarget !== $('gl') || !arena || arena.lite) return;
  e.preventDefault();
  const place = arena.index;
  useLite = true;
  releaseScene();
  if (screen === 'home') return;
  prepareCourt(place);
  if (screen === 'clip') {
    replay.paused = true;
    arena.render(replay.advance(0), 0, {
      ...opts,
      guide: false
    });
  } else if (match) {
    if (!panel && ['setup', 'toss', 'flight'].includes(match.phase)) wait = Math.max(2, wait);
    arena.render(match, 0, opts);
  }
  previous = performance.now();
  toast('已切换至流畅模式，比赛进度已保留');
}
function launch(next = false) {
  ensureGPU();
  hide();
  screen = 'play';
  reconnect = false;
  cameraLock = false;
  indicateHands(false);
  menuCalibration = false;
  replay.reset();
  handPauseAt = 0;
  freeze = false;
  $('tracker').hidden = control !== 'motion' || camera.simple;
  if (!next) {
    rows = [];
    firstStage=stage;
    firstCourt = court;
  }
  $('home').hidden = true;
  $('stage').hidden = false;
  try {
    try {
      prepareCourt(court);
    } catch (error) {
      if (useLite || opts.lite) throw error;
      useLite = true;
      releaseScene();
      prepareCourt(court);
      toast('已使用流畅模式');
    }
    $('warpTag').hidden = true;
  } catch (error) {
    console.error(error);
    camera.stop();
    modal('error', title('GRAPHICS', '无法建立 3D 画面') + '<p>请在 Edge 或 Chrome 打开游戏，检查浏览器图形加速是否开启。</p>' + buttons(button('back', '返回选场', 'primary')));
    return;
  }
  match = new Match({
    practice: mode === 'practice',
    warp: mode === 'warp',
    hard: opts.hard && !['practice', 'warp'].includes(mode),
    pace: mode==='slam'?majors[stage].pace:1,
    to: mode==='slam'?3:mode === 'tour' ? 2 : 5,
    hand: opts.hand,
    slow: opts.slow,
    simple: control === 'motion' && camera.simple,
    motion: control === 'motion'
  }, event);
  wait = control === 'motion' ? 3 : 1.65;
  previous = performance.now();
  lastPose = previous;
  gradeUntil = 0;
  $('grade').textContent = '';
  $('grade').dataset.html = '';
  setHTML('callout', '');
  $('live').hidden = control !== 'motion';
  $('touchzones').hidden = control !== 'touch';
  camera.reader.reset();
  layout();
  hud();
  arena.render(match, 0, opts);
}
function pause() {
  if (screen !== 'play' || !match || match.phase === 'end') return;
  cameraLock = false;
  modal('pause', title('PAUSED   /   ' + sceneName(), '比赛暂停') + '<p>' + modes[mode] + '　·　' + inputName() + '　·　' + (match.warp ? match.stats.points + ' 分' : match.practice ? '第 ' + (match.index + 1) + ' 球' : match.scores.join(' : ')) + '</p>' + option('resume', 'play', '继续比赛', '倒数结束后恢复当前画面', true) + option('settings', 'gear', '调整辅助', '音效、慢速球、提示和灵敏度') + option('change', control === 'motion' ? 'key' : 'camera', control === 'motion' ? directLabel() : '切换到体感', '保留已有比分，重发当前一分') + buttons(button('home', '退出比赛', 'secondary', 'home'), button('help', '玩法说明', 'secondary', 'help')), false, false);
}
function resume(replay = false) {
  if (control === 'motion' && !camera.active) {
    if(camera.requestedSimple)simpleStart(camera.requestedBasic);else calibrate();
    return;
  }
  hide();
  match.opt.simple=control==='motion' && camera.simple;
  if(camera.simple && camera.flow)camera.flow.rearm();
  if (replay) match.replay();
  if (match.phase === 'end') return;
  wait = ['point','fault'].includes(match.phase)?0:3;
  cameraLock = false;
  reconnect = false;
  lastPose = previous = performance.now();
  camera.reader.reset();
  $('live').hidden = control !== 'motion';
  $('touchzones').hidden = control !== 'touch';
  $('tracker').hidden = control !== 'motion' || camera.simple;
  freeze = false;
  handPauseAt = 0;
  layout();
  hud();
  arena.render(match,0,opts);
}
function lost() {
  if(camera.simple){
    cameraError('摄像头画面已停止更新，当前比分已保留。请重连镜头或切换到触屏继续。');
    return;
  }
  cameraLock = true;
  restore = false;
  modal('lost', title('TRACKING PAUSED', '暂时看不到挥拍手') + '<p>比分已保留。让肩、肘和惯用手重新入镜，站稳后自动倒数，重发当前一分。</p>' + buttons(button('simple', '免校准继续', 'primary', 'camera')) + buttons(button('direct', directLabel(), 'secondary', 'key'), button('motion', '重新校准', 'primary', 'camera')) + button('home', '返回选场', 'link'), false, false);
}
function direct() {
  camera.stop();
  control = fallbackControl();
  if (screen === 'play' && match) {
    match.opt.motion = false;
    resume(true);
  } else launch();
}
function event(k, v) {
  replay.event(k, match);
  if (k === 'setup') {
    arena === null || arena === void 0 || arena.clear();
    gradeUntil = 0;
    return;
  }
  if(control==='motion' && (k==='toss' || k==='hit')){
    camera.reader.overhead=k==='toss' ? match.server===1 : v.side===-1 && match.p.overhead;
    if(k==='toss'||v.side===-1){
      driveReader.reset();
      camera.reader.rearm();
      if(camera.flow)camera.flow.rearm();
    }
  }
  sfx.play(k, v);
  arena.event(k, v, match);
  if (k === 'end') {
    finish();
    return;
  }
  if (k === 'warp') {
    if (v.swap) {
      setCourt((mode==="slam"?stage:court) + 1);
      arena.transition(court, match, opts);
    }
    setHTML('grade', '<strong>+' + v.award + '</strong><small>' + (v.swap ? '穿越 · ' + sceneName() : '再回一球穿越') + '</small>');
    gradeUntil = match.clock + 1.07;
  }
  if (k === 'reach') {
    setHTML('grade', '<strong>差一步</strong><small>来球超出接球范围</small>');
    gradeUntil = match.clock + .7;
  }
  if (k === 'grade' || k === 'early') {
    const msg = k === 'early' ? '再等一下' : {
      perfect: '完美击球',
      good: '好球',
      soon: '挥早了',
      late: '挥晚了'
    }[v.result];
    const line = k === 'early' ? '等球靠近再挥' : (v.dir < 0 ? '左路' : v.dir > 0 ? '右路' : '中路') + '　' + match.speed + ' km/h';
    const detail = k === 'early' ? '' : v.stroke + ' · ' + msg;
    const meter = k === 'early' ? '' : '<span class="pace"><i style="width:' + Math.round(v.power * 100) + '%"></i></span><small>' + (Math.abs(v.offset) < 25 ? '正中甜区' : (v.offset > 0 ? '早 ' : '晚 ') + Math.abs(v.offset) + ' ms') + '　力度 ' + Math.round(v.power * 100) + '%</small>';
    setHTML('grade', '<strong>' + (detail || msg) + '</strong><small>' + line + '</small>' + meter);
    gradeUntil = match.clock + .89;
  }
  if (k === 'fault') setHTML('callout', (match.assisted && v.reason==='错过抛球'?'未接到挥拍 · 下次可点球场':v.reason) + '<small>' + (v.letBall ? '本次发球重来' : '还有一次发球机会') + '</small>');
  if (k === 'point') {
    const win = v.winner === 1,
      tag = match.warp ? win ? '挑战完成' : '连击中断' : match.practice ? v.reason : win ? '我方得分' : '对手得分';
    let detail = match.warp ? match.stats.points + ' 分 · ' + match.stats.tries + ' / 12' : match.practice ? match.index + 1 + ' / 10' : v.reason + '　·　' + match.scores.join(' : ');
    if (v.reason === '未接到球' && !match.duel) detail = match.failures >= 2 ? '球落地时开始引拍' : '等圆圈变绿再挥拍';
    setHTML('callout', (win ? '<strong>' + tag + '</strong>' : tag) + '<small>' + detail + '</small>');
  }
}
function finish() {
  var _court, _log$_court;
  const s = match.stats,
    r = {
      court,major:mode==='slam'?sceneName():null,
      stats: {
        ...s
      },
      scores: [...match.scores],
      won: match.scores[0] > match.scores[1]
    };
  rows.push(r);
  const entry = (_log$_court = log[_court = mode==='slam'?'major'+stage:court]) !== null && _log$_court !== void 0 ? _log$_court : log[_court] = {
    wins: 0,
    best: 0,
    plays: 0
  };
  entry.plays++;
  entry.best = Math.max(entry.best, s.best);
  if (!match.practice && !match.warp && r.won) entry.wins++;
  if (match.warp) {
    r.record = s.points > (log.warpBest || 0);
    log.warpBest = Math.max(s.points, log.warpBest || 0);
    for (let i = 0; i <= Math.min(2, s.portals); i++) {
      var _log$index;
      const index = (firstCourt + i) % 3;
      (_log$index = log[index]) !== null && _log$index !== void 0 ? _log$index : log[index] = {
        wins: 0,
        best: 0,
        plays: 0
      };
    }
  }
  save('passport', log);
  showResult();
}
function practiceChart() {
  const labels = {
    ok: '成功',
    wide: '偏离目标',
    out: '出界或下网',
    miss: '未接到'
  };
  const cells = match.drills.map((d, i) => {
    const direction = d.target == null ? '自由' : ['左路', '中路', '右路'][1 + d.target];
    const mark = d.success ? '✓' : d.outcome === 'wide' ? '偏' : d.outcome === 'out' ? '出' : '×';
    return '<li class="' + d.outcome + '" aria-label="第 ' + (i + 1) + ' 球，' + direction + '，' + labels[d.outcome] + '"><small>' + (i < 4 ? i + 1 : ['左', '中', '右'][1 + d.target]) + '</small><b>' + mark + '</b></li>';
  }).join('');
  return '<ol class="drills" aria-label="前四球自由回球，后六球目标区结果">' + cells + '</ol><p class="tip">' + practiceFeedback(match.drills, control === 'motion') + '</p>';
}
function showResult() {
  const r = rows[rows.length-1],
    s = r.stats;
  const slam=mode==='slam',tour = mode === 'tour',
    again = slam?rows.length<4:tour && rows.length < 3;
  const wins = rows.filter(item => item.won).length;
  const stats = again ? [r] : rows;
  const total = k => stats.reduce((n, row) => n + row.stats[k], 0);
  const best = k => Math.max(...stats.map(row => row.stats[k]));
  const rate = Math.round(total('hits') * 100 / Math.max(1, total('tries')));
  let headline = match.practice ? '十球练习完成' : r.won ? '比赛胜利！' : '惜败，再来一局';
  let score = match.practice ? s.legalReturns + ' / 10' : r.scores.join(' : ');
  let caption = match.practice ? '回到界内　·　完美击球 ' + s.perfect + ' 次' : r.won ? '已收集「' + sceneName() + '」印章' : '尝试把球打向对手的另一侧';
  if(slam){
    headline=again?(r.won?sceneName()+'夺冠！':sceneName()+'完赛'):wins===4?'大满贯冠军！':'四站完赛';
    caption=rows.map(a=>a.major+' '+a.scores.join('–')).join('　');
    if(!again)score=wins+' / 4 冠';
  }
  if (tour && !again) {
    headline = wins >= 2 ? '环球冠军！' : '环球赛完成';
    score = wins + ' : ' + (3 - wins);
    caption = rows.map(a => courts[a.court].name + ' ' + a.scores.join('–')).join('　');
  }
  if (match.warp) {
    headline = r.record ? '穿越新纪录！' : '穿越挑战完成';
    score = s.points + ' 分';
    caption = '回球成功 ' + s.legalReturns + ' / 12　·　穿越 ' + s.portals + ' 次';
  }
  const line = (val, txt) => '<div><b>' + val + '</b><span>' + txt + '</span></div>';
  const earned = !match.warp && !match.practice ? stats.filter(row => row.won) : [];
  const awards = slam?"":earned.length ? '<div class="trophies">' + earned.map(row => stampImage(row.court)).join('') + '</div>' : '';
  modal('finish', title(modes[mode] + '   /   ' + sceneName(), headline) + awards + '<div class="result"><span>' + score + '</span><p>' + caption + '</p></div>' + '<div class="stats">' + line(match.warp ? s.streak : match.practice ? s.targets + '/6' : best('best'), match.warp ? '最高连击' : match.practice ? '目标命中' : '最长相持') + line(rate + '%', match.practice ? '触球率' : '击球率') + line(best('fast'), '最快 km/h') + '</div>' + (match.practice ? practiceChart() : '<p>完美击球 ' + total('perfect') + ' 次' + (again ? '　·　下一站 ' + (slam?majors[(stage+1)%4].name:courts[(court + 1) % 3].name) : '') + '</p>') + buttons(control === 'motion' && !camera.simple ? button('lobby', '体感选场', 'secondary', 'camera') : button('home', '换球场', 'secondary', 'home'), button(again ? 'continue' : 'replay', again ? '前往下一站' : '再来一局', 'primary', again ? 'go' : 'retry')) + '<div class="links">' + (replay.best ? button('watch', '精彩回放', 'link', 'play') : '') + (control === 'motion' ? button('home', '关闭体感', 'link', 'close') : '') + button('card', '保存旅行明信片', 'link', 'download') + '</div>' + (control === 'motion' && !camera.simple ? '<p class="ghost">移动惯用手选择，停留一秒确认</p>' : ''), false, false);
}
function playClip() {
  if (!replay.play()) return;
  hide();
  screen = 'clip';
  $('hud').hidden = true;
  $('replayHud').hidden = false;
  arena.clear();
  layout();
  alignClip();
  setText('speedBtn', '0.65×');
}
function alignClip() {
  arena.cancelTransition();
  arena.clear();
  if (mode !== 'warp') return;
  const place = (firstCourt + replay.advance(0).portals) % 3;
  if (arena.index !== place) arena.setCourt(place);
}
function exitClip() {
  if (mode!=='slam'&&arena.index !== court) arena.setCourt(court);
  arena.cancelTransition();
  screen = 'play';
  $('hud').hidden = false;
  $('replayHud').hidden = true;
  $('rotate').hidden = true;
  arena.clear();
  showResult();
}
function toggleClip() {
  if (replay.position >= replay.duration) {
    replay.seek(0);
    alignClip();
    replay.paused=false;
    return;
  }
  replay.paused = !replay.paused;
}
$('scrub').addEventListener('input', e => {
  replay.seek(+e.target.value / 1000);
  alignClip();
});
function hud() {
  const m = match,
    practice = m.practice,
    handFree = control === 'motion',
    touch = control === 'touch';
  setText('boardLabel', practice ? '练习场 · ' + Math.min(10, m.index + 1) + '/10' : (mode==='slam'?sceneName()+' '+(rows.length+1)+'/4':mode === 'tour' ? '第 ' + (rows.length + 1) + ' 站' : '快速赛') + ' · 抢 ' + m.opt.to + ' 分');
  setText('name1', practice ? '界内' : cast[opts.avatar].name);
  setText('name2', practice ? '目标' : '对手');
  setText('score1', practice ? m.stats.legalReturns : m.scores[0]);
  setText('score2', practice ? m.stats.targets : m.scores[1]);
  $('serve1').hidden = practice || m.server !== 1;
  $('serve2').hidden = practice || m.server !== -1;
  setText('statusTop', sceneName());
  setText('statusBot', practice ? m.target == null ? '自由回球' : ['瞄准左侧', '瞄准中路', '瞄准右侧'][m.target + 1] : m.scores.every(s => s === m.opt.to - 1) ? '决胜分' : m.rally > 0 ? '相持 ' + m.rally + ' 拍' : m.server === 1 ? m.fault ? '二发' : '我方发球' : '对手发球');
  if (handFree) {
    const weak = performance.now() - lastPose > 430;
    $('live').classList.toggle('flow', !!camera.simple);
    $('live').classList.toggle('warn', weak);
    setText('live', weak ? '请保持入镜' : camera.simple ? (performance.now()<sensedUntil?'● 动作感应 · 已识别':'●  动作感应') : handPauseAt ? '保持举手暂停' : '●  体感在线');
  }
  if (m.warp) {
    const s = m.stats;
    setText('boardLabel', '一球穿越 · ' + Math.min(s.tries + (m.hitter === 1 && m.phase === 'flight' && m.t < m.f.time || m.phase === 'point' ? 0 : 1), 12) + '/12');
    setText('name1', '得分');
    setText('name2', '穿越');
    setText('score1', s.points);
    setText('score2', s.portals);
    $('serve1').hidden = $('serve2').hidden = true;
    setText('statusBot', s.tries >= 11 ? '最后冲刺' : s.combo % 2 ? '再回 1 球穿越' : '连回 2 球穿越');
    $('warpTag').hidden = !s.combo;
    if (s.combo) setHTML('warpTag', '× ' + s.combo + '<b>COMBO</b>');
  }
  if (m.clock >= gradeUntil) setHTML('grade', '');
  if (!['point', 'fault'].includes(m.phase)) setHTML('callout', '');
  let tip = '',
    hot = false;
  const myToss = m.phase === 'toss' && m.server === 1;
  if (wait > 0 && !['point','fault'].includes(m.phase)) {
    setHTML('callout', '<strong>' + Math.ceil(wait) + '</strong><small>' + (handFree ? camera.simple ? '绿圈亮时挥拍，也可按空格或点球场' : '空手挥拍　·　自动跑位' : touch ? '点击左、中、右区域击球' : '←　空格　→　控制线路') + '</small>');
  } else if (m.phase==='point'||m.phase==='fault'){
    const remaining=Math.max(1,Math.ceil((m.practice?.84:1.14)-m.t));
    tip=(m.phase==='fault'?'重新发球':'自动继续')+' · '+remaining+' 秒'+(touch?'　轻触跳过':'');
  } else if (m.ready) {
    tip = handFree ? '准备自动抛球' : touch ? '轮到你发球 · 轻触屏幕抛球' : '按空格或点击抛球';
    if(touch&&m.t>1.2)setHTML('callout','<strong>轮到你发球</strong><small>轻触球场任意位置抛球</small>');
  } else if ((m.incoming || myToss) && !m.missed) {
    var _m$f, _m$f2;
    if(m.high && m.f.jump && m.left>=-m.grace){hot=m.timing;tip=m.queued?'腾空扣杀！':hot?'扣杀！':'准备跳起扣杀'}
    else if (m.queued) tip = myToss?'已接收 · 发球':m.p.sideHit===m.opt.hand?'正手 · 迎球':'反手 · 迎球';else if (m.left < -m.grace) tip = '错过击球点';else if (m.timing) {
      hot = true;
      tip = handFree ? '挥拍！' : touch ? '击球！' : '击球！　←　空格　→';
    } else if (myToss) tip = m.t<.36?(m.opt.hand===1?'左手抛球':'右手抛球'):(m.opt.hand===1?'右手准备扣击':'左手准备扣击');else if (m.left < .89 && opts.guide) tip = (_m$f = m.f) !== null && _m$f !== void 0 && _m$f.volley ? m.intercept.y > 1.68 ? '高球 · 准备扣杀' : '网前 · 准备截击' : (_m$f2 = m.f) !== null && _m$f2 !== void 0 && _m$f2.drop ? '短球 · 向前追' : m.p.sideHit===m.opt.hand?'正手准备':'反手准备';
  }
  if(handFree && camera.simple && m.missed && (myToss||m.incoming))
    tip='未接到挥拍 · 下一球可按空格或点球场';
  setText('instruction', tip);
  $('instruction').classList.toggle('hot', hot);
  $('meter').hidden = !(opts.guide && wait <= 0 && (m.incoming || myToss) && !m.missed && !m.queued && m.left < .93);
  if (!$('meter').hidden) {
    const percent = x => 100 * clamp((.93 - x) / 1.15, 0, 1) + '%';
    const fill = $('meter').firstElementChild;
    fill.style.left = percent(m.window);
    fill.style.width = (m.window + m.grace) / 1.15 * 100 + '%';
    const center = 100*(m.window-m.sweetSpot)/(m.window+m.grace);
    const half = 100*.058/(m.window+m.grace);
    fill.style.background = `linear-gradient(90deg,#ade342 ${center-half}%,white ${center-half}% ${center+half}%,#ade342 ${center+half}%)`;
    $('meter').lastElementChild.style.left = percent(m.left);
  }
}
function layout() {
  swipe=null;
  const portrait = innerHeight > innerWidth;
  $('rotate').hidden = !((screen === 'play' || screen === 'clip') && !panel && portrait);
  if(screen!=='home'&&arena){
    arena.resize();
    if(screen==='play'&&panel&&match)arena.render(match,0,opts);
  }
}
function tick(now) {
  // Keep the next frame alive if a browser throws while painting this one.
  requestAnimationFrame(tick);
  try { updateFrame(now); }
  catch(error){
    console.error(error);
    if(screen==='clip'){
      exitClip();toast('回放暂时不可用，已返回成绩页');return;
    }
    if(screen==='play'&&match&&arena&&!panel){
      if(match.phase==='end'){
        modal('finish',title(modes[mode],'比赛结束')+'<p>'+match.scores.join(' : ')+'</p>'+buttons(button('home','换球场','secondary','home'),button('replay','再来一局','primary','retry')),false,false);
        return;
      }
      if(!opts.still){
        opts.still=true;
        arena.clear();
        toast('已关闭特效，比赛继续');
      }else{
        pause();
        toast('画面中断，继续比赛可恢复');
      }
    }
  }
}
function updateFrame(now) {
  const dt = clamp((now - previous) / 1000, 0, .10);
  previous = now;
  if (control === 'motion' && camera.active && panel !== 'cal') {
    const absent = now - lastPose;
    if (screen === 'home') setText('motionHint', absent > 700 ? '请保持入镜，离开 30 秒将关闭摄像头' : '移动惯用手，停留一秒选择');
    if (absent > 30000 && (screen === 'home' || screen === 'clip' || panel)) {
      camera.stop();
      control = fallbackControl();
      indicateHands(false);
      clearPointer();
      if (screen === 'play' && match) {
        match.opt.motion = false;
        if (panel === 'finish') showResult();else pause();
      }
      toast('长时间未入镜，摄像头已关闭');
    }
  }
  if (screen === 'clip' && $('rotate').hidden) {
    const state = replay.advance(dt);
    const place = (firstCourt + state.portals) % 3;
    if (mode === 'warp' && place !== arena.index) arena.transition(place, state, opts);
    arena.render(state, replay.paused ? 0 : dt * replay.speed, {
      ...opts,
      guide: false
    });
    $('scrub').value = Math.round(1000 * replay.position / replay.duration);
    setText('clipBtn', replay.paused ? replay.position >= replay.duration ? '重播' : '播放' : '暂停');
  }
  if (screen === 'play' && arena && match && !panel && $('rotate').hidden) {
    if (control === 'motion' && !cameraLock && now - lastPose > (camera.simple?3000:1450) && match.phase !== 'point') {
      lost();
      return;
    }
    if(control==='motion' && camera.simple && camera.blocked){
      setText('live','检查摄像头开关');
      return;
    }
    freeze = control === 'motion' && now - lastPose > 480 && ['toss', 'flight'].includes(match.phase);
    if (freeze) {
      setText('live', camera.simple?'等待摄像头画面':'请保持入镜');
      return;
    }
    if (wait > 0) wait -= dt;else {
      if (control === 'motion' && match.ready && match.t > .84) match.toss();
      if(control==='motion' && camera.simple && camera.flow){
        const fallback=camera.flow.takeFallback(performance.now());
        if(fallback)acceptSwing(fallback,camera.flow);
      }
      match.opt.lag = control === 'motion' ? camera.latency : 0;
      match.update(dt);
      if (match.phase === 'flight' || match.phase === 'toss') replay.sample(match);
    }
    if (match.phase !== 'end') {
      hud();
      arena.render(match, dt, opts);
      if (dt > .044) {
        slowFrames++;
        fastFrames = 0;
      } else {
        slowFrames = Math.max(0, slowFrames - 1);
        fastFrames++;
      }
      if (!arena.lite && slowFrames > 19 && arena.quality > .61) {
        arena.resize(arena.quality - .2);
        slowFrames = 0;
      }
      if (!arena.lite && fastFrames > 360 && arena.quality < .99) {
        arena.resize(Math.min(1, arena.quality + .2));
        fastFrames = 0;
      }
    }
  }
}
requestAnimationFrame(tick);
function action(a) {
  var _ref, _document$documentEle, _document$documentEle2;
  switch (a) {
    case 'viewCamera':
      if(camera.simple){
        $('tracker').hidden=!$('tracker').hidden;
        if($('tracker').hidden)$('tracker').getContext('2d').clearRect(0,0,260,170);
      }
      break;
    case 'start':
      if (control === 'motion' && camera.active) launch();else selectInput();
      break;
    case 'hands':
      if (control === 'motion') home();else calibrate(true);
      break;
    case 'lobby':
      home(true);
      break;
    case 'home':
      home();
      break;
    case 'prev':
      setCourt((mode==="slam"?stage:court) - 1);
      break;
    case 'next':
      setCourt((mode==="slam"?stage:court) + 1);
      break;
    case 'sound':
      opts.sound = !opts.sound;
      reflect();
      sfx.unlock();
      toast(opts.sound ? '音效已开启' : '音效已关闭');
      break;
    case 'full':
      (_ref = document.fullscreenElement ? document.exitFullscreen() : (_document$documentEle = (_document$documentEle2 = document.documentElement).requestFullscreen) === null || _document$documentEle === void 0 ? void 0 : _document$documentEle.call(_document$documentEle2)) === null || _ref === void 0 || _ref.catch(() => toast('当前浏览器不支持全屏'));
      break;
    case 'settings':
      settings();
      break;
    case 'help':
      help();
      break;
    case 'back':
      back();
      break;
    case 'passport':
      passport();
      break;
    case 'goTour':
      setMode('tour');
      action('start');
      break;
    case 'switchHand':
      opts.hand *= -1;
      reflect();
      calStep = 0;
      calAt = 0;
      calibrationRange = [];
      camera.reader.reset();
      setText('calhint', '手腕、肩膀和手肘请保持在画面中。');
      $('dialog').querySelector('.kicker').textContent = 'MOTION   /   ' + (opts.hand === 1 ? '右手' : '左手');
      break;
    case 'motion':
      calibrate(panel === 'cameraError' && menuCalibration);
      break;
    case 'basicCamera':
      simpleStart(true);
      break;
    case 'playVideo':
      camera.playVideo();
      break;
    case 'simple':
      simpleStart();
      break;
    case 'preview':
      {
        const v = $('mirror');
        if (!v || !camera.stream) {
          toast('请先允许摄像头访问');
          break;
        }
        v.hidden = !v.hidden;
        v.srcObject = v.hidden ? null : camera.stream;
        document.querySelector('.previewBtn').textContent = v.hidden ? '显示取景' : '隐藏取景';
        break;
      }
    case 'direct':
      direct();
      break;
    case 'change':
      if (control === 'motion') direct();else calibrate();
      break;
    case 'pause':
      pause();
      break;
    case 'resume':
      resume();
      break;
    case 'continue':
      setCourt((mode==="slam"?stage:court) + 1);
      launch(true);
      break;
    case 'replay':
      setCourt(mode==="slam"?firstStage:firstCourt);
      launch();
      break;
    case 'watch':
      playClip();
      break;
    case 'exitClip':
      exitClip();
      break;
    case 'toggleClip':
      toggleClip();
      break;
    case 'speed':
      replay.speed = replay.speed === .65 ? 1 : replay.speed === 1 ? .35 : .65;
      setText('speedBtn', replay.speed + '×');
      break;
    case 'card':
      postcard(rows, mode).catch(() => toast('未能生成明信片，请重试'));
      break;
  }
}
document.addEventListener('click', e => {
  const el = e.target.closest('button');
  if (!el || el.disabled) return;
  sfx.unlock();
  sfx.play('click');
  const d = el.dataset;
  if(d.avatar!=null){
    opts.avatar=+d.avatar;reflect();
    all('[data-avatar]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.avatar===d.avatar));
  }
  if (d.court != null) setCourt(+d.court);
  if (d.mode) setMode(d.mode);
  if (d.act) action(d.act);
  if (d.opt) {
    const k = d.opt;
    opts[k] = d.value != null ? k === 'hand' ? +d.value ? 1 : -1 : Boolean(+d.value) : !opts[k];
    if (match) match.opt.slow = opts.slow;
    reflect();
    if (panel === 'input') selectInput();else settings();
  }
});
function press(dir, power = 1, lift = false, cross = false) {
  if (!match || screen !== 'play' || panel || !$('rotate').hidden) return;
  if (wait > 0) {
    wait = 0;
    return;
  }
  if (['point', 'fault'].includes(match.phase)) {
    if (match.t > .43) match.advance();
    return;
  }
  match.swing(dir, power, {
    lift, cross
  });
}
window.addEventListener('keydown', e => {
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  const k = e.code;
  if (screen === 'clip') {
    if (k === 'Escape') exitClip();
    if (k === 'Space') {
      e.preventDefault();
      toggleClip();
    }
    return;
  }
  if (k === 'Escape') {
    if (panel) back();else if (screen === 'play') pause();else if (control === 'motion') home();
    return;
  }
  if (panel) return;
  if (screen === 'home') {
    if (k === 'ArrowLeft' || k === 'ArrowRight') {
      e.preventDefault();
      setCourt((mode==="slam"?stage:court) + (k === 'ArrowLeft' ? -1 : 1));
    }
    if (k === 'Enter' && document.activeElement === document.body) action('start');
    return;
  }
  const dir = {
    KeyA: -1,
    ArrowLeft: -1,
    KeyD: 1,
    ArrowRight: 1,
    Space: 0,
    ArrowUp: 0,
    KeyS: 0
  }[k];
  if (dir != null) {
    e.preventDefault();
    press(dir, e.shiftKey ? .26 : 1, k === 'ArrowUp');
  }
  if (k === 'KeyP') pause();
});
$('stage').addEventListener('pointerdown', e => {
  var _e$target$closest;
  if (panel || e.isPrimary === false || e.target.closest('[data-act]')) return;
  swipe = {
    path:[{x:e.clientX,y:-e.clientY}],
    started:performance.now(),
    x: e.clientX,
    y: e.clientY,
    dir: (_e$target$closest = e.target.closest('button')) === null || _e$target$closest === void 0 ? void 0 : _e$target$closest.dataset.dir
  };
});
function traceSwipe(e){
  if(swipe && e.isPrimary!==false) swipe.path.push({x:e.clientX,y:-e.clientY});
}
$('stage').addEventListener('pointermove',traceSwipe);
$('stage').addEventListener('pointerup', e => {
  traceSwipe(e);
  if (!swipe || e.isPrimary === false) return;
  if(panel||screen!=='play'||!$('rotate').hidden){swipe=null;return}
  const x = e.clientX,
    delta = x - swipe.x;
  const {lift,cross,dir:aim}=strokeIntent(swipe.path,Math.max(32,innerHeight*.055));
  const dir = lift||cross ? aim : Math.abs(delta)>30 ? Math.sign(delta) : swipe.dir!=null ? Number(swipe.dir) : x < innerWidth * .38 ? -1 : x > innerWidth * .62 ? 1 : 0;
  const span=Math.hypot(delta,e.clientY-swipe.y)/innerHeight;
  const duration=Math.max(65,performance.now()-swipe.started);
  const power=span<.045 ? 1 : .12+.45*clamp(span/.34,0,1)+.43*clamp(span*600/duration,0,1);
  swipe = null;
  press(dir,power,lift,cross);
});
$('stage').addEventListener('pointercancel', () => swipe = null);
if (!window.PointerEvent) {
  const asPointer = t => ({ isPrimary: true, clientX: t.clientX, clientY: t.clientY });
  $('stage').addEventListener('touchstart', e => {
    if (e.changedTouches[0]) e.target.dispatchEvent(Object.assign(new Event('pointerdown',{bubbles:true}), asPointer(e.changedTouches[0])));
  }, { passive: true });
  $('stage').addEventListener('touchmove', e => {
    if(e.changedTouches[0]) traceSwipe(e.changedTouches[0]);
  }, { passive:true });
  $('stage').addEventListener('touchend', e => {
    if (e.changedTouches[0]) e.target.dispatchEvent(Object.assign(new Event('pointerup',{bubbles:true}), asPointer(e.changedTouches[0])));
  }, { passive: true });
  $('stage').addEventListener('touchcancel', () => swipe = null);
}
document.addEventListener('visibilitychange', () => {
  camera.suspend(document.hidden);
  if (!document.hidden) return;
  clearPointer();
  if (panel === 'cal') {
    if(camera.opening)return;
    back();
    return;
  }
  if (screen === 'play' && !panel) pause();
  if (screen === 'clip') replay.paused = true;
  if (screen === 'home' && control === 'motion') home();
});
window.addEventListener('pagehide', () => {
  swipe=null;
  if(screen==='play'&&!panel)pause();
  camera.stop();
});
window.addEventListener('pageshow', e=>{
  if(!e.persisted)return;
  previous=performance.now();
  if(panel==='cal'&&!camera.active)cameraError('已离开摄像头页面，请重新连接。');
  else if(control==='motion'&&!camera.active){
    if(screen==='home')home();
    else if(match&&match.phase==='end'){
      control=fallbackControl();
      if(panel==='finish')showResult();
    }else if(!panel||panel==='lost')pause();
  }
  layout();
});
window.addEventListener('resize', layout);
