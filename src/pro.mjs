// Grand Slam match mode: a real tennis match on the lab's high camera, with
// serve / faults / lets / deuce / advantage / games / tie-break, an AI
// opponent built from the selectable roster, and the same physical bounce as
// the practice lab. No DOM or timers: lab.mjs only renders events and input.
import {Drill,drivePath,smashPath,advanceDive,setBounce,bounceParams,incomingBall,NEUTRAL_PROFILE,NEUTRAL_SURFACE} from './drill.mjs';
import {serveBall,flight,clamp,legal,R} from './match.mjs';
import {TennisScore,FORMATS} from './scoring.mjs';
import {profileFor} from './slams.mjs';

const SERVE_HIT_T = .99;

function homeFor(side, serving) {
  const z = serving ? side * 12.15 : side * 12.35;
  const x = serving ? side * 1.1 : -side * 1.25;
  return {x, z};
}

export class ProMatch extends Drill {
  constructor(send, rand) {
    super(send);
    this.opt = {...this.opt, practice:false, hand:1, motion:false, simple:false};
    this.lab = true;
    this.versus = true;
    this.matchMode = true;
    this.rand = rand || Math.random;
    this.oppChar = null;
    this.oppProfile = {...NEUTRAL_PROFILE};
    this.format = 'short';
    this.serveSide = 1;
    this.serveContactAt = SERVE_HIT_T;
    this.serveTrial = 1;
    this.firstServer = 0;
    this.scorer = new TennisScore('short', 0);
    this.matchStats = this.emptyStats();
    this.resetMatch('short', 0, {silent:true});
  }
  emptyStats() {
    return {points:[0,0], humanHits:0, cpuHits:0, aces:0, cpuAces:0, doubleFaults:0, cpuDoubleFaults:0, humanErrors:0, cpuErrors:0, bestRally:0};
  }
  setOpponent(char) {
    this.oppChar = char || null;
    this.oppProfile = char ? profileFor(char) : {...NEUTRAL_PROFILE};
  }
  get prof() { return this.profile || NEUTRAL_PROFILE; }
  get surf() { return this.surface || NEUTRAL_SURFACE; }
  get server() { return this.serveSide || 1; }
  get boxSide() { return this.serveSide || 1; }
  get ready() { return this.phase === 'ready' && this.serveSide === 1; }
  get incoming() { return this.phase === 'flight' && this.hitter === -1; }
  get left() {
    if (this.phase === 'toss') return this.serveContactAt - this.t;
    return this.incoming && this.f ? this.f.contact - this.t : 99;
  }
  get target() { return null; }
  get high() { return false; }
  get scoreLine() { return this.scorer.summary(); }

