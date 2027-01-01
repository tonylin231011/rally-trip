import {Match,flight,baseSample as sample,clamp,R} from './match.mjs';
// Read the start of the drive before the full gesture classifier has finished.
// The wrist may already be crossing the body when the next frame arrives.
export class DriveReader {
  reset(){this.path=[];this.active=null}
  constructor(){this.reset()}
  read(pt,side,legacy){
    const a=this.path;
    while(a.length&&pt.stamp-a[0].stamp>155)a.shift();
    if(!a.length)this.active=null;
    a.push(pt);
    const start=a.find(p=>pt.stamp-p.stamp<=84)||a[0];
    const anchor=start===pt&&a.length>1?a[a.length-2]:start;
    const dt=(pt.stamp-anchor.stamp)/1000;
    if(dt<.025)return;
    const dx=pt.x-anchor.x,dy=pt.y-anchor.y,dz=pt.z-anchor.z;
    const inward=-dx*side;
    const speed=Math.hypot(dx,dy,.58*dz)/dt;
    const power=clamp(.14+speed*.135,.18,1);
    if(this.active&&pt.stamp-this.active.stamp<140){
      this.active.power=Math.max(this.active.power,power);
      return;
    }
    const prepared=Math.max(anchor.x*side,pt.x*side)>.12;
    const forward=dz>.19&&dy>-.13&&dz/dt>1.55;
    const drive=inward>.155&&inward/dt>1.65;
    const rise=dy>.32&&dy/dt>2.25&&Math.abs(dx)<dy*.55;
    // A pronounced high-to-low chop is a slice. A normal drive keeps priority
    // when the wrist moves both forward and down.
    const chop=dy<-.28&&-dy/dt>2.6&&Math.abs(dx)<-dy*1.25;
    if(!prepared||(!drive&&!forward&&!rise&&!chop&&!legacy))return;
    if(inward<-.09&&!forward&&!rise&&!chop)return;
    if(!drive&&!forward&&!rise&&!chop&&legacy.side!==side)return;
    this.active={side,stamp:pt.stamp,power:Math.max(power,legacy?.power||0),
      dir:clamp(dx/(.36+Math.max(0,dz)), -1,1),lift:rise&&dy>.49,
      slice:chop&&!drive&&!forward};
    return this.active;
  }
}
// Parameterize the same arc by distance, so drag never moves the landing spot.
// New lab paths use the physical bounce sampler below. The legacy formula is
// kept only for old callers that do not define afterVy.
export function returnBall(f,t){
  if(f.afterVy!=null)return incomingBall(f,t);
  if(t<=f.time)return sample(f,t+f.drag*t*(1-t/f.time));
  const b=sample(f,t),u=t-f.time;
  b.y=.065+f.bounceV*u-.5*f.afterG*u*u;
  const travel=f.retained*(-Math.expm1(-2.8*u))/2.8;
  b.x=f.x+f.vx*travel;b.z=f.z+f.vz*travel;
  return b;
}
// Incoming balls bounce like a real ball: the horizontal component keeps its
// heading and sheds speed to the court and to air drag, while the vertical
// component rebounds with the surface's restitution and falls under gravity.
// After the second bounce the ball keeps making smaller bounces and then rolls
// to rest, instead of hanging in the air or sliding at a fixed height.
export function incomingBall(f,t){
  if(t<f.time)return sample(f,t);
  if(f.afterVy==null){
    const u=t-f.time;
    const travel=-Math.expm1(-f.resistance*u)/f.resistance;
    return {x:f.x+f.afterX*travel,z:f.z+f.afterZ*travel,y:R+Math.max(0,u*(f.bounceV-.5*f.afterG*u))};
  }
  const g=f.g,k=f.resistance;
  let u=t-f.time,x=f.x,z=f.z,vx=f.afterVX,vz=f.afterVZ,vy=f.afterVy;
  for(let n=0;n<4;n++){
    const rise=vy/g;
    if(rise<.035)break;
    const air=2*rise;
    if(u<=air){
      const travel=(1-Math.exp(-k*u))/k;
      return {x:x+vx*travel,z:z+vz*travel,y:R+Math.max(0,vy*u-.5*g*u*u)};
    }
    const travel=(1-Math.exp(-k*air))/k,decay=Math.exp(-k*air);
    x+=vx*travel;z+=vz*travel;vx*=decay*.84;vz*=decay*.84;vy*=.54;u-=air;
  }
  // Rolling: exponential friction only, on the ground.
  const roll=(1-Math.exp(-Math.max(0,u)*2.6))/2.6;
  return {x:x+vx*roll,z:z+vz*roll,y:R};
}
// Shared bounce constants. Court surfaces change both the vertical kick and
// how much forward speed survives the bounce.
export function bounceParams(surf=NEUTRAL_SURFACE,boost=1){
  return {
    rest:clamp(.78*(surf.bounce??1)*boost,.42,1.02),
    keep:clamp(.78*(surf.carry??1),.58,.93),
    drag:clamp(.34+(surf.resistance||0),.18,.58)
  };
}
export function bounceTravel(u,k){return (1-Math.exp(-k*u))/k}
function bounceContactU(vy,g,height){
  // Descending crossing of the requested contact height. If the bounce is
  // too low to reach it, meet the ball near the top of its arc instead.
  const maxY=R+vy*vy/(2*g),want=R+Math.max(.18,height);
  const target=Math.min(want,R+(maxY-R)*.9),disc=vy*vy-2*g*(target-R);
  const u=(vy+Math.sqrt(Math.max(0,disc)))/g;
  return clamp(u,.045,1.9*vy/g);
}
function contactU(f,targetY=.94,contactZ=null){
  const g=f.g,vy=f.afterVy,rise=f.rise,k=f.resistance;
  let u=null;
  if(contactZ!=null){
    const dir=Math.sign(f.afterVZ),v=Math.abs(f.afterVZ);
    // Prefer a strike at the baseline. If a deep, fast ball skids too low
    // there, let the receiver step back up to 1.9 m rather than guessing a
    // spot far outside the court.
    for(let step=0;step<3&&v>.1;step++){
      const D=(contactZ+dir*step*1.0-f.z)*dir,q=D*k/v;
      if(D>0&&q<.92){
        const uu=-Math.log(1-q)/k,y=R+vy*uu-.5*g*uu*uu;
        if(uu<=1.9*rise&&y>.32){u=clamp(uu,.04,1.9*rise);break}
      }
    }
  }
  if(u==null)u=bounceContactU(vy,g,targetY);
  u=Math.min(u,1.65*rise);
  // A fast angled ball crosses the sideline before it reaches the baseline.
  // Meet it at the line while it is still playable instead of letting it
  // drift two metres wide and become an impossible "未够到球" at the back wall.
  if(contactZ!=null&&Math.abs(f.afterVX)>.2){
    const edge=3.86,D=x=>Math.max(0,(1-Math.exp(-k*x))/k);
    const xs=f.x+f.afterVX*D(u);
    if(Math.abs(xs)>edge){
      // Landings that are already near the line are met right off the bounce.
      let ux=.04;
      if(Math.abs(f.x)<edge){
        const need=(edge-Math.abs(f.x))/Math.abs(f.afterVX);
        if(need>0&&need*k<.98)ux=Math.max(.04,-Math.log(1-need*k)/k);
      }
      u=Math.min(u,ux);
    }
  }
  return u;
}
export function setBounce(f,{rest,keep,drag,targetY=.94,vy1=null,contactZ=null,maxApex=null}){
  const g=f.g,vDown=Math.max(.5,g*f.time-f.vy);
  let vr=vy1!=null?vy1:clamp(vDown*rest,1.8,9.6);
  if(vy1==null&&maxApex!=null)vr=Math.min(vr,Math.sqrt(2*g*Math.max(.25,maxApex-R)));
  f.afterVy=f.bounceV=vr;f.afterG=g;f.rise=vr/g;f.height=vr*vr/(2*g);
  f.afterVX=f.afterX=f.vx*keep;f.afterVZ=f.afterZ=f.vz*keep;f.resistance=drag;
  f.second=f.time+2*f.rise;f.keep=keep;f.rest=rest;f.bounceDrag=drag;
  f.contact=f.time+contactU(f,targetY,contactZ);
  f.sampler=incomingBall;
  return f;
}
export const NEUTRAL_SURFACE = { pace: 1, bounce: 1, afterG: 1, carry: 1, slide: 1, resistance: 0 };
export const NEUTRAL_PROFILE = { power: 1, control: 1, speed: 1, slice: 1, smash: 1, flat: 1, slide: 1 };
export class Drill extends Match {
  constructor(send){
    super({practice:true},()=>{});
    this.emit=send;
    this.lab=true;
    this.profile=null;
    this.surface=null;
    this.speedSetting=90;
    this.lane='alternate';
    this.saves='mixed';
    this.depth=8;
    this.action='normal';
    this.chain=this.best=this.count=0;
    this.clock=2;
    this.resetFeed(.55);
  }
  resetFeed(delay){
    this.phase='setup';this.ball=null;this.t=-delay;this.intercept=null;
    this.missed=false;this.pending=null;
    this.p.leapAt=this.p.slideAt=null;this.p.air=this.p.slide=0;
    this.sideWanted=this.lane==='alternate'?(this.count%2?-1:1)*this.opt.hand:Number(this.lane);
  }
  pickAction(){
    if(this.saves==='always')return 'dive';
    if(this.saves==='slide')return 'slide';
    if(this.saves==='smash')return 'smash';
    if(this.saves==='showcase')return ['normal','slide','smash','dive'][this.count%4];
    return this.saves==='never'?'normal':this.count%3===2?'dive':'normal';
  }
  feed(){
    const side=this.sideWanted;
    const action=this.action=this.pickAction();
    this.wide=action==='dive';
    this.p.dive=this.p.leapAt=this.p.slideAt=null;this.p.air=this.p.slide=0;
    const from={x:0,y:2.05,z:-11};
    const edge=action==='dive'?4.05:action==='slide'?4.55:3.55;
    const f=this.f=action==='smash'?smashFeed(from,side,this.depth,this.speedSetting,this.surf):
      highFeed(from,side*edge,this.depth,this.speedSetting,this.surf);
    this.intercept=incomingBall(f,f.contact);
    this.p.sideHit=side;
    this.ball=from;this.hitter=-1;this.phase='flight';this.t=0;
    this.count++;
    this.emit('feed',{side,wide:this.wide,action,speed:Math.round(3.6*Math.hypot(f.vx,f.vz))});
  }
  get prof(){return this.profile||NEUTRAL_PROFILE}
  get surf(){return this.surface||NEUTRAL_SURFACE}
  get sweetSpot(){return this.opt.motion?.048:.046}
  get sweetRange(){return .059*this.prof.control}
  get window(){return this.sweetSpot+.128*this.prof.control}
  get grace(){return .056}
  swing(dir,power,g={}){
    if(this.pending||this.p.hitAge<.39)return;
    // Frame differencing cannot distinguish the racket hand from a moving
    // torso. An overhead smash has no forehand/backhand side.
    const jump=!!this.f?.jump;
    const side=this.opt.simple||jump?this.sideWanted:g.side||this.sideWanted;
    const error=this.left-this.sweetSpot;
    this.emit('swing',{side,dir,power,error});
    this.p.live=null;
    if(!this.incoming||this.missed||error>.17*this.prof.control||this.left<-.056||side!==this.sideWanted){
      this.whiff(side);return;
    }
    // Contact is immediate at the sweet spot. Only an early swing is eased
    // toward the ball, and never by more than 26 ms.
    const lead=clamp(Math.max(0,this.left-(jump?.02:this.sweetSpot))*.34,0,.026);
    this.pending={side,dir,power,g,error,start:this.t,at:lead>0?Math.max(this.t,this.f.contact-lead):this.t};
    this.p.sideHit=side;
  }
  whiff(side){
    Object.assign(this.p,{hitAge:0,swingSide:side,hitHeight:1,contact:null,overhead:false});
    this.emit('miss',{side});
  }
  contact(){
    const {g,side,dir,power,error}=this.pending;
    this.pending=null;
    const b=this.ball,p=this.p,jump=!!this.f.jump;
    const stretch=p.dive?.extension||0;
    const arm=jump?.55*this.opt.hand:side*(1.14+.48*stretch);
    const wide=jump?Math.abs(b.x-p.x-arm)>.72||Math.abs(b.z-p.z+.47)>1.32:
      Math.abs(b.x-p.x-arm)>.34+.32*stretch||Math.abs(b.z-p.z+.47)>1.32;
    const high=jump?(b.y<2.3||b.y>3.72):(b.y<.27||b.y>1.9);
    if(wide||high){
      this.whiff(side);return;
    }
    const q=clamp(g.power??power,.06,1);
    const rim=!jump&&Math.abs(error)>.12*this.prof.control,sweet=Math.abs(error)<this.sweetRange;
    const lob=!jump&&!!g.lift,slice=!jump&&!lob&&!!g.slice;
    const u=rim?q*.53:q;
    const x=jump?clamp((g.dir??dir)*3.25-side*error*8,-4.35,4.35):
      clamp((g.dir??dir)*2.68-side*error*15,-4.65,4.65);
    const z=jump?-(5.45+1.8*u+(sweet?.3:0)):slice?-(3.55+3.7*u)/(this.prof.slice||1):-(4.85+5.15*u+(sweet?.32:0));
    const f=this.f=jump?smashPath(b,x,z,u,sweet,this.prof,this.surf):drivePath(b,x,z,u,sweet,rim,lob,slice,this.prof,this.surf);
    this.hitter=1;this.t=0;this.hold=.006+u*(sweet?.023:.010);
    const shot=jump?'腾空扣杀':lob?'挑高球':slice?'切削放短':side===this.opt.hand?'正手':'反手';
    const saved=!!stretch||(this.action==='slide'&&p.slide>.25);
    Object.assign(p,{hitAge:0,swingSide:side,hitHeight:b.y,contact:{...b},overhead:jump,lob,slice,rim,force:u});
    this.speed=Math.round(3.6*Math.hypot(f.vx,f.vz)*(1+(f.airDrag||0)));
    this.emit('hit',{side:1,stroke:side,shot,action:this.action,save:saved,overhead:jump,slice,lob,q:u,power:q,sweet,rim,x,z,error,speed:this.speed,position:{...b}});
  }
  step(dt){
    if(this.hold>0){this.hold-=dt;return}
    const p=this.p,action=this.action;
    this.clock+=dt;this.t+=dt;p.hitAge+=dt*(p.contact?1.08+.24*(p.force||0):1.18);
    const dest=this.incoming?this.intercept:null,jump=!!(dest&&this.f.jump);
    // Meet the ball at the scheduled contact instant, not at a fixed spot.
    // Without this, an instant sweet-spot return would check the racket
    // against the ball's position from one frame earlier.
    const meeting=dest?incomingBall(this.f,this.pending?this.pending.at:Math.max(this.t,this.f.contact)):null;
    const target=dest?(jump?meeting.x-.55*this.opt.hand:this.wide?.58*this.sideWanted:meeting.x-1.14*this.sideWanted):0;
    const dx=target-p.x;
    // Step into an early drive or retreat with the final part of a deep bounce.
    const reach=dest&&!jump?clamp(meeting.z-dest.z,-.44,.51):0;
    const dz=(dest?dest.z+.47+reach:11.7)-p.z;
    const pf=this.prof,sf=this.surf;
    const sprint=(this.incoming?15:6)*pf.speed,top=(action==='slide'?12*sf.slide*pf.slide:jump?11:7.8)*pf.speed;
    p.dx=clamp(dx*sprint,-top,top);p.dz=clamp(dz*sprint,-6,6);
    if(p.hitAge<.19)p.dx=p.dz=0;
    p.x+=p.dx*dt;p.z+=p.dz*dt;p.step+=dt*Math.hypot(p.dx,p.dz)*3;
    advanceDive(this,p,dest);
    if(jump&&!p.leapAt&&this.left<=.32)p.leapAt=this.clock+this.left-.155;
    if(p.leapAt!=null){
      const air=this.clock-p.leapAt;
      p.air=Math.max(0,1-(air/.31)**2);
      if(air>.31){p.leapAt=null;p.air=0}
    }
    if(dest&&action==='slide'&&!this.wide&&!p.slideAt&&this.left<=.24){
      p.slideAt=this.clock+this.left-.08;p.slideDir=this.sideWanted;
      this.emit('slide',{x:p.x,side:this.sideWanted});
    }
    if(p.slideAt!=null){
      const brake=this.clock-p.slideAt;
      p.slide=Math.max(0,1-(brake/.27)**2);
      if(brake>.27){p.slideAt=null;p.slide=0}
    }
    // Start loading during flight. Keep the live wrist responsive and the
    // input-to-contact schedule independent of this anticipatory pose.
    const prep=clamp((1.28-this.left)/.96,0,1);
    p.load=prep;
    p.wind=this.opt.motion?Math.max(this.wind||0,prep*(this.opt.simple?1:.88)):prep;
    p.drive=this.pending?clamp(.31+.69*(this.t-this.pending.start)/Math.max(.001,this.pending.at-this.pending.start),0,1):0;
    if(this.phase==='setup'){if(this.t>=0)this.feed();return}
    const f=this.f;
    this.ball=this.incoming?incomingBall(f,this.t):returnBall(f,this.t);
    const netTime=f.netTime??f.tn;
    if(this.t>=netTime&&this.t-dt<netTime&&f.clearance<0){
      this.chain=0;this.emit('net',{});this.resetFeed(.62);return;
    }
    if(this.t>=f.time&&this.t-dt<f.time){
      const good=Math.abs(f.x)<=4.115;
      this.emit('bounce',{x:f.x,z:f.z,good});
      if(!this.incoming){this.chain=good?this.chain+1:0;this.best=Math.max(this.best,this.chain)}
    }
    if(this.pending&&this.t>=this.pending.at){this.contact();return}
    if(this.incoming&&this.left<-.056)this.missed=true;
    if(this.incoming&&this.t>=f.second){this.chain=0;this.emit('lost',{});this.resetFeed(.48)}
    else if(!this.incoming&&this.t>f.time+.39)this.resetFeed(.035);
  }
}

