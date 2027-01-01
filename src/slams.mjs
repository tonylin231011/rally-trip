// Four Grand Slam venues, their surface behaviour and the selectable roster.
// Data stays pure; only slamSky() touches the DOM (canvas panorama, cached per slam).

export const SLAMS = [
  {
    id: 'ao', short: '澳网', city: '墨尔本', venue: '墨尔本公园',
    name: '澳大利亚网球公开赛', en: 'AUSTRALIAN OPEN', surface: '硬地',
    tag: '中速 · 弹跳规整', time: '黄昏 24°C', accent: '#3fa9ff', accent2: '#ffd45c',
    bio: '蓝色硬地，节奏明快、弹跳稳定，适合连续对拉。',
    phys: { pace: 1.00, bounce: 1.00, afterG: 1.00, carry: 1.00, slide: 1.00, resistance: 0.00 },
    surfaceLine: '硬地 · 中速 · 弹跳规整',
    theme: {
      slam: 'ao', ground: '#103a7c', paint: '#2563b4', line: '#f7fbff',
      sky: 0xfff0dc, fill: 0x8ab3d9, sun: 0xffedd2, rim: 0xffc07a, metal: 0x0f2547, light: 0x52b7ff, spark: '#bfe8ff',
      floorColor: 0xd7e5ff, sunIntensity: 2.15, hemiIntensity: 2.05, backIntensity: 1.30,
      surround: [0x12345f, 0x2b7bd4, 0x9ad7ff, 0x1d5b96, 0x1d6a58, 0xffd45e, 0x1a3559]
    }
  },
  {
    id: 'rg', short: '法网', city: '巴黎', venue: '罗兰·加洛斯',
    name: '法国网球公开赛', en: 'ROLAND-GARROS', surface: '红土',
    tag: '慢速 · 高弹 · 滑步更长', time: '午后 21°C', accent: '#e07a4f', accent2: '#f6dfc5',
    bio: '红土拖慢来球、弹跳更高；滑步更远，切削更难借力。',
    phys: { pace: 0.93, bounce: 1.10, afterG: 0.93, carry: 0.94, slide: 1.06, resistance: 0.06 },
    surfaceLine: '红土 · 慢速 · 高弹',
    theme: {
      slam: 'rg', ground: '#8f3f25', paint: '#c56840', line: '#fff5e6',
      sky: 0xfff1de, fill: 0xd6966e, sun: 0xffe0bd, rim: 0xffa55e, metal: 0x3a211b, light: 0xf3d28e, spark: '#ffe1c2',
      floorColor: 0xffe5d2, sunIntensity: 2.20, hemiIntensity: 2.00, backIntensity: 1.25,
      surround: [0x5a2d22, 0xc37a4e, 0xffe0b0, 0x7a3b2a, 0x2c6a3d, 0xe9573f, 0x55352a]
    }
  },
  {
    id: 'wim', short: '温网', city: '伦敦', venue: '全英草地网球俱乐部',
    name: '温布尔登网球锦标赛', en: 'THE CHAMPIONSHIPS', surface: '草地',
    tag: '快速 · 低弹 · 切削更滑', time: '晴 19°C', accent: '#7a4aa8', accent2: '#e9e1bd',
    bio: '草地让球更快更低，切削贴网滑走；放短和上网更有威胁。',
    phys: { pace: 1.05, bounce: 0.82, afterG: 1.16, carry: 1.06, slide: 0.93, resistance: -0.06 },
    surfaceLine: '草地 · 快速 · 低弹',
    theme: {
      slam: 'wim', ground: '#123726', paint: '#2a6b3f', line: '#f6fbf2',
      sky: 0xf2fbff, fill: 0x7ba777, sun: 0xfff5dc, rim: 0xc9e3a0, metal: 0x1a2f24, light: 0xe7dcc2, spark: '#f4f0d8',
      floorColor: 0xdceccf, sunIntensity: 2.15, hemiIntensity: 2.00, backIntensity: 1.08,
      surround: [0x1b3a2d, 0x6a4f93, 0xf7e9c2, 0x244f39, 0x1f5b37, 0xd46ab0, 0x273c2e]
    }
  },
  {
    id: 'uso', short: '美网', city: '纽约', venue: '比利·简·金国家网球中心',
    name: '美国网球公开赛', en: 'US OPEN', surface: '硬地',
    tag: '夜场 · 快速 · 弹跳偏高', time: '夜场 23°C', accent: '#44c9ff', accent2: '#ffd35c',
    bio: '纽约夜场，灯光与声浪拉满；硬地速度偏快、弹跳略高。',
    phys: { pace: 1.02, bounce: 1.04, afterG: 0.98, carry: 0.99, slide: 1.00, resistance: 0.00 },
    surfaceLine: '硬地 · 夜场 · 快速高弹',
    theme: {
      slam: 'uso', ground: '#0a2757', paint: '#1e4f9b', line: '#eef8ff',
      sky: 0x91a8ff, fill: 0x384a8a, sun: 0xd7e4ff, rim: 0x58d8ff, metal: 0x09152d, light: 0x55e6ff, spark: '#7de8ff',
      floorColor: 0xc5d0ff, sunIntensity: 1.70, hemiIntensity: 1.80, backIntensity: 1.75,
      surround: [0x0b1c3e, 0x2e72b5, 0x52e0ff, 0x16325d, 0x1c355f, 0xffd04a, 0x0f2340]
    }
  }
];