  resetMatch(format = this.format, firstServer = this.firstServer, opts = {}) {
    const fmt = FORMATS[format] || FORMATS.short;
    this.format = fmt.id;
    this.firstServer = firstServer ? 1 : 0;
    this.scorer = new TennisScore(this.format, this.firstServer);
    this.matchStats = this.emptyStats();
    this.chain = this.best = 0;
    this.count = 0;
    this.winner = 0;
    this.lastResult = null;
    this.pointReason = '';
    this.silent = !!opts.silent;
    this.preparePoint(.85);
    this.silent = false;
    if (!opts.silent) this.emit('matchStart', {format:this.format, firstServer:this.firstServer, score:this.scorer.snapshot()});
  }
  placeForServe() {
    const s = this.serveSide, p = this.p, c = this.cpu;
    for (const a of [p, c]) {
      a.dive = a.leapAt = a.slideAt = null;
      a.air = a.slide = a.drive = a.hitAge = a.wind = 0;
      a.hitAge = 9; a.contact = null; a.overhead = a.lob = a.volley = false; a.serve = false;
      a.dx = a.dz = 0; a.shot = ''; a.hitHeight = 1; a.load = 0;
    }
    Object.assign(p, homeFor(1, s === 1));
    Object.assign(c, homeFor(-1, s === -1));
    p.sideHit = this.opt.hand;
    c.sideHit = 1;
  }
  preparePoint(delay = 1.2) {
    const srv = this.scorer.currentServer;
    this.serveSide = srv === 0 ? 1 : -1;
    this.phase = 'setup';
    this.t = -delay;
    this.ball = null; this.f = null; this.pending = null; this.intercept = null;
    this.missed = false; this.queued = null; this.hitter = 0; this.serveTrial = 1;
    this.cpuWillMiss = false; this.cpuSwung = false; this.cpuSwungAt = 0; this.cpuMissed = false;
    this.wide = false; this.wideDir = 0; this.ballTrouble = false;
    this.rallyHits = 0; this.chain = 0; this.speed = 0; this.cpuRun = null;
    this.cpuReact = 0; this.cpuTop = 6.6; this.cpuServeErr = null; this.cpuServePower = .68; this.cpuServeAim = 0;
    this.winner = 0; this.pointReason = '';
    this.placeForServe();
    if (!this.silent) this.emit('setup', {score:this.scorer.snapshot(), server:this.serveSide, format:this.format, trial:1});
  }
  beginServe() {
    if (this.scorer.finished) { this.phase = 'end'; this.t = 0; return; }
    const srv = this.scorer.currentServer;
    this.serveSide = srv === 0 ? 1 : -1;
    this.placeForServe();
    this.pending = null; this.missed = false; this.ball = null; this.f = null; this.t = 0;
    const p = this.p;
    if (this.serveSide === 1) {
      this.phase = 'ready';
      p.serve = true;
      this.emit('serveReady', {side:1, trial:this.serveTrial, score:this.scorer.snapshot()});
    } else {
      this.phase = 'toss';
      this.cpuServePower = clamp(.58 + this.rand() * .26 + (this.oppProfile.power - 1) * .5, .4, .96);
      this.cpuServeAim = (this.rand() * 2 - 1) * .85;
      this.cpuServeErr = this.rollCpuServeFault();
      this.cpu.serve = true;
      this.ball = serveBall(this.cpu, 0);
      this.emit('toss', {side:-1, trial:this.serveTrial});
    }
  }
  rollCpuServeFault() {
    const ctrl = this.oppProfile.control || 1, r = this.rand;
    const chance = clamp((this.serveTrial === 1 ? .15 : .03) - (ctrl - 1) * .3, .012, .24);
    if (r() >= chance) return null;
    return {reason:r() < .45 ? 'net' : 'out'};
  }
  resumeServe(delay = .5) {
    this.placeForServe();
    this.phase = 'setup'; this.t = -delay; this.pending = null; this.missed = false; this.ball = null; this.f = null;
    this.p.serve = this.cpu.serve = false;
    this.emit('setup', {score:this.scorer.snapshot(), server:this.serveSide, format:this.format, trial:this.serveTrial, serveAgain:true});
  }
  tossServe() {
    if (this.phase !== 'ready' || this.serveSide !== 1) return;
    this.phase = 'toss'; this.t = 0; this.pending = null; this.missed = false;
    this.p.serve = true; this.p.wind = 0; this.ball = serveBall(this.p, 0);
    this.emit('toss', {side:1, trial:this.serveTrial});
  }
  whiff(side, serve = false, reason = '') {
    const p = this.p;
    Object.assign(p, {hitAge:0, swingSide:side, hitHeight:1, contact:null, overhead:!!serve, serve:!!serve});
    this.emit('miss', {side:serve ? 1 : side, serve:!!serve, reason});
  }
  swing(dir, power, g = {}) {
    const sideArg = g.side || this.sideWanted || 1;
    if (this.phase === 'ready' && this.serveSide === 1) {
      this.tossServe();
      return;
    }
    if (this.phase === 'toss') {
      if (this.serveSide !== 1 || this.pending) return;
      const error = this.left - this.sweetSpot, side = this.opt.hand;
      this.emit('swing', {side, dir, power, error, serve:true});
      if (error > .17 * this.prof.control || this.left < -this.grace) {
        this.whiff(side, true, error > 0 ? '太早' : '太晚');
        return;
      }
      this.pending = {side, dir, power, g, error, start:this.t, at:Math.max(this.t, this.serveContactAt), serve:true};
      this.p.sideHit = side;
      return;
    }
    if (this.phase !== 'flight' || this.hitter !== -1) return;
    if (this.pending || this.p.hitAge < .39) return;
    const side = this.opt.simple ? this.sideWanted : sideArg;
    const error = this.left - this.sweetSpot;
    this.emit('swing', {side, dir, power, error});
    this.p.live = null;
    if (this.missed || error > .17 * this.prof.control || this.left < -this.grace || side !== this.sideWanted) {
      this.whiff(side, false, this.left < -this.grace ? '晚了' : '挥空');
      return;
    }
    const lead = clamp(Math.max(0, this.left - this.sweetSpot) * .34, 0, .026);
    this.pending = {side, dir, power, g, error, start:this.t, at:lead > 0 ? Math.max(this.t, this.f.contact - lead) : this.t};
    this.p.sideHit = side;
  }

