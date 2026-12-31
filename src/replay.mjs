/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import { clamp } from './match.mjs';

// This buffer contains exclusively game-space values. It never receives video or poses.
function state(m) {
  const {
    clock,
    t,
    phase,
    rally,
    winner,
    hitter,
    missed
  } = m;
  return {
    clock,
    t,
    phase,
    rally,
    winner,
    hitter,
    missed,
    server: m.server,
    portals: m.stats.portals,
    ball: m.ball ? {
      ...m.ball
    } : null,
    count: m.count,
    p: {
      ...m.p, live:null, dive:m.p.dive?{...m.p.dive}:null
    },
    cpu: {
      ...m.cpu
    },
    opt: {
      enhanced:m.opt.enhanced, hand: m.opt.hand
    },
    left: 99,
    target: null,
    incoming: false
  };
}
export class Replay {
  constructor() {
    this.reset();
  }
  reset() {
    this.best = null;
    this.rating = -1;
    this.pending = [];
    this.nextTick = 0;
    this.speed = .65;
    this.paused = false;
    this.position = 0;
    this.frames = null;
  }
  sample(m, force = false) {
    if (!force && m.clock < this.nextTick) return;
    this.nextTick = m.clock + 1 / 70;
    this.pending.push(state(m));
    while (this.pending[0].clock < m.clock - 8.8) this.pending.shift();
  }
  event(type, m) {
    if (type === 'setup' || type === 'fault') {
      this.pending = [];
      this.nextTick = 0;
      return;
    }
    if (type === 'hit' || type === 'bounce') this.sample(m, true);
    if (type === 'point' && m.rally > 0 && this.pending.length > 1) {
      this.sample(m, true);
      const score = m.rally + (m.winner === 1 ? 8 : 0) + (m.reason === '制胜分' ? 3 : 0);
      if (score >= this.rating) {
        this.rating = score;
        this.best = this.pending.slice();
      }
    }
  }
  play() {
    var _this$best;
    if (!((_this$best = this.best) !== null && _this$best !== void 0 && _this$best.length)) return false;
    this.frames = this.best;
    this.start = this.frames[0].clock;
    this.duration = this.frames[this.frames.length-1].clock - this.start + .75;
    this.position = 0;
    this.paused = false;
    this.speed = .65;
    return true;
  }
  seek(f) {
    this.position = this.duration * clamp(f, 0, 1);
  }
  advance(dt) {
    if (!this.paused) this.position += dt * this.speed;
    if (this.position >= this.duration) {
      this.position = this.duration;
      this.paused = true;
    }
    const t = this.start + this.position;
    let lo = 0,
      hi = this.frames.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (this.frames[mid].clock <= t) lo = mid;else hi = mid - 1;
    }
    const a = this.frames[lo],
      b = this.frames[lo + 1];
    if (!b) return {
      ...a,
      t: t - a.clock,
      clock: t
    };
    if (a.phase !== b.phase || a.hitter !== b.hitter) return a;
    const f = clamp((t - a.clock) / Math.max(.0001, b.clock - a.clock), 0, 1);
    const lerp = (x, y) => x + (y - x) * f;
    const joint = (p, q) => {
      if (!p || !q) return null;
      const out = {
        ...p
      };
      for (const k of ['x', 'y', 'z', 'dx', 'dz', 'wind', 'step', 'hitAge', 'drive']) if (Number.isFinite(q[k]) && Number.isFinite(p[k])) out[k] = lerp(p[k], q[k]);
      return out;
    };
    return {
      ...a,
      clock: t,
      t: lerp(a.t, b.t),
      p: joint(a.p, b.p),
      cpu: joint(a.cpu, b.cpu),
      ball: joint(a.ball, b.ball)
    };
  }
}