// All selectable players use the back-view build so the camera stays behind them.
// index points at athleteN.webp / athleteN.png (0 = original girl, 1 = original front-view opponent, untouched).
export const ROSTER = [
  {
    id: 'linxia', index: 0, name: '林夏', en: 'LIN XIA', country: '中国', flag: 'CHN',
    style: '全能均衡', trait: 'all', tint: '#ff574d',
    bio: '没有短板，正反手和跑动都在线，适合先熟悉 09 的手感。',
    stats: { power: 80, control: 82, speed: 81 },
    look: { skin: '#ffb17c', hair: '#542419', hairLight: '#783824', top: '#ff493f', topDark: '#d6292a', topLight: '#ff6051', skirt: '#fffcf7', skirtUnder: '#ff9193', accent: '#05d1c5', frame: '#14224a' }
  },
  {
    id: 'sofia', index: 2, name: '索菲亚·里维拉', en: 'SOFIA RIVERA', country: '西班牙', flag: 'ESP',
    style: '红土磨王', trait: 'slide', tint: '#b14fe0',
    bio: '覆盖面积大，滑步更远；重炮稍弱，靠防守和旋转赢球。',
    stats: { power: 76, control: 90, speed: 90 },
    look: { skin: '#efa473', hair: '#c92573', hairLight: '#e64f97', top: '#7b3fd4', topDark: '#5a27ad', topLight: '#9a67ea', skirt: '#f3e6cf', skirtUnder: '#ff9bc9', accent: '#ff5ca8', frame: '#2a1946' }
  },
  {
    id: 'grace', index: 3, name: '格蕾丝·哈特', en: 'GRACE HART', country: '英国', flag: 'GBR',
    style: '草地快攻', trait: 'flat', tint: '#35b878',
    bio: '平击球速快、弧线低，草地和快节奏对拉里最舒服。',
    stats: { power: 91, control: 84, speed: 80 },
    look: { skin: '#ffc08f', hair: '#dfb45a', hairLight: '#f6d68f', top: '#1f7a4b', topDark: '#145638', topLight: '#2f9963', skirt: '#f8f7ee', skirtUnder: '#ffe6ac', accent: '#e9b949', frame: '#1a3325' }
  },
  {
    id: 'naomi', index: 4, name: '娜奥米·布鲁克斯', en: 'NAOMI BROOKS', country: '美国', flag: 'USA',
    style: '夜场重炮', trait: 'smash', tint: '#ff3d81',
    bio: '重击和扣杀最重，甜区略窄；需要更早引拍，但一拍就能压住。',
    stats: { power: 95, control: 75, speed: 79 },
    look: { skin: '#c98a62', hair: '#171b2c', hairLight: '#2d3454', top: '#18244a', topDark: '#0e1733', topLight: '#2a3b70', skirt: '#dfe7f2', skirtUnder: '#ff9dbd', accent: '#ff3d81', frame: '#11152a' }
  },
  {
    id: 'ella', index: 5, name: '艾拉·沃德', en: 'ELLA WARD', country: '澳大利亚', flag: 'AUS',
    style: '主场快节奏', trait: 'speed', tint: '#e6b422',
    bio: '移动最快，平快球连贯；在墨尔本硬地用连续跑动拖垮对手。',
    stats: { power: 85, control: 79, speed: 93 },
    look: { skin: '#f4aa77', hair: '#8c5727', hairLight: '#b27742', top: '#e0a91f', topDark: '#b07f0c', topLight: '#f3c84a', skirt: '#1f6a4a', skirtUnder: '#2f8a64', accent: '#1f7d55', frame: '#14291f' }
  },
  {
    id: 'camille', index: 6, name: '卡米尔·杜波依斯', en: 'CAMILLE DUBOIS', country: '法国', flag: 'FRA',
    style: '红土控场', trait: 'slice', tint: '#e07045',
    bio: '切削更短更转，滑步灵活；用节奏变化把对手调出场外。',
    stats: { power: 75, control: 92, speed: 87 },
    look: { skin: '#e8a070', hair: '#9c3d1e', hairLight: '#c05a33', top: '#c45330', topDark: '#91391f', topLight: '#e07552', skirt: '#f3e8da', skirtUnder: '#9bd9f7', accent: '#57b7ef', frame: '#152a44' }
  },
  {
    id: 'rin', index: 7, name: '白石凛', en: 'RIN SHIRAISHI', country: '日本', flag: 'JPN',
    style: '控球大师', trait: 'slice', tint: '#f07aa3',
    bio: '甜区最宽、落点最准，切削贴网；不靠力量，靠把球放到空当。',
    stats: { power: 71, control: 95, speed: 86 },
    look: { skin: '#ffc39a', hair: '#1b1830', hairLight: '#37305a', top: '#e66f9a', topDark: '#b54872', topLight: '#f596b8', skirt: '#fbf6f4', skirtUnder: '#a8e6f3', accent: '#49c9e8', frame: '#1d2942' }
  },
  {
    id: 'anna', index: 8, name: '安娜·科瓦奇', en: 'ANNA KOVAC', country: '克罗地亚', flag: 'CRO',
    style: '重炮手', trait: 'smash', tint: '#5d7dff',
    bio: '重击和扣杀凶狠、移动稍慢；适合主动抢点，打一拍压制。',
    stats: { power: 93, control: 79, speed: 74 },
    look: { skin: '#ffbf95', hair: '#d8c7b5', hairLight: '#f0e4d6', top: '#2546a8', topDark: '#17307d', topLight: '#4266cc', skirt: '#f1f3f7', skirtUnder: '#d8f09a', accent: '#b9e33d', frame: '#182033' }
  }
];

