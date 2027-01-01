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
    if(!prepared||(!drive&&!forward&&!rise&&!legacy))return;
    if(inward<-.09&&!forward&&!rise)return;
    if(!drive&&!forward&&!rise&&legacy.side!==side)return;
    this.active={side,stamp:pt.stamp,power:Math.max(power,legacy?.power||0),
      dir:clamp(dx/(.36+Math.max(0,dz)), -1,1),lift:rise&&dy>.49};
    return this.active;
  }
}
// Parameterize the same arc by distance, so drag never moves the landing spot.
export function returnBall(f,t){
  if(t<=f.time)return sample(f,t+f.drag*t*(1-t/f.time));
  const b=sample(f,t),u=t-f.time;
  b.y=.065+f.bounceV*u-.5*f.afterG*u*u;
  const travel=f.retained*(-Math.expm1(-2.8*u))/2.8;
  b.x=f.x+f.vx*travel;b.z=f.z+f.vz*travel;
  return b;
}
// Both horizontal axes keep the incoming heading. Integrating linear drag
// gives a fast skid out of the bounce and a smooth approach to the racket.
export function incomingBall(f,t){
  if(t<f.time)return sample(f,t);
  const u=t-f.time;
  const travel=-Math.expm1(-f.resistance*u)/f.resistance;
  return {
    x:f.x+f.afterX*travel,z:f.z+f.afterZ*travel,
    y:R+Math.max(0,u*(f.bounceV-.5*f.afterG*u))
  };
}
export class Drill extends Match {
  constructor(send){
    super({practice:true},()=>{});
    this.emit=send;
    this.lab=true;
    this.speedSetting=90;
    this.lane='alternate';
    this.saves='mixed';
    this.depth=8;
    this.chain=this.best=this.count=0;
    this.clock=2;
    this.resetFeed(.55);
  }
  resetFeed(delay){
    this.phase='setup';this.ball=null;this.t=-delay;this.intercept=null;
    this.missed=false;this.pending=null;
    this.sideWanted=this.lane==='alternate'?(this.count%2?-1:1)*this.opt.hand:Number(this.lane);
  }
  feed(){
    const side=this.sideWanted;
    this.wide=this.saves==='always'||(this.saves==='mixed'&&this.count%3===2);
    this.p.dive=null;
    const from={x:0,y:2.05,z:-11};
    const f=this.f=highFeed(from,side*(this.wide?4.05:3.55),this.depth,this.speedSetting);
    this.intercept=incomingBall(f,f.contact);
    this.p.sideHit=side;
    this.ball=from;this.hitter=-1;this.phase='flight';this.t=0;
    this.count++;this.emit('feed',{side,wide:this.wide,speed:Math.round(3.6*Math.hypot(this.f.vx,this.f.vz))});
  }
  get sweetSpot(){return this.opt.motion?.098:.048}
  get window(){return this.sweetSpot+.128}
  get grace(){return .056}
  swing(dir,power,g={}){
    if(this.pending||this.p.hitAge<.39)return;
    // Frame differencing cannot distinguish the racket hand from a moving torso.
    const side=this.opt.simple?this.sideWanted:g.side||this.sideWanted;
    const error=this.left-this.sweetSpot;
    this.emit('swing',{side,dir,power,error});
    this.p.live=null;
    if(!this.incoming||this.missed||error>.17||this.left<-.056||side!==this.sideWanted){
      this.whiff(side);return;
    }
    const lead=clamp(this.left*.53,0,.039);
    this.pending={side,dir,power,g,error,start:this.t,at:Math.max(this.t,this.f.contact-lead)};
    this.p.sideHit=side;
  }
  whiff(side){
    Object.assign(this.p,{hitAge:0,swingSide:side,hitHeight:1,contact:null});
    this.emit('miss',{side});
  }
  contact(){
    const {g,side,dir,power,error}=this.pending;
    this.pending=null;
    const b=this.ball,p=this.p;
    const stretch=p.dive?.extension||0;
    if(Math.abs(b.x-p.x-side*(1.14+.48*stretch))>.34+.32*stretch||Math.abs(b.z-p.z+.47)>1.32||b.y<.27||b.y>1.81){
      this.whiff(side);return;
    }
    const q=clamp(g.power??power,.06,1);
    const rim=Math.abs(error)>.12,sweet=Math.abs(error)<.059;
    const u=rim?q*.53:q;
    const x=clamp((g.dir??dir)*2.68-side*error*15,-4.65,4.65);
    const z=-(4.85+5.15*u+(sweet?.32:0));
    const lob=!!g.lift;
    const f=drivePath(b,x,z,u,sweet,rim,lob);
    this.f=f;
    this.hitter=1;this.t=0;this.hold=.006+u*(sweet?.023:.010);
    Object.assign(p,{hitAge:0,swingSide:side,hitHeight:b.y,contact:{...b},lob,rim,force:u});
    this.speed=Math.round(3.6*Math.hypot(f.vx,f.vz)*(1+f.drag));
    this.emit('hit',{side:1,stroke:side,save:!!stretch,q:u,sweet,rim,x,z,error,speed:this.speed,position:{...b}});
  }
  step(dt){
    if(this.hold>0){this.hold-=dt;return}
    const p=this.p;
    this.clock+=dt;this.t+=dt;p.hitAge+=dt*(p.contact?1.08+.24*(p.force||0):1.18);
    const dest=this.incoming?this.intercept:null;
    const dx=(dest?(this.wide?.58*this.sideWanted:dest.x-1.14*this.sideWanted):0)-p.x;
    // Step into an early drive or retreat with the final part of a deep bounce.
    const reach=dest?clamp(incomingBall(this.f,this.pending?this.pending.at:Math.max(this.t,this.f.contact)).z-dest.z,-.44,.51):0;
    const dz=(dest?dest.z+.47+reach:11.7)-p.z;
    const sprint=this.incoming?15:6;
    p.dx=clamp(dx*sprint,-7.8,7.8);p.dz=clamp(dz*sprint,-6,6);
    if(p.hitAge<.19)p.dx=p.dz=0;
    p.x+=p.dx*dt;p.z+=p.dz*dt;p.step+=dt*Math.hypot(p.dx,p.dz)*3;
    advanceDive(this,p,dest);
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
function rallyDrive(from,x,z,time,power,jump=false){
  const f=flight({...from},x,z,time);
  const curve=jump?32:10+10*power;
  const g=Math.max(f.g,curve/(time*time));
  f.clearance+=(g-f.g)*f.tn*(time-f.tn)/2;
  f.vy+=(g-f.g)*time/2;
  f.afterG=f.g=g;
  const down=g*time-f.vy;
  f.bounceV=down*(jump?.83:.71+.09*power);
  f.rise=f.bounceV/g;
  f.height=.5*f.bounceV*f.rise;
  f.second=time+2*f.rise;
  const carry=jump?.73:.74+.18*power;
  f.afterZ=f.vz*carry;
  f.afterX=f.vx*carry;
  f.resistance=.42;
  f.sampler=incomingBall;
  return f;
}

function highFeed(from,endX,depth,speed){
    const contactZ=11.2;
    const z=4.05+(depth-8)*1.25;
    const slope=(endX-from.x)/(contactZ-from.z);
    const x=from.x+slope*(z-from.z);
    const duration=Math.hypot(z-from.z,x-from.x)*3.6/speed;
    const f=flight(from,x,z,duration);
    // Keep a descending approach even at the fastest shallow setting.
    const g=clamp(10.6/(duration*duration),f.g,48);
    f.clearance+=(g-f.g)*f.tn*(duration-f.tn)/2;
    f.vy+=(g-f.g)*duration/2;f.g=g;
    if(f.clearance<.14){
      const extra=2*(.14-f.clearance)/(f.tn*(duration-f.tn));
      f.g+=extra;f.vy+=extra*duration/2;f.clearance=.14;
    }
    f.rise=.474;f.height=3.65;
    f.afterG=2*f.height/(f.rise*f.rise);
    f.bounceV=f.rise*f.afterG;
    f.second=f.time+2*f.rise;
    f.contact=f.time+.877;
    f.resistance=clamp(.77+(speed-90)*.009,.37,.90);
    f.afterZ=(contactZ-z)*f.resistance/-Math.expm1(-f.resistance*(f.contact-f.time));
    f.afterX=f.afterZ*slope;
    return f;
}

function drivePath(b,x,z,u,sweet,rim,lob){
    const time=(b.z-z)/(14+25*u+(sweet?2*u:0))+(lob?.62:0);
    const f=flight({...b},x,z,time);
    const r=f.tn/time;
    // Add topspin for driven shots. Keep the requested travel time and
    // landing point while lifting the launch angle to clear the tape.
    if(!rim&&f.clearance<.105){
      const extra=2*(.105-f.clearance)/(time*time*r*(1-r));
      f.g+=extra;f.vy+=extra*time/2;f.clearance=.105;
      f.bounceV=clamp((f.g*time-f.vy)*.69,4.3,6.4);
      f.second=time+2*f.bounceV/f.g;
    }
    f.drag=lob?.05:rim?.09:.18+.08*u;
    f.retained=.58*(1-f.drag);
    f.afterG=24;
    f.bounceV=8.3+3.9*u;
    f.second=time+2*f.bounceV/f.afterG;
    const a=1+f.drag;
    f.netTime=2*f.tn/(a+Math.sqrt(a*a-4*f.drag*r));
    return f;
}

function advanceDive(game,p,dest){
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
        const f=rallyDrive(this.ball,bx,landing,duration,pressure,jump);
        f.jump=jump;
        f.slide=!this.wide&&!f.jump&&Math.abs(endX)>2.6&&turn%2===0;
        const travel=-Math.log1p(-f.resistance*(11.2-landing)/f.afterZ)/f.resistance;
        f.contact=f.time+(jump?f.rise:clamp(travel,.11,.78*f.rise));
        style={...style,path:f};
      }
    }else if(baseline&&!this.cpu.net&&this.ball.z>6){
      const speed=20+25*q+(this.perfect?3*q:0);
      const duration=Math.max(.425,Math.hypot(this.ball.x-x,this.ball.z-z)/speed);
      const f=rallyDrive(this.ball,x,z,duration,q);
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