  buildServe(aim, q, err, isHuman, fault) {
    const actor = this.serveSide === 1 ? this.p : this.cpu;
    const prof = isHuman ? this.prof : this.oppProfile;
    const b = serveBall(actor, this.serveContactAt);
    const from = {x:b.x, y:b.y, z:b.z};
    const second = this.serveTrial === 2;
    let tx = -this.boxSide * 1.95 + clamp(aim, -1, 1) * 1.0;
    let tz = -this.serveSide * (second ? 4.5 + .55 * q : 4.95 + .8 * q);
    if (isHuman) { tx += err * 1.8; tz += err * 3.6; }
    if (fault) {
      if (fault.reason === 'out') {
        if (this.rand() < .55) tx += Math.sign(tx || 1) * 3.6;
        else tz += Math.sign(tz || 1) * 2.2;
      }
    }
    const base = second ? 23 + 4.5 * q : 27 + 7 * q;
    const speed = base * clamp(prof.power, .86, 1.16) * this.surf.pace * (isHuman ? 1 : .9);
    const dist = Math.hypot(tx - from.x, tz - from.z), time = dist / Math.max(18, speed);
    const f = flight(from, tx, tz, time, true);
    const bp = bounceParams(this.surf);
    let floor = second ? .16 : .13;
    if (isHuman) floor -= Math.max(0, err - .03) * 2.4;
    if (fault && fault.reason === 'net') {
      f.clearance = -.06; f.forcedFault = true;
    } else if (f.clearance < floor) {
      const span = f.tn * (time - f.tn);
      if (span > 0) {
        const extra = 2 * (floor - f.clearance) / span;
        f.g += extra; f.vy += extra * time / 2; f.clearance = floor;
      }
    }
    setBounce(f, {...bp, targetY:.9, contactZ:Math.sign(tz) * 11.9});
    f.isServe = true; f.boxSide = this.boxSide; f.launch = speed; f.netTime = f.tn; f.serveTrial = this.serveTrial;
    return f;
  }
  serveContact() {
    const pd = this.pending; this.pending = null;
    if (!pd) return;
    const isHuman = this.serveSide === 1;
    const trial = this.serveTrial;
    const q = clamp(pd.power ?? .68, .3, 1);
    const err = isHuman ? pd.error : 0;
    const sweet = isHuman && Math.abs(err) < this.sweetRange;
    const rim = isHuman && Math.abs(err) > .12 * this.prof.control;
    const f = this.buildServe(clamp(pd.dir || 0, -1, 1), q, err, isHuman, isHuman ? null : this.cpuServeErr);
    const net = f.clearance < 0, inBox = legal(f.x, f.z, this.boxSide);
    const letBall = net && inBox && !f.forcedFault && f.clearance > -.035;
    if (letBall) {
      this.emit('let', {side:this.serveSide, reason:'擦网重发', trial});
      this.phase = 'let'; this.t = 0; this.ball = null; this.f = null;
      return;
    }
    if (net || !inBox) {
      const reason = net ? '下网' : '出界';
      if (trial === 1) {
        this.serveTrial = 2;
        this.phase = 'fault'; this.t = 0; this.ball = null; this.f = null;
        this.p.serve = this.cpu.serve = false;
        this.emit('fault', {side:this.serveSide, reason, trial:1, second:false, net});
      } else {
        if (isHuman) this.matchStats.doubleFaults++; else this.matchStats.cpuDoubleFaults++;
        this.emit('doubleFault', {side:this.serveSide, reason, net});
        this.awardPoint(-this.serveSide, '双误', {net});
      }
      return;
    }
    // Good serve: the point is live.
    this.serveTrial = 1;
    this.f = f; this.hitter = this.serveSide; this.t = 0; this.phase = 'flight';
    this.rallyHits = 1; this.chain = 1; this.cpuSwung = false; this.cpuMissed = false; this.missed = false; this.pending = null;
    const b = serveBall(isHuman ? this.p : this.cpu, this.serveContactAt);
    const actor = this.serveSide === 1 ? this.p : this.cpu;
    Object.assign(actor, {hitAge:0, serve:true, overhead:true, contact:{...b}, sideHit:isHuman ? this.opt.hand : 1, hitHeight:b.y, wind:0, drive:0});
    this.speed = Math.round(3.6 * Math.hypot(f.vx, f.vz));
    if (isHuman) this.matchStats.humanHits++; else this.matchStats.cpuHits++;
    this.emit('hit', {side:this.serveSide, stroke:isHuman ? this.opt.hand : 1, shot:'发球', action:'serve', serve:true, overhead:true, isServe:true, q, power:q, sweet, rim:false, x:f.x, z:f.z, error:err, speed:this.speed, position:{...b}, trial, firstServe:trial === 1});
    this.intercept = incomingBall(f, f.contact);
    if (this.serveSide === 1) this.setupCpuReception(f, true);
    else this.setupHumanReception(f);
  }