const statMul = s => 0.80 + s * 0.0025; // 80 -> 1.00, 95 -> 1.0375, 70 -> 0.975
export function profileFor(character) {
  const c = character || ROSTER[0];
  return {
    id: c.id, name: c.name,
    power: statMul(c.stats.power),
    control: statMul(c.stats.control),
    speed: statMul(c.stats.speed),
    slice: c.trait === 'slice' ? 1.10 : 1,
    smash: c.trait === 'smash' ? 1.06 : 1,
    flat: c.trait === 'flat' ? 1.02 : 1,
    slide: c.trait === 'slide' ? 1.06 : 1
  };
}

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
}
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function glow(c, x, y, r, inner, outer) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner); g.addColorStop(1, outer);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function cloud(c, x, y, w, h, color) {
  c.fillStyle = color;
  for (const [dx, dy, s] of [[-.34, .05, .7], [-.12, -.06, .95], [.13, -.02, .8], [.36, .06, .6]]) {
    c.beginPath(); c.ellipse(x + dx * w, y + dy * h, w * .26 * s, h * .55 * s, 0, 0, Math.PI * 2); c.fill();
  }
}
function crowd(c, x, y, w, h, cols, seed, density = 1) {
  const r = rng(seed);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const rows = 7, colsN = Math.max(1, Math.round(w / 13));
  for (let row = 0; row < rows; row++) {
    c.fillStyle = row % 2 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.12)';
    c.fillRect(x, y + row * h / rows, w, 1);
    for (let i = 0; i < colsN * density; i++) {
      const px = x + (i + (row % 2) * .5 + r() * .25) * (w / colsN), py = y + (row + .38 + r() * .24) * h / rows;
      c.fillStyle = cols[(r() * cols.length) | 0];
      c.globalAlpha = .42 + r() * .6;
      c.beginPath(); c.arc(px, py, 1.7 + r() * 1.8, 0, Math.PI * 2); c.fill();
    }
  }
  c.restore();
}
function windows(c, x, y, w, h, cols, rows, color, lit, seed, round = true) {
  const r = rng(seed), cw = w / cols, ch = h / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (r() > lit) continue;
    c.fillStyle = color; c.globalAlpha = .45 + r() * .5;
    if (round) { c.beginPath(); c.arc(x + (i + .5) * cw, y + (j + .5) * ch, Math.min(cw, ch) * .22, 0, Math.PI * 2); c.fill(); }
    else c.fillRect(x + i * cw + cw * .18, y + j * ch + ch * .2, cw * .64, ch * .56);
  }
  c.globalAlpha = 1;
}