// Full court rallies use the same impact model in both directions.
// Curvature is specified in court units. Keep acceleration continuous
// across the bounce and lose energy on both axes at contact.
function rallyDrive(from,x,z,time,power,jump=false,pace=1){
  const f=flight({...from},x,z,time);
  const curve=jump?32:10+10*power;
  const g=Math.max(f.g,curve/(time*time));
  f.clearance+=(g-f.g)*f.tn*(time-f.tn)/2;
  f.vy+=(g-f.g)*time/2;
  f.afterG=f.g=g;
  const down=g*time-f.vy;
  f.bounceV=down*(jump?.83:.71+.09*power);
  const carry=(jump?.73:.74+.18*power)*pace;
  f.bounceV*=1+(1-pace)*.6;
  f.rise=f.bounceV/g;
  f.height=.5*f.bounceV*f.rise;
  f.second=time+2*f.rise;
  f.afterZ=f.vz*carry;
  f.afterX=f.vx*carry;
  f.resistance=.42;
  f.sampler=incomingBall;
  return f;
}

function highFeed(from,endX,depth,speed,surf=NEUTRAL_SURFACE){
  const contactZ=11.1,contactX=endX;
  const z=4.05+(depth-8)*1.25;
  // The feed travels on a straight line from the machine through the landing
  // spot toward the hitter. The old version ignored forward momentum at the
  // bounce and launched the ball almost straight up to 3.65 m; now the bounce
  // is a real rebound: modest apex, forward skid and a descending strike.
  const landX=contactX*(z-from.z)/(contactZ-from.z);
  const duration=Math.hypot(z-from.z,landX-from.x)*3.6/(speed*surf.pace);
  const f=flight(from,landX,z,duration);
  // Keep a clean net clearance without changing gravity: the old version
  // boosted g to 28 m/s^2 here to manufacture a steep descent, which made the
  // rebound launch nearly vertical. A real feed just clears the tape.
  if(f.clearance<.14){
    const extra=2*(.14-f.clearance)/(f.tn*(duration-f.tn));
    f.g+=extra;f.vy+=extra*duration/2;f.clearance=.14;
  }
  const bp=bounceParams(surf);
  return setBounce(f,{...bp,targetY:.96,contactZ:11.1,maxApex:1.28*clamp(surf.bounce,.85,1.1)});
}