  setupCpuReception(f, serve = false) {
    const c = this.cpu, prof = this.oppProfile;
    this.intercept = incomingBall(f, f.contact);
    const react = clamp((serve ? .17 : .15) - (prof.speed - 1) * .24, .05, .27);
    const top = 6.9 * prof.speed * (serve ? 1.04 : 1);
    const side = Math.sign(this.intercept.x - c.x) || 1;
    const tx = this.intercept.x - side * (serve ? .8 : .95), tz = this.intercept.z + .42;
    this.cpuRun = {x:tx, z:tz}; this.cpuReact = react; this.cpuTop = top; this.cpuSide = side;
    const trouble = !f.isServe && (!legal(f.x, f.z, 0) || f.clearance < 0);
    this.ballTrouble = trouble;
    const move = top * Math.max(0, f.contact - react), reach = serve ? .62 : 1.28;
    this.cpuWillMiss = !trouble && Math.hypot(tx - c.x, tz - c.z) > move + reach;
  }
  setupHumanReception(f) {
    this.intercept = incomingBall(f, f.contact);
    const x = this.intercept.x;
    this.sideWanted = Math.abs(x) > .3 ? (Math.sign(x) || 1) : 1;
    this.wide = Math.abs(x) > 3.55; this.wideDir = this.sideWanted;
    this.missed = false; this.pending = null;
    // A real receiver reads the shot before pushing off. Without this short
    // read delay a wide corner ball is always tracked down, so the CPU could
    // never hit a winner even when the player is caught on the other side.
    this.humanReact = f.isServe ? .18 : .15;
  }