// One iconic panorama per venue, tuned for the wide top band cropped by object-fit: cover.
function drawAO(c, W, H) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1f5cb3'); g.addColorStop(.34, '#5aa6e8'); g.addColorStop(.56, '#ffd7a8'); g.addColorStop(.72, '#f4a66f'); g.addColorStop(1, '#132c59');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  glow(c, 1390, 250, 260, 'rgba(255,224,160,.95)', 'rgba(255,190,120,0)');
  c.fillStyle = '#fff1c8'; c.beginPath(); c.arc(1390, 250, 52, 0, Math.PI * 2); c.fill();
  cloud(c, 260, 170, 340, 64, 'rgba(255,237,220,.42)'); cloud(c, 820, 140, 280, 50, 'rgba(255,238,220,.32)'); cloud(c, 1580, 185, 300, 56, 'rgba(255,226,210,.3)');
  // Melbourne skyline
  const b = [[80, 260, 120, 360], [210, 230, 90, 360], [310, 165, 52, 360], [372, 255, 110, 360], [490, 210, 86, 360], [600, 295, 150, 360], [760, 235, 80, 360], [850, 195, 72, 360], [940, 275, 120, 360], [1080, 225, 64, 360], [1150, 250, 96, 360], [1260, 200, 46, 360], [1320, 280, 130, 360], [1470, 240, 76, 360], [1550, 270, 140, 360]];
  b.forEach((q, i) => {
    c.fillStyle = i % 3 === 0 ? '#143663' : i % 3 === 1 ? '#173f70' : '#102b52';
    c.fillRect(q[0], q[1], q[2], q[3] - q[1]);
    windows(c, q[0] + 5, q[1] + 8, q[2] - 10, q[3] - q[1] - 14, Math.max(2, q[2] / 22 | 0), Math.max(3, (q[3] - q[1]) / 24 | 0), '#ffe3a2', .45, i + 4, false);
  });
  // Eureka-like taper and Arts Centre spire
  poly(c, [[1248, 200], [1270, 142], [1292, 200], [1284, 360], [1256, 360]], '#1c467a');
  c.strokeStyle = '#f8d38b'; c.lineWidth = 2; c.beginPath(); c.moveTo(1270, 142); c.lineTo(1270, 102); c.stroke();
  poly(c, [[544, 238], [556, 108], [568, 238], [562, 360], [550, 360]], '#1b4475');
  c.fillStyle = '#ffd56a'; c.beginPath(); c.arc(556, 118, 6, 0, Math.PI * 2); c.fill();
  // River Yarra / gardens band
  c.fillStyle = '#0d3157'; c.fillRect(0, 352, W, 22);
  for (let i = 0; i < 30; i++) { const x = i * 64; c.fillStyle = '#12456a'; c.beginPath(); c.ellipse(x, 356, 56, 34, 0, 0, Math.PI * 2); c.fill(); }
  // Stadium foreground band
  c.fillStyle = '#0a2248'; c.fillRect(0, 372, W, H - 372);
  c.fillStyle = '#174c8e'; c.fillRect(0, 372, W, 60);
  c.fillStyle = '#2367b7'; c.fillRect(0, 372, W, 6);
  crowd(c, 0, 382, W, 56, ['#f4d35e', '#eaf5ff', '#2a7ed0', '#ffb64d', '#0b2e5f'], 71, 1);
  // signage
  rr(c, 60, 376, 190, 66, 12); c.fillStyle = '#0c2a57'; c.fill(); c.strokeStyle = '#5ab9ff'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#ffd45c'; c.font = '900 46px Arial'; c.textAlign = 'left'; c.fillText('AO', 84, 426);
  c.fillStyle = '#eaf5ff'; c.font = '700 16px Arial'; c.fillText('MELBOURNE', 152, 408); c.fillStyle = '#9ed5ff'; c.fillText('AUSTRALIAN OPEN', 152, 427);
  c.fillStyle = 'rgba(8,26,56,.68)'; c.fillRect(860, 385, 420, 46);
  c.fillStyle = '#f6fbff'; c.font = 'italic 900 30px Arial'; c.textAlign = 'center'; c.fillText('MELBOURNE  ·  SUMMER', 1070, 418);
  c.fillStyle = '#081a36'; c.fillRect(0, 438, W, H - 438);
  c.fillStyle = 'rgba(63,169,255,.25)'; c.fillRect(0, 438, W, 3);
}

