/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import * as T from '../vendor/three.module.min.js';
import { clamp, tossHand } from './match.mjs';
const V = (...a) => new T.Vector3(...a),
  tau = Math.PI * 2,
  up = V(0, 1, 0);
const {
  sin,
  cos,
  abs,
  PI
} = Math;
const fabric = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 17,
  specular: 0x15151a,
  side: T.DoubleSide
});
const gloss = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 40,
  specular: 0x34313b,
  side: T.DoubleSide
});
// Build one draw call per articulated piece. Profiles are [height, radius X, radius Z, offset Z, offset X].
function part(parent, material = fabric) {
  const positions = [],
    normals = [],
    colors = [],
    indices = [];
  const form = (geo, color, pos = V(), rotation = [0, 0, 0], scale = [1, 1, 1]) => {
    const tint = new T.Color(color);
    geo.scale(...scale);
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rotation)));
    geo.translate(pos.x, pos.y, pos.z);
    const offset = positions.length / 3;
    const {
      position,
      normal
    } = geo.attributes;
    positions.push(...position.array);
    normals.push(...normal.array);
    for (let i = 0; i < position.count; i++) colors.push(tint.r, tint.g, tint.b);
    for (const idx of geo.index.array) indices.push(idx + offset);
    geo.dispose();
  };
  const oval = (c, x, y, z, w, h, d, rot = [0, 0, 0], n = 16) => form(new T.SphereGeometry(1, n, Math.max(7, n * .67 | 0)), c, V(x, y, z), rot, [w, h, d]);
  const profile = (c, rows, n = 28, pleat = 0) => {
    const verts = [],
      idx = [];
    rows.forEach(([y, w, d = w, z = 0, x = 0], i) => {
      for (let j = 0; j < n; j++) {
        const t = tau * j / n,
          f = 1 + pleat * cos(t * 16) * (1 - i / rows.length);
        verts.push(x + w * sin(t) * f, y + pleat * .035 * cos(t * 16), z + d * cos(t) * f);
        if (i) {
          const a = (i - 1) * n + j,
            b = (i - 1) * n + (j + 1) % n;
          idx.push(a, b, a + n, b, b + n, a + n);
        }
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    form(g, c);
  };
  const tube = (c, pts, r = .01, n = 6, closed = false) => form(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p)), closed), Math.max(8, pts.length * 3), r, n, closed), c);
  function finish() {
    const g = new T.BufferGeometry();
    for (const [name, arr] of [['position', positions], ['normal', normals], ['color', colors]]) g.setAttribute(name, new T.Float32BufferAttribute(arr, 3));
    g.setIndex(indices);
    const mesh = new T.Mesh(g, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  return {
    oval,
    form,
    profile,
    tube,
    finish
  };
}
const cream = 0xfffcf7,
  skin = 0xffb17c,
  coral = 0xff493f,
  navy = 0x14224a,
  mint = 0x05d1c5;
const DEFAULT_LOOK = {
  skin: 0xffb17c, hair: 0x542419, hairLight: 0x783824,
  top: 0xff493f, topDark: 0xd6292a, topLight: 0xff6051,
  skirt: 0xfffcf7, skirtUnder: 0xff9193, accent: 0x05d1c5, frame: 0x14224a
};
function makeHead(parent, girl, look = DEFAULT_LOOK) {
  const {
    oval,
    tube,
    finish
  } = part(parent, gloss);
  const skin = look.skin || 0xffb17c;
  const styled = girl || look.custom;
  const accent = styled ? (look.accent || mint) : 0xffae27;
  const hair = styled ? (look.hair || 0x542419) : 0x222137,
    light = styled ? (look.hairLight || 0x783824) : 0x373453;
  oval(skin, 0, -.018, -.045, .322, .323, .306, [], 32);
  oval(hair, 0, .066, .036, .359, .346, .338, [], 32);
  for (const d of [-1, 1]) {
    oval(skin, .306 * d, -.046, -.026, .06, .081, .052);
    oval(0xe77a61, .322 * d, -.044, -.067, .028, .043, .017);
    if (girl) oval(accent, .327 * d, -.104, -.056, .019, .019, .018);
    const a = [0, -d * .32, 0];
    oval(cream, .124 * d, -.033, -.322, .081, .096, .023, a);
    oval(0x422037, .119 * d, -.034, -.337, .056, .077, .024, a);
    oval(0x171629, .118 * d, -.023, -.354, .043, .063, .017, a);
    oval(cream, .119 * d - .016, -.001, -.371, .018, .022, .011);
    oval(0xff907e, .196 * d, -.131, -.268, .054, .021, .01, [0, -d * .63, 0]);
    tube(hair, [[d * .05, .077, -.331], [d * .129, .113, -.31], [d * .195, .103, -.274]], .013);
    tube(hair, [[d * .049, -.008, -.339], [d * .119, .058, -.336], [d * .211, .018, -.293]], .01);
    oval(hair, d * .279, .115, -.121, .07, .17, .109, [.12, 0, d * .25]);
  }
  oval(skin, 0, -.108, -.342, .035, .028, .026);
  tube(0x90322b, [[-.072, -.175, -.294], [0, -.198, -.291], [.072, -.175, -.294]], .009);
  if (girl) {
    oval(light, -.108, .232, -.206, .244, .113, .145, [0, 0, .42], 24);
    oval(hair, .181, .223, -.174, .177, .103, .132, [0, 0, -.57], 22);
    for (let i = -4; i <= 4; i++) {
      const a = i * .316;
      tube(i % 2 ? new T.Color(hair).multiplyScalar(.82).getHex() : new T.Color(hair).multiplyScalar(1.12).getHex(), [[sin(a) * .285, -.109, .04 + cos(a) * .28], [sin(a) * .35, .068, .038 + cos(a) * .331], [sin(a) * .275, .241, .05 + cos(a) * .28], [sin(a) * .085, .346, .21]], .011);
    }
    oval(accent, 0, .354, .226, .14, .105, .125);
  } else {
    for (let i = -3; i <= 3; i++) oval(i % 2 ? light : hair, i * .079, .309 - abs(i) * .022, -.05, .108, .2 - abs(i) * .012, .2, [.12, 0, -.46], 14);
    oval(cream, 0, .173, 0, .373, .079, .375);
    oval(look.custom ? accent : 0x336bff, 0, .177, 0, .376, .036, .378);
  }
  return finish();
}
function tail(parent, look = DEFAULT_LOOK) {
  const {
    profile,
    tube,
    finish
  } = part(parent, gloss);
  const hair = look.hair || 0x602918;
  const hairLight = look.hairLight || 0x763324;
  const hairDark = new T.Color(hair).multiplyScalar(.80).getHex();
  profile(hair, [[-.59, .001, .001, .49, .158], [-.55, .068, .065, .395, .086], [-.452, .125, .106, .34, .014], [-.30, .17, .155, .302, -.034], [-.17, .195, .18, .269, -.035], [-.04, .18, .193, .218, -.024], [.082, .146, .17, .159], [.133, .106, .099, .122], [.14, 0, 0, .118]]);
  for (let i = -3; i <= 3; i++) {
    const a = i * .36;
    tube(i % 2 ? hairLight : hairDark, [[.064 * sin(a), .11, .14 + .068 * cos(a)], [.18 * sin(a) - .032, -.06, .22 + .19 * cos(a)], [.165 * sin(a) - .039, -.28, .299 + .153 * cos(a)], [.116 * sin(a) + .018, -.457, .34 + .101 * cos(a)], [.145, -.574, .49]], .014);
  }
  const mesh = finish();
  mesh.position.set(0, .393, .238);
  return mesh;
}
function body(parent, girl, look = DEFAULT_LOOK) {
  const {
    oval,
    tube,
    profile,
    finish
  } = part(parent);
  const skin = look.skin || 0xffb17c;
  const styled = girl || look.custom;
  const top = styled ? (look.top || coral) : 0x2446c4;
  const topDark = styled ? (look.topDark || 0xd6292a) : navy;
  const topLight = styled ? (look.topLight || 0xff6051) : 0xff6051;
  profile(top, [[.008, .148, .129], [.047, .217, .179], [.163, .187, .152], [.312, .23, .16], [.398, .247, .157], [.456, .17, .113], [.458, 0]]);
  profile(topDark, [[-.006, .186, .15], [.022, .211, .169], [.07, .217, .181]]);
  oval(skin, 0, .501, 0, .095, .131, .104);
  if (girl) {
    oval(topDark, 0, .353, .128, .222, .161, .106, [-.27, 0, 0]);
    oval(topLight, 0, .437, .07, .263, .09, .201);
    tube(topLight, [[-.19, .429, .156], [0, .454, .266], [.19, .429, .156]], .017);
    for (const s of [-1, 1]) tube(cream, [[.045 * s, .425, -.119], [.067 * s, .266, -.161], [.086 * s, .22, -.162]], .008);
  } else {
    for (const s of [-1, 1]) tube(cream, [[.044 * s, .3, -.161], [.182 * s, .399, -.109], [.222 * s, .405, -.017]], .025);
  }
  return finish();
}
function makeRacket(parent, girl, look = DEFAULT_LOOK) {
  const {
    tube,
    oval,
    finish
  } = part(parent, gloss);
  const accent = (girl || look.custom) ? (look.accent || mint) : 0xffae27;
  const frame = (girl || look.custom) ? (look.frame || navy) : navy;
  tube(frame, [[0, -.17, 0], [0, .05, 0], [0, .218, 0]], .035);
  tube(cream, [[0, -.146, 0], [0, 0, 0], [0, .143, 0]], .038);
  for (let i = 0; i < 7; i++) tube(0xced1e0, [[-.03, -.129 + i * .04, -.024], [0, -.119 + i * .04, -.038], [.03, -.109 + i * .04, -.024]], .003);
  oval(accent, 0, -.157, 0, .047, .02, .047);
  for (const d of [-1, 1]) tube(frame, [[0, .166, 0], [.059 * d, .302, 0], [.185 * d, .455, 0]], .023);
  const edge = (a, z = 0) => [.218 * Math.sin(a), .604 + .279 * Math.cos(a), z];
  tube(frame, Array.from({
    length: 32
  }, (_, i) => edge(tau * i / 32)), .024, 8, true);
  tube(accent, Array.from({
    length: 25
  }, (_, i) => edge(-2.1 + 4.2 * i / 24)), .026, 8);
  for (let k = -6; k <= 6; k++) {
    const u = k / 7,
      h = Math.sqrt(1 - u * u);
    const x = u * .218,
      y = .604 + .279 * u;
    tube(0xdff8ff, [[x, .604 - .279 * h, 0], [x, .604 + .279 * h, 0]], .0029, 3);
    tube(0xdff8ff, [[-.218 * h, y, 0], [.218 * h, y, 0]], .0029, 3);
  }
  return finish();
}
function limb(parent, type, girl, look = DEFAULT_LOOK) {
  const {
    oval,
    profile,
    finish
  } = part(parent);
  const skin = look.skin || 0xffb17c;
  const styled = girl || look.custom;
  const top = styled ? (look.top || coral) : 0x2446c4;
  const topDark = styled ? (look.topDark || 0xe83334) : 0xe83334;
  const topLight = styled ? (look.topLight || 0xff6953) : 0xff6953;
  const accent = styled ? (look.accent || mint) : mint;
  if (type === 'sleeve') {
    oval(top, 0, .39, 0, .108, .602, .105);
    profile(girl ? topDark : cream, [[.74, .092], [.82, .099], [.95, .089], [1, .078]]);
    if (girl) profile(topLight, [[.74, .094], [.791, .099]]);
  } else if (type === 'arm') {
    oval(skin, 0, .43, 0, .074, .69, .074);
    profile(girl ? accent : cream, [[.636, .064], [.685, .077], [.878, .074], [.89, .06]]);
  } else if (type === 'leg') {
    oval(skin, 0, .416, 0, .109, .78, .114);
    if (!girl) profile(navy, [[-.21, .112], [0, .132], [.75, .135], [.78, .111]]);
  } else {
    oval(skin, 0, .414, 0, .083, .702, .086);
    profile(cream, [[.401, .081], [.433, .094], [.575, .086], [1, .074]]);
    profile(girl ? accent : navy, [[.484, .094], [.55, .091]]);
  }
  return finish();
}
function shoe(parent, girl, look = DEFAULT_LOOK) {
  const {
    oval,
    tube,
    finish
  } = part(parent);
  const c = (girl || look.custom) ? (look.accent || 0x0db7be) : 0x2358dc;
  oval(0x23305a, 0, -.085, -.066, .119, .043, .214);
  oval(cream, 0, -.061, -.064, .124, .069, .22);
  oval(c, 0, -.014, -.059, .12, .102, .202);
  oval(cream, 0, -.018, -.187, .109, .066, .09);
  for (let i = 0; i < 3; i++) tube(cream, [[-.073, .041, -.07 - i * .037], [0, .081 - i * .012, -.07 - i * .037], [.073, .041, -.07 - i * .037]], .01);
  oval(cream, 0, .006, .118, .062, .026, .023);
  return finish();
}
function between(mesh, a, b) {
  const v = b.clone().sub(a);
  mesh.scale.y = v.length();
  mesh.position.copy(a);
  mesh.quaternion.setFromUnitVectors(up, v.normalize());
}
function joint(a, b, pole, length) {
  const ab = b.clone().sub(a),
    h = Math.sqrt(Math.max(.0003, length * length - ab.lengthSq() * .25));
  ab.normalize();
  pole.addScaledVector(ab, -pole.dot(ab)).normalize();
  return a.clone().lerp(b, .5).addScaledVector(pole, h);
}
export class Player {
  constructor(scene, girl, look = DEFAULT_LOOK) {
    this.root = new T.Group();
    scene.add(this.root);
    this.girl = girl;
    this.look = look || DEFAULT_LOOK;
    const skin = this.look.skin || 0xffb17c;
    this.torso = body(this.root, girl, this.look);
    this.head = makeHead(this.root, girl, this.look);
    if (girl) this.hair = tail(this.head, this.look);
    const p = part(this.root);
    if (girl) {
      p.profile(this.look.skirt || cream, [[-.198, .321, .258], [-.182, .319, .252], [-.036, .249, .192], [.044, .181, .141]], 96, .059);
      p.profile(this.look.skirtUnder || 0xff9193, [[-.18, .32, .255], [-.171, .317, .254]], 96, .056);
    } else p.oval(navy, 0, -.049, 0, .24, .143, .172);
    this.pelvis = p.finish();
    this.limbs = [-1, 1].map(s => {
      const h = part(this.root);
      h.oval(skin, 0, 0, 0, .077, .093, .082);
      h.oval(skin, -s * .052, .02, -.046, .043, .059, .04);
      return {
        s,
        hand: h.finish(),
        arm: limb(this.root, 'arm', girl, this.look),
        sleeve: limb(this.root, 'sleeve', girl, this.look),
        thigh: limb(this.root, 'leg', girl, this.look),
        calf: limb(this.root, 'calf', girl, this.look),
        shoe: shoe(this.root, girl, this.look)
      };
    });
    this.racket = makeRacket(this.root, girl, this.look);
  }
  outfit(hero){
    if(!hero||this.hero===hero.id)return;
    this.hero=hero.id;
    if(this.ears){
      this.head.remove(this.ears);
      this.ears.geometry.dispose();
      this.ears=null;
    }
    const palette=new Map();
    if(hero.id){
      for(const key of [0x542419,0x783824,0x652c1c,0x743921,0x602918,0x763324,0x512316])
        palette.set(key,new T.Color(hero.hair).multiplyScalar(key===0x542419?.83:1));
      for(const key of [coral,0xd6292a,0xe83334,0xff6953,0xff9193,0xe52b32,0xff6051,0xff8172])palette.set(key,new T.Color(hero.top));
      palette.set(mint,new T.Color(0xffedaa));
    }
    const color=new T.Color();
    this.root.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const attr=mesh.geometry.attributes.color;
      if(!attr)return;
      const base=mesh.userData.original||(mesh.userData.original=attr.array.slice());
      attr.array.set(base);
      if(hero.id)for(let i=0;i<attr.count;i++){
        const tint=palette.get(color.fromArray(base,i*3).getHex());
        if(tint)attr.setXYZ(i,tint.r,tint.g,tint.b);
      }
      attr.needsUpdate=true;
    });
    this.hair.visible=!hero.id;
    this.head.scale.setScalar(hero.id?1.09:1);
    if(!hero.id)return;
    const hat=part(this.head);
    for(const d of [-1,1]){
      const x=d*.282;
      if(hero.id===1){
        hat.oval(cream,x,.46,.04,.093,.249,.083,[0,0,-d*.24]);
        hat.oval(hero.hair,x,.47,.097,.055,.171,.036,[0,0,-d*.24]);
      }else if(hero.id===3){
        hat.form(new T.ConeGeometry(.17,.42,5),hero.hair,V(x,.425,.15),[0,0,-d*.27]);
        hat.oval(0xffbbd8,x,.4,.269,.056,.095,.028);
      }else{
        hat.oval(hero.hair,x,.365,.14,.18,.19,.165);
        hat.oval(hero.id===2?0xffc7cb:cream,x,.38,.288,.103,.113,.045);
      }
      hat.oval(hero.top,d*.072,.18,.372,.093,.058,.045,[0,0,d*.45]);
    }
    hat.oval(0xffea92,0,.18,.409,.047,.047,.042);
    this.ears=hat.finish();
  }
  pose(a, match, hand) {
    const side = a.side,
      mirror = this.girl ? hand : 1;
    this.root.scale.x = mirror;
    this.root.rotation.y = this.girl ? 0 : PI;
    this.root.position.set(a.x, 0, a.z);
    const time = match.clock,
      run = clamp(Math.hypot(a.dx, a.dz) * .29, 0, 1);
    const victory = match.phase === 'point' && match.winner === side;
    const jump = victory ? Math.max(0, sin((match.t - .18) * 7.3)) * clamp((1 - match.t) * 3, 0, 1) : 0;
    const swing = a.hitAge < .56,
      age = a.hitAge;
    const ease=n=>{n=clamp(n,0,1);return n*n*(3-2*n)};
    const hit = (swing ? a.swingSide || a.sideHit : a.sideHit) * side * mirror;
    const serve = a.overhead || a.serve&&(swing||match.phase==='toss');
    const lob = !serve && a.lob;
    const block = !serve&&!lob&&a.volley;
    const drive = swing?0:ease(a.drive||0);
    const wind = swing?0:ease(a.wind)*(1-drive);
    const reach = swing?1-ease(age/(block?.095:.155)):drive;
    const follow = swing?ease(age/(block?.105:.2))*(1-ease((age-.265)/.3)):0;
    const load=wind*(block?.42:1);
    const push=serve?reach*.125:reach*.042;
    const move = a.dx * side * mirror;
    const enhanced=match.lab || (match.opt.enhanced && a.side===1);
    const dive=a.dive,ext=dive?.extension||0,air=dive?.air||0,brace=dive?.brace||0;
    const toward=(dive?.dir||1)*mirror;
    const skid=a.slide||0, lead=(a.slideDir||1)*mirror;
    const leap=a.air||0;
    const baseY=.81*leap-.235*skid+.815+.018*sin(time*5)+.052*run*abs(sin(a.step))-(serve?.164:enhanced?.19:.115)*load+push+.23*jump;
    const y=baseY*(1-ext)+(.39+.61*air)*ext-.13*(dive?.plant||0);
    const force=enhanced&&swing&&!serve?(a.force||0):0;
    const angle=(hit*(-load*(serve?1.12:enhanced?1.54:1.04)+follow*(block?.33:1.17+.53*force)+reach*(hit<0?-.84:.17))-move*.038)*(1-ext);
    const lean=-lead*.36*skid+(-.03*move+hit*(serve?-.19*load+.22*reach:.09*follow))*(1-ext)-toward*ext*1.31;
    this.pelvis.position.y = y;
    this.pelvis.rotation.set(.05, angle * .49 + hit*.21*sin(PI*drive), lean * .65);
    this.torso.position.set(0, y, 0);
    this.torso.rotation.set(-.12 - .16 * run + (serve?.31*load-.23*follow:-.14*load)-.4*brace, angle, lean, 'YXZ');
    const center = V(0, .44, 0).applyQuaternion(this.torso.quaternion).add(this.torso.position);
    this.head.position.copy(center).add(V(.017 * move, .302, -.02));
    this.head.rotation.set(.045 * sin(time * 3) + .045 * wind, angle * .32 - (match.ball ? clamp((match.ball.x - a.x) * .087, -.52, .52) * side * mirror : 0), lean * .55);
    if (this.hair) this.hair.rotation.set(-.12 - .29 * run + .14 * sin(time * 5) - .69 * follow, -.57 + .15 * sin(time * 4) + angle * .76, move * .11 + .18 * cos(time * 4));
    for (const {
      s,
      hand: handMesh,
      arm,
      sleeve,
      thigh,
      calf,
      shoe
    } of this.limbs) {
      const phase = a.step + (s < 0 ? PI : 0),
        lift = Math.max(0, cos(phase)) * run;
      const hip = V(s * .121, y, 0);
      const rear=s===hit;
      const step=rear?.22:-.22;
      const foot=V(s*(.315+(serve?-.125:.14)*load+.055*reach)+.225*sin(phase)*run*Math.sign(move),
        .13+.213*lift+.235*jump+(rear?.17*follow:0)+(serve?.108*reach:0),
        step*(load+reach)*(serve?1.6:1)+(rear?(serve?.38:-.29):-.1)*follow+.18*sin(phase)*run);
      if(skid)foot.lerp(V(s*(s===lead?.61:.83),.105,s===lead?-.28:.24),skid);
      if(leap)foot.lerp(V(.28*s,1.02+(s<0?.26:0),s<0?.56:-.32),leap);
      if(ext)foot.lerp(V(-toward*(s===toward?.58:.81),.14+air*(s===toward?.44:.77),.16+.32*s),ext);
      const knee = joint(hip, foot, V(.39 * s, 0, -1), .395);
      between(thigh, hip, knee);
      between(calf, knee, foot);
      shoe.position.copy(foot);
      shoe.rotation.set(-lift * .76, -s * .34 + angle * .28, -.12 * move * run);
      const sh = V(.209 * s, .371, 0).applyQuaternion(this.torso.quaternion).add(this.torso.position);
      const wrist = V(s * (.234 + .098 * run), y + .164 + .055 * sin(phase) * run, -.47 + .17 * run * sin(phase));
      const ht=clamp(swing?a.hitHeight:match.intercept?.y||1,.65,enhanced?1.72:1.45);
      const target=serve?V(.38,1.77,-.27):V(hit*(block?.46:.55),ht+(lob?-.095:0),block?-.51:-.38);
      const take=serve?V(.54,1.38,.23):V(hit*.52,y+(block?.46:.28),block?-.24:.22);
      if(enhanced && a.live&&!serve){
        take.x=clamp(a.live.x*mirror*.55,-.68,.72);
        take.y=clamp(1.22+a.live.y*.48,.63,1.65);
        take.z=clamp(-a.live.z*.44,-.54,.28);
      }
      if(leap){
        target.y+=.81*leap;
        take.y+=.91*leap;
        take.z+=.36*leap;
      }
      const finish=serve?V(-.36,y+.10,-.39):block?V(.25*hit,y+.48,-.56):lob?V(.05*hit,1.55,-.51):V(-hit*.31,y+.65,-.41);
      if(enhanced&&!serve){
        const coil=a.load||0;
        take.x=clamp(take.x*1.25+hit*coil*.16,-.86,.86);
        take.z+=.18+.19*coil;take.y+=.09+.16*coil;
        finish.x-=hit*(.13+.27*force);finish.y+=.13+.24*force;
      }
      const arc=sin(PI*drive);
      const through=sin(PI*clamp(age/.20,0,1))*(swing?1:0);
      const handPath=V(.26,y+.18,-.45).lerp(take,wind).lerp(target,reach);
      handPath.y-=arc*(serve?.04:block?.02:.17);
      handPath.z+=arc*(serve?.27:.11);
      if(swing)handPath.copy(target).lerp(finish,ease(age/(block?.105:.20))).lerp(V(.26,y+.18,-.45),ease((age-.265)/.30));
      handPath.z-=(block?.052:.21)*through;
      handPath.z-=.31*force*through;
      if(enhanced)handPath.y+=.13*through;
      if(s===1){
        wrist.copy(handPath);
        const aim=V(.54,.77,-.32);
        const back=serve?V(.36,.89,.34):block?V(.63*hit,.71,-.15):V(.72*hit,.53,.68);
        if(enhanced&&!serve)back.set(.91*hit,.72,.94);
        const impact=serve?V(.28,.93,-.28):V(.94*hit,lob?.16:.03,-.14);
        const end=serve?V(-.78,-.46,.32):block?V(.56*hit,.56,-.6):lob?V(-.38*hit,.95,-.08):V(-.58*hit,.65,.54);
        if(force&&!lob)end.set(-hit*(.65+.30*force),.76,.58+.28*force);
        aim.lerp(back,wind).lerp(impact,reach);
        if(serve){
          // Trophy pose, racket drop behind the shoulder, then extension.
          const drop=V(.12,-.91,.54);
          aim.lerp(drop,Math.sin(PI*Math.pow(drive,.68)));
          handPath.x+=.12*arc;
          wrist.copy(handPath);
        }else{
          aim.z+=.57*arc;aim.y-=arc*(block?0:.58);
        }
        if(swing)aim.copy(impact).lerp(end,ease(age/(block?.105:.20))).lerp(V(.54,.77,-.32),ease((age-.265)/.30));
        aim.z-=through*.89;
        if(ext){
          const scoop=clamp((dive.age+.04)*5,0,1);
          wrist.lerp(V(toward*(.94-.28*scoop),y+.18+.26*scoop,-.36),ext);
          aim.lerp(V(toward,.33+.38*scoop,-.23-.35*scoop),ext);
        }
        if(enhanced && a.contact && age<.145){
          const at=a.contact;
          const center=V((at.x-a.x)*mirror,at.y,at.z-a.z);
          const unit=aim.clone().normalize();
          const aligned=center.addScaledVector(unit,a.rim?-.806:-.604);
          aligned.z+=(.034+.065*(a.force||0))*sin(PI*age/.145);
          wrist.lerp(aligned,1-ease(age/.145));
        }
        this.racket.position.copy(wrist);
        this.racket.quaternion.setFromUnitVectors(up,aim.normalize());
        this.racket.rotateY((lob?.38:.12)*hit*(wind+reach)-.4*follow);
      }else if(hit<0&&!serve){
        wrist.lerp(handPath.clone().add(V(-.135,.028,-.015)),clamp(wind+reach+follow*1.8,0,1));
      }else{
        if(leap)wrist.lerp(V(-.45,y+.72-.55*reach,-.36),leap);
        else if(serve && !swing) wrist.copy(tossHand(a.wind));
        else wrist.lerp(V(-.18,y+.48,-.57),wind);
        wrist.lerp(V(-.26,y+.21,-.31),reach);
        wrist.lerp(V(-.45,y+.32,.17),follow);
      }
      if(ext&&s!==1)wrist.lerp(V(toward*.28,y-.23-.05*brace,.38-.86*brace),ext);
      handMesh.position.copy(wrist);
      const elbow = joint(sh, wrist, V(.46 * s, -1, .68), .307);
      between(sleeve, sh, elbow);
      between(arm, elbow, wrist);
    }
  }
}