  humanContact() {
    const pd = this.pending; this.pending = null;
    if (!pd) return;
    const b = this.ball, p = this.p, side = pd.side, g = pd.g || {};
    const error = pd.error, ext = p.dive ? (p.dive.extension || 0) : 0;
    const wide = Math.abs(b.x - p.x - side * (1.14 + .48 * ext)) > .34 + .32 * ext || Math.abs(b.z - p.z + .47) > 1.32;
    const high = b.y < .16 || b.y > 3.35;
    if (wide || high) { this.whiff(side, false, '未够到球'); return; }
    const q = clamp(g.power ?? pd.power, .06, 1);
    const rim = Math.abs(error) > .12 * this.prof.control, sweet = Math.abs(error) < this.sweetRange;
    const lob = !g.overhead && !!g.lift, slice = !lob && !!g.slice;
    // A ball bouncing above shoulder height is taken as an overhead smash.
    const overhead = b.y > 1.78;
    const u = rim ? q * .53 : q;
    const aim = clamp(g.dir ?? pd.dir ?? 0, -1, 1);
    const x = overhead ? clamp(aim * 2.9 - side * error * 8, -4.1, 4.1) : clamp(aim * 3.15 - side * error * 10, -4.65, 4.65);
    const z = overhead ? -(6.0 + 4.0 * u + (sweet ? .3 : 0)) : slice ? -(3.55 + 3.4 * u) / (this.prof.slice || 1) : lob ? -(6.4 + 3.0 * u) : -(5.0 + 5.6 * u + (sweet ? .32 : 0));
    const f = this.f = overhead ? smashPath(b, x, z, u, sweet, this.prof, this.surf) : drivePath(b, x, z, u, sweet, rim, lob, slice, this.prof, this.surf);
    this.hitter = 1; this.t = 0; this.rallyHits = (this.rallyHits || 0) + 1; this.chain = this.rallyHits;
    this.cpuSwung = false; this.cpuMissed = false; this.cpuWillMiss = false;
    this.matchStats.humanHits++;
    const shot = overhead ? '高压扣杀' : lob ? '挑高球' : slice ? '切削放短' : side === this.opt.hand ? '正手' : '反手';
    const saved = !!ext || p.slide > .25;
    Object.assign(p, {hitAge:0, swingSide:side, hitHeight:b.y, contact:{...b}, overhead, lob, slice, rim, force:u, serve:false});
    this.speed = Math.round(3.6 * Math.hypot(f.vx, f.vz));
    this.setupCpuReception(f, false);
    this.emit('hit', {side:1, stroke:side, shot, action:'match', save:saved, overhead, slice, lob, q:u, power:q, sweet, rim, x, z, error, speed:this.speed, position:{...b}});
  }

  cpuStrike(b, fIn) {
    const c = this.cpu, prof = this.oppProfile;
    const pressure = clamp((this.rallyHits || 0) * .03, 0, .2);
    const humanSide = this.p.x > .45 ? 1 : this.p.x < -.45 ? -1 : (this.rand() < .5 ? -1 : 1);
    let aim = this.rand() < .72 ? -humanSide : 0;
    let tx = clamp(aim * (1.9 + this.rand() * 1.6), -3.85, 3.85);
    if (this.rand() < .12) tx *= .25;
    const q = clamp(.5 + this.rand() * .27 + (prof.power - 1) * .9 + (prof.smash > 1.02 ? .06 : 0) - pressure * .25, .3, 1);
    let tz = clamp(5.9 + this.rand() * 4.3 + clamp((prof.control - 1) * 4, -.6, .8), 5.5, 11.0);
    let lob = false, slice = false;
    if (prof.slice > 1.04 && this.rand() < .16) { slice = true; tz = clamp(3.8 + this.rand() * 2.4, 3.2, 6.6); tx *= .55; }
    else if (this.rand() < .06) { lob = true; tz = clamp(8.4 + this.rand() * 1.8, 8, 10.8); }
    // Occasional CPU unforced error, more likely when the opponent's control
    // is low or when this rally has been stretched.
    // Long rallies raise the risk of a mistake, just as they do on tour: the
    // better the player's control, the longer they can sustain a rally.
    const errP = clamp(.03 + (1 - (prof.control || 1)) * .36 + pressure * .24, .01, .32);
    let fault = null;
    if (this.rand() < errP) {
      if (this.rand() < .42) fault = 'net';
      else if (this.rand() < .56) { tz = 11.95 + this.rand() * 1.0; }
      else { tx = Math.sign(tx || 1) * (4.25 + this.rand() * .55); }
    }
    const f = drivePath(b, tx, tz, q, false, false, lob, slice, prof, this.surf);
    if (fault === 'net') f.clearance = -.05;
    this.f = f; this.hitter = -1; this.t = 0; this.rallyHits = (this.rallyHits || 0) + 1; this.chain = this.rallyHits;
    this.matchStats.cpuHits++;
    if (this.rallyHits >= 2) this.matchStats.bestRally = Math.max(this.matchStats.bestRally, this.rallyHits);
    this.speed = Math.round(3.6 * Math.hypot(f.vx, f.vz));
    const cside = Math.sign(tx - c.x) || -1;
    Object.assign(c, {hitAge:0, swingSide:cside, hitHeight:b.y, contact:{...b}, overhead:false, lob, slice, rim:false, force:q, serve:false});
    this.setupHumanReception(f);
    this.emit('hit', {side:-1, stroke:cside, shot:lob ? '挑高球' : slice ? '切削放短' : cside === 1 ? '正手' : '反手', action:'match', save:false, overhead:false, slice, lob, q, power:q, sweet:false, rim:false, x:f.x, z:f.z, error:0, speed:this.speed, position:{...b}, fault});
  }

