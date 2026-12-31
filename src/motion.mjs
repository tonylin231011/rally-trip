/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import { clamp } from './match.mjs';
// Landmarks are anatomical. Mirror horizontal coordinates once at this boundary.
const visible = p => {
  var _p$visibility;
  return p && Number.isFinite(p.x + p.y) && ((_p$visibility = p.visibility) !== null && _p$visibility !== void 0 ? _p$visibility : 1) > .44 && p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1;
};

// Require a continuous dwell. A stationary wrist only activates each control once.
export class HandPointer {
  constructor() {
    this.reset();
  }
  reset(ms = -1000) {
    this.point = null;
    this.target = null;
    this.committed = null;
    this.ready = ms + 450;
    this.time = -Infinity;
    this.since = 0;
  }
  move(arm, ms) {
    const dx = clamp(.5 + arm.x / arm.width * .69, .024, .976);
    const dy = clamp(.50 - arm.y / arm.width * .63, .024, .976);
    if (ms - this.time > 260 || !this.point) {
      this.point = {
        x: dx,
        y: dy
      };
      this.target = null;
      this.since = ms;
    } else {
      const p = this.point;
      const speed = Math.hypot(dx - p.x, dy - p.y);
      const alpha = 1 - Math.exp(-(ms - this.time) / (speed > .08 ? 42 : 98));
      p.x += (dx - p.x) * alpha;
      p.y += (dy - p.y) * alpha;
    }
    this.time = ms;
    return this.point;
  }
  dwell(button, ms) {
    if (this.target !== button) {
      this.target = button;
      this.since = ms;
    }
    if (this.committed !== button) this.committed = null;
    if (!button || this.committed || ms < this.ready) return 0;
    const progress = clamp((ms - Math.max(this.since, this.ready)) / 1050, 0, 1);
    if (progress === 1) this.committed = button;
    return progress;
  }
}
export function measure(lm, hand = 1, aspect = 4 / 3) {
  if (!lm || !visible(lm[11]) || !visible(lm[12])) return null;
  const h = hand === 1 ? 16 : 15,
    w = lm[h],
    e = lm[h - 2],
    a = lm[11],
    b = lm[12];
  if (!visible(w)) return null;
  const cx = (a.x + b.x) / 2,
    cy = (a.y + b.y) / 2;
  const width = Math.hypot(b.x - a.x, (b.y - a.y) / aspect);
  if (width < .048 || width > .7) return null;
  return {
    width,
    cx,
    cy,
    x: cx - w.x,
    y: (cy - w.y) / aspect,
    z: ((a.z || 0) + (b.z || 0)) / 2 - (w.z || 0),
    elbow: visible(e) ? cx - e.x : 0,
    px: 1 - w.x,
    py: w.y,
    raise: (cy - w.y) / aspect / width
  };
}
// Coordinates increase to the right and upwards. A straight diagonal
// has zero deviation from its chord, unlike a curved cross-court stroke.
export function strokeIntent(path,min) {
  const a=path[0], b=path[path.length-1], dx=b.x-a.x, dy=b.y-a.y;
  const lift=dy>=min && dy>Math.abs(dx)*2.25;
  const len=Math.hypot(dx,dy);
  let bend=0;
  if(!lift && Math.abs(dx)>=min){
    for(const p of path){
      const u=(p.x-a.x)/dx;
      if(u>.12 && u<.88) bend=Math.max(bend,Math.abs(p.y-a.y-u*dy)*Math.abs(dx)/len);
    }
  }
  const cross=bend>Math.max(min*.28,len*.16);
  return {lift,cross,dir:lift && Math.abs(dx)<dy*.55?0:Math.sign(dx)};
}

