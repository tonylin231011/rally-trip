/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
/** Coordinates in metres. The human plays on the positive Z half.
 * No DOM, wall clock, device model or renderer is used by the simulation. */
export const BASE = 11.885,
  BOX = 6.40,
  SIDE = 4.115,
  ALLEY = 5.485,
  R = .065;
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
const toward = (x, y, d) => x + clamp(y - x, -d, d);
// Local coordinates shared with the free hand of the serving rig.
export function tossHand(load) {
  return {x:-.42-.18*load,y:.99+.90*load,z:-.36};
}
export function serveBall(a,t){
  const u=clamp((t-.34)/.65,0,1);
  const palm=tossHand(clamp(t/.51,0,2/3));
  return {x:a.x+a.sideHit*(palm.x+(.55-palm.x)*u),
    y:palm.y+.10+.64*u+2.28*u*(1-u),
    z:a.z+a.side*(palm.z-.08*u)};
}
export const ZONE = {
  x: 2.94,
  z: -9.15,
  rx: 1.16,
  rz: 2.12
};
export function inZone(x, z, lane) {
  return ((x - ZONE.x * lane) / ZONE.rx) ** 2 + ((z - ZONE.z) / ZONE.rz) ** 2 <= 1;
}
export function legal(x, z, serveFrom = 0) {
  if (Math.abs(x) > SIDE + .03 || Math.abs(z) > (serveFrom ? BOX : BASE) + .03) return false;
  return !serveFrom || Math.sign(serveFrom) * x <= .03;
}
export function netHeight(x) {
  return .914 + .156 * (x / 6.4) ** 2;
}
export function flight(from, x, z, time, serve = false) {
  const g = 11.6,
    vx = (x - from.x) / time,
    vz = (z - from.z) / time;
  const vy = (R - from.y) / time + .5 * g * time;
  const tn = -from.z / vz,
    nx = from.x + vx * tn;
  const clearance = from.y + vy * tn - .5 * g * tn * tn - R - netHeight(nx);
  const bounceV = clamp((g * time - vy) * .73, 4.48, 5.5);
  const after = clamp((BASE - .32 - Math.abs(z)) / (Math.abs(vz) * .76), .17, .49);
  return {
    from,
    x,
    z,
    time,
    serve,
    vx,
    vy,
    vz,
    g,
    tn,
    clearance,
    bounceV,
    contact: time + after,
    second: time + 2 * bounceV / g
  };
}
export function sample(f,t){
  return f.sampler ? f.sampler(f,t) : baseSample(f,t);
}
export function baseSample(f, t) {
  if (t < f.time) return {
    x: f.from.x + f.vx * t,
    z: f.from.z + f.vz * t,
    y: f.from.y + f.vy * t - f.g * t * t / 2
  };
  const u = t - f.time;
  return {
    x: f.x + f.vx * u * (f.skid || .76),
    z: f.z + f.vz * u * (f.skid || .76),
    y: Math.max(R, R + f.bounceV * u - f.g * u * u / 2)
  };
}
export function seeded(seed = 1) {
  return () => {
    seed = 1664525 * seed + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
function runner(side) {
  return {
    side,
    x: 0,
    z: side * 12,
    dx: 0,
    dz: 0,
    step: 0,
    sideHit: side,
    hitAge: 10,
    wind: 0,
    hitHeight: 1,
    serve: false
  };
}
export class Match {
  constructor(options = {}, notify = () => {}, random = Math.random) {
    this.opt = {
      practice: false,
      hard: false,
      slow: false,
      hand: 1,
      motion: false,
      ...options
    };
    this.emit = notify;
    this.rand = random;
    this.p = runner(1);
    this.cpu = runner(-1);
    this.scores = [0, 0];
    this.stats = {
      best: 0,
      tries: 0,
      hits: 0,
      perfect: 0,
      targets: 0,
      fast: 0
    };
    this.stats = {
      ...this.stats,
      combo: 0,
      streak: 0,
      portals: 0,
      points: 0,
      legalReturns: 0
    };
    this.clock = 0;
    this.index = 0;
    this.fault = 0;
    this.failures = 0;
    this.rally = 0;
    this.drills = [];
    this.restart();
  }
  get side() {
    return this.index % 2 ? -1 : 1;
  }
  get practice() {
    return this.opt.practice;
  }
  get warp() {
    return this.opt.warp;
  }
  get server() {
    return this.practice || this.warp ? -1 : this.side;
  }
  get boxSide() {
    return (Math.floor(this.index / 2) % 2 ? -1 : 1) * this.server;
  }
  get ready() {
    return this.phase === 'setup' && this.server === 1;
  }
  get incoming() {
    return this.phase === 'flight' && this.hitter === -1;
  }
  get left() {
    return this.phase === 'toss' ? .99 - this.t : this.incoming ? this.f.contact - this.t : 99;
  }
  get assisted() {
    return this.opt.motion && this.opt.simple;
  }
  get inputLimit(){
    if(!this.assisted)return this.window+.055;
    return this.phase==='toss' ? .79 : .59;
  }
  get window() {
    if(this.assisted)return .46;
    return this.opt.motion ? .365 : this.opt.hard ? .16 : .215;
  }
  get grace() {
    return this.opt.motion ? .155 : .09;
  }
  get duel() {
    return !this.practice && !this.warp;
  }
  get target() {
    return this.practice && this.index >= 4 ? [-1, 1, 0, 1, -1, 0][this.index - 4] : null;
  }
  get sweetSpot() {
    return this.opt.motion ? .145 : .065;
  }
  get timing() {
    return this.left <= this.window && this.left >= -this.grace;
  }
  enter(phase) {
    this.phase = phase;
    this.t = 0;
  }
  restart() {
    this.p.dive=this.p.live=this.p.leapAt=this.p.slideAt=null;
    this.p.air=this.p.slide=0;
    this.checkpoint = {
      ...this.stats
    };
    this.attempt = null;
    this.enter('setup');
    this.ball = null;
    this.f = null;
    this.queued = null;
    this.contactHold = 0;
    this.missed = false;
    this.rally = 0;
    this.lock = 0;
    this.pressure = 0;
    for (const a of [this.p, this.cpu]) {
      const serving = a.side === this.server;
      a.x = this.practice || this.warp ? 0 : serving ? this.boxSide * 1.1 : -this.boxSide * 1.25;
      a.net = false;
      a.overhead = a.lob = a.volley = false;
      a.shot = "";
      a.z = a.side * 12.15;
      a.dx = a.dz = a.wind = a.drive = 0;
      a.hitAge = 10;
      a.contact=null;
      a.swingRate = 1;
      a.serve = false;
      a.sideHit = a.side === 1 ? this.opt.hand : -1;
    }
    this.emit('setup');
  }
  replay() {
    if (this.phase === 'end') return;
    if (this.phase === 'point' || this.phase === 'fault') {
      this.advance();
      return;
    }
    if (this.checkpoint) this.stats = {
      ...this.checkpoint
    };
    this.restart();
  }
  toss() {
    this.enter('toss');
    const a = this.server === 1 ? this.p : this.cpu;
    a.sideHit=a.side===1?this.opt.hand:-1;
    a.serve=true;
    this.ball=serveBall(a,0);
    this.emit('toss');
  }
  swing(dir = 0, power = .75, gesture = {}) {
    dir = clamp(dir, -1, 1);
    power = clamp(power, 0, 1);
    if (this.ready) {
      this.toss();
      return 'toss';
    }
    if (this.queued || this.missed || this.lock > 0 || !(this.incoming || this.phase === 'toss' && this.server === 1)) return;
    const left = this.left;
    if (left > (this.high||this.assisted?this.inputLimit:this.window+.19)) {
      if(this.assisted)return 'early';
      this.lock = .24;
      this.p.hitAge = 0;
      this.p.serve = false;
      this.emit('early');
      return 'early';
    }
    if (left < -this.grace) return;
    const side = this.incoming ? gesture.side || this.p.sideHit : this.opt.hand;
    if(this.high)this.emit('swing',{side});
    const lead = this.high ? clamp(left*.53,0,.032) : this.incoming ? clamp((left - .08) * .5, 0, .095) : 0;
    this.queued = {
      dir,
      power,
      at: left,
      side,
      gesture,
      lead
    };
    if (this.incoming && (!this.high || side===this.sideWanted)) this.prepareStroke(side,lead);
    if(this.phase!=='toss')this.p.wind = 1;
    if (left <= 0) this.humanHit();else this.emit('armed');
    return 'armed';
  }
  prepareStroke(side,lead){
    const dest=sample(this.f,this.f.contact-lead);
    this.p.sideHit=side;
    this.runTo.x=this.f.jump?dest.x-.55*this.opt.hand:clamp(dest.x-side*(this.f.volley?1.04:1.14),-5.5,5.5);
    this.runTo.z=dest.z+.46;
  }
  humanHit() {
    const {
      power: initialPower, at, side: initialSide, gesture
    } = this.queued;
    const {lift,cross}=gesture;
    const side=this.incoming ? gesture.side || initialSide : this.opt.hand;
    this.p.sideHit=side;
    const power=Number.isFinite(gesture.power)?clamp(gesture.power,0,1):initialPower;
    const dir=gesture.dir == null ? this.queued.dir : clamp(gesture.dir,-1,1);
    this.queued = null;
    const serving = this.phase === 'toss',
      volley = !serving && this.f.volley;
    if (!serving && (this.duel || this.high) && ((this.high && (side!==this.sideWanted || (this.f.jump ? this.ball.y<2.3 || this.ball.y>3.48 : this.ball.y<.21 || this.ball.y>1.85))) || Math.abs(this.ball.x - this.p.x) > (this.p.dive?2.3:2.03) || Math.abs(this.ball.z - this.p.z) > 2.32)) {
      this.missed = true;
      this.stats.tries++;
      this.p.hitAge = 0;
      this.p.swingSide = side;
      this.emit('reach');
      return;
    }
    const jumping=this.high&&this.f.jump;
    const lob = !serving && !jumping && !!lift;
    const angle = !serving && !jumping && !lob && !!cross;
    const smash = jumping || volley && !lob && !angle && this.ball.y > 1.68;
    // A camera marks the start of the forward swing. The racket reaches
    // the contact zone later. Keyboard presses already describe contact.
    const error = at - (this.high || gesture.range != null ? this.sweetSpot : .065);
    const precision = clamp(1 - Math.abs(error) / (error > 0 ? this.window + .05 : this.grace + .07), this.assisted ? .26 : 0, 1);
    const perfect = Math.abs(error) < .058;
    const rim = !!this.high && Math.abs(error)>.12;
    const q = (.12 + .88 * power) * (.67 + .33 * precision) * (rim?.53:1);
    this.stats.tries++;
    this.stats.hits++;
    if (perfect) this.stats.perfect++;
    let x, z, time;
    const scatter = (this.rand() - .5) * (.12 + (1 - precision) * .42);
    const stroke = side === this.opt.hand ? '正手' : '反手';
    const drop = this.duel && !serving && !smash && !lob && !angle && power < .30;
    const label = serving ? '发球' : jumping ? '腾空扣杀' : smash ? '高压扣杀' : this.p.slide ? '滑步救球' : stroke + (lob ? '挑高' : angle ? '斜线' : drop ? '放短' : volley ? '截击' : power > .76 ? '强攻' : '');
    if (serving) {
      x = -this.boxSide * 2 + dir * 1.15 + scatter;
      z = -(4.65 + q * 1.28);
      time = 1.14 - .36 * q;
      if (precision < .13) z = -6.85;
    } else {
      const pull = -side * clamp(error * 5, -1, 1);
      x = dir * (2.55 + .95 * precision) + scatter + pull * (this.assisted ? .74 : this.duel ? 1.46 : .68);
      z = -(6.35 + q * 4.13 + error * 3.3);
      if (lob) {
        x = dir * 2.65 + scatter;
        z = -9 - 1.85 * q;
        time = 1.89 + .36 * power;
      } else if (angle) {
        const corner = Math.abs(this.ball.x) > .65 ? -Math.sign(this.ball.x) : dir || -side;
        x = corner * (3.05 + .47 * precision) + scatter;
        z = -7.25 - 2.25 * q;
        time = Math.hypot(x - this.ball.x,z - this.ball.z)/(13+11*q);
      } else if (drop) {
        z = -3.2 - 2 * power;
        time = 1.26;
      } else {
        if (volley) z = -(4.7 + q * 3.15);
        if (smash) {
          z = jumping ? -6.9 : -5.6;
          x = dir * 3.25 + scatter;
        }
        time = Math.hypot(x - this.ball.x, z - this.ball.z) / (jumping ? 26+18*q : smash ? 19 + q * 14 : volley ? 10 + q * 15 : 9.6 + q * 18.6);
      }
      if (precision < .09 && error > 0) {
        if (dir) x = Math.sign(dir) * 4.54;else z = -12.38;
      }
    }
    if(this.assisted && gesture.singlePair && !serving){
      z=Math.max(z,-11.48);
    }
    const result = perfect ? 'perfect' : error > .095 ? 'soon' : error < -.075 ? 'late' : 'good';
    if (this.practice) this.attempt = {
      dir,
      result
    };
    this.perfect = perfect;
    if(!serving){
      // Plant the front foot at impact. Late strokes still have a reach limit.
      const arm=smash?.55:volley&&!lob?1.06:1.15;
      const lateral=smash?this.opt.hand:side;
      if(!this.p.dive)this.p.x+=clamp(this.ball.x-lateral*arm-this.p.x,-.38,.38);
      this.p.z+=clamp(this.ball.z+.46-this.p.z,-.38,.38);
      this.p.dx=this.p.dz=0;
    }
    this.p.overhead = !!smash;
    this.p.net = this.duel && !serving && !lob && !drop && (volley || this.p.z < 8.6 || q > .72 && Math.abs(x) > 2.25);
    this.p.shot = label;
    this.strike(1, x, z, time, serving, q, {
      drop,
      lob,
      smash,
      volley,
      rim,
      clean: precision > .18
    });
    this.emit('grade', {
      result,
      dir: angle ? Math.sign(x) : dir,
      stroke: label,
      power,
      offset: Math.round(error * 1000)
    });
  }
  botHit(serve = false) {
    const r = this.rand,
      hard = this.opt.hard;
    let x,
      z,
      t,
      style = {};
    if (this.warp) {
      const n = this.stats.tries;
      x = [-1.4, 1.88, -2.57, 1.7, 2.15, -2.69, 1.94, -2.44, -.5, 2.44, -2.74, 2.82][n];
      z = 8.42 + Math.sin(n * 2.1) * .87;
      t = 1.36 - Math.min(.31, .031 * this.stats.combo);
    } else if (this.practice) {
      x = (this.index % 2 ? 1 : -1) * (this.index < 4 ? 1.72 : 2.44);
      z = 8.45;
      t = this.failures >= 2 ? 1.72 : 1.39;
      this.checkpoint = {
        ...this.stats
      };
      serve = false;
    } else if (serve) {
      x = -this.boxSide * (1.2 + r() * 1.48);
      z = 5.35 + r() * .48;
      t = hard ? .88 : 1.02;
    } else {
      const stretch = clamp(Math.abs(this.cpu.x) / 5 + Math.abs(this.cpu.dx) * .06, 0, 1);
      const aim = hard && Math.abs(this.p.x) > .85 ? -Math.sign(this.p.x) : r() > .5 ? 1 : -1;
      x = aim * (.46 + r() * 2.4 + (hard ? .48 : 0));
      z = 9.6 - 2.15 * stretch + .36 * r();
      t = (hard ? 1.03 : 1.23) + .16 * stretch + .06 * r();
      const volley = this.f.volley,
        smash = volley && this.ball.y > 1.68;
      const lob = this.p.net && !smash && r() < .32;
      const drop = !lob && !volley && !this.p.net && this.rally >= 3 && r() < .26;
      if (lob) {
        // A stretched opponent sometimes leaves the lob short enough to smash.
        const short = stretch > .44 || r() < .35;
        z = short ? 7.8 : 10.35;
        t = short ? 1.42 : 2.06;
      } else if (drop) {
        z = 3.6 + r();
        t = 1.28;
      } else if (volley) {
        z = 4.4 + r() * 2.3;
        x = aim * (2.75 + r() * .81);
        t = smash ? .46 : .69;
      } else if (this.p.net) {
        x = aim * (3.23 + r() * .7);
        t = 1.04;
      }
      this.cpu.net = !lob && (volley || this.cpu.z > -8.8 || drop || this.rally >= 3 && stretch < .62 && r() < .53);
      this.cpu.shot = smash ? '高压扣杀' : lob ? '挑高球' : drop ? '放短' : volley ? '截击' : '底线进攻';
      style = {
        volley,
        smash,
        lob,
        drop,
        clean: true
      };
    }
    this.strike(-1, x, z, t, serve, .6, style);
  }
  strike(side, x, z, time, serve, q, style = {}) {
    const a = side === 1 ? this.p : this.cpu,
      recv = side === 1 ? this.cpu : this.p;
    this.hitter = side;
    // A soft block releases quickly. A centred drive carries more weight.
    this.contactHold=side===1 ? .016+.029*q+ (this.perfect ? .024*q : 0) : 0;
    a.lob = !!style.lob;
    a.volley = !!style.volley;
    a.overhead = !!style.smash;
    recv.overhead = recv.lob = recv.volley = false;
    if(this.opt.enhanced){a.force=q;a.rim=!!style.rim;a.live=null}
    a.hitAge = 0;
    a.swingRate = .74 + .56*q;
    a.serve = serve;
    a.hitHeight = this.ball.y;
    a.contact = {...this.ball};
    a.swingSide = a.sideHit;
    // Choose the minimum arc that clears the tape for a clean contact.
    const ratio = this.ball.z / (this.ball.z - z);
    if (style.clean && !serve && ratio > 0 && ratio < 1) {
      const h = netHeight(this.ball.x + (x - this.ball.x) * ratio) + R + (style.drop ? .14 : .085);
      time = Math.max(time, Math.sqrt(Math.max(0, h - this.ball.y * (1 - ratio) - R * ratio) / (5.8 * ratio * (1 - ratio))));
    }
    this.f = style.path || flight({
      ...this.ball
    }, x, z, time, serve);
    const path = this.f;
    path.drop = !!style.drop;
    path.lob = !!style.lob;
    if (style.drop) {
      path.bounceV = 3.1;
      path.second = time + 6.2 / path.g;
      path.contact = time + .29;
    }
    if (this.duel && !serve && recv.net) {
      const netZ = clamp(Math.abs(recv.z) - 1.25, 2.65, 6.8);
      let cut = (recv.side * netZ - path.from.z) / path.vz;
      if (style.lob && sample(path, cut).y > 2.62) {
        const back = (recv.side * (netZ + 1.9) - path.from.z) / path.vz;
        if (back < time - .12 && sample(path, back).y <= 2.62) cut = back;
      }
      if (cut > path.tn && cut < time - .05 && sample(path, cut).y < 2.62) {
        path.contact = cut;
        path.volley = recv.volley = true;
        recv.overhead = sample(path, cut).y > 1.68;
      } else if (style.lob) recv.net = false;
    }
    this.enter('flight');
    this.missed = false;
    this.queued = null;
    this.lock = 0;
    const f = this.f;
    this.intercept = sample(f, f.contact);
    const dest = this.intercept.x;
    recv.sideHit = Math.abs(dest - recv.x) < .48 ? side === 1 ? -1 : this.opt.hand : Math.sign(dest - recv.x);
    if(recv.side===1 && Math.abs(dest)>.55)recv.sideHit=Math.sign(dest);
    this.runTo = {
      x: clamp(dest - recv.sideHit * 1.12, -4.6, 4.6),
      z: this.intercept.z + recv.side * .43
    };
    this.reaction = side === 1 ? (this.opt.hard ? .15 : .29) + .12 * this.rand() : .1;
    this.rally++;
    this.stats.best = Math.max(this.stats.best, this.rally);
    this.speed = Math.round(3.6 * Math.hypot(f.vx, f.vz)*(1+(f.drag||0)));
    if (side === 1) this.stats.fast = Math.max(this.stats.fast, this.speed);
    this.emit('hit', {
      stroke: this.opt.enhanced && side===1 && !serve ? a.swingSide : undefined,
      save: !!a.dive, rim: !!style.rim,
      sweet: side===1 && this.perfect,
      side,
      q,
      serve,
      speed: this.speed,
      position: {
        ...this.ball
      }
    });
  }
  faulted(reason, letBall = false) {
    if (!letBall && this.fault) {
      this.finish(-this.server, '双误');
      return;
    }
    if (!letBall) this.fault++;
    this.enter('fault');
    this.emit('fault', {
      reason,
      letBall
    });
  }
  scoreWarp() {
    const s = this.stats;
    s.legalReturns++;
    s.combo++;
    s.streak = Math.max(s.streak, s.combo);
    const award = 100 + Math.min(5, s.combo - 1) * 20 + (this.perfect ? 80 : 0);
    s.points += award;
    const swap = s.combo % 2 === 0 && s.tries < 12;
    if (swap) s.portals++;
    this.emit('warp', {
      award,
      swap,
      combo: s.combo
    });
    // A completed return is safe to retain if tracking stops during the next ball.
    this.checkpoint = {
      ...s
    };
  }
  finish(winner, reason) {
    if (this.warp && winner !== 1) this.stats.combo = 0;
    if (this.practice) {
      var _this$attempt$dir, _this$attempt, _this$attempt2;
      const landed = winner === 1;
      const inTarget = landed && (this.target == null || inZone(this.f.x, this.f.z, this.target));
      if (landed) this.stats.legalReturns++;
      if (this.target != null && inTarget) this.stats.targets++;
      this.drills.push({
        target: this.target,
        dir: (_this$attempt$dir = (_this$attempt = this.attempt) === null || _this$attempt === void 0 ? void 0 : _this$attempt.dir) !== null && _this$attempt$dir !== void 0 ? _this$attempt$dir : null,
        timing: ((_this$attempt2 = this.attempt) === null || _this$attempt2 === void 0 ? void 0 : _this$attempt2.result) || 'miss',
        landed,
        success: inTarget,
        outcome: inTarget ? 'ok' : landed ? 'wide' : this.attempt ? 'out' : 'miss'
      });
      this.failures = landed ? 0 : this.failures + 1;
      if (landed) reason = this.target == null ? '回球成功' : inTarget ? '命中目标' : '偏离目标';
      winner = inTarget ? 1 : -1;
    }
    this.scores[winner === 1 ? 0 : 1]++;
    this.winner = winner;
    this.reason = reason;
    this.enter('point');
    this.emit('point', {
      winner,
      reason
    });
  }
  advance() {
    if (this.phase === 'point') {
      this.index++;
      this.fault = 0;
      if (this.warp ? this.stats.tries >= 12 : this.practice ? this.index >= 10 : Math.max(...this.scores) >= (this.opt.to || 5)) {
        this.enter('end');
        this.emit('end');
        return;
      }
    } else if (this.phase !== 'fault') return;
    this.restart();
  }
  move(a, dt) {
    a.hitAge += dt * (a.swingRate || 1);
    if(a.side===1 && this.incoming && this.queued){
      const side=this.queued.gesture.side;
      if(side && side!==a.sideHit)this.prepareStroke(side,this.queued.lead);
    }
    const receiving = this.phase === 'flight' && a.side !== this.hitter;
    const approach = receiving && this.t > this.reaction;
    let x = a.x,
      z = a.z;
    if (approach) {
      x = this.runTo.x;
      z = this.runTo.z;
    } else if (!receiving && this.phase === 'flight' && this.t > .16) {
      x = a.net ? this.f.x * .36 : 0;
      z = a.side * (a.net ? 3.45 : 12.06);
    }
    const vmax = a===this.p && receiving && this.f.slide ? 10.6 : a.side===1 && receiving && this.opt.motion ? 8.8 : a.side === 1 || this.warp ? 7.3 : receiving && this.f.drag ? (this.opt.hard?6.4:5.6) : this.opt.hard ? 3.94 : 3.47;
    const vel = a.net && !receiving ? a.side === 1 ? 6.9 : 5.45 : receiving ? vmax : a.side === 1 ? vmax * .6 : this.opt.hard ? 1.19 : .88;
    const sprint = a===this.p && receiving && this.f.slide;
    a.dx = toward(a.dx, clamp((x - a.x) * (sprint?12:9), -vel, vel), dt * (sprint?56:32));
    a.dz = toward(a.dz, clamp((z - a.z) * 8, -vel, vel), dt * 28);
    if(receiving && a.side===1 && this.queued){
      // Resolve the last adjustment steps against the new contact point.
      const remaining=Math.max(dt,this.left-this.queued.lead);
      a.dx=clamp((x-a.x)/remaining,-9,9);
      a.dz=clamp((z-a.z)/remaining,-8,8);
    }
    a.x += a.dx * dt;
    a.z += a.dz * dt;
    a.step += dt * Math.hypot(a.dx, a.dz) * 4.9;
    const prepare = receiving ? clamp((this.t - this.f.contact + .61) * 2.5, 0, 1) : this.phase === 'toss' && a.side === this.server ? clamp(this.t / .51, 0, 1) : 0;
    a.wind = toward(a.wind, this.missed ? 0 : prepare, dt * 6);
    const anticipate = receiving || this.phase === 'toss' && a.side === this.server;
    const remaining = receiving ? this.f.contact - this.t : .99 - this.t;
    if (receiving && a.side === 1 && this.queued) {
      a.lob = !!this.queued.gesture.lift;
      a.overhead = !!this.f.volley && !a.lob && !this.queued.gesture.cross && sample(this.f,this.f.contact).y > 1.68;
    }
    const effort = a.side===1 && this.queued ? this.queued.gesture.power : undefined;
    const armTime = (receiving ? .205 : .245) / (Number.isFinite(effort) ? .8+.38*effort : 1);
    const committed = a.side === -1 || this.queued;
    const lead = a.side === 1 && this.queued ? this.queued.lead : 0;
    a.drive = anticipate && !this.missed ? clamp(1 - (remaining-lead)/armTime,0,committed?1:.55) : 0;
  }
  step(dt) {
    var _this$queued;
    if (this.phase === 'end') return;
    if(this.contactHold>0){
      const held=Math.min(dt,this.contactHold);
      this.contactHold-=held;
      dt-=held;
      if(dt<=0)return;
    }
    if (this.opt.slow && this.phase === 'flight') dt *= .79;
    if (this.opt.motion && this.left < .35 && this.left > -this.grace && !this.missed && !this.queued) dt *= 1 - clamp(((this.opt.lag || 0) - 65) / 260, 0, .48);
    if (!this.high && this.incoming && !this.missed && this.left < .14 && this.left > -this.grace) dt *= this.opt.hard ? .94 : .84;
    if(this.opt.motion && !this.queued && !this.missed && this.left<.11 && this.left>-this.grace &&
       (this.incoming || this.phase==='toss' && this.server===1))dt*=this.high?.85:this.assisted ? .51 : .72;
    const prev = this.t;
    this.clock += dt;
    this.t += dt;
    this.lock -= dt;
    this.move(this.p, dt);
    this.move(this.cpu, dt);
    if (this.phase === 'point' || this.phase === 'fault') {
      const rest = this.practice ? (this.winner===1 ? .78 : 1.12)
        : this.phase==='fault' ? 1.14 : this.warp ? 1.34 : 1.52;
      if (this.t > rest*(this.opt.enhanced?.75:1)) this.advance();
      return;
    }
    if (this.phase === 'setup') {
      const feed = this.opt.enhanced && this.practice && this.index>0 ? .38 : this.practice && this.index>0 ? .62 : .94;
      if ((this.practice || this.warp) && this.t > feed) {
        this.ball = {
          x: -1.12,
          z: -11.7,
          y: 1.08
        };
        this.botHit();
      } else if (this.server === -1 && !this.practice && !this.warp && this.t > .83) this.toss();
      return;
    }
    if (this.phase === 'toss') {
      const server=this.server===1?this.p:this.cpu;
      this.ball=serveBall(server,this.t);
      if(this.missed) this.ball.y=Math.max(R,2.33-5*(this.t-.99));
      if (this.t >= .99) {
        if (this.server === -1) this.botHit(true);else if (this.queued) this.humanHit();else if (this.t > .99 + this.grace && !this.missed) {
          this.missed = true;
          this.p.wind = 0;
        } else if (this.t > 1.43) {
          this.stats.tries++;
          this.faulted('错过抛球');
        }
      }
      return;
    }
    const f = this.f;
    this.ball = sample(f, this.t);
    if (prev < f.tn && this.t >= f.tn && f.clearance < 0) {
      if (f.serve && f.clearance > -.11 && legal(f.x, f.z, f.from.x)) this.faulted('擦网重发', true);else if (f.serve) this.faulted('发球下网');else this.finish(-this.hitter, '下网');
      return;
    }
    if (prev < f.time && this.t >= f.time) {
      const good = legal(f.x, f.z, f.serve ? this.boxSide : 0);
      this.emit('bounce', {
        x: f.x,
        z: f.z,
        good
      });
      if (!good) {
        if (f.serve) this.faulted('发球出界');else this.finish(-this.hitter, '出界');
        return;
      }
      if (this.warp && this.hitter === 1) {
        this.scoreWarp();
        if (this.stats.tries >= 12) {
          this.finish(1, '穿越完成');
          return;
        }
      }
      if (this.practice && this.hitter === 1) {
        this.finish(1, '');
        return;
      }
    }
    if (!this.missed && this.t >= f.contact - (((_this$queued = this.queued) === null || _this$queued === void 0 ? void 0 : _this$queued.lead) || 0)) {
      if (this.hitter === 1) {
        const err = Math.abs(this.runTo.x - this.cpu.x);
        if (this.warp || err < (this.opt.hard ? .82 : .68) && Math.abs(this.runTo.z - this.cpu.z) < 1.52) {
          this.botHit();
          return;
        }
        this.missed = true;
      } else if (this.queued) {
        this.humanHit();
        return;
      } else if (this.t > f.contact + this.grace) {
        this.missed = true;
        this.stats.tries++;
      }
    }
    if (this.t >= f.second) {
      const a = this.hitter === 1 ? this.p : this.cpu;
      const reason = f.drop ? '短球得分' : f.lob ? '挑高过顶' : a.shot.includes('扣杀') ? '扣杀得分' : a.shot.includes('截击') ? '截击得分' : f.volley ? '穿越得分' : f.serve ? 'ACE' : this.hitter === 1 ? '制胜分' : '未接到球';
      this.finish(this.hitter, reason);
    }
  }
  update(dt) {
    while (dt > 1e-8) {
      const h = Math.min(dt, 1 / 120);
      this.step(h);
      dt -= h;
    }
  }
}
export function practiceFeedback(drills, motion = false) {
  const count = kind => drills.filter(s => s.outcome === kind).length;
  if (count('miss') >= 3) return '先练节奏，球落地时就开始引拍，绿圈亮起再挥。';
  if (count('out') >= 2) return '有几拍出了界，试着等圆圈再收紧一点。';
  if (drills.some(s => s.target === 0 && s.outcome === 'wide')) return motion ? '打中路时，手腕向前上方轻提，少往两侧带。' : '打中路时，按空格或点画面中央。';
  if (count('wide')) return motion ? '试着沿目标方向挥过身前，向左挥打左路，向右挥打右路。' : '先看远场目标，等绿圈亮起再选对应方向。';
  if (count('miss') || count('out')) return '最后六球盯住目标圈，挥完稍停，准备下一拍。';
  return '十球全部回到界内，六个目标全中！可以试试一球穿越了。';
}