  awardPoint(winnerSide, reason, extra = {}) {
    if (this.phase === 'point' || this.phase === 'end') return;
    const winnerIdx = winnerSide === 1 ? 0 : 1;
    const res = this.scorer.award(winnerIdx);
    this.winner = winnerSide; this.phase = 'point'; this.t = 0; this.pointReason = reason; this.lastResult = res;
    this.pending = null; this.pending = null;
    this.matchStats.points[winnerIdx]++;
    if (reason === 'ACE') { if (winnerSide === 1) this.matchStats.aces++; else this.matchStats.cpuAces++; }
    if (reason === '双误') { /* counted when the double fault happened */ }
    if (reason === '出界' || reason === '触网') { if (winnerSide === -1) this.matchStats.humanErrors++; else this.matchStats.cpuErrors++; }
    if (this.rallyHits >= 2) this.matchStats.bestRally = Math.max(this.matchStats.bestRally, this.rallyHits);
    this.best = Math.max(this.best || 0, this.rallyHits || 0);
    this.p.serve = this.cpu.serve = false;
    // Never leave a finished point frozen in a diving / sliding pose behind
    // the point banner or the end-of-match card.
    this.p.dive = null; this.p.slide = 0; this.p.slideAt = null; this.p.dx = this.p.dz = 0;
    if (!this.ball) this.ball = {x: clamp(this.f ? this.f.x : 0, -3.8, 3.8), y: .065, z: this.f ? clamp(this.f.z, -11.5, 11.5) : 11.9};
    this.emit('point', {winner:winnerSide, reason, result:res, summary:res.summary, context:res.context, server:this.serveSide, rally:this.rallyHits || 0, extra});
  }
  handleNet() {
    const f = this.f, x = f.from.x + f.vx * f.tn;
    this.emit('net', {side:this.hitter, x, serve:!!f.isServe});
    if (f.isServe) { this.handleServeFault('下网'); return; }
    this.awardPoint(-this.hitter, '触网');
  }
  handleServeFault(reason) {
    if (this.serveTrial === 1) {
      this.serveTrial = 2; this.phase = 'fault'; this.t = 0; this.ball = null; this.f = null;
      this.emit('fault', {side:this.serveSide, reason, trial:1, second:false, net:reason === '下网'});
    } else {
      this.emit('doubleFault', {side:this.serveSide, reason, net:reason === '下网'});
      this.awardPoint(-this.serveSide, '双误', {net:reason === '下网'});
    }
  }
  handleBounce() {
    const f = this.f;
    const good = f.isServe ? legal(f.x, f.z, f.boxSide) : legal(f.x, f.z, 0);
    this.emit('bounce', {x:f.x, z:f.z, good, side:this.hitter, serve:!!f.isServe});
    if (good) return false;
    if (f.isServe) { this.handleServeFault('出界'); return true; }
    this.awardPoint(-this.hitter, '出界');
    return true;
  }
  moveHuman(dt) {
    const p = this.p, dest = this.intercept, f = this.f;
    const meeting = dest ? incomingBall(f, this.pending ? this.pending.at : Math.max(this.t, f.contact)) : null;
    const wide = this.wide;
    const target = dest ? (wide ? .58 * this.sideWanted : meeting.x - 1.14 * this.sideWanted) : 0;
    const dx = target - p.x;
    const reach = dest ? clamp(meeting.z - dest.z, -.44, .51) : 0;
    const dz = (dest ? dest.z + .47 + reach : 11.9) - p.z;
    const pf = this.prof, sf = this.surf;
    const sprint = (dest ? 15 : 6) * pf.speed;
    const top = (p.slideAt != null ? 8.0 * sf.slide * pf.slide : wide ? 6.6 : 5.15) * pf.speed;
    p.dx = clamp(dx * sprint, -top, top); p.dz = clamp(dz * sprint, -6, 6);
    if (p.hitAge < .19 || (dest && this.t < (this.humanReact ?? 0))) p.dx = p.dz = 0;
    p.x += p.dx * dt; p.z += p.dz * dt; p.step += dt * Math.hypot(p.dx, p.dz) * 3;
    if (dest && wide) advanceDive(this, p, dest);
    else advanceDive(this, p, null);
    if (dest && !wide && p.slideAt == null && this.left <= .28 && this.left > .03 && Math.abs(dx) > .9) {
      p.slideAt = this.clock + this.left - .08; p.slideDir = this.sideWanted;
      this.emit('slide', {x:p.x, side:this.sideWanted});
    }
  }
  recoverHuman(dt) {
    const p = this.p;
    const dx = -p.x * .8, dz = 11.9 - p.z;
    p.dx = clamp(dx * 6, -5, 5); p.dz = clamp(dz * 6, -4, 4);
    if (p.hitAge < .19) p.dx = p.dz = 0;
    p.x += p.dx * dt; p.z += p.dz * dt; p.step += dt * Math.hypot(p.dx, p.dz) * 3;
    advanceDive(this, p, null);
  }
  moveCpu(dt) {
    const c = this.cpu, run = this.cpuRun || {x:0, z:-12.2};
    if (this.t >= this.cpuReact) {
      const dx = run.x - c.x, dz = run.z - c.z, top = this.cpuTop || 6.6;
      c.dx = clamp(dx * 13, -top, top); c.dz = clamp(dz * 12, -6, 6);
      if (c.hitAge < .19) c.dx = c.dz = 0;
      c.x += c.dx * dt; c.z += c.dz * dt; c.step += dt * Math.hypot(c.dx, c.dz) * 3;
    } else { c.dx = c.dz = 0; }
  }
  recoverCpu(dt) {
    const c = this.cpu;
    c.dx = clamp((-0.8 - c.x) * 7, -4.4, 4.4); c.dz = clamp((-12.2 - c.z) * 7, -3.5, 3.5);
    if (c.hitAge < .19) c.dx = c.dz = 0;
    c.x += c.dx * dt; c.z += c.dz * dt; c.step += dt * Math.hypot(c.dx, c.dz) * 3;
  }
  animateFeet(dt) {
    for (const a of [this.p, this.cpu]) {
      if (a.slideAt != null) {
        const brake = this.clock - a.slideAt;
        a.slide = Math.max(0, 1 - (brake / .27) ** 2);
        if (brake > .27) { a.slideAt = null; a.slide = 0; }
      }
    }
  }
  step(dt) {
    const p = this.p, c = this.cpu;
    this.clock += dt; this.t += dt;
    p.hitAge += dt * (p.contact ? 1.08 + .24 * (p.force || 0) : 1.18);
    c.hitAge += dt * (c.contact ? 1.08 + .24 * (c.force || 0) : 1.18);
    if (this.phase === 'setup') {
      p.wind = Math.max(0, p.wind - dt * 4); c.wind = Math.max(0, c.wind - dt * 4);
      this.animateFeet(dt);
      if (this.t >= 0) this.beginServe();
      return;
    }
    if (this.phase === 'ready') {
      p.serve = true; p.wind = clamp(.18 + Math.sin(this.clock * 2.2) * .04, .1, .3);
      c.wind = 0; return;
    }
    if (this.phase === 'toss') {
      const actor = this.serveSide === 1 ? p : c;
      actor.serve = true;
      this.ball = serveBall(actor, this.t);
      actor.load = clamp(this.t / .74, 0, 1);
      actor.wind = clamp(.2 + this.t * .88, 0, 1);
      if (this.serveSide === -1) {
        if (!this.pending && this.t >= .93) {
          this.pending = {serve:true, side:1, dir:this.cpuServeAim, power:this.cpuServePower, error:0, start:this.t, at:this.serveContactAt, CPU:true};
          this.emit('swing', {side:-1, dir:this.cpuServeAim, power:this.cpuServePower, error:0, serve:true});
        }
        if (this.pending && this.t >= this.pending.at) { this.serveContact(); return; }
      } else {
        if (this.pending && this.t >= this.pending.at) { this.serveContact(); return; }
        if (!this.pending && this.t > 1.34) {
          this.whiff(this.opt.hand, true, '未击中抛球');
          this.handleServeFault('未击中抛球');
          return;
        }
      }
      return;
    }
    if (this.phase === 'fault' || this.phase === 'let') {
      this.ball = null; p.serve = c.serve = false; p.wind = Math.max(0, p.wind - dt * 4);
      if (this.t >= (this.phase === 'fault' ? 1.0 : .8)) {
        if (this.serveTrial === 1 && this.phase === 'fault') this.serveTrial = 2;
        this.resumeServe(this.phase === 'fault' ? .55 : .45);
      }
      return;
    }
    if (this.phase === 'point') {
      p.wind = Math.max(0, p.wind - dt * 5); c.wind = Math.max(0, c.wind - dt * 5);
      this.animateFeet(dt);
      if (this.t >= 2.25) {
        if (this.scorer.finished) {
          this.phase = 'end'; this.t = 0;
          this.emit('end', {winner:this.winner, summary:this.scorer.summary(), result:this.lastResult, score:this.scorer.snapshot(), stats:{...this.matchStats}});
        } else {
          this.preparePoint(1.15);
        }
      }
      return;
    }
    if (this.phase === 'end') {
      p.wind = Math.max(0, p.wind - dt * 4); c.wind = Math.max(0, c.wind - dt * 4);
      this.animateFeet(dt);
      return;
    }
    if (this.phase !== 'flight' || !this.f) return;
    const f = this.f;
    this.ball = incomingBall(f, this.t);
    if (this.hitter === -1) {
      this.moveHuman(dt);
      const prep = clamp((1.28 - this.left) / .96, 0, 1);
      p.load = prep;
      p.wind = this.opt.motion ? Math.max(this.wind || 0, prep * (this.opt.simple ? 1 : .88)) : prep;
      p.drive = this.pending ? clamp(.31 + .69 * (this.t - this.pending.start) / Math.max(.001, this.pending.at - this.pending.start), 0, 1) : 0;
      this.recoverCpu(dt); c.wind = Math.max(0, c.wind - dt * 4);
    } else {
      this.moveCpu(dt);
      const prep = clamp((1.28 - this.left) / .96, 0, 1);
      c.load = prep; c.wind = prep;
      this.recoverHuman(dt); p.wind = Math.max(0, p.wind - dt * 4); p.drive = 0; p.load = 0;
    }
    this.animateFeet(dt);
    const netTime = f.netTime ?? f.tn;
    if (this.t >= netTime && this.t - dt < netTime && f.clearance < 0) { this.handleNet(); return; }
    if (this.t >= f.time && this.t - dt < f.time) { if (this.handleBounce()) return; }
    if (this.hitter === 1) {
      if (!this.cpuSwung && this.t >= f.contact) {
        this.cpuSwung = true;
        const b = incomingBall(f, f.contact);
        const dist = Math.hypot(b.x - c.x, b.z - c.z);
        if (this.cpuWillMiss || this.ballTrouble || dist > 1.8) {
          this.cpuMissed = true;
          this.emit('miss', {side:-1, reason:'对手没够到'});
        } else {
          this.cpuStrike(b, f);
          return;
        }
      }
    } else {
      if (this.pending && this.t >= this.pending.at) { this.humanContact(); return; }
      if (this.left < -this.grace) this.missed = true;
    }
    if (this.phase === 'flight' && this.f === f && this.t >= f.second) {
      const ace = f.isServe && (this.rallyHits || 0) <= 1 && this.hitter === this.serveSide;
      const reason = ace ? 'ACE' : this.hitter === 1 ? '对手未接到' : '未接到球';
      this.awardPoint(this.hitter, reason);
    }
  }
}