// Arm immediately. Samples arriving before contact can refine the same shot.
// Track extent and the fastest sustained segment, not a single noisy frame.
// Camera coordinates are fractions of the image or multiples of shoulder width.
function track(reader,gesture,path,min,ms,frame=false){
  reader.pending={gesture,path,min,frame,until:ms+210};
  refine(reader,null,ms);
  return gesture;
}
function refine(reader,p,ms){
  const t=reader.pending;
  if(!t || ms>t.until){reader.pending=null;return}
  const {path,min,frame,gesture}=t;
  if(p) path.push(p);
  const a=path[0],b=path[path.length-1];
  const unit=frame ? .1 : min/.46;
  let width=0,rise=0,down=0,range=0,peak=0,upSteps=0;
  for(let i=1;i<path.length;i++){
    const s=path[i],prev=path[i-1];
    width=Math.max(width,Math.abs(s.x-a.x));
    rise=Math.max(rise,s.y-a.y);
    down+=Math.max(0,prev.y-s.y);
    if(s.y-prev.y>.09*unit)upSteps++;
    const dist=o=>Math.hypot(s.x-o.x,s.y-o.y,frame?0:(s.z-o.z)*.45);
    range=Math.max(range,dist(a));
    let j=i-1;
    while(j>0 && s.t-path[j].t<65)j--;
    peak=Math.max(peak,dist(path[j])*1000/Math.max(frame?45:60,s.t-path[j].t));
  }
  const amplitude=clamp(range/unit/(frame?3.15:2.05),0,1);
  const speed=clamp(peak/unit/(frame?22:12),0,1);
  gesture.power=clamp(.09+.49*amplitude+.42*speed,.16,1);
  const dy=b.y-a.y, dx=b.x-a.x;
  gesture.range=range;
  // A sweep through the body carries more information than the first
  // patch of motion (often a moving shoulder in the wide camera view).
  if(frame && Math.abs(dx)>.065 && Math.abs(dx)>Math.abs(dy)*.52)
    gesture.side=-Math.sign(dx);
  // A rising drive is normal. Require sustained, nearly vertical travel for a lob.
  gesture.lift=upSteps>=2 && b.t-a.t>=80 && dy>unit*(frame?1.45:.92) && width<dy*.36 &&
    down<dy*.16 && rise-dy<dy*.1;
  gesture.cross=!gesture.lift && Math.abs(dx)>Math.max(min*1.6,Math.abs(dy)*1.2) &&
    strokeIntent(path,min).cross;
  gesture.dir=gesture.lift?0:Math.abs(dx)>Math.max((frame?.18:.25)*unit,Math.abs(dy)*.42)?Math.sign(dx):0;
}

export class SwingReader {
  constructor() {
    this.scale = 0;
    this.gain = 1;
    this.reset();
  }
  reset() {
    this.queue = []; this.pending = null;
    this.idle = true;
    this.overhead=false;
    this.last = -1e5;
    this.previous = null;
    this.slowAt = 0;
  }
  rearm(){
    this.idle=true;
    this.pending=null;
    this.queue=this.previous?[this.previous]:[];
  }
  read(m, ms, compact = false) {
    if (!m) {
      this.queue = []; this.pending = null;
      this.previous = null;
      return;
    }
    if (!this.previous || ms - this.previous.t > 340) {
      this.queue = []; this.pending = null;
      this.previous = null;
      this.scale = m.width;
    }
    this.scale = .95 * this.scale + .05 * clamp(m.width, this.scale * .73, this.scale * 1.22);
    const s = this.scale;
    const prev = this.previous;
    const p = {
      t: ms,
      x: m.x / s,
      y: m.y / s,
      z: m.z / s,
      e: m.elbow / s
    };
    if (prev) {
      if (ms <= prev.t) return;
      const fac = clamp((ms - prev.t) / 54, .45, .93);
      for (const k of ['x', 'y', 'z', 'e']) p[k] = prev[k] + fac * (p[k] - prev[k]);
    }
    this.previous = p;
    this.queue.push(p);
    // Keep the immediately preceding sample even at 3–5 Hz. Longer gaps
    // are treated as a fresh pose, never as a stroke across an occlusion.
    while (this.queue.length > 2 && ms - this.queue[0].t > 205) this.queue.shift();
    if (!prev) return;
    const speed = Math.hypot(p.x - prev.x, p.y - prev.y) * 1000 / Math.max(ms - prev.t, 20);
    if (!this.idle) {
      refine(this,p,ms);
      if (speed > 1.85) this.slowAt = ms;
      if (ms - this.last > 450 && ms - this.slowAt > 85) {
        this.idle = true;
        this.queue = [p];
      }
      return;
    }
    const start = this.queue[0],
      dt = (ms - start.t) / 1000;
    if (dt < .055 || p.y < -1.42 || p.y > 1.75) return;
    const dx = p.x - start.x,
      dy = p.y - start.y,
      dz = p.z - start.z,
      de = p.e - start.e;
    const threshold = (compact ? .3 : .46) / this.gain;
    const lateral = Math.abs(dx) > threshold && Math.abs(dx) / dt > (compact ? 1.84 : 2.42);
    const forward = dz > .34 && dy > threshold * .58 && dy / dt > 1.36;
    const high = dy > threshold * 1.25 && dy / dt > 2.75;
    const down = this.overhead && start.y>.38 && -dy>threshold && -dy/dt>2.2;
    if (!(lateral || forward || high || down) || Math.abs(dx) > (dt > .14 && Math.abs(de) > .24 ? 3.65 : 2.65) || Math.abs(dy) > 2.55) return;
    if (Math.abs(de) < .025 && Math.abs(dx) < threshold * 1.42 && !forward && !high && !down) return;
    this.idle = false;
    this.last = this.slowAt = ms;
    const dir = Math.abs(dx) > Math.max(.27, Math.abs(dy) * .59) ? Math.sign(dx) : 0;
    return track(this,{
      dir,
      side: Math.abs(start.x) > .31 ? Math.sign(start.x) : -dir
    },this.queue.slice(),threshold,ms);
  }
}