function smashFeed(from,side,depth,speed,surf=NEUTRAL_SURFACE){
  const contactZ=10.95,contactX=side*(1.7+(depth-8)*.12),z=4.8;
  const bp=bounceParams(surf),g=11.6;
  // A practice lob: steep moonball descent, then a high kick above smash height.
  const apex=2.95*clamp(surf.bounce,.92,1.06),vy1=Math.sqrt(2*g*Math.max(1.2,apex-R));
  const rise=vy1/g,yC=apex*.88,uC=rise+Math.sqrt(2*Math.max(.05,apex-yC)/g);
  const T=clamp(1.18+(90-speed)*.0012,1.05,1.3);
  const A=bp.keep*bounceTravel(uC,bp.drag)/T;
  const landZ=(contactZ+from.z*A)/(1+A),landX=contactX/(1+A);
  const f=flight(from,landX,landZ,T);
  if(f.clearance<.3){
    const extra=2*(.3-f.clearance)/(f.tn*(T-f.tn));
    f.g+=extra;f.vy+=extra*T/2;f.clearance=.3;
  }
  setBounce(f,{...bp,targetY:yC,vy1,contactZ});
  f.contact=T+uC;f.jump=true;
  return f;
}

export function drivePath(b,x,z,u,sweet,rim,lob,slice=false,prof=NEUTRAL_PROFILE,surf=NEUTRAL_SURFACE){
  const pace=clamp(surf.pace*(prof.power||1)*(slice?1:lob?.995:(prof.flat||1)),.78,1.24);
  const dist=Math.hypot(x-b.x,z-b.z);
  // Launch speeds in m/s. Medium rally drives leave the racket around 75 km/h
  // and heavy drives around 95 km/h: lively enough to feel like tennis, slow
  // enough that the ball can be read, bounced and returned in a normal rhythm.
  const launch=slice?(15+6*u)*pace:lob?(12.5+4.5*u)*pace:(16+8.5*u+(sweet?1.2*u:0))*pace;
  const time=dist/launch+(lob?.22:0);
  const f=flight({...b},x,z,time);
  const r=f.tn/time;
  const floor=slice?.12:.115;
  if(!rim&&f.clearance<floor){
    const extra=2*(floor-f.clearance)/(time*time*r*(1-r));
    f.g+=extra;f.vy+=extra*time/2;f.clearance=floor;
  }
  const bp=bounceParams(surf);
  let rest=bp.rest,keep=bp.keep,drag=bp.drag;
  if(slice){rest*=.64;keep*=.8;drag+=.1}
  if(lob){rest*=1.12;keep*=.95}
  if(rim){rest*=.82;keep*=.9}
  setBounce(f,{rest:clamp(rest,.36,1.0),keep:clamp(keep,.52,.94),drag:clamp(drag,.18,.62),targetY:lob?1.14:.92,contactZ:Math.sign(z)*12.2});
  f.launch=launch;f.netTime=f.tn;
  return f;
}

