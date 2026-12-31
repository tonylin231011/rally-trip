import {Match,flight,sample,clamp} from './match.mjs';
export class Drill extends Match {
  constructor(send){
    super({practice:true},()=>{});
    this.emit=send;
    this.lab=true;
    this.speedSetting=60;
    this.lane='alternate';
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
    const from={x:0,y:1.65,z:-11};
    const z=this.depth,x=side*1.94;
    const duration=Math.hypot(z+11,x)*3.6/this.speedSetting;
    const path=flight(from,x,z,duration);
    // Constrain launcher speed to the arc that clears the net.
    this.f=path.clearance<.14?flight(from,x,z,Math.sqrt((.14-path.clearance)/1.4+duration**2)):path;
    this.f.contact=this.f.time+clamp((11.2-z)/(this.f.vz*.76),.19,.36);
    this.intercept=sample(this.f,this.f.contact);
    this.p.sideHit=side;
    this.ball=from;this.hitter=-1;this.phase='flight';this.t=0;
    this.count++;this.emit('feed',{side,speed:Math.round(3.6*Math.hypot(this.f.vx,this.f.vz))});
  }
  get sweetSpot(){return this.opt.motion?.145:.065}
  get window(){return this.sweetSpot+.128}
  get grace(){return .056}
  swing(dir,power,g={}){
    if(this.pending||this.p.hitAge<.39)return;
    const side=g.side||this.sideWanted;
    const error=this.left-this.sweetSpot;
    this.emit('swing',{side,dir,power,error});
    this.p.live=null;
    if(!this.incoming||this.missed||error>.17||this.left<-.056||side!==this.sideWanted){
      this.whiff(side);return;
    }
    this.pending={side,dir,power,g,error,start:this.t,at:Math.max(this.t,this.f.contact-clamp(error*.27,0,.044))};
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
    if(Math.abs(b.x-p.x-side*1.14)>.34||Math.abs(b.z-p.z+.47)>.84||b.y<.46||b.y>1.58){
      this.whiff(side);return;
    }
    const q=clamp(g.power??power,.06,1);
    const rim=Math.abs(error)>.108,sweet=Math.abs(error)<.047;
    const u=rim?q*.53:q;
    const x=clamp((g.dir??dir)*2.68-side*error*15,-4.65,4.65);
    const z=-(4.4+6.75*u+(sweet?.38:0));
    const lob=!!g.lift;
    const time=(b.z-z)/(12+14*u)+(lob?.62:0);
    const f=flight({...b},x,z,time);
    const r=f.tn/time;
    const safe=Math.sqrt(time*time+Math.max(0,.13-f.clearance)/(5.8*r*(1-r)));
    this.f=rim?f:flight({...b},x,z,safe);
    this.hitter=1;this.t=0;this.hold=.016+u*(sweet?.046:.024);
    Object.assign(p,{hitAge:0,swingSide:side,hitHeight:b.y,contact:{...b},lob,rim});
    this.speed=Math.round(3.6*Math.hypot(this.f.vx,this.f.vz));
    this.emit('hit',{side:1,stroke:side,q:u,sweet,rim,x,z,error,speed:this.speed,position:{...b}});
  }
  step(dt){
    if(this.hold>0){this.hold-=dt;return}
    const p=this.p;
    this.clock+=dt;this.t+=dt;p.hitAge+=dt;
    const dest=this.intercept;
    const dx=(dest?dest.x-1.14*this.sideWanted:0)-p.x;
    const dz=(dest?dest.z+.47:11.7)-p.z;
    p.dx=clamp(dx*9,-5,5);p.dz=clamp(dz*9,-4,4);
    if(p.hitAge<.2)p.dx=p.dz=0;
    p.x+=p.dx*dt;p.z+=p.dz*dt;p.step+=dt*Math.hypot(p.dx,p.dz)*3;
    p.wind=this.opt.motion?(this.wind||0):clamp((.6-this.left)*2.6,0,1);
    p.drive=this.pending?clamp((this.t-this.pending.start)/Math.max(.001,this.pending.at-this.pending.start),0,1):0;
    if(this.phase==='setup'){if(this.t>=0)this.feed();return}
    const f=this.f;
    this.ball=sample(f,this.t);
    if(this.t>=f.tn&&this.t-dt<f.tn&&f.clearance<0){
      this.chain=0;this.emit('net',{});this.resetFeed(.62);return;
    }
    if(this.t>=f.time&&this.t-dt<f.time){
      const good=Math.abs(f.x)<=4.115;
      this.emit('bounce',{x:f.x,z:f.z,good});
      if(!this.incoming){this.chain=good?this.chain+1:0;this.best=Math.max(this.best,this.chain)}
    }
    if(this.pending&&this.t>=this.pending.at){this.contact();return}
    if(this.incoming&&this.left<-.056)this.missed=true;
    if(this.incoming&&this.left<-.32){this.chain=0;this.emit('lost',{});this.resetFeed(.57)}
    else if(!this.incoming&&this.t>f.time+.24)this.resetFeed(.13);
  }
}