// A low-resolution, mirrored fallback. The two byte buffers are overwritten
// on every sample and are released when the user leaves the game.
export class FrameMotion {
  constructor(w = 96, h = 72) {
    this.w = w;
    this.h = h;
    this.prev = new Uint8Array(w * h);
    this.curr = new Uint8Array(w * h);
    this.changes = new Int8Array(w*h);
    this.candidate=null;
    this.time = -Infinity;
    this.last = -Infinity;
    this.first = null;
    this.activity = 0;
  }
  // A quick swing can finish between two camera frames. Hold that
  // evidence briefly so the full path wins if another sample arrives.
  takeFallback(now){
    const c=this.candidate;
    if(!c || now-c.time<(this.path && this.path.length>1 ? 165 : 88))return;
    this.candidate=null;
    if(now-c.time>360 || now-this.last<420)return;
    this.first=null;
    this.last=now;
    return c.gesture;
  }
  rearm(){
    this.candidate=null;
    this.last=-Infinity;
    this.first=null;
    this.pending=null;
  }
  read(pixels, now, compact = false) {
    const {
      prev,
      curr,
      w,
      h
    } = this;
    let count = 0,
      sx = 0,
      sy = 0,
      offset = 0;
    for (let i = 0; i < curr.length; i++) {
      const j = i * 4;
      curr[i] = pixels[j] + pixels[j + 1] * 2 + pixels[j + 2] >> 2;
      offset += curr[i] - prev[i];
    }
    offset /= curr.length;
    // Require local agreement so a smaller distant hand can count without
    // admitting isolated sensor noise or whole-frame exposure changes.
    const mask=this.changes;
    const threshold=Math.max(11,Math.abs(offset)*.55);
    for(let i=0;i<curr.length;i++){
      const d=curr[i]-prev[i], residual=d-offset;
      mask[i]=Math.abs(d)<threshold?0:residual>threshold?1:residual<-threshold?-1:0;
    }
    let plus=0,px=0,py=0,energy=0,solid=0;
    for(let y=2;y<h*.94;y++)for(let x=2;x<w-2;x++){
      const i=y*w+x,s=mask[i];
      if(!s)continue;
      const neighbors=(mask[i-1]===s)+(mask[i+1]===s)+(mask[i-w]===s)+(mask[i+w]===s);
      if(neighbors<2)continue;
      const similar=neighbors+(mask[i-w-1]===s)+(mask[i-w+1]===s)+
        (mask[i+w-1]===s)+(mask[i+w+1]===s);
      if(similar<5)continue;
      if(similar===8)solid++;
      if(s>0){plus++;px+=x;py+=y}
      count++;sx+=x;sy+=y;
      energy+=Math.abs(curr[i]-prev[i]-offset);
    }
    const gap = now - this.time;
    // Scattered low-light noise has no solid interior. Strong, narrow
    // contours (e.g. a wrist moving a couple of pixels) can still qualify.
    if(solid<2 && energy<count*28)count=0;
    // Hold the comparison frame while displacement is below the noise
    // floor. At 60 fps an edge may move less than one pixel per sample.
    const minCount=compact ? 10 : 14;
    if(count>=minCount || gap>=155){
      this.curr=prev;
      this.prev=curr;
      this.time=now;
    }
    const area = count / (w * h);
    this.activity = Math.min(1, area / .055);
    if (gap > 460 || area > .39) {
      this.candidate=null;
      this.pending=null;
      this.first = null;
      this.activity = 0;
      return;
    }
    const minus=count-plus;
    if(plus>=7 && minus>=7 && Math.min(plus,minus)>=count*.14 &&
       area<.24 && now-this.last>=420 && energy/count>=13){
      const dx=((sx-px)/minus-px/plus)/w;
      const dy=((sy-py)/minus-py/plus)/h;
      const range=Math.hypot(dx,dy);
      if(range>.054 && range<.83 && (!this.candidate || now-this.candidate.time>360)){
        // Bright and dark patches exchange signs on different backgrounds.
        // A single pair gives reliable travel, not a reliable handedness.
        this.candidate={time:now,gesture:{dir:0,side:0,range,
          power:clamp(.34+range*.9+Math.min(.20,area*5),.38,.89),singlePair:true}};
      }
    }
    if (count < minCount) {
      if (this.first && now - this.first.t > 130) this.first = null;
      return;
    }
    const x = 1 - sx / (count * w),
      y = sy / (count * h);
    const point={x,y:-y,t:now};
    refine(this,point,now);
    if (!this.first || now - this.first.t > 450) {
      this.path=[point];
      this.first = {
        x,
        y,
        t: now
      };
      return;
    }
    this.path.push(point);
    const dx = x - this.first.x,
      dy = y - this.first.y;
    if (now - this.first.t < 32 || now - this.last < 420) return;
    if (Math.hypot(dx, dy) < .019 && area < (compact ? .010 : .016)) return;
    const origin = this.first.x - .5;
    this.first = null;
    this.last = now;
    this.candidate=null;
    return track(this,{
      side: Math.abs(origin) > .085 ? Math.sign(origin) : -Math.sign(dx)
    },this.path.slice(),.055,now,true);
  }
}