export function smashPath(b,x,z,u,sweet,prof=NEUTRAL_PROFILE,surf=NEUTRAL_SURFACE){
  const pace=clamp(surf.pace*(prof.power||1)*(prof.smash||1),.78,1.26);
  const dist=Math.hypot(x-b.x,z-b.z);
  const launch=(26+12*u+(sweet?2:0))*pace,time=dist/launch;
  const f=flight({...b},x,z,time);
  const r=f.tn/time;
  if(f.clearance<.12){
    const extra=2*(.12-f.clearance)/(time*time*r*(1-r));
    f.g+=extra;f.vy+=extra*time/2;f.clearance=.12;
  }
  const bp=bounceParams(surf);
  setBounce(f,{rest:clamp(bp.rest*.9,.36,1),keep:clamp(bp.keep*.92,.5,.92),drag:bp.drag*.8,targetY:.96,contactZ:Math.sign(z)*12.2});
  f.launch=launch;f.netTime=f.tn;
  return f;
}

export function advanceDive(game,p,dest){
    // Start the rescue on the falling ball. Only a real swing can return it.
    if(game.wide&&dest&&!p.dive&&game.left<=.415){
      p.dive={start:game.clock+game.left-.035,dir:game.sideWanted,landed:false};
      game.emit('launch',{side:game.sideWanted});
    }
    const d=p.dive;
    if(d){
      const t=d.age=game.clock-d.start;
      const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
      d.extension=ease((t+.30)/.25)*(1-ease((t-.18)/.34));
      d.air=Math.max(0,1-((t+.025)/.25)**2);
      d.plant=ease((t+.38)/.105)*(1-ease((t+.275)/.095));
      d.brace=ease((t-.045)/.18)*(1-ease((t-.26)/.24));
      p.x=d.dir*(.58+2.7*ease((t+.30)/.49)+.25*ease((t-.19)/.16));
      p.dx=0;
      if(!d.landed&&t>=.225){d.landed=true;game.emit('land',{x:p.x,z:p.z,good:true})}
      if(t>.52)p.dive=null;
    }
}