function drawRG(c, W, H) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3a73b9'); g.addColorStop(.36, '#84bfea'); g.addColorStop(.6, '#f4dfc5'); g.addColorStop(.78, '#e8b086'); g.addColorStop(1, '#5a2c1d');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  glow(c, 330, 235, 240, 'rgba(255,248,224,.8)', 'rgba(255,232,190,0)');
  cloud(c, 880, 160, 380, 64, 'rgba(255,250,240,.55)'); cloud(c, 1360, 130, 300, 56, 'rgba(255,250,240,.42)');
  // Eiffel tower
  c.save(); c.strokeStyle = '#223657'; c.fillStyle = '#223657'; c.lineWidth = 9;
  c.beginPath(); c.moveTo(392, 366); c.quadraticCurveTo(430, 285, 452, 200); c.quadraticCurveTo(462, 165, 464, 118); c.quadraticCurveTo(466, 165, 476, 200); c.quadraticCurveTo(498, 285, 536, 366); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(412, 322); c.lineTo(516, 322); c.moveTo(430, 270); c.lineTo(498, 270); c.moveTo(446, 220); c.lineTo(482, 220); c.stroke();
  c.beginPath(); c.moveTo(425, 320); c.quadraticCurveTo(464, 294, 503, 320); c.moveTo(438, 268); c.quadraticCurveTo(464, 248, 490, 268); c.stroke();
  c.fillRect(458, 96, 12, 28);
  c.restore();
  // Paris mansard roofs
  for (let i = 0; i < 18; i++) {
    const x = i * 98 - 20, top = 300 + (i % 3) * 14, h = 70;
    poly(c, [[x, top + 22], [x + 14, top], [x + 82, top], [x + 96, top + 22], [x + 96, top + 22 + h], [x, top + 22 + h]], i % 2 ? '#7c6d63' : '#8d7b6e');
    c.fillStyle = '#d8b394'; c.fillRect(x + 10, top + 26, 76, h);
    windows(c, x + 14, top + 32, 66, h - 14, 5, 2, '#40506b', .85, 90 + i, false);
  }
  c.fillStyle = '#27442f'; c.fillRect(0, 350, W, 22);
  // Chestnut trees
  const r = rng(51);
  for (let i = 0; i < 26; i++) {
    const x = i === 13 ? 620 : i * 72 + r() * 28;
    const y = 368 + r() * 16;
    c.fillStyle = i % 3 ? '#1f4a31' : '#2b5a3a';
    c.beginPath(); c.ellipse(x, y, 58 + r() * 20, 44 + r() * 14, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,215,170,.18)'; c.beginPath(); c.ellipse(x - 12, y - 14, 34, 22, 0, 0, Math.PI * 2); c.fill();
  }
  // Terracotta stands + green awnings
  c.fillStyle = '#6f2f20'; c.fillRect(0, 384, W, H - 384);
  for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? '#2f6b45' : '#efe5cd'; c.fillRect(i * 46, 384, 46, 16); }
  crowd(c, 0, 402, W, 54, ['#f2e1c2', '#2f6b45', '#e06a43', '#f7f2e4', '#7c3c2a'], 37, 1);
  rr(c, 70, 386, 230, 58, 10); c.fillStyle = '#5d271a'; c.fill(); c.strokeStyle = '#e6b07f'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#f6e6cf'; c.font = '900 24px Arial'; c.textAlign = 'left'; c.fillText('ROLAND-GARROS', 88, 414);
  c.fillStyle = '#e7b083'; c.font = '700 14px Arial'; c.fillText('PARIS  ·  TERRE BATTUE', 88, 433);
  c.fillStyle = 'rgba(74,32,20,.72)'; c.fillRect(1180, 392, 320, 42);
  c.fillStyle = '#f6e3c9'; c.font = 'italic 900 26px Arial'; c.textAlign = 'center'; c.fillText('PARIS 7e', 1340, 422);
  c.fillStyle = '#4f2318'; c.fillRect(0, 458, W, H - 458);
}

