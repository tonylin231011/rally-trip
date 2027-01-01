/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import * as T from '../vendor/three.module.min.js';
import { Player } from './athlete.mjs';
import { surround } from './surround.mjs';
import { BASE, BOX, ALLEY, SIDE, ZONE, clamp, seeded } from './match.mjs';
const V = (...a) => new T.Vector3(...a),
  pi = Math.PI,
  tau = 2 * pi;
export const media = name => {
  if (globalThis.rallyFiles && globalThis.rallyFiles[name]) return globalThis.rallyFiles[name];
  if (globalThis.RALLY_TOUCH && /^portrait(\d+)\.webp$/.test(name))
    return 'assets/mobile/' + name.replace(/\.webp$/, '.png');
  if (globalThis.RALLY_TOUCH && /^(athlete|hero|sky|court)/.test(name))
    return 'assets/mobile/' + name.replace(/^(hero|sky)(\d)\.png$/, '$1$2.jpg').replace(/^athlete(\d)\.webp$/, 'athlete$1.png');
  var _globalThis$rallyFile;
  return ((_globalThis$rallyFile = globalThis.rallyFiles) === null || _globalThis$rallyFile === void 0 ? void 0 : _globalThis$rallyFile[name]) || 'assets/' + name;
};
const {
  sin,
  cos,
  pow
} = Math;
export const courts = [{
  name: '雪峰晨光',
  en: 'ALPINE GLOW',
  tag: '瑞士阿尔卑斯',
  time: '06:20',
  zone: '晨曦',
  ground: '#2186b4',
  paint: '#1752a5',
  line: '#f7ffff',
  sky: 0xfff7ed,
  fill: 0xb3cbed,
  sun: 0xffddad,
  rim: 0xffbd87,
  metal: 0x162b48,
  light: 0x67ecff,
  spark: '#bafaff'
}, {
  name: '霓虹鲸湾',
  en: 'NEON BAY',
  tag: '未来东京',
  time: '21:45',
  zone: '夜幕',
  ground: '#203c64',
  paint: '#313674',
  line: '#e8fcff',
  sky: 0xdbdeff,
  fill: 0x9174ec,
  sun: 0x8ceaff,
  rim: 0xff56b9,
  metal: 0x18203e,
  light: 0x69edff,
  spark: '#46f5ff'
}, {
  name: '金阙秋庭',
  en: 'GOLDEN COURT',
  tag: '东方皇城',
  time: '17:10',
  zone: '暮色',
  ground: '#397364',
  paint: '#377d65',
  line: '#fff9e8',
  sky: 0xffedd5,
  fill: 0xd6c1ad,
  sun: 0xffdc9c,
  rim: 0xffb855,
  metal: 0x562729,
  light: 0xffcb61,
  spark: '#ffce5e'
}];
function texture(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  paint(ctx, w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function groundMap(index) {
  const theme = courts[index],
    r = seeded(1024);
  return texture(1536, 2048, (ctx, w, h) => {
    // The texture's centre is the net, 24 metres across, 32 metres long.
    const s = 64;
    ctx.translate(w / 2, h / 2);
    ctx.scale(s, s);
    ctx.fillStyle = theme.ground;
    ctx.fillRect(-12, -16, 24, 32);
    ctx.fillStyle = theme.paint;
    ctx.fillRect(-ALLEY, -BASE, ALLEY * 2, BASE * 2);
    ctx.strokeStyle = theme.line;
    ctx.lineWidth = .064;
    ctx.strokeRect(-ALLEY, -BASE, ALLEY * 2, 2 * BASE);
    ctx.strokeRect(-SIDE, -BASE, SIDE * 2, 2 * BASE);
    ctx.strokeRect(-SIDE, -BOX, SIDE * 2, 2 * BOX);
    ctx.beginPath();
    ctx.moveTo(0, -BOX);
    ctx.lineTo(0, BOX);
    for (const d of [-1, 1]) {
      ctx.moveTo(0, BASE * d);
      ctx.lineTo(0, (BASE - .15) * d);
    }
    ctx.stroke();
    ctx.fillStyle = '#ffffff8a';
    ctx.textAlign = 'center';
    ctx.font = 'italic 900 0.44px Arial';
    ctx.save();
    ctx.scale(.01, .01);
    ctx.font = 'italic 900 53px Arial';
    ctx.fillText('R A L L Y    T R I P', 0, -1328);
    ctx.restore();
    for (const d of [-1, 1]) {
      ctx.save();
      ctx.translate(d * 7.25, -3);
      ctx.rotate(-pi / 2);
      ctx.scale(.01, .01);
      ctx.font = 'italic 900 66px Arial';
      ctx.fillStyle = '#ffffff73';
      ctx.fillText(theme.en, 0, 0);
      ctx.restore();
    }
    const grad = ctx.createLinearGradient(-7, 7, 6, -8);
    grad.addColorStop(0, 'rgba(3,8,47,.22)');
    grad.addColorStop(.54, 'rgba(255,255,255,.03)');
    grad.addColorStop(1, ['#ffe5be35', '#00d9ff2d', '#ffeea44a'][index]);
    ctx.fillStyle = grad;
    ctx.fillRect(-12, -16, 24, 32);
    if (index !== 1) {
      for (let k = 0; k < 18; k++) {
        const side = k % 2 ? 1 : -1,
          px = side * (6.9 + r() * 3.9),
          pz = r() * 33 - 16;
        for (let j = 0; j < 68; j++) {
          const ax = px + (r() - .5) * 3.8,
            az = pz + (r() - .5) * 3.6;
          const cloud = ctx.createRadialGradient(ax, az, 0, ax, az, .12 + r() * .54);
          cloud.addColorStop(0, 'rgba(8,24,46,.15)');
          cloud.addColorStop(1, 'rgba(15,28,50,0)');
          ctx.fillStyle = cloud;
          ctx.fillRect(ax - .72, az - .72, 1.44, 1.44);
        }
      }
    } else {
      for (let j = 0; j < 55; j++) {
        const x = (r() * 6 + 5.55) * (j % 2 ? 1 : -1),
          z = r() * 30 - 15;
        const g = ctx.createLinearGradient(x, z - 3, x, z + 3);
        g.addColorStop(0, '#00000000');
        g.addColorStop(.5, j % 3 ? '#009fff45' : '#ec3ffa58');
        g.addColorStop(1, '#00000000');
        ctx.fillStyle = g;
        ctx.fillRect(x, z - 3, .04 + r() * .29, 6);
      }
    }
    // Walkway outside the glass. Perspective is shared with the ATP-size court.
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.fillStyle = ['#a67550', '#132550', '#d6ae84'][index];
      ctx.fillRect(8.74, -16, 4, 32);
      for (let j = 0; j < 32; j += index === 0 ? .29 : 1.22) {
        const z = j - 16;
        ctx.fillStyle = 'rgba(255,248,225,' + r() * .13 + ')';
        ctx.fillRect(8.74, z, 4, index === 0 ? .286 : 1.2);
        ctx.fillStyle = 'rgba(5,10,25,.38)';
        ctx.fillRect(8.74, z, 4, .02);
      }
      ctx.fillStyle = '#081d4c36';
      ctx.fillRect(8.73, -16, .21, 32);
      ctx.restore();
    }
    const px = ctx.getImageData(0, 0, w, h);
    for (let i = 0; i < px.data.length; i += 4) {
      const v = (r() - .5) * 16;
      px.data[i] += v;
      px.data[i + 1] += v;
      px.data[i + 2] += v;
    }
    ctx.putImageData(px, 0, 0);
  });
}
function slamGroundMap(t) {
  const id = t.slam, seed = id === 'ao' ? 101 : id === 'rg' ? 202 : id === 'wim' ? 303 : 404;
  return texture(1536, 2048, (ctx, w, h) => {
    const r = seeded(seed), s = 64;
    ctx.translate(w / 2, h / 2);
    ctx.scale(s, s);
    // outer surround
    const outer = ctx.createLinearGradient(0, -16, 0, 16);
    outer.addColorStop(0, id === 'uso' ? '#061b40' : t.ground);
    outer.addColorStop(.55, t.ground);
    outer.addColorStop(1, id === 'uso' ? '#081c3d' : t.ground);
    ctx.fillStyle = outer;
    ctx.fillRect(-12, -16, 24, 32);
    if (id === 'rg') {
      // terracotta aprons with lighter swept areas
      ctx.fillStyle = '#a44c2c';
      for (const [x, y, rw, rh] of [[-9.4, 0, 2.6, 16], [9.4, 0, 2.6, 16]]) {
        const g = ctx.createLinearGradient(x - rw, 0, x + rw, 0);
        g.addColorStop(0, 'rgba(119,49,27,0)'); g.addColorStop(.5, 'rgba(224,136,92,.34)'); g.addColorStop(1, 'rgba(119,49,27,0)');
        ctx.fillStyle = g; ctx.fillRect(x - rw, -16, rw * 2, 32);
      }
    } else if (id === 'wim') {
      // grass run-off with mowing stripes
      for (let i = -12; i < 12; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.055)';
        ctx.fillRect(i, -16, 1, 32);
      }
      ctx.fillStyle = '#17452e'; ctx.fillRect(-12, -16, 2.6, 32); ctx.fillRect(9.4, -16, 2.6, 32);
    } else if (id === 'uso') {
      ctx.fillStyle = 'rgba(7,25,58,.55)'; ctx.fillRect(-12, -16, 2.2, 32); ctx.fillRect(9.8, -16, 2.2, 32);
    }
    // court paint
    const cg = ctx.createLinearGradient(-ALLEY, -BASE, ALLEY, BASE);
    cg.addColorStop(0, id === 'rg' ? '#b45a36' : id === 'wim' ? '#245e37' : id === 'uso' ? '#194486' : '#2159a7');
    cg.addColorStop(.5, t.paint);
    cg.addColorStop(1, id === 'rg' ? '#d07951' : id === 'wim' ? '#2d7044' : id === 'uso' ? '#2460ae' : '#2c6fc4');
    ctx.fillStyle = cg;
    ctx.fillRect(-ALLEY, -BASE, ALLEY * 2, BASE * 2);

    if (id === 'wim') {
      // mowing stripes over the lawn
      for (let i = -10; i < 10; i++) {
        if (i >= -ALLEY && i + 1 <= ALLEY) {
          ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.055)' : 'rgba(0,0,0,.065)';
          ctx.fillRect(i, -BASE, 1, BASE * 2);
        }
      }
      // worn baselines and service spots showing through the grass
      for (const z of [-BASE + .35, BASE - .35]) {
        ctx.save(); ctx.translate(0, z); ctx.scale(1, .28);
        ctx.fillStyle = 'rgba(143,122,73,.11)';
        ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, pi * 2); ctx.fill();
        ctx.fillStyle = 'rgba(160,137,84,.08)';
        ctx.beginPath(); ctx.arc(0, 0, 2.1, 0, pi * 2); ctx.fill();
        ctx.restore();
      }
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = r() > .5 ? 'rgba(230,255,210,.09)' : 'rgba(4,30,14,.14)';
        ctx.fillRect(r() * 21 - 10.5, r() * 31 - 15.5, .03 + r() * .05, .04 + r() * .09);
      }
    } else if (id === 'rg') {
      // clay grain, swept brush marks and baseline wear
      for (let i = 0; i < 2100; i++) {
        ctx.fillStyle = r() > .5 ? 'rgba(255,220,186,.11)' : 'rgba(92,34,18,.15)';
        const sz = .025 + r() * .055;
        ctx.fillRect(r() * 24 - 12, r() * 32 - 16, sz, sz * (.6 + r()));
      }
      ctx.strokeStyle = 'rgba(255,226,198,.075)'; ctx.lineWidth = .42;
      for (let k = 0; k < 13; k++) {
        const y = -15 + k * 2.55;
        ctx.beginPath(); ctx.moveTo(-10.5, y); ctx.quadraticCurveTo(-2, y + 1.15, 10.5, y - .35); ctx.stroke();
      }
      for (const z of [-BASE + .45, BASE - .45]) {
        ctx.save(); ctx.translate(0, z); ctx.scale(1, .25);
        ctx.fillStyle = 'rgba(255,210,176,.07)';
        ctx.beginPath(); ctx.arc(0, 0, 4.4, 0, pi * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,210,176,.11)';
        ctx.beginPath(); ctx.arc(0, 0, 2.7, 0, pi * 2); ctx.fill();
        ctx.restore();
      }
    } else if (id === 'uso') {
      // night-session hard court: crisp cyan LED apron and cool centre sheen
      ctx.strokeStyle = 'rgba(79,213,255,.55)'; ctx.lineWidth = .12;
      ctx.strokeRect(-ALLEY - .22, -BASE - .22, ALLEY * 2 + .44, BASE * 2 + .44);
      const sheen = ctx.createLinearGradient(-ALLEY, -BASE, ALLEY, BASE);
      sheen.addColorStop(0, 'rgba(135,225,255,.16)'); sheen.addColorStop(.45, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(30,14,90,.24)');
      ctx.fillStyle = sheen; ctx.fillRect(-ALLEY, -BASE, ALLEY * 2, BASE * 2);
      for (let i = 0; i < 1300; i++) {
        ctx.fillStyle = r() > .5 ? 'rgba(210,238,255,.10)' : 'rgba(3,18,45,.16)';
        ctx.fillRect(r() * 24 - 12, r() * 32 - 16, .025 + r() * .05, .025 + r() * .05);
      }
    } else {
      // Australian Open hard court: bright blue rubber with fine acrylic granulation
      const sheen = ctx.createLinearGradient(-ALLEY, -BASE, ALLEY, BASE);
      sheen.addColorStop(0, 'rgba(255,255,255,.10)'); sheen.addColorStop(.5, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(255,214,150,.12)');
      ctx.fillStyle = sheen; ctx.fillRect(-ALLEY, -BASE, ALLEY * 2, BASE * 2);
      for (let i = 0; i < 1500; i++) {
        ctx.fillStyle = r() > .5 ? 'rgba(200,233,255,.10)' : 'rgba(4,24,58,.15)';
        ctx.fillRect(r() * 24 - 12, r() * 32 - 16, .02 + r() * .055, .02 + r() * .055);
      }
      // AO-style yellow baseline accent bars
      for (const side of [-1, 1]) {
        ctx.fillStyle = 'rgba(255,212,92,.75)';
        ctx.fillRect(side * 7.1 - .09, -15.5, .18, 31);
      }
    }

    // common court lines (double court, singles sidelines, service boxes, centre)
    ctx.strokeStyle = t.line; ctx.lineWidth = .068; ctx.lineCap = 'butt';
    ctx.strokeRect(-ALLEY, -BASE, ALLEY * 2, BASE * 2);
    ctx.strokeRect(-SIDE, -BASE, SIDE * 2, BASE * 2);
    ctx.strokeRect(-SIDE, -BOX, SIDE * 2, BOX * 2);
    ctx.beginPath();
    ctx.moveTo(0, -BOX); ctx.lineTo(0, BOX);
    for (const d of [-1, 1]) {
      ctx.moveTo(-.09, BASE * d); ctx.lineTo(-.09, (BASE - .16) * d);
      ctx.moveTo(.09, BASE * d); ctx.lineTo(.09, (BASE - .16) * d);
    }
    ctx.stroke();
    // net line faint on texture (mesh is rendered in 3D)
    ctx.strokeStyle = 'rgba(8,16,30,.30)'; ctx.lineWidth = .05;
    ctx.beginPath(); ctx.moveTo(-ALLEY, 0); ctx.lineTo(ALLEY, 0); ctx.stroke();

    // venue wordmarks
    ctx.textAlign = 'center';
    ctx.save();
    ctx.translate(0, -13.25); ctx.scale(.01, .01);
    if (id === 'wim') {
      ctx.fillStyle = '#f8f3df'; ctx.font = '900 88px Georgia';
      ctx.fillText('THE CHAMPIONSHIPS', 0, 0);
      ctx.fillStyle = '#cbb7e9'; ctx.font = '700 42px Arial';
      ctx.fillText('W I M B L E D O N', 0, 58);
    } else if (id === 'rg') {
      ctx.fillStyle = '#fff0dc'; ctx.font = 'italic 900 92px Arial';
      ctx.fillText('ROLAND-GARROS', 0, 0);
    } else if (id === 'uso') {
      ctx.fillStyle = '#f4fbff'; ctx.font = '900 94px Arial';
      ctx.fillText('U S   O P E N', 0, 0);
      ctx.fillStyle = '#58d5ff'; ctx.font = '700 42px Arial';
      ctx.fillText('N E W   Y O R K', 0, 58);
    } else {
      ctx.fillStyle = '#f7fbff'; ctx.font = '900 86px Arial';
      ctx.fillText('AUSTRALIAN OPEN', 0, 0);
      ctx.fillStyle = '#ffd45c'; ctx.font = '700 44px Arial';
      ctx.fillText('M E L B O U R N E', 0, 58);
    }
    ctx.restore();
    for (const d of [-1, 1]) {
      ctx.save();
      ctx.translate(d * 7.45, -3.2);
      ctx.rotate(-pi / 2);
      ctx.scale(.01, .01);
      ctx.font = 'italic 900 58px Arial';
      ctx.fillStyle = id === 'rg' ? '#ffe9d4d9' : id === 'wim' ? '#f5f1dfcc' : id === 'uso' ? '#d9f3ffd9' : '#ffffffd9';
      ctx.fillText(id === 'wim' ? 'THE CHAMPIONSHIPS' : id === 'uso' ? 'US OPEN · NEW YORK' : t.slam === 'rg' ? 'PARIS · ROLAND-GARROS' : 'AUSTRALIAN OPEN', 0, 0);
      ctx.restore();
    }
    // subtle grain
    const px = ctx.getImageData(0, 0, w, h);
    for (let i = 0; i < px.data.length; i += 4) {
      const v = (r() - .5) * 12;
      px.data[i] += v; px.data[i + 1] += v; px.data[i + 2] += v;
    }
    ctx.putImageData(px, 0, 0);
  });
}
function netMap() {
  const t = texture(128, 128, ctx => {
    ctx.fillStyle = '#091326ef';
    for (let i = 0; i < 128; i += 16) {
      ctx.fillRect(i, 0, 2, 128);
      ctx.fillRect(0, i, 128, 2);
    }
  });
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(27, 2.06);
  return t;
}
function buildNet(scene) {
  const net = new T.PlaneGeometry(12.8, 1, 48, 1);
  const pos = net.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const top = pos.getY(i) > 0;
    pos.setY(i, top ? .914 + .156 * (pos.getX(i) / 6.4) ** 2 : .015);
  }
  const mesh = new T.Mesh(net, new T.MeshBasicMaterial({
    map: netMap(),
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false
  }));
  scene.add(mesh);
  const edge = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-6.4, 1.07, 0), V(0, .914, 0), V(6.4, 1.07, 0)]), 48, .029, 6), new T.MeshPhongMaterial({
    color: 0xffffff
  }));
  edge.castShadow = true;
  scene.add(edge);
  const strap = new T.Mesh(new T.BoxGeometry(.042, .929, .033), edge.material);
  strap.position.y = .46;
  scene.add(strap);
  const posts = new T.MeshPhongMaterial({
      color: 0x18273b
    }),
    cap = new T.MeshPhongMaterial({
      color: 0x50f7da
    });
  for (const s of [-1, 1]) {
    for (const [r, h, y, mat] of [[.063, 1.136, .568, posts], [.073, .045, 1.132, cap], [.095, .085, .045, posts], [.064, .04, .926, cap]]) {
      const obj = new T.Mesh(new T.CylinderGeometry(r, r, h, 14), mat);
      obj.position.set(s * 6.4, y, 0);
      obj.castShadow = true;
      scene.add(obj);
    }
  }
  return {
    posts,
    cap
  };
}
const ring = (c, x, y, rx, ry, stroke, w = 2) => {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, tau);
  c.lineWidth = w;
  c.strokeStyle = stroke;
  c.stroke();
};
export class Arena {
  constructor(canvas, fx, sky, lightweight = false) {
    this.canvas = canvas;
    this.fx = fx;
    this.ctx = fx.getContext('2d');
    this.sky = sky;
    this.cam = globalThis.RALLY_TOUCH ? {position:{z:21.24}} : new T.PerspectiveCamera(36, 16 / 9, .1, 90);
    this.trail = [];
    this.flares = [];
    this.pulses = [];
    this.kick = 0;
    this.zoom = 0;
    this.slam = null;
    this.slamMaps = {};
    this.playerIndex = 0;
    this.labActor = null;
    this.labOppActor = null;
    this.oppIndex = 1;
    const rand = seeded(412);
    this.motes = Array.from({
      length: 54
    }, () => ({
      x: rand(),
      y: rand(),
      speed: .025 + rand() * .074,
      r: rand() * 3 + 1,
      a: rand() * tau
    }));
    if (globalThis.RALLY_TOUCH || lightweight) {
      this.lite = true;
      this.actors = [0, 1].map(i => {
        const img = new Image();
        img.onerror = () => {
          img.failed = true;
          if (window.__rallyAssetError) window.__rallyAssetError('球员图片加载失败（athlete' + i + '.webp），已用简易球员代替。');
        };
        const url = media('athlete' + i + '.webp');
        img.src = url.startsWith('assets/') ? url+'?v=140' : url;
        return img;
      });
      this.labActor = this.actors[0];
      this.plate = new Image();
      this.plate.onload = () => this.paintPlate();
      this.plate.onerror = () => {
        this.plate.failed = true;
        if (window.__rallyAssetError) window.__rallyAssetError('球场图片加载失败，已用简易球场代替。');
        this.paintPlate();
      };
      this.canvas2d = canvas.getContext('2d');
      this.resize();
      return;
    }
    if (!globalThis.RALLY_TOUCH) {
    const probe = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    const dbg = probe === null || probe === void 0 ? void 0 : probe.getExtension('WEBGL_debug_renderer_info');
    this.software = !!dbg && /SwiftShader|llvmpipe|software/i.test(probe.getParameter(dbg.UNMASKED_RENDERER_WEBGL));
    this.renderer = new T.WebGLRenderer({
      canvas,
      context: probe,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    const r = this.renderer;
    r.setClearColor(0, 0);
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    this.scene = new T.Scene();
    this.hemi = new T.HemisphereLight(0xfff6f4, 0x93a6de, 2.05);
    this.sun = new T.DirectionalLight(0xffeacc, 2.18);
    this.sun.position.set(8, 11, -7);
    this.sun.castShadow = true;
    Object.assign(this.sun.shadow.camera, {
      left: -16,
      right: 16,
      top: 16,
      bottom: -16,
      near: .1,
      far: 65
    });
    this.sun.position.multiplyScalar(2);
    const dim = this.software ? 512 : 1536;
    this.sun.shadow.mapSize.set(dim, dim);
    this.sun.shadow.bias = -.00032;
    this.sun.shadow.normalBias = .021;
    this.back = new T.DirectionalLight(0xffc093, 1.75);
    this.back.position.set(-3, 2, -5);
    const front = new T.DirectionalLight(0xfff9f6, .96);
    front.position.set(-3, 6, 4);
    this.scene.add(this.hemi, this.sun, this.back, front);
    this.p = new Player(this.scene, true);
    this.cpu = new Player(this.scene, false);
    this.net = buildNet(this.scene);
    this.maps = [];
    this.surround = surround(this.scene);
    const deck = new T.PlaneGeometry(120, 32, 100, 1);
    const uv = deck.attributes.uv;
    for (let k = 0; k < uv.count; k++) {
      const x = deck.attributes.position.getX(k),
        d = Math.abs(x);
      uv.setX(k, .5 + Math.sign(x) * (d <= 9.6 ? d : 9.6 + (d - 9.6) * .045) / 24);
    }
    this.floor = new T.Mesh(deck, new T.MeshPhongMaterial({
      specular: 0x030305,
      shininess: 8
    }));
    this.floor.rotation.x = -pi / 2;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);
    const contact = texture(128, 128, c => {
      let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, '#020a21a8');
      g.addColorStop(1, '#09102b00');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    });
    this.feet = [0, 1].map(() => {
      const o = new T.Mesh(new T.PlaneGeometry(1.8, 1.15), new T.MeshBasicMaterial({
        map: contact,
        transparent: true,
        depthWrite: false
      }));
      o.rotation.x = -pi / 2;
      this.scene.add(o);
      return o;
    });
    this.setCourt(0);
    this.resize();
    }
  }
  setCourt(index) {
    var _this$maps, _this$maps$index;
    this.slam = null;
    const t = this.theme = courts[index];
    this.index = index;
    this.sky.src = media('sky' + index + '.png');
    if (this.lite) {
      this.plate.src = media('court' + index + '.webp');
      this.clear();
      return;
    }
    if (!globalThis.RALLY_TOUCH) {
    (_this$maps$index = (_this$maps = this.maps)[index]) !== null && _this$maps$index !== void 0 ? _this$maps$index : _this$maps[index] = groundMap(index);
    this.floor.material.map = this.maps[index];
    this.floor.material.needsUpdate = true;
    this.floor.material.map.wrapS = T.MirroredRepeatWrapping;
    this.net.posts.color.setHex(t.metal);
    this.net.cap.color.setHex(t.light);
    this.surround.set(index);
    this.floor.material.color.setHex(index === 1 ? 0xb8b6df : 0xdbe4fa);
    this.hemi.color.setHex(t.sky);
    this.hemi.groundColor.setHex(t.fill);
    this.sun.color.setHex(t.sun);
    this.back.color.setHex(t.rim);
    this.back.intensity = index === 1 ? 2.35 : 1.18;
    this.hemi.intensity = index === 2 ? 1.85 : 2.06;
    this.clear();
    }
  }
  setSlam(slam, skyURL) {
    this.slam = slam;
    const t = this.theme = slam.theme;
    this.index = -1;
    this.sky.src = skyURL || '';
    if (this.lite) {
      this.clear();
      this.paintPlate();
      return;
    }
    if (!globalThis.RALLY_TOUCH) {
      let map = this.slamMaps[slam.id];
      if (!map) map = this.slamMaps[slam.id] = slamGroundMap(t);
      this.floor.material.map = map;
      map.wrapS = T.MirroredRepeatWrapping;
      this.floor.material.needsUpdate = true;
      this.net.posts.color.setHex(t.metal);
      this.net.cap.color.setHex(t.light);
      this.surround.setPalette(t.surround);
      this.floor.material.color.setHex(t.floorColor);
      this.hemi.color.setHex(t.sky);
      this.hemi.groundColor.setHex(t.fill);
      this.sun.color.setHex(t.sun);
      this.sun.intensity = t.sunIntensity;
      this.back.color.setHex(t.rim);
      this.back.intensity = t.backIntensity;
      this.hemi.intensity = t.hemiIntensity;
      this.clear();
    }
  }
  setPlayerLook(look) {
    if(globalThis.RALLY_TOUCH)return;
    if (this.lite || !this.p) return;
    this.scene.remove(this.p.root);
    this.p.root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
    });
    this.p = new Player(this.scene, true, look);
  }
  setPlayerSprite(index) {
    this.playerIndex = index || 0;
    if (!this.lite) return;
    if (!this.playerIndex) {
      this.labActor = this.actors[0];
      return;
    }
    const img = new Image();
    img.onerror = () => { img.failed = true; };
    const url = media('athlete' + this.playerIndex + '.webp');
    img.src = url.startsWith('assets/') ? url + '?v=09' : url;
    this.labActor = img;
  }
  setOpponentLook(look) {
    if (this.lite || !this.cpu || globalThis.RALLY_TOUCH) return;
    this.scene.remove(this.cpu.root);
    this.cpu.root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
    });
    this.cpu = new Player(this.scene, false, {...(look || {}), custom: true});
  }
  setOpponentSprite(index) {
    this.oppIndex = index == null ? 1 : index;
    if (!this.lite) return;
    const img = new Image();
    img.onerror = () => { img.failed = true; };
    const url = media('athlete' + this.oppIndex + '.webp');
    img.src = url.startsWith('assets/') ? url + '?v=10' : url;
    this.labOppActor = img;
  }
  clear() {
    this.pulses = [];
    this.flares = [];
    this.trail = [];
    this.zoom = 0;
    this.kick = 0;
  }
  cancelTransition() {
    if (this.wipe) this.wipe.old.hidden = true;
    this.wipe = null;
  }
  warm() {
    if (!globalThis.RALLY_TOUCH && !this.warmed) {
      this.warmed = [];
      for (let i = 0; i < 3; i++) {
        var _this$maps2, _i, _this$maps2$_i;
        for (const name of ['sky' + i + '.png', ...(this.lite ? ['court' + i + '.webp'] : [])]) {
          const img = new Image();
          img.src = media(name);
          this.warmed.push(img);
          if(img.decode)img.decode().catch(() => {});
        }
        if (!globalThis.RALLY_TOUCH && !this.lite) (_this$maps2$_i = (_this$maps2 = this.maps)[_i = i]) !== null && _this$maps2$_i !== void 0 ? _this$maps2$_i : _this$maps2[_i] = groundMap(i);
      }
    }
  }
  transition(index, m, settings) {
    var _m$ball$x, _m$ball, _m$ball$z, _m$ball2;
    this.cancelTransition();
    if (settings.still) {
      this.setCourt(index);
      return;
    }
    const old = document.getElementById('portal'),
      c = old.getContext('2d');
    const x = (_m$ball$x = (_m$ball = m.ball) === null || _m$ball === void 0 ? void 0 : _m$ball.x) !== null && _m$ball$x !== void 0 ? _m$ball$x : 0,
      z = (_m$ball$z = (_m$ball2 = m.ball) === null || _m$ball2 === void 0 ? void 0 : _m$ball2.z) !== null && _m$ball$z !== void 0 ? _m$ball$z : -9;
    const [originX, originY] = this.project(x, .01, z);
    old.width = this.w;
    old.height = this.h;
    if (this.sky.naturalWidth) c.drawImage(this.sky, 0, 0, this.w, this.sky.clientHeight);
    if (!this.lite) this.renderer.render(this.scene, this.cam);
    c.drawImage(this.canvas, 0, 0, this.w, this.h);
    old.hidden = false;
    this.wipe = {
      old,
      c,
      originX,
      originY,
      age: 0
    };
    this.setCourt(index);
  }
  paintTransition(dt) {
    if (!this.wipe || dt <= 0) return;
    const {
      old,
      c,
      originX: x,
      originY: y
    } = this.wipe;
    this.wipe.age += dt;
    const f = clamp(this.wipe.age / .53, 0, 1),
      r = Math.hypot(this.w, this.h) * Math.pow(f, 1.48);
    if (f === 1) {
      this.cancelTransition();
      return;
    }
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
    c.restore();
    c.save();
    c.shadowBlur = 24;
    c.shadowColor = this.theme.spark;
    c.globalAlpha = .83 * (1 - f);
    ring(c, x, y, r, r, this.theme.spark, 12);
    ring(c, x, y, r * .99, r * .99, 'white', 3);
    c.restore();
  }
  resize(quality = (_this$quality => (_this$quality = this.quality) !== null && _this$quality !== void 0 ? _this$quality : 1)()) {
    this.quality = quality;
    this.w = this.canvas.clientWidth || innerWidth;
    this.h = this.canvas.clientHeight || innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.65, (this.software ? 1080 : 1860) / this.w) * quality;
    if (!this.lite) {
      this.renderer.setPixelRatio(ratio);
      this.renderer.setSize(this.w, this.h, false);
    }
    const d = Math.min(window.devicePixelRatio || 1, 2, (globalThis.RALLY_TOUCH ? 1440 : 2130) / Math.max(this.w,this.h));
    const fw=Math.round(this.w*d), fh=Math.round(this.h*d);
    if(this.fx.width!==fw)this.fx.width=fw;
    if(this.fx.height!==fh)this.fx.height=fh;
    this.ctx.setTransform(d, 0, 0, d, 0, 0);
    if(globalThis.RALLY_TOUCH){
      if(this.canvas.width!==fw)this.canvas.width=fw;
      if(this.canvas.height!==fh)this.canvas.height=fh;
      this.cam.aspect=clamp(this.w/this.h,1.69,2.4);
      this.paintPlate();return;
    }
    this.cam.aspect = this.w / this.h;
    this.cam.updateProjectionMatrix();
    if (this.lite) {
      this.canvas.width = this.fx.width;
      this.canvas.height = this.fx.height;
      this.cam.aspect = clamp(this.w / this.h, 1.69, 2.4);
      this.cam.position.set(0, 4.41, 21.24);
      this.cam.rotation.x = -.207;
      this.cam.fov=36;
      if(this.labView==='high')this.labCamera();
      this.cam.updateProjectionMatrix();
      this.cam.updateMatrixWorld();
      this.paintPlate();
    }
  }
  paintPlate() {
    if(this.slam){this.paintSlamFallback();return;}
    if(this.labView==='high')return this.paintFallbackCourt();
    if (!this.plate.complete || !this.plate.naturalWidth) {
      if (this.canvas2d && this.w) this.paintFallbackCourt();
      return;
    }
    const src = this.plate,
      sw = src.naturalWidth * this.cam.aspect / 2.4;
    this.canvas2d.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.canvas2d.drawImage(src, (src.naturalWidth - sw) / 2, 0, sw, src.naturalHeight, 0, 0, this.canvas.width, this.canvas.height);
    this.sky.style.height = this.project(0, 0, -16)[1] + 1 + 'px';
  }
  paintSlamFallback() {
    if (!this.canvas2d || !this.w || !this.h) return;
    const c = this.canvas2d, W = this.canvas.width, H = this.canvas.height;
    if (!W || !H) return;
    const t = this.theme, slam = this.slam, sx = W / this.w, sy = H / this.h;
    c.clearRect(0, 0, W, H);
    const hz = this.project(0, 0, -16)[1] * sy;
    const bg = c.createLinearGradient(0, hz, 0, H);
    bg.addColorStop(0, t.ground);
    bg.addColorStop(1, slam.id === 'rg' ? '#5f2a19' : slam.id === 'wim' ? '#0d2a1d' : slam.id === 'uso' ? '#051229' : '#0a2852');
    c.fillStyle = bg; c.fillRect(0, hz, W, H - hz);
    const pt = (x, z) => { const p = this.project(x, 0, z); return [p[0] * sx, p[1] * sy]; };
    const shape = pts => {
      c.beginPath(); c.moveTo(...pt(pts[0][0], pts[0][1]));
      for (let i = 1; i < pts.length; i++) c.lineTo(...pt(pts[i][0], pts[i][1]));
      c.closePath();
    };
    // doubles court fill
    shape([[-ALLEY, BASE], [ALLEY, BASE], [ALLEY, -BASE], [-ALLEY, -BASE]]);
    const cg = c.createLinearGradient(0, pt(0, -BASE)[1], 0, pt(0, BASE)[1]);
    cg.addColorStop(0, slam.id === 'rg' ? '#b45a36' : slam.id === 'wim' ? '#245e37' : slam.id === 'uso' ? '#194486' : '#2159a7');
    cg.addColorStop(.5, t.paint);
    cg.addColorStop(1, slam.id === 'rg' ? '#d07951' : slam.id === 'wim' ? '#2d7044' : slam.id === 'uso' ? '#2460ae' : '#2c6fc4');
    c.fillStyle = cg; c.fill();
    // surface character in 2D fallback
    if (slam.id === 'wim') {
      c.save();
      for (let i = -11; i < 11; i++) {
        c.globalAlpha = .075; c.fillStyle = i % 2 ? '#ffffff' : '#031a0e';
        shape([[i, BASE], [i + 1, BASE], [i + 1, -BASE], [i, -BASE]]); c.fill();
      }
      c.restore();
    } else if (slam.id === 'rg') {
      c.save(); c.strokeStyle = 'rgba(255,226,198,.18)'; c.lineWidth = Math.max(1.5, H * .0025);
      for (let k = 0; k < 9; k++) {
        const y = -12 + k * 3;
        const a = pt(-ALLEY, y), b = pt(0, y + 1.3), d = pt(ALLEY, y - .4);
        c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...b, ...d); c.stroke();
      }
      c.restore();
    } else if (slam.id === 'uso') {
      c.save(); c.strokeStyle = 'rgba(79,213,255,.55)'; c.lineWidth = Math.max(2, H * .004);
      shape([[-ALLEY - .25, BASE + .25], [ALLEY + .25, BASE + .25], [ALLEY + .25, -BASE - .25], [-ALLEY - .25, -BASE - .25]]); c.stroke(); c.restore();
    } else {
      c.save(); c.fillStyle = 'rgba(255,212,92,.8)';
      for (const s of [-1, 1]) {
        shape([[s * 7.1 - .1, BASE], [s * 7.1 + .1, BASE], [s * 7.1 + .1, -BASE], [s * 7.1 - .1, -BASE]]); c.fill();
      }
      c.restore();
    }
    // court lines
    c.strokeStyle = t.line; c.lineWidth = Math.max(2, H * .0042);
    const line = (x1, z1, x2, z2) => { const a = pt(x1, z1), b = pt(x2, z2); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); };
    line(-ALLEY, -BASE, ALLEY, -BASE); line(-ALLEY, BASE, ALLEY, BASE);
    line(-ALLEY, -BASE, -ALLEY, BASE); line(ALLEY, -BASE, ALLEY, BASE);
    line(-SIDE, -BASE, -SIDE, BASE); line(SIDE, -BASE, SIDE, BASE);
    line(-SIDE, -BOX, SIDE, -BOX); line(-SIDE, BOX, SIDE, BOX); line(0, -BOX, 0, BOX);
    for (const d of [-1, 1]) { line(-.09, BASE * d, -.09, (BASE - .16) * d); line(.09, BASE * d, .09, (BASE - .16) * d); }
    // net
    const na = pt(-6.2, 0), nb = pt(6.2, 0), nh = Math.max(8, H * .022);
    c.save(); c.strokeStyle = 'rgba(9,19,38,.86)'; c.lineWidth = nh;
    c.beginPath(); c.moveTo(...na); c.lineTo(...nb); c.stroke();
    c.strokeStyle = 'rgba(247,252,255,.9)'; c.lineWidth = Math.max(2, nh * .16);
    c.beginPath(); c.moveTo(...na); c.lineTo(...nb); c.stroke(); c.restore();
    // far wordmark
    const [tx, ty] = pt(0, -13.05);
    c.save(); c.textAlign = 'center'; c.font = '900 ' + (H * .055) + 'px Arial';
    c.fillStyle = slam.id === 'wim' ? '#f8f3df' : slam.id === 'uso' ? '#f4fbff' : '#fff0dc';
    c.globalAlpha = .92; c.fillText(slam.en, tx, ty); c.restore();
    this.sky.style.height = this.project(0, 0, -16)[1] + 1 + 'px';
  }
  paintFallbackCourt() {
    if(this.slam){this.paintSlamFallback();return;}
    const c = this.canvas2d, W = this.canvas.width, H = this.canvas.height;
    c.clearRect(0,0,W,H);
    const horizon = this.project(0, 0, -16)[1] / this.h * H;
    const g = c.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, '#1d4e89');
    g.addColorStop(1, '#0d2c5c');
    c.fillStyle = g;
    c.fillRect(0, horizon, W, H - horizon);
    const sx = W / this.w, sy = H / this.h;
    const line = (x1, z1, x2, z2) => {
      const a = this.project(x1, 0, z1), b = this.project(x2, 0, z2);
      c.beginPath();
      c.moveTo(a[0] * sx, a[1] * sy);
      c.lineTo(b[0] * sx, b[1] * sy);
      c.stroke();
    };
    c.strokeStyle = 'rgba(255,255,255,.85)';
    c.lineWidth = Math.max(2, H * .004);
    line(-5.5, -11, 5.5, -11);
    line(-5.5, 11, 5.5, 11);
    line(-5.5, -11, -5.5, 11);
    line(5.5, -11, 5.5, 11);
    line(-4.1, -6.4, 4.1, -6.4);
    line(-4.1, 6.4, 4.1, 6.4);
    line(0, -6.4, 0, 6.4);
    line(-6.2, 0, 6.2, 0);
    if(this.labView==='high'){
      line(0,-6.4,0,6.4);
      const a=this.project(-6.2,1,0),b=this.project(6.2,0,0);
      c.fillStyle='#051e3a99';c.fillRect(a[0]*sx,a[1]*sy,(b[0]-a[0])*sx,(b[1]-a[1])*sy);
      c.fillStyle='white';c.fillRect(a[0]*sx,a[1]*sy,(b[0]-a[0])*sx,3*sy);
    }
    this.sky.style.height = this.project(0, 0, -16)[1] + 1 + 'px';
  }
  drawSilhouette(c, x, y, unit, sy, side, flip) {
    const hgt = sy * 1.9, wdt = unit * 1.1;
    c.save();
    c.translate(x, y);
    c.fillStyle = 'rgba(4,22,55,.45)';
    c.beginPath();
    c.ellipse(0, 0, unit * .62, sy * .155, 0, 0, tau);
    c.fill();
    c.scale(flip, 1);
    c.fillStyle = side === 1 ? '#ff5d73' : '#39c2ff';
    c.strokeStyle = side === 1 ? '#ff5d73' : '#39c2ff';
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, -hgt * .92, hgt * .11, 0, tau);
    c.fill();
    c.lineWidth = hgt * .13;
    c.beginPath();
    c.moveTo(0, -hgt * .8);
    c.lineTo(0, -hgt * .42);
    c.stroke();
    c.lineWidth = hgt * .09;
    c.beginPath();
    c.moveTo(0, -hgt * .42);
    c.lineTo(-wdt * .34, 0);
    c.moveTo(0, -hgt * .42);
    c.lineTo(wdt * .34, 0);
    c.moveTo(0, -hgt * .72);
    c.lineTo(-wdt * .42, -hgt * .48);
    c.moveTo(0, -hgt * .72);
    c.lineTo(wdt * .5, -hgt * .58);
    c.stroke();
    c.lineWidth = Math.max(2, hgt * .025);
    c.strokeStyle = '#eaffb0';
    c.beginPath();
    c.ellipse(wdt * .72, -hgt * .66, wdt * .3, hgt * .17, -.6, 0, tau);
    c.stroke();
    c.restore();
  }
  drawActors(m) {
    const c = this.ctx;
    for (const a of (m.lab ? (m.versus ? [m.cpu, m.p] : [m.p]) : [m.cpu, m.p])) {
      if(a.dive&&a.dive.extension>.02){
        const d=a.dive,e=d.extension;
        const point=(dx,y,z=0)=>this.project(a.x+dx*d.dir,y,a.z+z);
        const hip=point(0,.8+e*(.61*d.air-.41));
        const shoulder=point(.43*e,1.21+e*(.61*d.air-.71));
        const head=point(.73*e,1.58+e*(.61*d.air-.93));
        const tip=a.contact&&a.hitAge<.12?this.project(a.contact.x,a.contact.y,a.contact.z):point(1.14+.48*e,1.13+.16*e,-.46);
        const unit=Math.abs(point(1,0)[0]-point(0,0)[0]);
        c.save();c.lineCap='round';
        const line=(a,b,w,color)=>{c.strokeStyle=color;c.lineWidth=unit*w;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()};
        line(point(-.31,0),point(.31,0),.14,'#09193455');
        for(const s of [-1,1]){
          const foot=point(s*.22-e*.78,.11+d.air*(.66+s*.16),s*.28);
          line(hip,foot,.125,'#ffcb91');line(foot,[foot[0]+unit*.09,foot[1]],.14,'#e7fffb');
        }
        line(hip,shoulder,.38,'#ff4937');line(shoulder,point(.19,.22+.61*d.air),.1,'#ffcb91');
        line(shoulder,tip,.047,'#52fff1');
        line(shoulder,[shoulder[0]*.48+tip[0]*.52,shoulder[1]*.48+tip[1]*.52],.11,'#ffcb91');
        c.strokeStyle='#70ffe0';c.beginPath();c.ellipse(...tip,unit*.24,unit*.16,0,0,tau);c.stroke();
        line(head,[head[0]+1,head[1]],.52,'#6b2b20');c.restore();continue;
      }
      const side = a.side,
        img = m.lab ? (a.side === 1 ? this.labActor || this.actors[0] : this.labOppActor || this.actors[1]) : this.actors[side === 1 ? 0 : 1],
        flip = side === 1 ? m.opt.hand : 1;
      if (img.failed || !img.complete || !img.naturalWidth) {
        const [px, py] = this.project(a.x, 0, a.z),
          [pxx] = this.project(a.x + 1, 0, a.z);
        this.drawSilhouette(c, px, py, pxx - px, (py - this.project(a.x, 2, a.z)[1]) / 1.91, side, flip);
        continue;
      }
      const [x, y] = this.project(a.x, 0, a.z),
        [xx] = this.project(a.x + 1, 0, a.z);
      const unit = xx - x,
        sy = (y - this.project(a.x, 2, a.z)[1]) / 1.91;
      const victory = m.phase === 'point' && m.winner === side && m.t > .18 && m.t < .66;
      let tile = Math.floor(m.clock * 7) % 8;
      if (victory) tile = 92 + Math.floor((m.t - .18) / .06);else if (a.hitAge < .555 || a.wind > .08 || a.serve && m.phase==='toss') {
        const hitting = a.hitAge < .555;
        const dir = (hitting ? a.swingSide || a.sideHit : a.sideHit) * side * flip;
        const serve = a.overhead || a.serve && (m.phase === 'toss' || hitting);
        const base=serve?72:a.lob?100:a.volley?140:32;
        const frame=hitting?7+Math.min(12,Math.floor(a.hitAge/.043)):
          a.drive>0?3+Math.min(4,Math.round(a.drive*4)):serve?Math.round(a.wind*3):clamp(Math.ceil(a.wind*4)-1,0,3);
        tile=base+(!serve&&dir<0?20:0)+frame;
      } else if (Math.hypot(a.dx, a.dz) > .45) tile = 8 + (a.dx * flip > 0 ? 12 : 0) + Math.floor(a.step * 6 / pi) % 12;
      const tw=img.naturalWidth/12, th=img.naturalHeight/15;
      const ax = tile % 12 * tw, ay = Math.floor(tile / 12) * th;
      c.save();
      c.translate(x, y);
      c.fillStyle = '#04163760';
      c.beginPath();
      c.ellipse(0, 0, unit * .62, sy * .155, 0, 0, tau);
      c.fill();
      c.save();
      c.transform(flip * .67, -.035, .55, -.32, 0, 0);
      c.globalAlpha = .18;
      c.drawImage(img, ax, ay, tw, th, -unit * 1.86, -sy * 2.84, unit * 3.72, sy * 3.10);
      c.restore();
      const elevation=.81*(a.air||0);
      c.translate(0,-sy*elevation);
      if(a.slide){
        c.rotate(.34*a.slideDir*a.slide);
        c.scale(1+.13*a.slide,1-.17*a.slide);
      }
      // Align the baked string bed with the projected contact. The sprite
      // camera is orthographic while this court is perspective.
      if(a.contact && a.hitAge<.19){
        const [cx,cy]=this.project(a.contact.x,a.contact.y,a.contact.z);
        const high=a.serve||a.overhead;
        const headX=high?.55*side*flip:(a.volley&&!a.lob?1.06:1.15)*a.swingSide;
        const headY=high?2.33+elevation:1.04;
        const depth=high?.44:a.volley&&!a.lob?.60:.47;
        const tilt=side===1?.35:.16;
        const fade=1-a.hitAge/.19;
        const offset=(headY+side*depth*tilt)/Math.hypot(1,tilt);
        c.translate(clamp(cx-x-unit*headX,-unit*.35,unit*.35)*fade,
                    clamp(cy-y+sy*offset,-sy*.32,sy*.32)*fade);
      }
      c.scale(flip, 1);
      const hero=side===1&&this.avatar;
      if(hero?.id)c.filter='hue-rotate('+hero.hue+'deg)';
      c.drawImage(img, ax, ay, tw, th, -unit * 1.86, -sy * 2.84, unit * 3.72, sy * 3.10);
      if(hero?.id){
        c.filter='none';
        c.scale(unit,sy);
        c.translate(0,-1.77+.13*a.wind);
        for(const d of [-1,1]){
          c.fillStyle=hero.hair;c.beginPath();
          if(hero.id===3){c.moveTo(d*.12,0);c.lineTo(d*.31,-.32);c.lineTo(d*.38,.04)}
          else c.ellipse(d*.21,-.08,.115,hero.id===1?.26:.125,d*.25,0,tau);
          c.fill();
        }
      }
      c.restore();
    }
  }
  project(x, y, z) {
    if(globalThis.RALLY_TOUCH){
      // Inverse of the fixed court camera used when rendering the plate.
      const c=cos(.207),s=sin(.207),dy=y-4.41,dz=21.24-z;
      const k=.5/((dz*c-dy*s)*Math.tan(Math.PI/10));
      return [this.w*(.5+x*k/this.cam.aspect),this.h*(.5-(dy*c+dz*s)*k)];
    }
    if (!globalThis.RALLY_TOUCH) {
      const p = V(x,y,z).project(this.cam);
      return [(1+p.x)*this.w*.5,(1-p.y)*this.h*.5];
    }
  }
  event(k, v, m) {
    if (k === 'setup') {
      this.clear();
      return;
    }
    if (k === 'hit') {
      this.trail = [];
      this.kick = v.side === 1 ? v.q * (v.sweet ? .106 : .062) : 0;
      this.pulses.push({
        age: 0,
        position: v.position,
        hit: true,
        sweet: v.sweet,
        strength: v.side===1 ? v.q : .45
      });
      const col = v.side < 0 ? '#94e8ff' : v.q > .73 ? '#e4ff3f' : '#fff';
      this.burst(v.position, col, v.side === 1 ? Math.round(6 + 21 * v.q) : 7);
    } else if (k === 'bounce') {
      this.pulses.push({
        age: 0,
        position: {
          x: v.x,
          y: .02,
          z: v.z
        },
        good: v.good
      });
    } else if (k === 'point' && v.winner === 1 && m.ball) this.burst(m.ball, this.theme.spark, 34);
  }
  burst(position, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * tau,
        v = .13 + Math.random() * .38;
      this.flares.push({
        position,
        age: 0,
        color,
        dx: v * cos(a),
        dy: v * sin(a),
        life: .17 + Math.random() * .36
      });
    }
  }
  setLabView(view){
    this.labView=view;
    this.trail=[];
    if(this.lite)this.resize();
  }
  labCamera(zoom=0){
    const ratio=this.w/this.h,back=Math.max(0,1.56/ratio-1)*9;
    const cam=this.cam;
    cam.aspect=ratio;
    cam.position.set(0,10.8+back*.42,25.65+back-zoom);
    cam.rotation.x=-.463;
    cam.fov=34.5+Math.max(0,1.22-ratio)*17;
    cam.updateProjectionMatrix();cam.updateMatrixWorld();
  }
  render(m, dt, settings) {
    const {
      w,
      h,
      cam,
      ctx: c
    } = this;
    c.clearRect(0, 0, w, h);
    if (globalThis.RALLY_TOUCH || this.lite) {
      c.save();
      try {this.drawActors(m)}
      catch(error){
        c.restore();
        this.fx.width=this.fx.width;
        const d=this.fx.width/w;
        c.setTransform(d,0,0,d,0,0);
        for(const img of this.actors)img.failed=true;
        this.drawActors(m);
        console.warn('Player image unavailable',error);
      }
      c.restore();
    }else {
      const ratio = w / h;
      const zoom = settings.still ? 0 : this.kick;
      this.kick *= Math.exp(-dt * 14);
      const dist = ratio < 1.72 ? (1.72 / ratio - 1) * 8 : 0;
      const enter = settings.still ? 0 : pow(1 - clamp(m.clock / 1.45, 0, 1), 3);
      cam.position.set(0, 4.41 + dist * .36 + enter * .75, 21.24 + dist + enter * 2.6 - zoom);
      cam.rotation.x = -.207 - enter * .046;
      cam.fov = 36 + Math.max(0, 1.25 - ratio) * 18;
      if((m.lab||m.opt.enhanced) && this.labView==='high')this.labCamera(zoom);
      else if(m.lab && settings.high!==false){
        const back=Math.max(0,1.62/ratio-1)*8;
        cam.position.set(0,7.15+back*.32,23.65+back-zoom);
        cam.rotation.x=-.357;
        cam.fov=34.8+Math.max(0,1.22-ratio)*17;
      }
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const base = this.project(0, 0, -16)[1];
      this.sky.style.height = base + 1 + 'px';
      this.p.pose(m.p, m, m.opt.hand);
      this.cpu.root.visible=this.feet[1].visible=!m.lab||!!m.versus;
      if(!m.lab||m.versus)this.cpu.pose(m.cpu, m, 1);
      this.feet[0].position.set(m.p.x, .008, m.p.z);
      this.feet[1].position.set(m.cpu.x, .008, m.cpu.z);
      this.surround.pulse(this.index, m.phase === 'point' && m.winner === 1 ? Math.max(0, sin(m.t * 5)) : 0);
      this.renderer.render(this.scene, cam);
      if (!this.blankChecked) {
        this.blankFrames = (this.blankFrames || 0) + 1;
        if (this.blankFrames >= 30) {
          this.blankChecked = true;
          try {
            const gl = this.renderer.getContext();
            const px = new Uint8Array(4);
            let seen = 0;
            for (let i = 1; i <= 4; i++) {
              gl.readPixels(Math.floor(gl.drawingBufferWidth * i / 5), Math.floor(gl.drawingBufferHeight * .25), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
              if (px[3] > 8) seen++;
            }
            if (!seen && window.__rallyGraphicsBlank) window.__rallyGraphicsBlank();
          } catch (_) {}
        }
      }
    }
    const scale = h / 780,
      base = this.project(0, 0, -16)[1];
    const celebration = m.phase === 'point' && m.winner === 1;
    if (!settings.still) {
      const t = m.clock;
      for (const a of this.motes) {
        let x = (a.x + .028 * sin(t + a.a) + .055 * t * a.speed) % 1,
          y = (a.y + t * a.speed) % 1;
        if (!celebration && x > .165 && x < .835 && y > .26) continue;
        c.save();
        c.translate(x * w, y * h);
        c.rotate(a.a + t * 2);
        c.globalAlpha = (.3 + .23 * sin(a.a + t * 2)) * (celebration ? 1 : .76);
        c.fillStyle = this.theme.spark;
        c.beginPath();
        c.ellipse(0, 0, a.r * scale * (this.index === 2 ? 2.2 : 1), a.r * scale * .65, 0, 0, tau);
        c.fill();
        c.restore();
      }
      if (celebration) {
        const f = m.t / 1.72;
        const g = c.createLinearGradient(0, 0, 0, base);
        const rgb=parseInt(this.theme.spark.slice(1),16);
        const tint='rgba('+(rgb>>16)+','+((rgb>>8)&255)+','+(rgb&255)+',';
        g.addColorStop(0,tint+'.416)');
        g.addColorStop(1,tint+'0)');
        c.globalAlpha = Math.max(0, sin(pi * f));
        c.fillStyle = g;
        c.fillRect(0, 0, w, base);
        c.globalAlpha = 1;
      }
    }
    if (m.target != null && !['point', 'end'].includes(m.phase)) {
      const x = m.target * ZONE.x;
      this.mark(x, ZONE.z, ZONE.rx, ZONE.rz, '#deff4c', .42);
    }
    if(m.p.slide&&!settings.still){
      const p=m.p,dir=p.slideDir;
      c.save();c.lineCap='round';
      for(const z of [-.2,.22]){
        const from=this.project(p.x-dir*(.65+1.2*p.slide),.02,p.z+z);
        const to=this.project(p.x-dir*.48,.02,p.z+z);
        c.strokeStyle='rgba(225,248,255,'+(.48*p.slide)+')';
        c.lineWidth=4*scale;c.beginPath();c.moveTo(...from);c.lineTo(...to);c.stroke();
      }
      c.restore();
    }
    if (settings.guide && m.incoming && m.f && m.t < m.f.time) {
      this.mark(m.f.x, m.f.z, .28 + .34 * (1 - m.t / m.f.time), .42, '#fbff91', .22);
    }
    if(!globalThis.RALLY_TOUCH&&(m.lab||m.opt.enhanced)&&!this.lite&&!settings.still&&m.p.contact&&m.p.hitAge<.36){
      // Use the string-bed centre of the rendered racket, not a fixed arc.
      const tip=this.p.racket.localToWorld(V(0,.604,0));
      const [x,y]=this.project(tip.x,tip.y,tip.z);
      const path=this.sweep||(this.sweep=[]);
      if(!path.length||path[path.length-1].t!==m.clock)path.push({x,y,t:m.clock});
      while(path.length&&m.clock-path[0].t>.095)path.shift();
      c.save();c.lineCap='round';
      for(let i=1;i<path.length;i++){
        const t=i/path.length;
        c.globalAlpha=t*.54*(1-m.p.hitAge/.36);
        c.strokeStyle=m.p.force>.73?'#fff599':'#9cfaff';
        c.lineWidth=(4+9*(m.p.force||0))*scale*t;
        c.beginPath();c.moveTo(path[i-1].x,path[i-1].y);c.lineTo(path[i].x,path[i].y);c.stroke();
      }
      c.restore();
    }else this.sweep=null;
    if (m.ball && !['point', 'end', 'fault'].includes(m.phase)) this.drawBall(m, dt, settings);
    if (settings.still) {
      this.cancelTransition();
      this.pulses.length=0;
      this.flares.length=0;
    }else this.paintTransition(dt);
    if (!settings.still) {
      this.pulses = this.pulses.filter(p => (p.age += dt) < .36);
      for (const p of this.pulses) {
        const {
            x,
            y,
            z
          } = p.position,
          a = p.age / .36;
        c.globalAlpha = 1 - a;
        const [u, v] = this.project(x, y, z);
        const radius = (p.hit ? (6 + 39 * a) * (.58 + .82*p.strength) : 5 + 47 * a) * scale * 18 / (cam.position.z - z);
        if (p.sweet && a < .55) {
          const burst = Math.sqrt(a/.55);
          ring(c,u,v,radius*1.32,radius*1.32,'#fff',scale*4*(1-burst));
          c.save();
          c.translate(u,v);
          c.lineWidth=2*scale;
          c.strokeStyle='#edff85';
          c.beginPath();
          for(let j=0;j<8;j++){
            c.rotate(Math.PI/4);
            c.moveTo(radius*1.5,0);
            c.lineTo(radius*(1.5+(j%2?.6:1.15)*(1-burst)),0);
          }
          c.stroke();
          c.restore();
        }
        ring(c, u, v, radius, radius * (p.hit ? 1 : .36), p.hit ? (p.strength>.8?'#e4ff3f':'#ffffdb') : p.good ? '#c8ff64' : '#ff7861', 2.1 * scale);
      }
      this.flares = this.flares.filter(p => (p.age += dt) < p.life);
      for (const p of this.flares) {
        const {
            x,
            y,
            z
          } = p.position,
          [u, v] = this.project(x, y, z);
        const f = p.age / p.life;
        const size = h * p.age * 13 / (cam.position.z - z);
        c.globalAlpha = 1 - f;
        c.strokeStyle = p.color;
        c.lineWidth = 2.6 * scale;
        c.beginPath();
        c.moveTo(u + p.dx * size, v + p.dy * size + f * f * 18);
        c.lineTo(u + p.dx * size * .76, v + p.dy * size * .76 + f * f * 18);
        c.stroke();
      }
      c.globalAlpha = 1;
    }
  }
  mark(x, z, width, depth, color, alpha) {
    const [a, b] = this.project(x, 0, z),
      c = this.ctx;
    const w = this.project(x + width, 0, z)[0] - a,
      h = this.project(x, 0, z + depth)[1] - b;
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(a, b, w, h, 0, 0, tau);
    c.fill();
    c.globalAlpha = 1;
    ring(c, a, b, w, h, color, 1.6);
    ring(c, a, b, w * .48, h * .48, '#ffffff90', 1);
  }
  drawBall(m, dt, settings) {
    const {
        x,
        y,
        z
      } = m.ball,
      [u, v] = this.project(x, y, z),
      [a, b] = this.project(x, .02, z);
    const c = this.ctx,
      scale = this.h / 780;
    const enhanced=m.lab||m.opt.enhanced;
    const r = clamp(this.project(x + (enhanced?.155:.105), y, z)[0] - u, (enhanced?8.6:6) * scale, (enhanced?17:15)*scale);
    const palette=enhanced?[
      ['#efff38','#ff6b26','#00d5e5'],['#5effce','#167cff','#ffec31'],
      ['#ff5484','#ffd527','#703dff'],['#40e7ff','#a442ff','#eaff37']
    ][((m.count||1)+3)%4]:null;
    c.fillStyle = 'rgba(3,9,33,' + clamp(.55 - y * .09, .24, .5) + ')';
    c.beginPath();
    c.ellipse(a, b, r * 1.13, r * .41, 0, 0, tau);
    c.fill();
    const bounceAge=enhanced&&m.f?m.t-m.f.time:1;
    if(enhanced&&!settings.still&&bounceAge>=0&&bounceAge<.26){
      const [bx,by]=this.project(m.f.x,.025,m.f.z),p=bounceAge/.26;
      const size=r*(1+Math.sqrt(p)*3.9);
      ring(c,bx,by,size,size*.5,'rgba(255,248,147,'+(1-p)+')',scale*(3-2*p));
    }
    const life=enhanced?(m.incoming?.105:.155):.107;
    this.trail = this.trail.filter(p => m.clock - p.t < life);
    if(enhanced&&!settings.still){
      const hot=!m.incoming&&m.p.force>.73;
      const color=m.incoming?palette[0]:hot?'#ffad39':'#47eaff';
      c.save();c.lineCap='round';c.lineJoin='round';
      const pts=this.trail.concat({x:u,y:v,t:m.clock});
      for(let pass=0;pass<2;pass++){
        for(let i=1;i<pts.length;i++){
          const p=pts[i-1],q=pts[i],f=1-(m.clock-p.t)/life;
          c.strokeStyle=pass?'#ffffde':color;
          c.globalAlpha=f*(pass?.92:.66);
          c.lineWidth=Math.max(.5,r*f*(pass?.47:hot?2.2:1.5));
          c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();
        }
      }
      c.restore();
    }else if (!settings.still) {
      for (const p of this.trail) {
        const f = clamp(1 - (m.clock - p.t) / .107, 0, 1);
        c.lineWidth = r * 1.25 * f;
        c.strokeStyle = 'rgba(239,255,94,' + .16 * f + ')';
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(u, v);
        c.stroke();
      }
    }
    if (dt > 0 && (!this.trail.length||this.trail[this.trail.length-1].t!==m.clock)) this.trail.push({
      t: m.clock,
      x: u,
      y: v
    });
    c.save();
    c.translate(u, v);
    if(enhanced&&!settings.still&&bounceAge>=0&&bounceAge<.145){
      const stretch=1-.31*Math.exp(-bounceAge*48)+.21*Math.sin(Math.PI*bounceAge/.145);
      c.scale(1/stretch,stretch);
    }
    c.shadowColor = palette?palette[0]:'#ebff55';
    c.shadowBlur = r * 1.36;
    const g = c.createRadialGradient(-r * .34, -r * .4, 0, 0, 0, r);
    g.addColorStop(0, '#ffffbf');
    g.addColorStop(.5, '#f2ff15');
    g.addColorStop(1, '#bad60a');
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    c.fill();
    c.shadowBlur = 0;
    if(palette){
      c.save();
      c.clip();
      c.rotate(settings.still?0:m.clock*(m.incoming?7:10));
      c.fillStyle=palette[0];c.fillRect(-r,-r,2*r,2*r);
      for(let i=1;i<=2;i++){
        c.rotate(Math.PI);
        c.beginPath();c.moveTo(-r,-r);c.lineTo(r,-r);c.lineTo(r,-.53*r);
        c.bezierCurveTo(.57*r,.17*r,-.49*r,.14*r,-r,-.54*r);
        c.closePath();c.fillStyle=palette[i];c.fill();
        c.strokeStyle='#fff';c.lineWidth=.115*r;c.stroke();
      }
      c.restore();
      const shade=c.createRadialGradient(-.32*r,-.45*r,0,0,0,r);
      shade.addColorStop(0,'#ffffffaf');shade.addColorStop(.48,'#ffffff00');
      shade.addColorStop(1,'#0d104665');
      c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=shade;c.fill();
      c.strokeStyle='#fffef1';c.lineWidth=Math.max(1,r*.11);c.stroke();
    }else{
    c.lineWidth = 1;
    c.strokeStyle = '#47420a94';
    c.stroke();
    c.rotate(m.clock * 8);
    c.strokeStyle = '#ffffed';
    c.lineWidth = r * .124;
    c.beginPath();
    c.moveTo(-.87 * r, .4 * r);
    c.bezierCurveTo(.2 * r, 1.1 * r, -.2 * r, -1.1 * r, .87 * r, -.4 * r);
    c.stroke();
    }
    c.restore();
    if (settings.guide && m.left < .69 && !m.missed && !(m.phase === 'toss' && m.server === -1)) {
      const delta=m.left-(m.sweetSpot || .065);
      const f = clamp(Math.abs(delta) / .64, 0, 1);
      const sweet=m.timing && Math.abs(delta)<((m.lab||m.opt.enhanced)?.059:.058);
      const radius=r+(8+f*36)*scale;
      ring(c,u,v,radius,radius,m.timing ? sweet ? '#fff' : delta<0 ? '#ff9866' : '#e6ff36' : '#ffffffbd',(sweet?4.5:3)*scale);
    }
  }
}