// Keep scoring, serving and net play in Match. Only exchange baseline paths.
export class FullMatch extends Match {
  constructor(options,notify,rand){
    super({...options,enhanced:true},notify,rand);
  }
  get high(){return this.incoming && !!this.f?.rise}
  get sweetSpot(){return this.high?(this.opt.motion?.098:.048):super.sweetSpot}
  get window(){return this.high?this.sweetSpot+.128:super.window}
  get inputLimit(){return this.high?this.sweetSpot+.17:super.inputLimit}
  get grace(){return this.high?.056:super.grace}
  swing(dir,power,gesture={}){
    if(this.high && (this.opt.simple||this.f.jump))gesture={...gesture,side:this.sideWanted};
    return super.swing(dir,power,gesture);
  }
  strike(side,x,z,time,serve,q,style={}){
    const baseline=!serve&&!style.lob&&!style.drop&&!style.volley&&!style.smash;
    if(side===-1){
      this.wide=false;
      this.count=(this.count||0)+1;
      if(baseline&&!this.p.net && (this.ball.z<-6||!this.duel)){
        this.sideWanted=Math.sign(x)||1;
        this.wide=this.duel?Math.abs(x)>2.35:this.stats.tries%3===2;
        const endX=this.sideWanted*(this.wide?4.05:Math.min(3.55,1.72+Math.abs(x)));
        const pace=clamp(.22+(this.warp?this.stats.combo:this.rally/2)*.115,.22,1);
        const turn=this.duel?this.count:this.stats.tries+1;
        const jump=!this.wide&&turn%4===0;
        // Take drives on the rise. A shorter, loopier reply allows a smash.
        const pressure=clamp(.32+.38*pace+.32*(this.p.force||0),.3,1);
        const speed=jump?22:this.practice&&this.failures>=2?23:
          25+10*pressure+(this.opt.hard?2:0);
        const landing=jump?5.4:clamp(7.9+(z-8)*.35-.65*pressure,6.9,8);
        const bx=this.ball.x+(endX-this.ball.x)*(landing-this.ball.z)/(11.2-this.ball.z);
        const duration=Math.max(jump?.65:.48,Math.hypot(landing-this.ball.z,bx-this.ball.x)/speed);
        const f=rallyDrive(this.ball,bx,landing,duration,pressure,jump,this.opt.pace);
        f.jump=jump;
        f.slide=!this.wide&&!f.jump&&Math.abs(endX)>2.6&&turn%2===0;
        const travel=-Math.log1p(-f.resistance*(11.2-landing)/f.afterZ)/f.resistance;
        f.contact=f.time+(jump?f.rise:clamp(travel,.11,.78*f.rise));
        style={...style,path:f};
      }
    }else if(baseline&&!this.cpu.net&&this.ball.z>6){
      const speed=20+25*q+(this.perfect?3*q:0);
      const duration=Math.max(.425,Math.hypot(this.ball.x-x,this.ball.z-z)/speed);
      const f=rallyDrive(this.ball,x,z,duration,q,false,this.opt.pace);
      f.contact=f.time+clamp((-11.6-z)/f.afterZ,.052,.68*f.rise);
      style={...style,path:f};
    }
    super.strike(side,x,z,time,serve,q,style);
    if(this.high)this.reaction=.035;
    if(side===-1&&this.f.jump){
      this.p.overhead=true;
      this.runTo.x=this.intercept.x-.55*this.opt.hand;
    }
    if(side===1&&style.path){
      this.contactHold=.006+q*(this.perfect?.023:.010);
      this.reaction=this.opt.hard?.065:.105;
    }
  }
  move(a,dt){
    if(a===this.p&&this.high&&this.wide)this.runTo.x=.58*this.sideWanted;
    const player=a===this.p;
    const sliding=player&&this.high&&this.f.slide;
    if(sliding&&this.left>.59&&Math.abs(a.x)<2.6)this.runTo.x=0;
    if(sliding&&(this.left<=.59||Math.abs(a.x)>=2.6)&&!this.queued)this.runTo.x=this.intercept.x-1.14*this.sideWanted;
    super.move(a,dt);
    if(a!==this.p)return;
    advanceDive(this,a,this.high?this.intercept:null);
    if(this.high&&this.f.jump){
      a.overhead=true;
      if(this.left<.32&&!a.leapAt)a.leapAt=this.clock+this.left-.018;
    }
    if(sliding&&this.left<.24&&!a.slideAt){
      a.slideAt=this.clock+this.left;
      a.slideDir=this.sideWanted;
      this.emit('slide',{x:a.x});
    }
    // The clock keeps running through the return, so landing and recovery
    // continue even after the ball has changed direction.
    const air=this.clock-a.leapAt,brake=this.clock-a.slideAt;
    a.air=a.leapAt?Math.max(0,1-(air/.31)**2):0;
    a.slide=a.slideAt?Math.max(0,1-(brake/.24)**2):0;
    if(air>.32)a.leapAt=null;
    if(brake>.24)a.slideAt=null;
    a.load=this.high?clamp((this.t+.035)/Math.max(.25,this.f.contact-.24),0,1):0;
    if(this.high&&!this.missed){
      a.wind=Math.max(a.wind,a.load);
      if(!this.queued)a.drive=0;
    }
  }
}