function drawWIM(c, W, H) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3f84cf'); g.addColorStop(.34, '#8dc7f2'); g.addColorStop(.62, '#e8f1dc'); g.addColorStop(.82, '#b8cc9f'); g.addColorStop(1, '#143b2b');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  cloud(c, 300, 160, 420, 74, 'rgba(255,255,255,.66)'); cloud(c, 1050, 130, 350, 60, 'rgba(255,255,255,.55)'); cloud(c, 1520, 185, 320, 58, 'rgba(255,255,255,.45)');
  // ivy wall and roof line
  c.fillStyle = '#1d4632'; c.fillRect(0, 318, W, 70);
  const r = rng(84);
  for (let i = 0; i < 900; i++) {
    const x = r() * W, y = 318 + r() * 66;
    c.fillStyle = r() > .5 ? '#2f6d48' : r() > .4 ? '#3f8257' : '#173b2b';
    c.globalAlpha = .55 + r() * .4; c.beginPath(); c.arc(x, y, 2 + r() * 4, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  // Centre Court-style roof ridge and scoreboard
  poly(c, [[70, 320], [230, 268], [390, 320]], '#1e3d2f');
  poly(c, [[160, 320], [280, 286], [400, 320]], '#274b38');
  c.fillStyle = '#5a2f7d'; c.fillRect(0, 332, W, 8);
  c.fillStyle = '#efe7c9'; c.fillRect(0, 340, W, 5);
  // striped green/purple awnings
  for (let i = 0; i < 34; i++) { c.fillStyle = i % 2 ? '#4d2d75' : '#1e543d'; c.fillRect(i * 54, 348, 54, 30); }
  crowd(c, 0, 362, W, 56, ['#f6f3e6', '#d9cdeb', '#244f39', '#b23c76', '#e9d7a8'], 64, 1);
  // flower baskets / ivy swags
  for (let i = 0; i < 18; i++) {
    const x = 40 + i * 102;
    c.fillStyle = '#3f7a4d'; c.beginPath(); c.ellipse(x, 350, 30, 14, 0, 0, Math.PI * 2); c.fill();
    for (let j = 0; j < 7; j++) { c.fillStyle = j % 2 ? '#e386b8' : '#fff3de'; c.beginPath(); c.arc(x - 24 + j * 8, 347 + (j % 3) * 3, 3.4, 0, Math.PI * 2); c.fill(); }
  }
  rr(c, 80, 386, 350, 62, 10); c.fillStyle = '#123021'; c.fill(); c.strokeStyle = '#d9cdeb'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#f7f3df'; c.font = '900 27px Georgia'; c.textAlign = 'left'; c.fillText('THE CHAMPIONSHIPS', 100, 415);
  c.fillStyle = '#cbb7e9'; c.font = '700 15px Arial'; c.fillText('WIMBLEDON  ·  LONDON', 100, 437);
  c.fillStyle = 'rgba(18,48,33,.74)'; c.fillRect(1110, 396, 400, 42);
  c.fillStyle = '#f5f0df'; c.font = 'italic 900 26px Georgia'; c.textAlign = 'center'; c.fillText('WIMBLEDON', 1310, 426);
  c.fillStyle = '#123021'; c.fillRect(0, 456, W, H - 456);
  // striped grass bottom hint
  for (let i = 0; i < 24; i++) { c.fillStyle = i % 2 ? '#2a6b3f' : '#235c36'; c.fillRect(i * 80, 470, 80, H - 470); }
}

function drawUSO(c, W, H) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#03071a'); g.addColorStop(.34, '#0b1a44'); g.addColorStop(.62, '#273276'); g.addColorStop(.82, '#5d4b93'); g.addColorStop(1, '#071126');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(7);
  for (let i = 0; i < 130; i++) { c.fillStyle = `rgba(210,235,255,${.25 + r() * .65})`; c.beginPath(); c.arc(r() * W, r() * 250, r() * 1.8 + .4, 0, Math.PI * 2); c.fill(); }
  glow(c, 1430, 205, 220, 'rgba(190,220,255,.55)', 'rgba(110,160,255,0)');
  // skyline: Empire State-ish, One WTC-ish, dense NY towers
  const b = [[20, 250, 90, 360], [130, 205, 70, 360], [220, 270, 110, 360], [350, 190, 56, 360], [420, 240, 96, 360], [540, 220, 62, 360], [620, 260, 120, 360], [760, 175, 66, 360], [840, 230, 84, 360], [945, 255, 130, 360], [1090, 195, 58, 360], [1160, 240, 90, 360], [1280, 210, 60, 360], [1360, 280, 130, 360], [1510, 230, 80, 360], [1600, 260, 140, 360]];
  b.forEach((q, i) => {
    c.fillStyle = i % 2 ? '#070f2d' : '#0b173d'; c.fillRect(q[0], q[1], q[2], q[3] - q[1]);
    windows(c, q[0] + 4, q[1] + 8, q[2] - 8, q[3] - q[1] - 12, Math.max(2, q[2] / 15 | 0), Math.max(3, (q[3] - q[1]) / 16 | 0), i % 3 ? '#ffd47a' : '#6fe5ff', .36, i + 20, false);
  });
  // Empire State stepped crown
  c.fillStyle = '#0a163b'; c.fillRect(700, 152, 54, 208); c.fillRect(712, 120, 30, 36); c.fillRect(721, 92, 12, 30); c.strokeStyle = '#8edcff'; c.lineWidth = 2; c.beginPath(); c.moveTo(727, 92); c.lineTo(727, 58); c.stroke();
  // One WTC taper + spire
  poly(c, [[1470, 360], [1488, 170], [1512, 170], [1530, 360]], '#101e4c');
  c.strokeStyle = '#cfe9ff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(1500, 170); c.lineTo(1500, 82); c.stroke();
  c.fillStyle = '#8fe4ff'; c.beginPath(); c.arc(1500, 82, 4, 0, Math.PI * 2); c.fill();
  // Unisphere wireframe at the side
  c.save(); c.strokeStyle = 'rgba(110,224,255,.55)'; c.lineWidth = 2;
  c.beginPath(); c.arc(238, 338, 62, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(238, 338, 62, 20, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(238, 338, 22, 62, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(176, 338); c.lineTo(300, 338); c.stroke(); c.restore();
  // Stadium bowl
  c.fillStyle = '#06112e'; c.fillRect(0, 372, W, H - 372);
  c.fillStyle = '#0d2a57'; c.fillRect(0, 372, W, 62);
  c.fillStyle = '#33c5ff'; c.fillRect(0, 372, W, 4);
  rr(c, 0, 376, W, 7, 3); c.fillStyle = 'rgba(64,207,255,.72)'; c.fill();
  crowd(c, 0, 388, W, 54, ['#e8f5ff', '#4cc7ff', '#ffd259', '#1c4f96', '#ff7aa8'], 99, 1);
  rr(c, 70, 382, 300, 62, 10); c.fillStyle = '#071630'; c.fill(); c.strokeStyle = '#54d8ff'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#f4fbff'; c.font = '900 33px Arial'; c.textAlign = 'left'; c.fillText('US OPEN', 92, 416);
  c.fillStyle = '#6fe5ff'; c.font = '700 15px Arial'; c.fillText('NEW YORK  ·  FLUSHING MEADOWS', 92, 436);
  c.fillStyle = 'rgba(6,16,42,.78)'; c.fillRect(1050, 390, 440, 46);
  c.fillStyle = '#e9f8ff'; c.font = 'italic 900 30px Arial'; c.textAlign = 'center'; c.fillText('NEW YORK  ·  NIGHT SESSION', 1270, 423);
  c.fillStyle = '#040b1e'; c.fillRect(0, 448, W, H - 448);
}

const skyCache = {};
export function slamSky(slam) {
  if (!slam || typeof document === 'undefined') return '';
  if (skyCache[slam.id]) return skyCache[slam.id];
  const c = document.createElement('canvas'); c.width = 1800; c.height = 640;
  const x = c.getContext('2d');
  if (slam.id === 'rg') drawRG(x, c.width, c.height);
  else if (slam.id === 'wim') drawWIM(x, c.width, c.height);
  else if (slam.id === 'uso') drawUSO(x, c.width, c.height);
  else drawAO(x, c.width, c.height);
  // subtle film grain to sit naturally behind the 3D court
  const r = rng(slam.id.charCodeAt(0) * 97 + 11);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = (r() - .5) * 10;
    d[i] += v; d[i + 1] += v; d[i + 2] += v;
  }
  x.putImageData(im, 0, 0);
  return skyCache[slam.id] = c.toDataURL('image/jpeg', .9);
}
export const SLAM_BY_ID = id => SLAMS.find(s => s.id === id) || SLAMS[0];
export const CHAR_BY_ID = id => ROSTER.find(r => r.id === id) || ROSTER[0];
