(()=>{var Wp=Object.defineProperty,Xp=Object.defineProperties;var jp=Object.getOwnPropertyDescriptors;var hu=Object.getOwnPropertySymbols;var qp=Object.prototype.hasOwnProperty,Yp=Object.prototype.propertyIsEnumerable;var cu=(s,t,e)=>t in s?Wp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e,Qt=(s,t)=>{for(var e in t||(t={}))qp.call(t,e)&&cu(s,e,t[e]);if(hu)for(var e of hu(t))Yp.call(t,e)&&cu(s,e,t[e]);return s},Ie=(s,t)=>Xp(s,jp(t));var ht=(s,t,e)=>Math.max(t,Math.min(s,e)),Il=(s,t,e)=>s+ht(t-s,-e,e);function Ll(s){return{x:-.42-.18*s,y:.99+.9*s,z:-.36}}function uu(s,t){let e=ht((t-.34)/.65,0,1),i=Ll(ht(t/.51,0,2/3));return{x:s.x+s.sideHit*(i.x+(.55-i.x)*e),y:i.y+.1+.64*e+2.28*e*(1-e),z:s.z+s.side*(i.z-.08*e)}}var Wi={x:2.94,z:-9.15,rx:1.16,rz:2.12};function Zp(s,t,e){return((s-Wi.x*e)/Wi.rx)**2+((t-Wi.z)/Wi.rz)**2<=1}function du(s,t,e=0){return Math.abs(s)>4.115+.03||Math.abs(t)>(e?6.4:11.885)+.03?!1:!e||Math.sign(e)*s<=.03}function fu(s){return .914+.156*(s/6.4)**2}function da(s,t,e,i,n=!1){let a=(t-s.x)/i,o=(e-s.z)/i,h=(.065-s.y)/i+.5*11.6*i,l=-s.z/o,c=s.x+a*l,u=s.y+h*l-.5*11.6*l*l-.065-fu(c),d=ht((11.6*i-h)*.73,4.48,5.5),p=ht((11.885-.32-Math.abs(e))/(Math.abs(o)*.76),.17,.49);return{from:s,x:t,z:e,time:i,serve:n,vx:a,vy:h,vz:o,g:11.6,tn:l,clearance:u,bounceV:d,contact:i+p,second:i+2*d/11.6}}function un(s,t){return s.sampler?s.sampler(s,t):Ks(s,t)}function Ks(s,t){if(t<s.time)return{x:s.from.x+s.vx*t,z:s.from.z+s.vz*t,y:s.from.y+s.vy*t-s.g*t*t/2};let e=t-s.time;return{x:s.x+s.vx*e*(s.skid||.76),z:s.z+s.vz*e*(s.skid||.76),y:Math.max(.065,.065+s.bounceV*e-s.g*e*e/2)}}function $s(s=1){return()=>(s=1664525*s+1013904223>>>0,s/4294967296)}function pu(s){return{side:s,x:0,z:s*12,dx:0,dz:0,step:0,sideHit:s,hitAge:10,wind:0,hitHeight:1,serve:!1}}var ua=class{constructor(t={},e=()=>{},i=Math.random){this.opt=Qt({practice:!1,hard:!1,slow:!1,hand:1,motion:!1},t),this.emit=e,this.rand=i,this.p=pu(1),this.cpu=pu(-1),this.scores=[0,0],this.stats={best:0,tries:0,hits:0,perfect:0,targets:0,fast:0},this.stats=Ie(Qt({},this.stats),{combo:0,streak:0,portals:0,points:0,legalReturns:0}),this.clock=0,this.index=0,this.fault=0,this.failures=0,this.rally=0,this.drills=[],this.restart()}get side(){return this.index%2?-1:1}get practice(){return this.opt.practice}get warp(){return this.opt.warp}get server(){return this.practice||this.warp?-1:this.side}get boxSide(){return(Math.floor(this.index/2)%2?-1:1)*this.server}get ready(){return this.phase==="setup"&&this.server===1}get incoming(){return this.phase==="flight"&&this.hitter===-1}get left(){return this.phase==="toss"?.99-this.t:this.incoming?this.f.contact-this.t:99}get assisted(){return this.opt.motion&&this.opt.simple}get inputLimit(){return this.assisted?this.phase==="toss"?.79:.59:this.window+.055}get window(){return this.assisted?.46:this.opt.motion?.365:this.opt.hard?.16:.215}get grace(){return this.opt.motion?.155:.09}get duel(){return!this.practice&&!this.warp}get target(){return this.practice&&this.index>=4?[-1,1,0,1,-1,0][this.index-4]:null}get sweetSpot(){return this.opt.motion?.145:.065}get timing(){return this.left<=this.window&&this.left>=-this.grace}enter(t){this.phase=t,this.t=0}restart(){this.p.dive=this.p.live=this.p.leapAt=this.p.slideAt=null,this.p.air=this.p.slide=0,this.checkpoint=Qt({},this.stats),this.attempt=null,this.enter("setup"),this.ball=null,this.f=null,this.queued=null,this.contactHold=0,this.missed=!1,this.rally=0,this.lock=0,this.pressure=0;for(let t of[this.p,this.cpu]){let e=t.side===this.server;t.x=this.practice||this.warp?0:e?this.boxSide*1.1:-this.boxSide*1.25,t.net=!1,t.overhead=t.lob=t.volley=!1,t.shot="",t.z=t.side*12.15,t.dx=t.dz=t.wind=t.drive=0,t.hitAge=10,t.contact=null,t.swingRate=1,t.serve=!1,t.sideHit=t.side===1?this.opt.hand:-1}this.emit("setup")}replay(){if(this.phase!=="end"){if(this.phase==="point"||this.phase==="fault"){this.advance();return}this.checkpoint&&(this.stats=Qt({},this.checkpoint)),this.restart()}}toss(){this.enter("toss");let t=this.server===1?this.p:this.cpu;t.sideHit=t.side===1?this.opt.hand:-1,t.serve=!0,this.ball=uu(t,0),this.emit("toss")}swing(t=0,e=.75,i={}){if(t=ht(t,-1,1),e=ht(e,0,1),this.ready)return this.toss(),"toss";if(this.queued||this.missed||this.lock>0||!(this.incoming||this.phase==="toss"&&this.server===1))return;let n=this.left;if(n>(this.high||this.assisted?this.inputLimit:this.window+.19))return this.assisted||(this.lock=.24,this.p.hitAge=0,this.p.serve=!1,this.emit("early")),"early";if(n<-this.grace)return;let r=this.incoming?i.side||this.p.sideHit:this.opt.hand;this.high&&this.emit("swing",{side:r});let a=this.high?ht(n*.53,0,.032):this.incoming?ht((n-.08)*.5,0,.095):0;return this.queued={dir:t,power:e,at:n,side:r,gesture:i,lead:a},this.incoming&&(!this.high||r===this.sideWanted)&&this.prepareStroke(r,a),this.phase!=="toss"&&(this.p.wind=1),n<=0?this.humanHit():this.emit("armed"),"armed"}prepareStroke(t,e){let i=un(this.f,this.f.contact-e);this.p.sideHit=t,this.runTo.x=this.f.jump?i.x-.55*this.opt.hand:ht(i.x-t*(this.f.volley?1.04:1.14),-5.5,5.5),this.runTo.z=i.z+.46}humanHit(){let{power:t,at:e,side:i,gesture:n}=this.queued,{lift:r,cross:a}=n,o=this.incoming?n.side||i:this.opt.hand;this.p.sideHit=o;let h=Number.isFinite(n.power)?ht(n.power,0,1):t,l=n.dir==null?this.queued.dir:ht(n.dir,-1,1);this.queued=null;let c=this.phase==="toss",u=!c&&this.f.volley;if(!c&&(this.duel||this.high)&&(this.high&&(o!==this.sideWanted||(this.f.jump?this.ball.y<2.3||this.ball.y>3.48:this.ball.y<.21||this.ball.y>1.85))||Math.abs(this.ball.x-this.p.x)>(this.p.dive?2.3:2.03)||Math.abs(this.ball.z-this.p.z)>2.32)){this.missed=!0,this.stats.tries++,this.p.hitAge=0,this.p.swingSide=o,this.emit("reach");return}let d=this.high&&this.f.jump,p=!c&&!d&&!!r,f=!c&&!d&&!p&&!!a,g=d||u&&!p&&!f&&this.ball.y>1.68,m=e-(this.high||n.range!=null?this.sweetSpot:.065),v=ht(1-Math.abs(m)/(m>0?this.window+.05:this.grace+.07),this.assisted?.26:0,1),_=Math.abs(m)<.058,x=!!this.high&&Math.abs(m)>.12,y=(.12+.88*h)*(.67+.33*v)*(x?.53:1);this.stats.tries++,this.stats.hits++,_&&this.stats.perfect++;let b,S,P,D=(this.rand()-.5)*(.12+(1-v)*.42),R=o===this.opt.hand?"\u6B63\u624B":"\u53CD\u624B",O=this.duel&&!c&&!g&&!p&&!f&&h<.3,k=c?"\u53D1\u7403":d?"\u817E\u7A7A\u6263\u6740":g?"\u9AD8\u538B\u6263\u6740":this.p.slide?"\u6ED1\u6B65\u6551\u7403":R+(p?"\u6311\u9AD8":f?"\u659C\u7EBF":O?"\u653E\u77ED":u?"\u622A\u51FB":h>.76?"\u5F3A\u653B":"");if(c)b=-this.boxSide*2+l*1.15+D,S=-(4.65+y*1.28),P=1.14-.36*y,v<.13&&(S=-6.85);else{let H=-o*ht(m*5,-1,1);b=l*(2.55+.95*v)+D+H*(this.assisted?.74:this.duel?1.46:.68),S=-(6.35+y*4.13+m*3.3),p?(b=l*2.65+D,S=-9-1.85*y,P=1.89+.36*h):f?(b=(Math.abs(this.ball.x)>.65?-Math.sign(this.ball.x):l||-o)*(3.05+.47*v)+D,S=-7.25-2.25*y,P=Math.hypot(b-this.ball.x,S-this.ball.z)/(13+11*y)):O?(S=-3.2-2*h,P=1.26):(u&&(S=-(4.7+y*3.15)),g&&(S=d?-6.9:-5.6,b=l*3.25+D),P=Math.hypot(b-this.ball.x,S-this.ball.z)/(d?26+18*y:g?19+y*14:u?10+y*15:9.6+y*18.6)),v<.09&&m>0&&(l?b=Math.sign(l)*4.54:S=-12.38)}this.assisted&&n.singlePair&&!c&&(S=Math.max(S,-11.48));let F=_?"perfect":m>.095?"soon":m<-.075?"late":"good";if(this.practice&&(this.attempt={dir:l,result:F}),this.perfect=_,!c){let H=g?.55:u&&!p?1.06:1.15,z=g?this.opt.hand:o;this.p.dive||(this.p.x+=ht(this.ball.x-z*H-this.p.x,-.38,.38)),this.p.z+=ht(this.ball.z+.46-this.p.z,-.38,.38),this.p.dx=this.p.dz=0}this.p.overhead=!!g,this.p.net=this.duel&&!c&&!p&&!O&&(u||this.p.z<8.6||y>.72&&Math.abs(b)>2.25),this.p.shot=k,this.strike(1,b,S,P,c,y,{drop:O,lob:p,smash:g,volley:u,rim:x,clean:v>.18}),this.emit("grade",{result:F,dir:f?Math.sign(b):l,stroke:k,power:h,offset:Math.round(m*1e3)})}botHit(t=!1){let e=this.rand,i=this.opt.hard,n,r,a,o={};if(this.warp){let h=this.stats.tries;n=[-1.4,1.88,-2.57,1.7,2.15,-2.69,1.94,-2.44,-.5,2.44,-2.74,2.82][h],r=8.42+Math.sin(h*2.1)*.87,a=1.36-Math.min(.31,.031*this.stats.combo)}else if(this.practice)n=(this.index%2?1:-1)*(this.index<4?1.72:2.44),r=8.45,a=this.failures>=2?1.72:1.39,this.checkpoint=Qt({},this.stats),t=!1;else if(t)n=-this.boxSide*(1.2+e()*1.48),r=5.35+e()*.48,a=i?.88:1.02;else{let h=ht(Math.abs(this.cpu.x)/5+Math.abs(this.cpu.dx)*.06,0,1),l=i&&Math.abs(this.p.x)>.85?-Math.sign(this.p.x):e()>.5?1:-1;n=l*(.46+e()*2.4+(i?.48:0)),r=9.6-2.15*h+.36*e(),a=(i?1.03:1.23)+.16*h+.06*e();let c=this.f.volley,u=c&&this.ball.y>1.68,d=this.p.net&&!u&&e()<.32,p=!d&&!c&&!this.p.net&&this.rally>=3&&e()<.26;if(d){let f=h>.44||e()<.35;r=f?7.8:10.35,a=f?1.42:2.06}else p?(r=3.6+e(),a=1.28):c?(r=4.4+e()*2.3,n=l*(2.75+e()*.81),a=u?.46:.69):this.p.net&&(n=l*(3.23+e()*.7),a=1.04);this.cpu.net=!d&&(c||this.cpu.z>-8.8||p||this.rally>=3&&h<.62&&e()<.53),this.cpu.shot=u?"\u9AD8\u538B\u6263\u6740":d?"\u6311\u9AD8\u7403":p?"\u653E\u77ED":c?"\u622A\u51FB":"\u5E95\u7EBF\u8FDB\u653B",o={volley:c,smash:u,lob:d,drop:p,clean:!0}}this.strike(-1,n,r,a,t,.6,o)}strike(t,e,i,n,r,a,o={}){let h=t===1?this.p:this.cpu,l=t===1?this.cpu:this.p;this.hitter=t,this.contactHold=t===1?.016+.029*a+(this.perfect?.024*a:0):0,h.lob=!!o.lob,h.volley=!!o.volley,h.overhead=!!o.smash,l.overhead=l.lob=l.volley=!1,this.opt.enhanced&&(h.force=a,h.rim=!!o.rim,h.live=null),h.hitAge=0,h.swingRate=.74+.56*a,h.serve=r,h.hitHeight=this.ball.y,h.contact=Qt({},this.ball),h.swingSide=h.sideHit;let c=this.ball.z/(this.ball.z-i);if(o.clean&&!r&&c>0&&c<1){let f=fu(this.ball.x+(e-this.ball.x)*c)+.065+(o.drop?.14:.085);n=Math.max(n,Math.sqrt(Math.max(0,f-this.ball.y*(1-c)-.065*c)/(5.8*c*(1-c))))}this.f=o.path||da(Qt({},this.ball),e,i,n,r);let u=this.f;if(u.drop=!!o.drop,u.lob=!!o.lob,o.drop&&(u.bounceV=3.1,u.second=n+6.2/u.g,u.contact=n+.29),this.duel&&!r&&l.net){let f=ht(Math.abs(l.z)-1.25,2.65,6.8),g=(l.side*f-u.from.z)/u.vz;if(o.lob&&un(u,g).y>2.62){let m=(l.side*(f+1.9)-u.from.z)/u.vz;m<n-.12&&un(u,m).y<=2.62&&(g=m)}g>u.tn&&g<n-.05&&un(u,g).y<2.62?(u.contact=g,u.volley=l.volley=!0,l.overhead=un(u,g).y>1.68):o.lob&&(l.net=!1)}this.enter("flight"),this.missed=!1,this.queued=null,this.lock=0;let d=this.f;this.intercept=un(d,d.contact);let p=this.intercept.x;l.sideHit=Math.abs(p-l.x)<.48?t===1?-1:this.opt.hand:Math.sign(p-l.x),l.side===1&&Math.abs(p)>.55&&(l.sideHit=Math.sign(p)),this.runTo={x:ht(p-l.sideHit*1.12,-4.6,4.6),z:this.intercept.z+l.side*.43},this.reaction=t===1?(this.opt.hard?.15:.29)+.12*this.rand():.1,this.rally++,this.stats.best=Math.max(this.stats.best,this.rally),this.speed=Math.round(3.6*Math.hypot(d.vx,d.vz)*(1+(d.drag||0))),t===1&&(this.stats.fast=Math.max(this.stats.fast,this.speed)),this.emit("hit",{stroke:this.opt.enhanced&&t===1&&!r?h.swingSide:void 0,save:!!h.dive,rim:!!o.rim,sweet:t===1&&this.perfect,side:t,q:a,serve:r,speed:this.speed,position:Qt({},this.ball)})}faulted(t,e=!1){if(!e&&this.fault){this.finish(-this.server,"\u53CC\u8BEF");return}e||this.fault++,this.enter("fault"),this.emit("fault",{reason:t,letBall:e})}scoreWarp(){let t=this.stats;t.legalReturns++,t.combo++,t.streak=Math.max(t.streak,t.combo);let e=100+Math.min(5,t.combo-1)*20+(this.perfect?80:0);t.points+=e;let i=t.combo%2===0&&t.tries<12;i&&t.portals++,this.emit("warp",{award:e,swap:i,combo:t.combo}),this.checkpoint=Qt({},t)}finish(t,e){if(this.warp&&t!==1&&(this.stats.combo=0),this.practice){var i,n,r;let a=t===1,o=a&&(this.target==null||Zp(this.f.x,this.f.z,this.target));a&&this.stats.legalReturns++,this.target!=null&&o&&this.stats.targets++,this.drills.push({target:this.target,dir:(i=(n=this.attempt)===null||n===void 0?void 0:n.dir)!==null&&i!==void 0?i:null,timing:((r=this.attempt)===null||r===void 0?void 0:r.result)||"miss",landed:a,success:o,outcome:o?"ok":a?"wide":this.attempt?"out":"miss"}),this.failures=a?0:this.failures+1,a&&(e=this.target==null?"\u56DE\u7403\u6210\u529F":o?"\u547D\u4E2D\u76EE\u6807":"\u504F\u79BB\u76EE\u6807"),t=o?1:-1}this.scores[t===1?0:1]++,this.winner=t,this.reason=e,this.enter("point"),this.emit("point",{winner:t,reason:e})}advance(){if(this.phase==="point"){if(this.index++,this.fault=0,this.warp?this.stats.tries>=12:this.practice?this.index>=10:Math.max(...this.scores)>=(this.opt.to||5)){this.enter("end"),this.emit("end");return}}else if(this.phase!=="fault")return;this.restart()}move(t,e){if(t.hitAge+=e*(t.swingRate||1),t.side===1&&this.incoming&&this.queued){let v=this.queued.gesture.side;v&&v!==t.sideHit&&this.prepareStroke(v,this.queued.lead)}let i=this.phase==="flight"&&t.side!==this.hitter,n=i&&this.t>this.reaction,r=t.x,a=t.z;n?(r=this.runTo.x,a=this.runTo.z):!i&&this.phase==="flight"&&this.t>.16&&(r=t.net?this.f.x*.36:0,a=t.side*(t.net?3.45:12.06));let o=t===this.p&&i&&this.f.slide?10.6:t.side===1&&i&&this.opt.motion?8.8:t.side===1||this.warp?7.3:i&&this.f.drag?this.opt.hard?6.4:5.6:this.opt.hard?3.94:3.47,h=t.net&&!i?t.side===1?6.9:5.45:i?o:t.side===1?o*.6:this.opt.hard?1.19:.88,l=t===this.p&&i&&this.f.slide;if(t.dx=Il(t.dx,ht((r-t.x)*(l?12:9),-h,h),e*(l?56:32)),t.dz=Il(t.dz,ht((a-t.z)*8,-h,h),e*28),i&&t.side===1&&this.queued){let v=Math.max(e,this.left-this.queued.lead);t.dx=ht((r-t.x)/v,-9,9),t.dz=ht((a-t.z)/v,-8,8)}t.x+=t.dx*e,t.z+=t.dz*e,t.step+=e*Math.hypot(t.dx,t.dz)*4.9;let c=i?ht((this.t-this.f.contact+.61)*2.5,0,1):this.phase==="toss"&&t.side===this.server?ht(this.t/.51,0,1):0;t.wind=Il(t.wind,this.missed?0:c,e*6);let u=i||this.phase==="toss"&&t.side===this.server,d=i?this.f.contact-this.t:.99-this.t;i&&t.side===1&&this.queued&&(t.lob=!!this.queued.gesture.lift,t.overhead=!!this.f.volley&&!t.lob&&!this.queued.gesture.cross&&un(this.f,this.f.contact).y>1.68);let p=t.side===1&&this.queued?this.queued.gesture.power:void 0,f=(i?.205:.245)/(Number.isFinite(p)?.8+.38*p:1),g=t.side===-1||this.queued,m=t.side===1&&this.queued?this.queued.lead:0;t.drive=u&&!this.missed?ht(1-(d-m)/f,0,g?1:.55):0}step(t){var e;if(this.phase==="end")return;if(this.contactHold>0){let r=Math.min(t,this.contactHold);if(this.contactHold-=r,t-=r,t<=0)return}this.opt.slow&&this.phase==="flight"&&(t*=.79),this.opt.motion&&this.left<.35&&this.left>-this.grace&&!this.missed&&!this.queued&&(t*=1-ht(((this.opt.lag||0)-65)/260,0,.48)),!this.high&&this.incoming&&!this.missed&&this.left<.14&&this.left>-this.grace&&(t*=this.opt.hard?.94:.84),this.opt.motion&&!this.queued&&!this.missed&&this.left<.11&&this.left>-this.grace&&(this.incoming||this.phase==="toss"&&this.server===1)&&(t*=this.high?.85:this.assisted?.51:.72);let i=this.t;if(this.clock+=t,this.t+=t,this.lock-=t,this.move(this.p,t),this.move(this.cpu,t),this.phase==="point"||this.phase==="fault"){let r=this.practice?this.winner===1?.78:1.12:this.phase==="fault"?1.14:this.warp?1.34:1.52;this.t>r*(this.opt.enhanced?.75:1)&&this.advance();return}if(this.phase==="setup"){let r=this.opt.enhanced&&this.practice&&this.index>0?.38:this.practice&&this.index>0?.62:.94;(this.practice||this.warp)&&this.t>r?(this.ball={x:-1.12,z:-11.7,y:1.08},this.botHit()):this.server===-1&&!this.practice&&!this.warp&&this.t>.83&&this.toss();return}if(this.phase==="toss"){let r=this.server===1?this.p:this.cpu;this.ball=uu(r,this.t),this.missed&&(this.ball.y=Math.max(.065,2.33-5*(this.t-.99))),this.t>=.99&&(this.server===-1?this.botHit(!0):this.queued?this.humanHit():this.t>.99+this.grace&&!this.missed?(this.missed=!0,this.p.wind=0):this.t>1.43&&(this.stats.tries++,this.faulted("\u9519\u8FC7\u629B\u7403")));return}let n=this.f;if(this.ball=un(n,this.t),i<n.tn&&this.t>=n.tn&&n.clearance<0){n.serve&&n.clearance>-.11&&du(n.x,n.z,n.from.x)?this.faulted("\u64E6\u7F51\u91CD\u53D1",!0):n.serve?this.faulted("\u53D1\u7403\u4E0B\u7F51"):this.finish(-this.hitter,"\u4E0B\u7F51");return}if(i<n.time&&this.t>=n.time){let r=du(n.x,n.z,n.serve?this.boxSide:0);if(this.emit("bounce",{x:n.x,z:n.z,good:r}),!r){n.serve?this.faulted("\u53D1\u7403\u51FA\u754C"):this.finish(-this.hitter,"\u51FA\u754C");return}if(this.warp&&this.hitter===1&&(this.scoreWarp(),this.stats.tries>=12)){this.finish(1,"\u7A7F\u8D8A\u5B8C\u6210");return}if(this.practice&&this.hitter===1){this.finish(1,"");return}}if(!this.missed&&this.t>=n.contact-(((e=this.queued)===null||e===void 0?void 0:e.lead)||0))if(this.hitter===1){let r=Math.abs(this.runTo.x-this.cpu.x);if(this.warp||r<(this.opt.hard?.82:.68)&&Math.abs(this.runTo.z-this.cpu.z)<1.52){this.botHit();return}this.missed=!0}else if(this.queued){this.humanHit();return}else this.t>n.contact+this.grace&&(this.missed=!0,this.stats.tries++);if(this.t>=n.second){let r=this.hitter===1?this.p:this.cpu,a=n.drop?"\u77ED\u7403\u5F97\u5206":n.lob?"\u6311\u9AD8\u8FC7\u9876":r.shot.includes("\u6263\u6740")?"\u6263\u6740\u5F97\u5206":r.shot.includes("\u622A\u51FB")?"\u622A\u51FB\u5F97\u5206":n.volley?"\u7A7F\u8D8A\u5F97\u5206":n.serve?"ACE":this.hitter===1?"\u5236\u80DC\u5206":"\u672A\u63A5\u5230\u7403";this.finish(this.hitter,a)}}update(t){for(;t>1e-8;){let e=Math.min(t,.008333333333333333);this.step(e),t-=e}}};function mu(s,t=!1){let e=i=>s.filter(n=>n.outcome===i).length;return e("miss")>=3?"\u5148\u7EC3\u8282\u594F\uFF0C\u7403\u843D\u5730\u65F6\u5C31\u5F00\u59CB\u5F15\u62CD\uFF0C\u7EFF\u5708\u4EAE\u8D77\u518D\u6325\u3002":e("out")>=2?"\u6709\u51E0\u62CD\u51FA\u4E86\u754C\uFF0C\u8BD5\u7740\u7B49\u5706\u5708\u518D\u6536\u7D27\u4E00\u70B9\u3002":s.some(i=>i.target===0&&i.outcome==="wide")?t?"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u624B\u8155\u5411\u524D\u4E0A\u65B9\u8F7B\u63D0\uFF0C\u5C11\u5F80\u4E24\u4FA7\u5E26\u3002":"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u753B\u9762\u4E2D\u592E\u3002":e("wide")?t?"\u8BD5\u7740\u6CBF\u76EE\u6807\u65B9\u5411\u6325\u8FC7\u8EAB\u524D\uFF0C\u5411\u5DE6\u6325\u6253\u5DE6\u8DEF\uFF0C\u5411\u53F3\u6325\u6253\u53F3\u8DEF\u3002":"\u5148\u770B\u8FDC\u573A\u76EE\u6807\uFF0C\u7B49\u7EFF\u5708\u4EAE\u8D77\u518D\u9009\u5BF9\u5E94\u65B9\u5411\u3002":e("miss")||e("out")?"\u6700\u540E\u516D\u7403\u76EF\u4F4F\u76EE\u6807\u5708\uFF0C\u6325\u5B8C\u7A0D\u505C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD\u3002":"\u5341\u7403\u5168\u90E8\u56DE\u5230\u754C\u5185\uFF0C\u516D\u4E2A\u76EE\u6807\u5168\u4E2D\uFF01\u53EF\u4EE5\u8BD5\u8BD5\u4E00\u7403\u7A7F\u8D8A\u4E86\u3002"}var pa=class{reset(){this.path=[],this.active=null}constructor(){this.reset()}read(t,e,i){let n=this.path;for(;n.length&&t.stamp-n[0].stamp>155;)n.shift();n.length||(this.active=null),n.push(t);let r=n.find(_=>t.stamp-_.stamp<=84)||n[0],a=r===t&&n.length>1?n[n.length-2]:r,o=(t.stamp-a.stamp)/1e3;if(o<.025)return;let h=t.x-a.x,l=t.y-a.y,c=t.z-a.z,u=-h*e,d=Math.hypot(h,l,.58*c)/o,p=ht(.14+d*.135,.18,1);if(this.active&&t.stamp-this.active.stamp<140){this.active.power=Math.max(this.active.power,p);return}let f=Math.max(a.x*e,t.x*e)>.12,g=c>.19&&l>-.13&&c/o>1.55,m=u>.155&&u/o>1.65,v=l>.32&&l/o>2.25&&Math.abs(h)<l*.55;if(!(!f||!m&&!g&&!v&&!i)&&!(u<-.09&&!g&&!v)&&!(!m&&!g&&!v&&i.side!==e))return this.active={side:e,stamp:t.stamp,power:Math.max(p,(i==null?void 0:i.power)||0),dir:ht(h/(.36+Math.max(0,c)),-1,1),lift:v&&l>.49},this.active}};function Jp(s,t){if(t<=s.time)return Ks(s,t+s.drag*t*(1-t/s.time));let e=Ks(s,t),i=t-s.time;e.y=.065+s.bounceV*i-.5*s.afterG*i*i;let n=s.retained*-Math.expm1(-2.8*i)/2.8;return e.x=s.x+s.vx*n,e.z=s.z+s.vz*n,e}function Kp(s,t){if(t<s.time)return Ks(s,t);let e=t-s.time,i=-Math.expm1(-s.resistance*e)/s.resistance;return{x:s.x+s.afterX*i,z:s.z+s.afterZ*i,y:.065+Math.max(0,e*(s.bounceV-.5*s.afterG*e))}}function $p(s,t,e,i,n=0){let a=n?3.45+(e-8)*.52-.44*n:4.05+(e-8)*1.25,o=(t-s.x)/(11.2-s.z),h=s.x+o*(a-s.z),l=Math.hypot(a-s.z,h-s.x)*3.6/i,c=da(s,h,a,l),u=n?.429-.031*n:.474,d=n?3.63-.08*n:3.65,p=2*d/u,f=n?Math.max(c.g,2*(p-(s.y-.065)/l)/l):ht(10.6/(l*l),c.g,48);if(c.clearance+=(f-c.g)*c.tn*(l-c.tn)/2,c.vy+=(f-c.g)*l/2,c.g=f,c.clearance<.14){let g=2*(.14-c.clearance)/(c.tn*(l-c.tn));c.g+=g,c.vy+=g*l/2,c.clearance=.14}return c.rise=u,c.height=d,c.afterG=2*c.height/(c.rise*c.rise),c.bounceV=c.rise*c.afterG,c.second=c.time+2*c.rise,c.contact=c.time+(n?u*1.845:.877),c.resistance=n?.49:ht(.77+(i-90)*.009,.37,.9),c.afterZ=(11.2-a)*c.resistance/-Math.expm1(-c.resistance*(c.contact-c.time)),c.afterX=c.afterZ*o,c}function Qp(s,t,e,i,n,r,a){let o=(s.z-e)/(14+25*i+(n?2*i:0))+(a?.62:0),h=da(Qt({},s),t,e,o),l=h.tn/o;if(!r&&h.clearance<.105){let u=2*(.105-h.clearance)/(o*o*l*(1-l));h.g+=u,h.vy+=u*o/2,h.clearance=.105,h.bounceV=ht((h.g*o-h.vy)*.69,4.3,6.4),h.second=o+2*h.bounceV/h.g}h.drag=a?.05:r?.09:.18+.08*i,h.retained=.58*(1-h.drag),h.afterG=24,h.bounceV=8.3+3.9*i,h.second=o+2*h.bounceV/h.afterG;let c=1+h.drag;return h.netTime=2*h.tn/(c+Math.sqrt(c*c-4*h.drag*l)),h}function tf(s,t,e){s.wide&&e&&!t.dive&&s.left<=.415&&(t.dive={start:s.clock+s.left-.035,dir:s.sideWanted,landed:!1},s.emit("launch",{side:s.sideWanted}));let i=t.dive;if(i){let n=i.age=s.clock-i.start,r=a=>(a=ht(a,0,1),a*a*(3-2*a));i.extension=r((n+.3)/.25)*(1-r((n-.18)/.34)),i.air=Math.max(0,1-((n+.025)/.25)**2),i.plant=r((n+.38)/.105)*(1-r((n+.275)/.095)),i.brace=r((n-.045)/.18)*(1-r((n-.26)/.24)),t.x=i.dir*(.58+2.7*r((n+.3)/.49)+.25*r((n-.19)/.16)),t.dx=0,!i.landed&&n>=.225&&(i.landed=!0,s.emit("land",{x:t.x,z:t.z,good:!0})),n>.52&&(t.dive=null)}}var fa=class extends ua{constructor(t,e,i){super(Ie(Qt({},t),{enhanced:!0}),e,i)}get high(){var t;return this.incoming&&!!((t=this.f)!=null&&t.rise)}get sweetSpot(){return this.high?this.opt.motion?.098:.048:super.sweetSpot}get window(){return this.high?this.sweetSpot+.128:super.window}get inputLimit(){return this.high?this.sweetSpot+.17:super.inputLimit}get grace(){return this.high?.056:super.grace}swing(t,e,i={}){return this.high&&(this.opt.simple||this.f.jump)&&(i=Ie(Qt({},i),{side:this.sideWanted})),super.swing(t,e,i)}strike(t,e,i,n,r,a,o={}){let h=!r&&!o.lob&&!o.drop&&!o.volley&&!o.smash;if(t===-1){if(this.wide=!1,this.count=(this.count||0)+1,h&&!this.p.net&&(this.ball.z<-6||!this.duel)){this.sideWanted=Math.sign(e)||1,this.wide=this.duel?Math.abs(e)>2.35:this.stats.tries%3===2;let l=this.sideWanted*(this.wide?4.05:Math.min(3.55,1.72+Math.abs(e))),c=ht(.22+(this.warp?this.stats.combo:this.rally/2)*.115,.22,1),u=this.practice&&this.failures>=2?80:(this.opt.hard?107:98)+13*c,d=$p(Qt({},this.ball),l,ht(i,7.3,8.8),u,c),p=this.duel?this.count:this.stats.tries+1;d.jump=!this.wide&&p%4===0,d.slide=!this.wide&&!d.jump&&Math.abs(l)>2.6&&p%2===0,d.jump&&(d.contact=d.time+1.4*d.rise),d.sampler=Kp,o=Ie(Qt({},o),{path:d})}}else if(h&&!this.cpu.net&&this.ball.z>6){let l=Qp(this.ball,e,i,a,this.perfect,o.rim,!1);l.sampler=Jp,l.tn=l.netTime,o=Ie(Qt({},o),{path:l})}super.strike(t,e,i,n,r,a,o),t===-1&&this.f.jump&&(this.p.overhead=!0,this.runTo.x=this.intercept.x-.55*this.opt.hand),t===1&&o.path&&(this.contactHold=.006+a*(this.perfect?.023:.01),this.reaction=this.opt.hard?.065:.105)}move(t,e){t===this.p&&this.high&&this.wide&&(this.runTo.x=.58*this.sideWanted);let n=t===this.p&&this.high&&this.f.slide;if(n&&this.left>.59&&(this.runTo.x=0),n&&this.left<=.59&&!this.queued&&(this.runTo.x=this.intercept.x-1.14*this.sideWanted),super.move(t,e),t!==this.p)return;tf(this,t,this.high?this.intercept:null),this.high&&this.f.jump&&(t.overhead=!0,this.left<.32&&!t.leapAt&&(t.leapAt=this.clock+this.left-.018)),n&&this.left<.24&&!t.slideAt&&(t.slideAt=this.clock+this.left,t.slideDir=this.sideWanted,this.emit("slide",{x:t.x}));let r=this.clock-t.leapAt,a=this.clock-t.slideAt;t.air=t.leapAt?Math.max(0,1-(r/.31)**2):0,t.slide=t.slideAt?Math.max(0,1-(a/.24)**2):0,r>.32&&(t.leapAt=null),a>.24&&(t.slideAt=null),t.load=this.high?ht((1.28-this.left)/.96,0,1):0,this.high&&!this.missed&&(t.wind=Math.max(t.wind,t.load),this.queued||(t.drive=0))}};var ef=["#b2ecff","#79fcf6","#ffe197"],nf=["#0b3970","#343075","#8b3521"],Ul=["ALPINE GLOW","NEON BAY","GOLDEN COURT"],sf=[["M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z","M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12","M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23"],["M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z","M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1","M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35"],["M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28","M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25","M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28"]],Dl=[];function Nl(s){if(Dl[s])return Dl[s];let t=document.createElement("canvas");t.width=t.height=360;let e=t.getContext("2d"),i=nf[s],n=ef[s];e.scale(2,2),e.translate(90,90);let r=(o,h,l,c=1)=>{e.beginPath(),e.arc(0,0,o,0,2*Math.PI),h&&(e.fillStyle=h,e.fill()),l&&(e.strokeStyle=l,e.lineWidth=c,e.stroke())};r(87,n,i,2),r(81,null,i,4),r(57,null,i,2.5),e.strokeStyle=i,e.fillStyle=i,e.lineJoin="round",e.lineCap="round",e.save(),e.beginPath(),e.arc(0,0,53,0,2*Math.PI),e.clip();try{sf[s].forEach((o,h)=>{e.lineWidth=h===0?4.7:3.7,e.stroke(new Path2D(o))})}catch(o){e.font="bold 40px sans-serif",e.textAlign="center",e.fillText("0"+(s+1),0,14)}e.restore(),e.font='900 15px "Bahnschrift", "Arial", sans-serif',e.textAlign="center",e.textBaseline="middle";function a(o,h){for(let c=0;c<o.length;c++)e.save(),e.rotate(h*(c-(o.length-1)*.5)*.182),e.fillText(o[c],0,-h*68),e.restore()}a(Ul[s],1),a("RALLY  /  0"+(s+1),-1);for(let o of[-1,1]){e.save(),e.translate(o*68,0),e.beginPath(),e.moveTo(0,-8);for(let[h,l]of[[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])e.lineTo(h,l);e.closePath(),e.fill(),e.restore()}return Dl[s]=t,t}function Fl(s){try{return'<img class="badge" alt="'+Ul[s]+' \u7EAA\u5FF5\u7AE0" src="'+Nl(s).toDataURL("image/png")+'">'}catch(t){return'<span class="badge">'+Ul[s]+" \u2713</span>"}}var Wu=0,Mh=1,Xu=2;var bh=1,Ro=2,Fi=3,Is=0,ei=1,Ce=2,wn=0,Br=1,Sh=2,Th=3,wh=4,ju=5,Ls=100,qu=101,Yu=102,Zu=103,Ju=104,Ku=200,$u=201,Qu=202,td=203,ed=204,id=205,nd=206,sd=207,rd=208,ad=209,od=210,ld=211,hd=212,cd=213,ud=214,Po=0,Io=1,Lo=2,zr=3,Do=4,Uo=5,No=6,Fo=7,dd=0,pd=1,fd=2,en=0,md=1,gd=2,vd=3,_d=4,xd=5,yd=6,Md=7;var Eh=300,Ds=301,Wn=302,Oo=303,Bo=304,kr=306,ys=1e3,Ms=1001,bs=1002,Li=1003,bd=1004;var Gr=1005;var Di=1006,zo=1007;var Xn=1008;var Oi=1009,Ah=1010,Ch=1011,Us=1012,ko=1013,jn=1014,Si=1015,Ns=1016,Go=1017,Vo=1018,Fs=1020,Rh=35902,Ph=35899,Sd=1021,Td=1022,Ti=1023,Vr=1026,Hr=1027,Ho=1028,Wo=1029,wd=1030,Ih=1031;var Lh=1033,Xo=33776,jo=33777,qo=33778,Yo=33779,Dh=35840,Uh=35841,Nh=35842,Fh=35843,Oh=36196,Bh=37492,zh=37496,kh=37808,Gh=37809,Vh=37810,Hh=37811,Wh=37812,Xh=37813,jh=37814,qh=37815,Yh=37816,Zh=37817,Jh=37818,Kh=37819,$h=37820,Qh=37821,tc=36492,ec=36494,ic=36495,nc=36283,sc=36284,rc=36285,ac=36286;var hr=2300,Va=2301,ka=2302,uh=2400,dh=2401,ph=2402;var Ed=3201;var Ad=0,Cd=1,qn="",Be="srgb",Bn="srgb-linear",cr="linear",ne="srgb";var On=7680;var Rd=512,Pd=513,Id=514,oc=515,Ld=516,Dd=517,Ud=518,Nd=519,fh=35044;var lc="300 es",Qi=2e3,ur=2001;var tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i!==void 0&&i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ga=Math.PI/180,Ha=180/Math.PI;function Os(){let s=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Le[255&s]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[255&t]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[63&e|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[255&i]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function rf(s,t){return(s%t+t)%t}function Ol(s,t,e){return(1-e)*s+e*t}function Qs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var at=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],g=r[a+3];if(o===0)return t[e+0]=h,t[e+1]=l,t[e+2]=c,void(t[e+3]=u);if(o===1)return t[e+0]=d,t[e+1]=p,t[e+2]=f,void(t[e+3]=g);if(u!==g||h!==d||l!==p||c!==f){let m=1-o,v=h*d+l*p+c*f+u*g,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let b=Math.sqrt(x),S=Math.atan2(b,v*_);m=Math.sin(m*S)/b,o=Math.sin(o*S)/b}let y=o*_;if(h=h*m+d*y,l=l*m+p*y,c=c*m+f*y,u=u*m+g*y,m===1-o){let b=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=b,l*=b,c*=b,u*=b}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+c*u+h*p-l*d,t[e+1]=h*f+c*d+l*u-o*p,t[e+2]=l*f+c*p+o*d-h*u,t[e+3]=c*f-o*u-h*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(r/2),d=h(i/2),p=h(n/2),f=h(r/2);switch(a){case"XYZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"YZX":this._x=d*c*u+l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u-d*p*f;break;case"XZY":this._x=d*c*u-l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-h)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-h)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+a*o+n*l-r*h,this._y=n*c+a*h+r*o-i*l,this._z=r*c+a*l+i*h-n*o,this._w=a*c-i*o-n*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+h*l+a*u-o*c,this.y=i+h*c+o*l-r*u,this.z=n+h*u+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=n*h-r*o,this.y=r*a-i*h,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new C,vu=new yi,kt=class s{constructor(t,e,i,n,r,a,o,h,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l)}set(t,e,i,n,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],v=n[6],_=n[1],x=n[4],y=n[7],b=n[2],S=n[5],P=n[8];return r[0]=a*g+o*_+h*b,r[3]=a*m+o*x+h*S,r[6]=a*v+o*y+h*P,r[1]=l*g+c*_+u*b,r[4]=l*m+c*x+u*S,r[7]=l*v+c*y+u*P,r[2]=d*g+p*_+f*b,r[5]=d*m+p*x+f*S,r[8]=d*v+p*y+f*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-i*r*c+i*o*h+n*r*l-n*a*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*a-o*l,d=o*h-c*r,p=l*r-a*h,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=u*g,t[1]=(n*l-c*i)*g,t[2]=(o*i-n*a)*g,t[3]=d*g,t[4]=(c*e-n*h)*g,t[5]=(n*r-o*e)*g,t[6]=p*g,t[7]=(i*h-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*a+l*o)+a+t,-n*l,n*h,-n*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new kt;function hc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fd(){let s=dr("canvas");return s.style.display="block",s}var _u={};function Ss(s){s in _u||(_u[s]=!0,console.warn(s))}function Od(s,t,e){return new Promise(function(i,n){setTimeout(function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}},e)})}var xu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let s={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(n,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===ne&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?cr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Bn]:{primaries:t,whitePoint:i,transfer:cr,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var ee=af();function $i(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function xs(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var os,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=dr("canvas")),os.width=t.width,os.height=t.height;let n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*$i(r[a]/255);return i.putImageData(n,0,0),e}if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(255*$i(e[i]/255)):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},of=0,Ts=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(kl(n[a].image)):r.push(kl(n[a]))}else r=kl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function kl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,Gl=new C,ze=class s extends tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,h=1009,l=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Os(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i:console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case bs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case bs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null,ze.DEFAULT_MAPPING=Eh,ze.DEFAULT_ANISOTROPY=1;var le=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],p=h[5],f=h[9],g=h[2],m=h[6],v=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(p+1)/2,b=(v+1)/2,S=(c+d)/4,P=(u+g)/4,D=(f+m)/4;return x>y&&x>b?x<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(x),n=S/i,r=P/i):y>b?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=D/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=P/r,n=D/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-c)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new ze(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),ga.subVectors(this.max,tr),ls.subVectors(t.a,tr),hs.subVectors(t.b,tr),cs.subVectors(t.c,tr),dn.subVectors(hs,ls),pn.subVectors(cs,hs),Dn.subVectors(ls,cs);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Dn.z,Dn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Dn.z,0,-Dn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Dn.y,Dn.x,0];return!!Vl(e,ls,hs,cs,ga)&&(e=[1,0,0,0,1,0,0,0,1],!!Vl(e,ls,hs,cs,ga)&&(va.crossVectors(dn,pn),e=[va.x,va.y,va.z],Vl(e,ls,hs,cs,ga)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(vi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new C,new C,new C,new C,new C,new C,new C,new C],vi=new C,ma=new ri,ls=new C,hs=new C,cs=new C,dn=new C,pn=new C,Dn=new C,tr=new C,ga=new C,va=new C,Un=new C;function Vl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);let o=n.x*Math.abs(Un.x)+n.y*Math.abs(Un.y)+n.z*Math.abs(Un.z),h=t.dot(Un),l=e.dot(Un),c=i.dot(Un);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var hf=new ri,er=new C,Hl=new C,ai=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=.5*(i-this.radius);this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Hl)),this.expandByPoint(er.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new C,Wl=new C,_a=new C,fn=new C,Xl=new C,xa=new C,jl=new C,zn=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),fn.copy(this.origin).sub(Wl);let r=.5*t.distanceTo(e),a=-this.direction.dot(_a),o=fn.dot(this.direction),h=-fn.dot(_a),l=fn.lengthSq(),c=Math.abs(1-a*a),u,d,p,f;if(c>0)if(u=a*h-o,d=a*o-h,f=r*c,u>=0)if(d>=-f)if(d<=f){let g=1/c;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*h)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-h),r),p=-u*u+d*(d+2*h)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-h),r),p=d*(d+2*h)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-h),r),p=-u*u+d*(d+2*h)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wl).addScaledVector(_a,d),p}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),i>h||o>n?null:((o>i||i!=i)&&(i=o),(h<n||n!=n)&&(n=h),n<0?null:this.at(i>=0?i:n,e)))}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,r){Xl.subVectors(e,t),xa.subVectors(i,t),jl.crossVectors(Xl,xa);let a,o=this.direction.dot(jl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fn.subVectors(this.origin,t);let h=a*this.direction.dot(xa.crossVectors(fn,xa));if(h<0)return null;let l=a*this.direction.dot(Xl.cross(fn));if(l<0||h+l>o)return null;let c=-a*fn.dot(jl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(t,e,i,n,r,a,o,h,l,c,u,d,p,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l,c,u,d,p,f,g,m)}set(t,e,i,n,r,a,o,h,l,c,u,d,p,f,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=n,v[1]=r,v[5]=a,v[9]=o,v[13]=h,v[2]=l,v[6]=c,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,p=a*u,f=o*c,g=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=p+f*l,e[5]=d-g*l,e[9]=-o*h,e[2]=g-d*l,e[6]=f+p*l,e[10]=a*h}else if(t.order==="YXZ"){let d=h*c,p=h*u,f=l*c,g=l*u;e[0]=d+g*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-f,e[6]=g+d*o,e[10]=a*h}else if(t.order==="ZXY"){let d=h*c,p=h*u,f=l*c,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*c,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let d=a*c,p=a*u,f=o*c,g=o*u;e[0]=h*c,e[4]=f*l-p,e[8]=d*l+g,e[1]=h*u,e[5]=g*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let d=a*h,p=a*l,f=o*h,g=o*l;e[0]=h*c,e[4]=g-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+f,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*h,p=a*l,f=o*h,g=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+g,e[5]=a*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*c,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,uf)}lookAt(t,e,i){let n=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),mn.crossVectors(i,Je),mn.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),mn.crossVectors(i,Je)),mn.normalize(),ya.crossVectors(Je,mn),n[0]=mn.x,n[4]=ya.x,n[8]=Je.x,n[1]=mn.y,n[5]=ya.y,n[9]=Je.y,n[2]=mn.z,n[6]=ya.z,n[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],_=i[3],x=i[7],y=i[11],b=i[15],S=n[0],P=n[4],D=n[8],R=n[12],O=n[1],k=n[5],F=n[9],H=n[13],z=n[2],X=n[6],j=n[10],st=n[14],J=n[3],mt=n[7],yt=n[11],_t=n[15];return r[0]=a*S+o*O+h*z+l*J,r[4]=a*P+o*k+h*X+l*mt,r[8]=a*D+o*F+h*j+l*yt,r[12]=a*R+o*H+h*st+l*_t,r[1]=c*S+u*O+d*z+p*J,r[5]=c*P+u*k+d*X+p*mt,r[9]=c*D+u*F+d*j+p*yt,r[13]=c*R+u*H+d*st+p*_t,r[2]=f*S+g*O+m*z+v*J,r[6]=f*P+g*k+m*X+v*mt,r[10]=f*D+g*F+m*j+v*yt,r[14]=f*R+g*H+m*st+v*_t,r[3]=_*S+x*O+y*z+b*J,r[7]=_*P+x*k+y*X+b*mt,r[11]=_*D+x*F+y*j+b*yt,r[15]=_*R+x*H+y*st+b*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],p=t[14];return t[3]*(+r*h*u-n*l*u-r*o*d+i*l*d+n*o*p-i*h*p)+t[7]*(+e*h*p-e*l*d+r*a*d-n*a*p+n*l*c-r*h*c)+t[11]*(+e*l*u-e*o*p-r*a*u+i*a*p+r*o*c-i*l*c)+t[15]*(-n*o*c-e*h*u+e*o*d+n*a*u-i*a*d+i*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],g=t[13],m=t[14],v=t[15],_=u*m*l-g*d*l+g*h*p-o*m*p-u*h*v+o*d*v,x=f*d*l-c*m*l-f*h*p+a*m*p+c*h*v-a*d*v,y=c*g*l-f*u*l+f*o*p-a*g*p-c*o*v+a*u*v,b=f*u*h-c*g*h-f*o*d+a*g*d+c*o*m-a*u*m,S=e*_+i*x+n*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return t[0]=_*P,t[1]=(g*d*r-u*m*r-g*n*p+i*m*p+u*n*v-i*d*v)*P,t[2]=(o*m*r-g*h*r+g*n*l-i*m*l-o*n*v+i*h*v)*P,t[3]=(u*h*r-o*d*r-u*n*l+i*d*l+o*n*p-i*h*p)*P,t[4]=x*P,t[5]=(c*m*r-f*d*r+f*n*p-e*m*p-c*n*v+e*d*v)*P,t[6]=(f*h*r-a*m*r-f*n*l+e*m*l+a*n*v-e*h*v)*P,t[7]=(a*d*r-c*h*r+c*n*l-e*d*l-a*n*p+e*h*p)*P,t[8]=y*P,t[9]=(f*u*r-c*g*r-f*i*p+e*g*p+c*i*v-e*u*v)*P,t[10]=(a*g*r-f*o*r+f*i*l-e*g*l-a*i*v+e*o*v)*P,t[11]=(c*o*r-a*u*r-c*i*l+e*u*l+a*i*p-e*o*p)*P,t[12]=b*P,t[13]=(c*g*n-f*u*n+f*i*d-e*g*d-c*i*m+e*u*m)*P,t[14]=(f*o*n-a*g*n-f*i*h+e*g*h+a*i*m-e*o*m)*P,t[15]=(a*u*n-c*o*n+c*i*h-e*u*h-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*a,0,l*h-n*o,c*h+n*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,u=o+o,d=r*l,p=r*c,f=r*u,g=a*c,m=a*u,v=o*u,_=h*l,x=h*c,y=h*u,b=i.x,S=i.y,P=i.z;return n[0]=(1-(g+v))*b,n[1]=(p+y)*b,n[2]=(f-x)*b,n[3]=0,n[4]=(p-y)*S,n[5]=(1-(d+v))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(f+x)*P,n[9]=(m-_)*P,n[10]=(1-(d+g))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=us.set(n[0],n[1],n[2]).length(),a=us.set(n[4],n[5],n[6]).length(),o=us.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],_i.copy(this);let h=1/r,l=1/a,c=1/o;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=l,_i.elements[5]*=l,_i.elements[6]*=l,_i.elements[8]*=c,_i.elements[9]*=c,_i.elements[10]*=c,e.setFromRotationMatrix(_i),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=2e3,h=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,g;if(h)f=r/(a-r),g=a*r/(a-r);else if(o===Qi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else{if(o!==ur)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),g=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=2e3,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,g;if(h)f=1/(a-r),g=a/(a-r);else if(o===Qi)f=-2/(a-r),g=-(a+r)/(a-r);else{if(o!==ur)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-r),g=-r/(a-r)}return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new C,_i=new Bt,cf=new C(0,0,0),uf=new C(1,1,1),mn=new C,ya=new C,Je=new C,Mu=new Bt,bu=new yi,Qe=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},df=0,Su=new C,ds=new yi,qi=new Bt,Ma=new C,ir=new C,pf=new C,ff=new yi,Tu=new C(1,0,0),wu=new C(0,1,0),Eu=new C(0,0,1),Au={type:"added"},mf={type:"removed"},ps={type:"childadded",child:null},ql={type:"childremoved",child:null},Ee=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Qe,i=new yi,n=new C(1,1,1);e._onChange(function(){i.setFromEuler(e,!1)}),i._onChange(function(){e.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new kt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ma.copy(t):Ma.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ir,Ma,this.up):qi.lookAt(Ma,ir,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),ds.setFromRotationMatrix(qi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ie(Qt({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>Qt({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Ee.DEFAULT_UP=new C(0,1,0),Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new C,Yi=new C,Yl=new C,Zi=new C,fs=new C,ms=new C,Cu=new C,Zl=new C,Jl=new C,Kl=new C,$l=new le,Ql=new le,th=new le,Ji=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),xi.subVectors(t,e),n.cross(xi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){xi.subVectors(n,e),Yi.subVectors(i,e),Yl.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(Yi),h=xi.dot(Yl),l=Yi.dot(Yi),c=Yi.dot(Yl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*h-o*c)*d,f=(a*c-o*h)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zi)!==null&&Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,n,r,a,o,h){return this.getBarycoord(t,e,i,n,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Zi.x),h.addScaledVector(a,Zi.y),h.addScaledVector(o,Zi.z),h)}static getInterpolatedAttribute(t,e,i,n,r,a){return $l.setScalar(0),Ql.setScalar(0),th.setScalar(0),$l.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),th.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,i,n){return xi.subVectors(i,e),Yi.subVectors(t,e),xi.cross(Yi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),.5*xi.cross(Yi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ms.subVectors(r,i),Zl.subVectors(t,i);let h=fs.dot(Zl),l=ms.dot(Zl);if(h<=0&&l<=0)return e.copy(i);Jl.subVectors(t,n);let c=fs.dot(Jl),u=ms.dot(Jl);if(c>=0&&u<=c)return e.copy(n);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(i).addScaledVector(fs,a);Kl.subVectors(t,r);let p=fs.dot(Kl),f=ms.dot(Kl);if(f>=0&&p<=f)return e.copy(r);let g=p*l-h*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(ms,o);let m=c*f-p*u;if(m<=0&&u-c>=0&&p-f>=0)return Cu.subVectors(r,n),o=(u-c)/(u-c+(p-f)),e.copy(n).addScaledVector(Cu,o);let v=1/(m+g+d);return a=g*v,o=d*v,e.copy(i).addScaledVector(fs,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ba={h:0,s:0,l:0};function eh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+6*(t-s)*e:e<.5?t:e<2/3?s+6*(t-s)*(2/3-e):s}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=rf(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eh(a,r,t+1/3),this.g=eh(a,r,t),this.b=eh(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ee.workingToColorSpace(De.copy(this),t),65536*Math.round(Yt(255*De.r,0,255))+256*Math.round(Yt(255*De.g,0,255))+Math.round(Yt(255*De.b,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(De.copy(this),e);let i=De.r,n=De.g,r=De.b,a=Math.max(i,n,r),o=Math.min(i,n,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case i:h=(n-r)/u+(n<r?6:0);break;case n:h=(r-i)/u+2;break;case r:h=(i-n)/u+4}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Be){ee.workingToColorSpace(De.copy(this),t);let e=De.r,i=De.g,n=De.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(ba);let i=Ol(gn.h,ba.h,e),n=Ol(gn.s,ba.s,e),r=Ol(gn.l,ba.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new zt;zt.NAMES=Bd;var gf=0,yn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kg=vf();function vf(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(i[h]=0,i[256|h]=32768,n[h]=24,n[256|h]=24):l<-14?(i[h]=1024>>-l-14,i[256|h]=1024>>-l-14|32768,n[h]=-l-1,n[256|h]=-l-1):l<=15?(i[h]=l+15<<10,i[256|h]=l+15<<10|32768,n[h]=13,n[256|h]=13):l<128?(i[h]=31744,i[256|h]=64512,n[h]=24,n[256|h]=24):(i[h]=31744,i[256|h]=64512,n[h]=13,n[256|h]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;!(8388608&l);)l<<=1,c-=8388608;l&=-8388609,c+=947912704,r[h]=l|c}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)a[h]=h<<23;a[31]=1199570944,a[32]=2147483648;for(let h=33;h<63;++h)a[h]=2147483648+(h-32<<23);a[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var xe=new C,Sa=new at,_f=0,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}};var mr=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gr=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var At=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},xf=0,si=new Bt,ih=new Ee,gs=new C,Ke=new ri,nr=new ri,we=new C,he=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(t){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Ke.min,nr.min),Ke.expandByPoint(we),we.addVectors(Ke.max,nr.max),Ke.expandByPoint(we)):(Ke.expandByPoint(nr.min),Ke.expandByPoint(nr.max))}Ke.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)we.fromBufferAttribute(o,l),h&&(gs.fromBufferAttribute(t,l),we.add(gs)),n=Math.max(n,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let D=0;D<i.count;D++)o[D]=new C,h[D]=new C;let l=new C,c=new C,u=new C,d=new at,p=new at,f=new at,g=new C,m=new C;function v(D,R,O){l.fromBufferAttribute(i,D),c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,O),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,O),c.sub(l),u.sub(l),p.sub(d),f.sub(d);let k=1/(p.x*f.y-f.x*p.y);isFinite(k)&&(g.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(k),o[D].add(g),o[R].add(g),o[O].add(g),h[D].add(m),h[R].add(m),h[O].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,R=_.length;D<R;++D){let O=_[D],k=O.start;for(let F=k,H=k+O.count;F<H;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new C,y=new C,b=new C,S=new C;function P(D){b.fromBufferAttribute(n,D),S.copy(b);let R=o[D];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),y.crossVectors(S,R);let O=y.dot(h[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,O)}for(let D=0,R=_.length;D<R;++D){let O=_[D],k=O.start;for(let F=k,H=k+O.count;F<H;F+=3)P(t.getX(F+0)),P(t.getX(F+1)),P(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(3*e.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,h=new C,l=new C,c=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,f),h.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(c),h.add(c),l.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,h.x,h.y,h.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),p=0,f=0;for(let g=0,m=h.length;g<m;g++){p=o.isInterleavedBufferAttribute?h[g]*o.data.stride+o.offset:h[g]*c;for(let v=0;v<c;v++)d[f++]=l[p++]}return new He(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let h=t(n[o],i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let d=t(l[c],i);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(n[h]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Bt,Nn=new zn,Ta=new ai,Pu=new C,wa=new C,Ea=new C,Aa=new C,nh=new C,Ca=new C,Iu=new C,Ra=new C,re=class extends Ee{constructor(t=new he,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],u=r[h];c!==0&&(nh.fromBufferAttribute(u,t),a?Ca.addScaledVector(nh,c):Ca.addScaledVector(nh.sub(e),c))}e.add(Ca)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),Nn.copy(t.ray).recast(t.near),Ta.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(Ta,Pu)===null||Nn.origin.distanceToSquared(Pu)>(t.far-t.near)**2))return;Ru.copy(r).invert(),Nn.copy(t.ray).applyMatrix4(Ru),i.boundingBox!==null&&Nn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,e,Nn)}}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Pa(this,v,t,i,l,c,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Pa(this,a,t,i,l,c,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),e.push(n));else if(h!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Pa(this,v,t,i,l,c,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(h.count,p.start+p.count);f<g;f+=3)n=Pa(this,a,t,i,l,c,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}};function Pa(s,t,e,i,n,r,a,o,h,l){s.getVertexPosition(o,wa),s.getVertexPosition(h,Ea),s.getVertexPosition(l,Aa);let c=(function(u,d,p,f,g,m,v,_){let x;if(x=d.side===1?f.intersectTriangle(v,m,g,!0,_):f.intersectTriangle(g,m,v,d.side===0,_),x===null)return null;Ra.copy(_),Ra.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Ra);return y<p.near||y>p.far?null:{distance:y,point:Ra.clone(),object:u}})(s,t,e,i,wa,Ea,Aa,Iu);if(c){let u=new C;Ji.getBarycoord(Iu,wa,Ea,Aa,u),n&&(c.uv=Ji.getInterpolatedAttribute(n,o,h,l,u,new at)),r&&(c.uv1=Ji.getInterpolatedAttribute(r,o,h,l,u,new at)),a&&(c.normal=Ji.getInterpolatedAttribute(a,o,h,l,u,new C),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new C,materialIndex:0};Ji.getNormal(wa,Ea,Aa,d.normal),c.face=d,c.barycoord=u}return c}var Mi=class s extends he{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],u=[],d=0,p=0;function f(g,m,v,_,x,y,b,S,P,D,R){let O=y/P,k=b/D,F=y/2,H=b/2,z=S/2,X=P+1,j=D+1,st=0,J=0,mt=new C;for(let yt=0;yt<j;yt++){let _t=yt*k-H;for(let Ct=0;Ct<X;Ct++){let rt=Ct*O-F;mt[g]=rt*_,mt[m]=_t*x,mt[v]=z,l.push(mt.x,mt.y,mt.z),mt[g]=0,mt[m]=0,mt[v]=S>0?1:-1,c.push(mt.x,mt.y,mt.z),u.push(Ct/P),u.push(1-yt/D),st+=1}}for(let yt=0;yt<D;yt++)for(let _t=0;_t<P;_t++){let Ct=d+_t+X*yt,rt=d+_t+X*(yt+1),tt=d+(_t+1)+X*(yt+1),ot=d+(_t+1)+X*yt;h.push(Ct,rt,ot),h.push(rt,tt,ot),J+=6}o.addGroup(p,J,R),p+=J,d+=st}f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(h),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ne(s){let t={};for(let e=0;e<s.length;e++){let i=Yn(s[e]);for(let n in i)t[n]=i[n]}return t}function cc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var zd={clone:Yn,merge:Ne},bi=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yn(t.uniforms),this.uniformsGroups=(function(e){let i=[];for(let n=0;n<e.length;n++)i.push(e[n].clone());return i})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ws=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new C,Lu=new at,Du=new at,Ue=class extends ws{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Ha*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Ga*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Ha*Math.atan(Math.tan(.5*Ga*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Ga*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/h,e-=a.offsetY*i/l,n*=a.width/h,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,qa=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ue(vs,1,t,e);n.layers=this.layers,this.add(n);let r=new Ue(vs,1,t,e);r.layers=this.layers,this.add(r);let a=new Ue(vs,1,t,e);a.layers=this.layers,this.add(a);let o=new Ue(vs,1,t,e);o.layers=this.layers,this.add(o);let h=new Ue(vs,1,t,e);h.layers=this.layers,this.add(h);let l=new Ue(vs,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(t!==ur)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vr=class extends ze{constructor(t=[],e=301,i,n,r,a,o,h,l,c){super(t,e,i,n,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Mi(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;let a=new re(n,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Di),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ki=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},yf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var _r=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $g=new C;var Qg=new C,t0=new C,e0=new C,i0=new at,n0=new at,s0=new Bt,r0=new C,a0=new C,o0=new C,l0=new at,h0=new at,c0=new at;var u0=new C,d0=new C;var p0=new C,f0=new le,m0=new le,g0=new C,v0=new Bt,_0=new C,x0=new ai,y0=new Bt,M0=new zn;var Za=class extends ze{constructor(t=null,e=1,i=1,n,r,a,o,h,l=1003,c=1003,u,d){super(null,a,o,h,l,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new Bt,S0=new Bt;var xr=class extends He{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Bt,Uu=new Bt,Ia=[],Nu=new ri,Mf=new Bt,sr=new re,rr=new ai,yr=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Nu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),rr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=t*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,_s),Uu.multiplyMatrices(i,_s),sr.matrixWorld=Uu,sr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let h=Ia[a];h.instanceId=r,h.object=this,e.push(h)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(n*this.count),n,this.count,Ho,Si));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=n*t;r[h]=o,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new C,bf=new C,Sf=new kt,Pi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=sh.subVectors(i,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sf.getNormalMatrix(t),n=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new ai,Tf=new at(.5,.5),La=new C,Mn=class{constructor(t=new Pi,e=new Pi,i=new Pi,n=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],u=r[5],d=r[6],p=r[7],f=r[8],g=r[9],m=r[10],v=r[11],_=r[12],x=r[13],y=r[14],b=r[15];if(n[0].setComponents(l-a,p-c,v-f,b-_).normalize(),n[1].setComponents(l+a,p+c,v+f,b+_).normalize(),n[2].setComponents(l+o,p+u,v+g,b+x).normalize(),n[3].setComponents(l-o,p-u,v-g,b-x).normalize(),i)n[4].setComponents(h,d,m,y).normalize(),n[5].setComponents(l-h,p-d,v-m,b-y).normalize();else if(n[4].setComponents(l-h,p-d,v-m,b-y).normalize(),e===Qi)n[5].setComponents(l+h,p+d,v+m,b+y).normalize();else{if(e!==ur)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(h,d,m,y).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=Tf.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Bt,Ri=new Mn,Ja=class s{constructor(){this.coordinateSystem=Qi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.containsPoint(t))return!0}return!1}clone(){return new s}};var mh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},T0=new Bt,w0=new zt(1,1,1),E0=new Mn,A0=new Ja,C0=new ri,R0=new ai,P0=new C,I0=new C,L0=new C,D0=new mh,U0=new re;var N0=new C,F0=new C,O0=new Bt,B0=new zn,z0=new ai,k0=new C,G0=new C;var V0=new C,H0=new C;var W0=new Bt,X0=new zn,j0=new ai,q0=new C;var Mr=class extends ze{constructor(t,e,i,n,r,a,o,h,l){super(t,e,i,n,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},br=class extends ze{constructor(t,e,i=1014,n,r,a,o=1003,h=1003,l,c=1026,u=1){if(c!==Vr&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},n,r,a,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ka=class s extends he{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],h=[],l=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=2*i+r,g=n+1,m=new C,v=new C;for(let _=0;_<=f;_++){let x=0,y=0,b=0,S=0;if(_<=i){let R=_/i,O=R*Math.PI/2;y=-c-t*Math.cos(O),b=t*Math.sin(O),S=-t*Math.cos(O),x=R*u}else if(_<=i+r){let R=(_-i)/r;y=R*e-c,b=t,S=0,x=u+R*d}else{let R=(_-i-r)/i,O=R*Math.PI/2;y=c+t*Math.sin(O),b=t*Math.cos(O),S=t*Math.sin(O),x=u+d+R*u}let P=Math.max(0,Math.min(1,x/p)),D=0;_===0?D=.5/n:_===f&&(D=-.5/n);for(let R=0;R<=n;R++){let O=R/n,k=O*Math.PI*2,F=Math.sin(k),H=Math.cos(k);v.x=-b*H,v.y=y,v.z=b*F,o.push(v.x,v.y,v.z),m.set(-b*H,S,b*F),m.normalize(),h.push(m.x,m.y,m.z),l.push(O+D,P)}if(_>0){let R=(_-1)*g;for(let O=0;O<n;O++){let k=R+O,F=R+O+1,H=_*g+O,z=_*g+O+1;a.push(k,F,H),a.push(F,z,H)}}}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$a=class s extends he{constructor(t=1,e=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],h=[],l=new C,c=new at;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class s extends he{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],p=[],f=0,g=[],m=i/2,v=0;function _(x){let y=f,b=new at,S=new C,P=0,D=x===!0?t:e,R=x===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),f++;let O=f;for(let k=0;k<=n;k++){let F=k/n*h+o,H=Math.cos(F),z=Math.sin(F);S.x=D*z,S.y=m*R,S.z=D*H,u.push(S.x,S.y,S.z),d.push(0,R,0),b.x=.5*H+.5,b.y=.5*z*R+.5,p.push(b.x,b.y),f++}for(let k=0;k<n;k++){let F=y+k,H=O+k;x===!0?c.push(H,H+1,F):c.push(H+1,H,F),P+=3}l.addGroup(v,P,x===!0?1:2),v+=P}(function(){let x=new C,y=new C,b=0,S=(e-t)/i;for(let P=0;P<=r;P++){let D=[],R=P/r,O=R*(e-t)+t;for(let k=0;k<=n;k++){let F=k/n,H=F*h+o,z=Math.sin(H),X=Math.cos(H);y.x=O*z,y.y=-R*i+m,y.z=O*X,u.push(y.x,y.y,y.z),x.set(z,S,X).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-R),D.push(f++)}g.push(D)}for(let P=0;P<n;P++)for(let D=0;D<r;D++){let R=g[D][P],O=g[D+1][P],k=g[D+1][P+1],F=g[D][P+1];(t>0||D!==0)&&(c.push(R,O,F),b+=3),(e>0||D!==r-1)&&(c.push(O,k,F),b+=3)}l.addGroup(v,b,0),v+=b})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class s extends kn{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bn=class s extends he{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];function o(p,f,g,m){let v=m+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let y=p.clone().lerp(g,x/v),b=f.clone().lerp(g,x/v),S=v-x;for(let P=0;P<=S;P++)_[x][P]=P===0&&x===v?y:y.clone().lerp(b,P/S)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let b=Math.floor(y/2);y%2==0?(h(_[x][b+1]),h(_[x+1][b]),h(_[x][b])):(h(_[x][b+1]),h(_[x+1][b+1]),h(_[x+1][b]))}}function h(p){r.push(p.x,p.y,p.z)}function l(p,f){let g=3*p;f.x=t[g+0],f.y=t[g+1],f.z=t[g+2]}function c(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new C,g=new C,m=new C;for(let v=0;v<e.length;v+=3)l(e[v+0],f),l(e[v+1],g),l(e[v+2],m),o(f,g,m,p)})(n),(function(p){let f=new C;for(let g=0;g<r.length;g+=3)f.x=r[g+0],f.y=r[g+1],f.z=r[g+2],f.normalize().multiplyScalar(p),r[g+0]=f.x,r[g+1]=f.y,r[g+2]=f.z})(i),(function(){let p=new C;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let g=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new C,g=new C,m=new C,v=new C,_=new at,x=new at,y=new at;for(let b=0,S=0;b<r.length;b+=9,S+=6){f.set(r[b+0],r[b+1],r[b+2]),g.set(r[b+3],r[b+4],r[b+5]),m.set(r[b+6],r[b+7],r[b+8]),_.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=u(v);c(_,S+0,f,P),c(x,S+2,g,P),c(y,S+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],_=Math.max(g,m,v),x=Math.min(g,m,v);_>.9&&x<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},to=class s extends bn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Da=new C,Ua=new C,rh=new C,Na=new Ji,eo=class extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(Ga*e),a=t.getIndex(),o=t.getAttribute("position"),h=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<h;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:v}=Na;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Na.getNormal(rh),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],b=u[x],S=Na[c[_]],P=Na[c[x]],D=`${y}_${b}`,R=`${b}_${y}`;R in d&&d[R]?(rh.dot(d[R].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(P.x,P.y,P.z)),d[R]=null):D in d||(d[D]={index0:l[_],index1:l[x],normal:rh.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Da.fromBufferAttribute(o,g),Ua.fromBufferAttribute(o,m),p.push(Da.x,Da.y,Da.z),p.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new At(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;a=e||t*i[r-1];let o,h=0,l=r-1;for(;h<=l;)if(n=Math.floor(h+(l-h)/2),o=i[n]-a,o<0)h=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(r-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),h=e||(a.isVector2?new at:new C);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],a=[],o=new C,h=new Bt;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=l&&(l=c,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Yt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(Yt(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(h.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},As=class extends ti{constructor(t=0,e=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new at){let i=e,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,p=l-this.aY;h=d*c-p*u+this.aX,l=d*u+p*c+this.aY}return i.set(h,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends As{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let s=0,t=0,e=0,i=0;function n(r,a,o,h){s=r,t=o,e=-3*r+3*a-2*o-h,i=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){n(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,u){let d=(a-r)/l-(o-r)/(l+c)+(o-a)/c,p=(o-a)/c-(h-a)/(c+u)+(h-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(r){let a=r*r;return s+t*r+e*a+i*(a*r)}}}var Fa=new C,ah=new uc,oh=new uc,lh=new uc,Sn=class extends ti{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o,h,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?o=n[(l-1)%r]:(Fa.subVectors(n[0],n[1]).add(n[0]),o=Fa);let u=n[l%r],d=n[(l+1)%r];if(this.closed||l+2<r?h=n[(l+2)%r]:(Fa.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),ah.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,f,g,m),oh.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,f,g,m),lh.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,f,g,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),oh.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),lh.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return i.set(ah.calc(c),oh.calc(c),lh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(s,t,e,i,n){let r=.5*(i-t),a=.5*(n-e),o=s*s;return(2*e-2*i+r+a)*(s*o)+(-3*e+3*i-2*r-a)*o+r*s+e}function or(s,t,e,i){return(function(n,r){let a=1-n;return a*a*r})(s,t)+(function(n,r){return 2*(1-n)*n*r})(s,e)+(function(n,r){return n*n*r})(s,i)}function lr(s,t,e,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,t)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,e)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Tr=class extends ti{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,n.x,r.x,a.x,o.x),lr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends ti{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,n.x,r.x,a.x,o.x),lr(t,n.y,r.y,a.y,o.y),lr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends ti{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends ti{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends ti{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(or(t,n.x,r.x,a.x),or(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends ti{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(or(t,n.x,r.x,a.x),or(t,n.y,r.y,a.y),or(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,h=n[a===0?a:a-1],l=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Fu(o,h.x,l.x,c.x,u.x),Fu(o,h.y,l.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new at().fromArray(n))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:Sn,CubicBezierCurve:Tr,CubicBezierCurve3:no,EllipseCurve:As,LineCurve:wr,LineCurve3:so,QuadraticBezierCurve:Er,QuadraticBezierCurve3:Ar,SplineCurve:Cr}),ao=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let l=0;l<h.length;l++){let c=h[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ro[n.type]().fromJSON(n))}return this}},Rr=class extends ao{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Er(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Tr(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Cr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,n,r,a,o,h),this}absellipse(t,e,i,n,r,a,o,h){let l=new As(t,e,i,n,r,a,o,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class extends Rr{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Rr().fromJSON(n))}return this}};function wf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Ou(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,l;if(i&&(r=(function(c,u,d,p){let f=[];for(let g=0,m=u.length;g<m;g++){let v=Ou(c,u[g]*p,g<m-1?u[g+1]*p:c.length,p,!1);v===v.next&&(v.steiner=!0),f.push(Df(v))}f.sort(Pf);for(let g=0;g<f.length;g++)d=If(f[g],d);return d})(s,t,r,e)),s.length>80*e){o=1/0,h=1/0;let c=-1/0,u=-1/0;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<h&&(h=f),p>c&&(c=p),f>u&&(u=f)}l=Math.max(c-o,u-h),l=l!==0?32767/l:0}return Ir(r,a,e,o,h,l,0),a}function Ou(s,t,e,i,n){let r;if(n===(function(a,o,h,l){let c=0;for(let u=o,d=h-l;u<h;u+=l)c+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return c})(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Bu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Bu(a/i|0,s[a],s[a+1],r);return r&&Cs(r,r.next)&&(Dr(r),r=r.next),r}function Gn(s,t){if(!s)return s;t||(t=s);let e,i=s;do if(e=!1,i.steiner||!Cs(i,i.next)&&fe(i.prev,i,i.next)!==0)i=i.next;else{if(Dr(i),i=t=i.prev,i===i.next)break;e=!0}while(e||i!==t);return t}function Ir(s,t,e,i,n,r,a){if(!s)return;!a&&r&&(function(h,l,c,u){let d=h;do d.z===0&&(d.z=gh(d.x,d.y,l,c,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==h);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let _=null;for(f=0;v;){f++;let x=v,y=0;for(let S=0;S<g&&(y++,x=x.nextZ,x);S++);let b=g;for(;y>0||b>0&&x;)y!==0&&(b===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,y--):(m=x,x=x.nextZ,b--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;v=x}_.nextZ=null,g*=2}while(f>1)})(d)})(s,i,n,r);let o=s;for(;s.prev!==s.next;){let h=s.prev,l=s.next;if(r?Af(s,i,n,r):Ef(s))t.push(h.i,s.i,l.i),Dr(s),s=l.next,o=l.next;else if((s=l)===o){a?a===1?Ir(s=Cf(Gn(s),t),t,e,i,n,r,2):a===2&&Rf(s,t,e,i,n,r):Ir(Gn(s),t,e,i,n,r,1);break}}}function Ef(s){let t=s.prev,e=s,i=s.next;if(fe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,h=e.y,l=i.y,c=Math.min(n,r,a),u=Math.min(o,h,l),d=Math.max(n,r,a),p=Math.max(o,h,l),f=i.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&ar(n,o,r,h,a,l,f.x,f.y)&&fe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Af(s,t,e,i){let n=s.prev,r=s,a=s.next;if(fe(n,r,a)>=0)return!1;let o=n.x,h=r.x,l=a.x,c=n.y,u=r.y,d=a.y,p=Math.min(o,h,l),f=Math.min(c,u,d),g=Math.max(o,h,l),m=Math.max(c,u,d),v=gh(p,f,t,e,i),_=gh(g,m,t,e,i),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&ar(o,c,h,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&ar(o,c,h,u,l,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&ar(o,c,h,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&ar(o,c,h,u,l,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cf(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Cs(i,n)&&Gd(i,e,e.next,n)&&Lr(i,n)&&Lr(n,i)&&(t.push(i.i,e.i,n.i),Dr(e),Dr(e.next),e=s=n),e=e.next}while(e!==s);return Gn(e)}function Rf(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uf(a,o)){let h=Vd(a,o);return a=Gn(a,a.next),h=Gn(h,h.next),Ir(a,t,e,i,n,r,0),void Ir(h,t,e,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Pf(s,t){let e=s.x-t.x;return e===0&&(e=s.y-t.y,e===0)&&(e=(s.next.y-s.y)/(s.next.x-s.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function If(s,t){let e=(function(n,r){let a=r,o=n.x,h=n.y,l,c=-1/0;if(Cs(n,a))return a;do{if(Cs(n,a.next))return a.next;if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let g=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>c&&(c=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==r);if(!l)return null;let u=l,d=l.x,p=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&kd(h<p?o:c,h,d,p,h<p?c:o,h,a.x,a.y)){let g=Math.abs(h-a.y)/(o-a.x);Lr(a,n)&&(g<f||g===f&&(a.x>l.x||a.x===l.x&&Lf(l,a)))&&(l=a,f=g)}a=a.next}while(a!==u);return l})(s,t);if(!e)return t;let i=Vd(e,s);return Gn(i,i.next),Gn(e,e.next)}function Lf(s,t){return fe(s.prev,s,t.prev)<0&&fe(t.next,s,s.next)<0}function gh(s,t,e,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-e)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*n|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Df(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function kd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ar(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&kd(s,t,e,i,n,r,a,o)}function Uf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!(function(e,i){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==i.i&&n.next.i!==i.i&&Gd(n,n.next,e,i))return!0;n=n.next}while(n!==e);return!1})(s,t)&&(Lr(s,t)&&Lr(t,s)&&(function(e,i){let n=e,r=!1,a=(e.x+i.x)/2,o=(e.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r})(s,t)&&(fe(s.prev,s,t.prev)||fe(s,t.prev,t))||Cs(s,t)&&fe(s.prev,s,s.next)>0&&fe(t.prev,t,t.next)>0)}function fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cs(s,t){return s.x===t.x&&s.y===t.y}function Gd(s,t,e,i){let n=Ba(fe(s,t,e)),r=Ba(fe(s,t,i)),a=Ba(fe(e,i,s)),o=Ba(fe(e,i,t));return n!==r&&a!==o||!(n!==0||!Oa(s,e,t))||!(r!==0||!Oa(s,i,t))||!(a!==0||!Oa(e,s,i))||!(o!==0||!Oa(e,t,i))}function Oa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ba(s){return s>0?1:s<0?-1:0}function Lr(s,t){return fe(s.prev,s,s.next)<0?fe(s,t,s.next)>=0&&fe(s,s.prev,t)>=0:fe(s,t,s.prev)<0||fe(s,s.next,t)<0}function Vd(s,t){let e=vh(s.i,s.x,s.y),i=vh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bu(s,t,e,i){let n=vh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _h=class{static triangulate(t,e,i=2){return wf(t,e,i)}},Ii=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return .5*i}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];zu(t),ku(i,t);let a=t.length;e.forEach(zu);for(let h=0;h<e.length;h++)n.push(a),a+=e[h].length,ku(i,e[h]);let o=_h.triangulate(i,n);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function zu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ku(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var oo=class s extends he{constructor(t=new Pr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,h=t.length;o<h;o++)a(t[o]);function a(o){let h=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Nf,x,y,b,S,P,D=!1;v&&(x=v.getSpacedPoints(c),D=!0,d=!1,y=v.computeFrenetFrames(c,!1),b=new C,S=new C,P=new C),d||(m=0,p=0,f=0,g=0);let R=o.extractPoints(l),O=R.shape,k=R.holes;if(!Ii.isClockWise(O)){O=O.reverse();for(let L=0,M=k.length;L<M;L++){let A=k[L];Ii.isClockWise(A)&&(k[L]=A.reverse())}}function F(L){let M=10000000000000001e-36,A=L[0];for(let U=1;U<=L.length;U++){let I=U%L.length,Y=L[I],G=Y.x-A.x,V=Y.y-A.y,$=G*G+V*V,pt=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(A.x),Math.abs(A.y));$<=M*pt*pt?(L.splice(I,1),U--):A=Y}}F(O),k.forEach(F);let H=k.length,z=O;for(let L=0;L<H;L++){let M=k[L];O=O.concat(M)}function X(L,M,A){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(M,A)}let j=O.length;function st(L,M,A){let U,I,Y,G=L.x-M.x,V=L.y-M.y,$=A.x-L.x,pt=A.y-L.y,it=G*G+V*V,dt=G*pt-V*$;if(Math.abs(dt)>Number.EPSILON){let xt=Math.sqrt(it),Mt=Math.sqrt($*$+pt*pt),Vt=M.x-V/xt,Ft=M.y+G/xt,$t=((A.x-pt/Mt-Vt)*pt-(A.y+$/Mt-Ft)*$)/(G*pt-V*$);U=Vt+G*$t-L.x,I=Ft+V*$t-L.y;let lt=U*U+I*I;if(lt<=2)return new at(U,I);Y=Math.sqrt(lt/2)}else{let xt=!1;G>Number.EPSILON?$>Number.EPSILON&&(xt=!0):G<-Number.EPSILON?$<-Number.EPSILON&&(xt=!0):Math.sign(V)===Math.sign(pt)&&(xt=!0),xt?(U=-V,I=G,Y=Math.sqrt(it)):(U=G,I=V,Y=Math.sqrt(it/2))}return new at(U/Y,I/Y)}let J=[];for(let L=0,M=z.length,A=M-1,U=L+1;L<M;L++,A++,U++)A===M&&(A=0),U===M&&(U=0),J[L]=st(z[L],z[A],z[U]);let mt=[],yt,_t,Ct=J.concat();for(let L=0,M=H;L<M;L++){let A=k[L];yt=[];for(let U=0,I=A.length,Y=I-1,G=U+1;U<I;U++,Y++,G++)Y===I&&(Y=0),G===I&&(G=0),yt[U]=st(A[U],A[Y],A[G]);mt.push(yt),Ct=Ct.concat(yt)}if(m===0)_t=Ii.triangulateShape(z,k);else{let L=[],M=[];for(let A=0;A<m;A++){let U=A/m,I=p*Math.cos(U*Math.PI/2),Y=f*Math.sin(U*Math.PI/2)+g;for(let G=0,V=z.length;G<V;G++){let $=X(z[G],J[G],Y);Et($.x,$.y,-I),U===0&&L.push($)}for(let G=0,V=H;G<V;G++){let $=k[G];yt=mt[G];let pt=[];for(let it=0,dt=$.length;it<dt;it++){let xt=X($[it],yt[it],Y);Et(xt.x,xt.y,-I),U===0&&pt.push(xt)}U===0&&M.push(pt)}}_t=Ii.triangulateShape(L,M)}let rt=_t.length,tt=f+g;for(let L=0;L<j;L++){let M=d?X(O[L],Ct[L],tt):O[L];D?(S.copy(y.normals[0]).multiplyScalar(M.x),b.copy(y.binormals[0]).multiplyScalar(M.y),P.copy(x[0]).add(S).add(b),Et(P.x,P.y,P.z)):Et(M.x,M.y,0)}for(let L=1;L<=c;L++)for(let M=0;M<j;M++){let A=d?X(O[M],Ct[M],tt):O[M];D?(S.copy(y.normals[L]).multiplyScalar(A.x),b.copy(y.binormals[L]).multiplyScalar(A.y),P.copy(x[L]).add(S).add(b),Et(P.x,P.y,P.z)):Et(A.x,A.y,u/c*L)}for(let L=m-1;L>=0;L--){let M=L/m,A=p*Math.cos(M*Math.PI/2),U=f*Math.sin(M*Math.PI/2)+g;for(let I=0,Y=z.length;I<Y;I++){let G=X(z[I],J[I],U);Et(G.x,G.y,u+A)}for(let I=0,Y=k.length;I<Y;I++){let G=k[I];yt=mt[I];for(let V=0,$=G.length;V<$;V++){let pt=X(G[V],yt[V],U);D?Et(pt.x,pt.y+x[c-1].y,x[c-1].x+A):Et(pt.x,pt.y,u+A)}}}function ot(L,M){let A=L.length;for(;--A>=0;){let U=A,I=A-1;I<0&&(I=L.length-1);for(let Y=0,G=c+2*m;Y<G;Y++){let V=j*Y,$=j*(Y+1);w(M+U+V,M+I+V,M+I+$,M+U+$)}}}function Et(L,M,A){h.push(L),h.push(M),h.push(A)}function Nt(L,M,A){T(L),T(M),T(A);let U=n.length/3,I=_.generateTopUV(i,n,U-3,U-2,U-1);B(I[0]),B(I[1]),B(I[2])}function w(L,M,A,U){T(L),T(M),T(U),T(M),T(A),T(U);let I=n.length/3,Y=_.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);B(Y[0]),B(Y[1]),B(Y[3]),B(Y[1]),B(Y[2]),B(Y[3])}function T(L){n.push(h[3*L+0]),n.push(h[3*L+1]),n.push(h[3*L+2])}function B(L){r.push(L.x),r.push(L.y)}(function(){let L=n.length/3;if(d){let M=0,A=j*M;for(let U=0;U<rt;U++){let I=_t[U];Nt(I[2]+A,I[1]+A,I[0]+A)}M=c+2*m,A=j*M;for(let U=0;U<rt;U++){let I=_t[U];Nt(I[0]+A,I[1]+A,I[2]+A)}}else{for(let M=0;M<rt;M++){let A=_t[M];Nt(A[2],A[1],A[0])}for(let M=0;M<rt;M++){let A=_t[M];Nt(A[0]+j*c,A[1]+j*c,A[2]+j*c)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,M=0;ot(z,M),M+=z.length;for(let A=0,U=k.length;A<U;A++){let I=k[A];ot(I,M),M+=I.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new At(n,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i,n){if(n.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let o=e[r];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ro[n.type]().fromJSON(n)),new s(i,t.options)}},Nf={generateTopUV:function(s,t,e,i,n){let r=t[3*e],a=t[3*e+1],o=t[3*i],h=t[3*i+1],l=t[3*n],c=t[3*n+1];return[new at(r,a),new at(o,h),new at(l,c)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[3*e],o=t[3*e+1],h=t[3*e+2],l=t[3*i],c=t[3*i+1],u=t[3*i+2],d=t[3*n],p=t[3*n+1],f=t[3*n+2],g=t[3*r],m=t[3*r+1],v=t[3*r+2];return Math.abs(o-c)<Math.abs(a-l)?[new at(a,1-h),new at(l,1-u),new at(d,1-f),new at(g,1-v)]:[new at(o,1-h),new at(c,1-u),new at(p,1-f),new at(m,1-v)]}},Rs=class s extends bn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},lo=class s extends he{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Yt(n,0,2*Math.PI);let r=[],a=[],o=[],h=[],l=[],c=1/e,u=new C,d=new at,p=new C,f=new C,g=new C,m=0,v=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,v=t[_+1].y-t[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(g.x,g.y,g.z);break;default:m=t[_+1].x-t[_].x,v=t[_+1].y-t[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),h.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=e;_++){let x=i+_*c*n,y=Math.sin(x),b=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),o.push(d.x,d.y);let P=h[3*S+0]*y,D=h[3*S+1],R=h[3*S+0]*b;l.push(P,D,R)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,b=y,S=y+t.length,P=y+t.length+1,D=y+1;r.push(b,S,D),r.push(P,D,S)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ho=class s extends bn{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},oi=class s extends he{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,d=e/h,p=[],f=[],g=[],m=[];for(let v=0;v<c;v++){let _=v*d-a;for(let x=0;x<l;x++){let y=x*u-r;f.push(y,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-v/h)}}for(let v=0;v<h;v++)for(let _=0;_<o;_++){let x=_+l*v,y=_+l*(v+1),b=_+1+l*(v+1),S=_+1+l*v;p.push(x,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},co=class s extends he{constructor(t=.5,e=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],h=[],l=[],c=[],u=t,d=(e-t)/(n=Math.max(1,n)),p=new C,f=new at;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let v=r+m/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),h.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let v=0;v<i;v++){let _=v+m,x=_,y=_+i+1,b=_+i+2,S=_+1;o.push(x,y,S),o.push(y,b,S)}}this.setIndex(o),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uo=class s extends he{constructor(t=new Pr([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(o,h,c),o+=h,h=0;function l(c){let u=n.length/3,d=c.extractPoints(e),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let _=f[m];Ii.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=Ii.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let _=f[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],x=_[0]+u,y=_[1]+u,b=_[2]+u;i.push(x,y,b),h+=3}}this.setIndex(i),this.setAttribute("position",new At(n,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i){if(i.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let a=e[n];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i})(this.parameters.shapes,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}},Ps=class s extends he{constructor(t=1,e=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let _=[],x=v/i,y=0;v===0&&a===0?y=.5/e:v===i&&h===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(n+S*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(n+S*r)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(S+y,1-x),_.push(l++)}c.push(_)}for(let v=0;v<i;v++)for(let _=0;_<e;_++){let x=c[v][_+1],y=c[v][_],b=c[v+1][_],S=c[v+1][_+1];(v!==0||a>0)&&p.push(x,y,S),(v!==i-1||h<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},po=class s extends bn{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fo=class s extends he{constructor(t=1,e=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],h=[],l=[],c=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),d.subVectors(u,c).normalize(),h.push(d.x,d.y,d.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,v=(n+1)*(p-1)+f,_=(n+1)*p+f;a.push(g,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},mo=class s extends he{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],h=[],l=[],c=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,v=new C;for(let x=0;x<=i;++x){let y=x/i*r*Math.PI*2;_(y,r,a,t,p),_(y+.01,r,a,t,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let b=0;b<=n;++b){let S=b/n*Math.PI*2,P=-e*Math.cos(S),D=e*Math.sin(S);u.x=p.x+(P*v.x+D*g.x),u.y=p.y+(P*v.y+D*g.y),u.z=p.z+(P*v.z+D*g.z),h.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),c.push(x/i),c.push(b/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let b=(n+1)*(x-1)+(y-1),S=(n+1)*x+(y-1),P=(n+1)*x+y,D=(n+1)*(x-1)+y;o.push(b,S,D),o.push(S,P,D)}function _(x,y,b,S,P){let D=Math.cos(x),R=Math.sin(x),O=b/y*x,k=Math.cos(O);P.x=S*(2+k)*.5*D,P.y=S*(2+k)*R*.5,P.z=S*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Tn=class s extends he{constructor(t=new Ar(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,h=new C,l=new at,c=new C,u=[],d=[],p=[],f=[];function g(m){c=t.getPointAt(m/e,c);let v=a.normals[m],_=a.binormals[m];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,b=Math.sin(y),S=-Math.cos(y);h.x=S*v.x+b*_.x,h.y=S*v.y+b*_.y,h.z=S*v.z+b*_.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=c.x+i*h.x,o.y=c.y+i*h.y,o.z=c.z+i*h.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<e;m++)g(m);g(r===!1?e:0),(function(){for(let m=0;m<=e;m++)for(let v=0;v<=n;v++)l.x=m/e,l.y=v/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=e;m++)for(let v=1;v<=n;v++){let _=(n+1)*(m-1)+(v-1),x=(n+1)*m+(v-1),y=(n+1)*m+v,b=(n+1)*(m-1)+v;f.push(_,x,b),f.push(x,y,b)}})()})(),this.setIndex(f),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},go=class extends he{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new C,r=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,h=t.groups;h.length===0&&(h=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=h.length;l<c;++l){let u=h[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,v),Gu(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,h=a.count/3;o<h;o++)for(let l=0;l<3;l++){let c=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,c),r.fromBufferAttribute(a,u),Gu(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new At(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Gu(s,t,e){let i=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(i)!==!0&&e.has(n)!==!0&&(e.add(i),e.add(n),!0)}var Y0=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:Ka,CircleGeometry:$a,ConeGeometry:Qa,CylinderGeometry:kn,DodecahedronGeometry:to,EdgesGeometry:eo,ExtrudeGeometry:oo,IcosahedronGeometry:Rs,LatheGeometry:lo,OctahedronGeometry:ho,PlaneGeometry:oi,PolyhedronGeometry:bn,RingGeometry:co,ShapeGeometry:uo,SphereGeometry:Ps,TetrahedronGeometry:po,TorusGeometry:fo,TorusKnotGeometry:mo,TubeGeometry:Tn,WireframeGeometry:go});var We=class extends yn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vo=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(s,t){return s&&s.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s):s}function Ff(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Vn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],h=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=t,o=2*e-i;break;case ph:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,h=2*i-e;break;case ph:a=1,h=i+n[1]-n[0];break;default:a=t-1,h=e}let l=.5*(i-e),c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let b=0;b!==o;++b)r[b]=v*a[c+b]+_*a[l+b]+x*a[h+b]+y*a[u+b];return r}},yo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[h+d]*c;return r}},Mo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},$e=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(n!==void 0&&Ff(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o];if(l!==t[o+1]&&(o!==1||l!==t[0]))if(n)h=!0;else{let c=o*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let f=e[c+p];if(f!==e[u+p]||f!==e[d+p]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,l=0;l!==i;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};$e.prototype.ValueTypeName="",$e.prototype.TimeBufferType=Float32Array,$e.prototype.ValueBufferType=Float32Array,$e.prototype.DefaultInterpolation=Va;var _n=class extends $e{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="bool",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=hr,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};bo.prototype.ValueTypeName="color";var So=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="number";var To=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)yi.slerpFlat(r,0,a,l-o,a,l,h);return r}},Ur=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion",Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends $e{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="string",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=hr,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends $e{constructor(t,e,i,n){super(t,e,i,n)}};wo.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,i){let n=this,r,a=!1,o=0,h=0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){h++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,h),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,h),o===h&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hd=new Eo,Ao=class{constructor(t){this.manager=t!==void 0?t:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fr=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hh=new Bt,Vu=new C,Hu=new C,xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Z0=new Bt,J0=new C,K0=new C;var Or=class extends ws{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends xh{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $0=new Bt,Q0=new Bt,tv=new Bt;var Co=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ev=new C,iv=new yi,nv=new C,sv=new C,rv=new C;var av=new C,ov=new yi,lv=new C,hv=new C;var dc="\\[\\]\\.:\\/",Of=new RegExp("["+dc+"]","g"),ch="[^"+dc+"]",Bf="[^"+dc.replace("\\.","")+"]",zf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ch)+/(WCOD+)?/.source.replace("WCOD",Bf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch)+"$"),kf=["material","materials","bones","map"],oe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=zf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);kf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(l!==void 0){if(t[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t)}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=class{constructor(s,t,e){let i=e||oe.parseTrackName(t);this._targetGroup=s,this._bindings=s.subscribe_(t,i)}getValue(s,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(s,t)}setValue(s,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].setValue(s,t)}bind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].bind()}unbind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].unbind()}},oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray],oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var uv=new Bt;var dv=new at;var pv=new C,fv=new C,mv=new C,gv=new C,vv=new C,_v=new C,xv=new C;var yv=new C;var Mv=new C,bv=new Bt,Sv=new Bt;var Tv=new C,wv=new zt,Ev=new zt;var Av=new C,Cv=new C,Rv=new C;var Pv=new C,Iv=new ws;var Lv=new ri;var Dv=new C;function pc(s,t,e,i){let n=(function(r){switch(r){case Oi:case Ah:return{byteLength:1,components:1};case Us:case Ch:case Ns:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case jn:case ko:case Si:return{byteLength:4,components:1};case Rh:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(e){case 1021:return s*t;case Ho:case Wo:return s*t/n.components*n.byteLength;case 1030:case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case Ti:case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pp(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vf(s){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let i=t.get(e);i&&(s.deleteBuffer(i.buffer),t.delete(e))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let r=t.get(e);return void((!r||r.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let n=t.get(e);if(n===void 0)t.set(e,(function(r,a){let o=r.array,h=r.usage,l=o.byteLength,c=s.createBuffer(),u;if(s.bindBuffer(a,c),s.bufferData(a,o,h),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=s.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:l}})(e,i));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let h=a.array,l=a.updateRanges;if(s.bindBuffer(o,r),l.length===0)s.bufferSubData(o,0,h);else{l.sort((u,d)=>u.start-d.start);let c=0;for(let u=1;u<l.length;u++){let d=l[c],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++c,l[c]=p)}l.length=c+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];s.bufferSubData(o,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,e,i),n.version=e.version}}}}var Wt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ct={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Bi={basic:{uniforms:Ne([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ne([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ne([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ne([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ne([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ne([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ne([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ne([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ne([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ne([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ne([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ne([ct.common,ct.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ne([ct.lights,ct.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Bi.physical={uniforms:Ne([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Zo={r:0,b:0,g:0},Zn=new Qe,Hf=new Bt;function Wf(s,t,e,i,n,r,a){let o=new zt(0),h,l,c=r===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v}function g(m,v){m.getRGB(Zo,cc(s)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),c=v,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:function(m){let v=!1,_=f(m);_===null?g(o,c):_&&_.isColor&&(g(_,1),v=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===kr)?(l===void 0&&(l=new re(new Mi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Yn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Zn.copy(v.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(Zn)),l.material.toneMapped=ee.getTransfer(_.colorSpace)!==ne,u===_&&d===_.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new re(new oi(2,2),new bi({name:"BackgroundMaterial",uniforms:Yn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ee.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===s.toneMapping||(h.material.needsUpdate=!0,u=_,d=_.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}}}function Xf(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=l(null),r=n,a=!1;function o(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function l(v){let _=[],x=[],y=[];for(let b=0;b<e;b++)_[b]=0,x[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function c(){let v=r.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=r.newAttributes,y=r.enabledAttributes,b=r.attributeDivisors;x[v]=1,y[v]===0&&(s.enableVertexAttribArray(v),y[v]=1),b[v]!==_&&(s.vertexAttribDivisor(v,_),b[v]=_)}function p(){let v=r.newAttributes,_=r.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==v[x]&&(s.disableVertexAttribArray(x),_[x]=0)}function f(v,_,x,y,b,S,P){P===!0?s.vertexAttribIPointer(v,_,x,b,S):s.vertexAttribPointer(v,_,x,y,b,S)}function g(){m(),a=!0,r!==n&&(r=n,o(r.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,x,y,b){let S=!1,P=(function(D,R,O){let k=O.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let H=F[R.id];H===void 0&&(H={},F[R.id]=H);let z=H[k];return z===void 0&&(z=l(s.createVertexArray()),H[k]=z),z})(y,x,_);r!==P&&(r=P,o(r.object)),S=(function(D,R,O,k){let F=r.attributes,H=R.attributes,z=0,X=O.getAttributes();for(let j in X)if(X[j].location>=0){let st=F[j],J=H[j];if(J===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),st===void 0||st.attribute!==J||J&&st.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==k})(v,y,x,b),S&&(function(D,R,O,k){let F={},H=R.attributes,z=0,X=O.getAttributes();for(let j in X)if(X[j].location>=0){let st=H[j];st===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let J={};J.attribute=st,st&&st.data&&(J.data=st.data),F[j]=J,z++}r.attributes=F,r.attributesNum=z,r.index=k})(v,y,x,b),b!==null&&t.update(b,s.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(D,R,O,k){c();let F=k.attributes,H=O.getAttributes(),z=R.defaultAttributeValues;for(let X in H){let j=H[X];if(j.location>=0){let st=F[X];if(st===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),st!==void 0){let J=st.normalized,mt=st.itemSize,yt=t.get(st);if(yt===void 0)continue;let _t=yt.buffer,Ct=yt.type,rt=yt.bytesPerElement,tt=Ct===s.INT||Ct===s.UNSIGNED_INT||st.gpuType===ko;if(st.isInterleavedBufferAttribute){let ot=st.data,Et=ot.stride,Nt=st.offset;if(ot.isInstancedInterleavedBuffer){for(let w=0;w<j.locationSize;w++)d(j.location+w,ot.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let w=0;w<j.locationSize;w++)u(j.location+w);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let w=0;w<j.locationSize;w++)f(j.location+w,mt/j.locationSize,Ct,J,Et*rt,(Nt+mt/j.locationSize*w)*rt,tt)}else{if(st.isInstancedBufferAttribute){for(let ot=0;ot<j.locationSize;ot++)d(j.location+ot,st.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ot=0;ot<j.locationSize;ot++)u(j.location+ot);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let ot=0;ot<j.locationSize;ot++)f(j.location+ot,mt/j.locationSize,Ct,J,mt*rt,mt/j.locationSize*ot*rt,tt)}}else if(z!==void 0){let J=z[X];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(j.location,J);break;case 3:s.vertexAttrib3fv(j.location,J);break;case 4:s.vertexAttrib4fv(j.location,J);break;default:s.vertexAttrib1fv(j.location,J)}}}}p()})(v,_,x,y),b!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let _=i[v];for(let x in _){let y=_[x];for(let b in y)h(y[b].object),delete y[b];delete _[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let x in _){let y=_[x];for(let b in y)h(y[b].object),delete y[b];delete _[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let x=i[_];if(x[v.id]===void 0)continue;let y=x[v.id];for(let b in y)h(y[b].object),delete y[b];delete x[v.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:p}}function jf(s,t,e){let i;function n(r,a,o){o!==0&&(s.drawArraysInstanced(i,r,a,o),e.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){s.drawArrays(i,r,a),e.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(r,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let h=0;for(let l=0;l<o;l++)h+=a[l];e.update(h,i,1)},this.renderMultiDrawInstances=function(r,a,o,h){if(o===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<r.length;c++)n(r[c],a[c],h[c]);else{l.multiDrawArraysInstancedWEBGL(i,r,0,a,0,h,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u]*h[u];e.update(c,i,1)}}}function qf(s,t,e,i){let n;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let h=e.logarithmicDepthBuffer===!0,l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(d){return d===Ti||i.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Oi&&i.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Si&&!p)},precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:l,maxTextures:c,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function Yf(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Pi,o=new kt,h={value:null,needsUpdate:!1};function l(c,u,d,p){let f=c!==null?c.length:0,g=null;if(f!==0){if(g=h.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==f;++_,x+=4)a.copy(c[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,g}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){e=l(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,f=c.clipIntersection,g=c.clipShadows,m=s.get(c);if(!n||p===null||p.length===0||r&&!g)r?l(null):(function(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0})();else{let v=r?0:i,_=4*v,x=m.clippingState||null;h.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=e[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function Zf(s){let t=new WeakMap;function e(n,r){return r===Oo?n.mapping=Ds:r===Bo&&(n.mapping=Wn),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=t.get(r);a!==void 0&&(t.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Oo||r===Bo){if(t.has(n))return e(t.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ya(a.height);return o.fromEquirectangularTexture(s,n),t.set(n,o),n.addEventListener("dispose",i),e(o.texture,n.mapping)}return null}}}return n},dispose:function(){t=new WeakMap}}}var Wd=[.125,.215,.35,.446,.526,.582],Wr=20,fc=new Or,Xd=new zt,mc=null,gc=0,vc=0,_c=!1,Kn=(1+Math.sqrt(5))/2,Bs=1/Kn,jd=[new C(-Kn,Bs,0),new C(Kn,Bs,0),new C(-Bs,0,Kn),new C(Bs,0,Kn),new C(0,Kn,-Bs),new C(0,Kn,Bs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Jf=new C,$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Jf}=r;mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,n,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mc,gc,vc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Ns,format:Ti,colorSpace:Bn,depthBuffer:!1},n=qd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],h=[],l=[],c=a,u=a-4+1+Wd.length;for(let d=0;d<u;d++){let p=Math.pow(2,c);h.push(p);let f=1/p;d>a-4?f=Wd[d-a+4-1]:d===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,v=1+g,_=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,b=3,S=2,P=1,D=new Float32Array(b*y*x),R=new Float32Array(S*y*x),O=new Float32Array(P*y*x);for(let F=0;F<x;F++){let H=F%3*2/3-1,z=F>2?0:-1,X=[H,z,0,H+2/3,z,0,H+2/3,z+1,0,H,z,0,H+2/3,z+1,0,H,z+1,0];D.set(X,b*y*F),R.set(_,S*y*F);let j=[F,F,F,F,F,F];O.set(j,P*y*F)}let k=new he;k.setAttribute("position",new He(D,b)),k.setAttribute("uv",new He(R,S)),k.setAttribute("faceIndex",new He(O,P)),o.push(k),c>4&&c--}return{lodPlanes:o,sizeLods:h,sigmas:l}})(r)),this._blurMaterial=(function(a,o,h){let l=new Float32Array(Wr),c=new C(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})})(r,t,e)}return n}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,n,r){let a=new Ue(90,1,e,i),o=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(Xd),l.toneMapping=en,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ni({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),p=new re(new Mi,d),f=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,f=!0):(d.color.copy(Xd),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[m],r.y,r.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[m],r.z)):(a.up.set(0,o[m],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[m]));let _=this._cubeSize;Jo(n,v*_,m>2?_:0,_,_),l.setRenderTarget(n),f&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=c,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ds||t.mapping===Wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],r);r.uniforms.envMap.value=t;let o=this._cubeSize;Jo(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,fc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jd[(n-r-1)%jd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new re(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,g=isFinite(r)?1+Math.floor(3*f):Wr;g>Wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<Wr;++y){let b=y/f,S=Math.exp(-b*b/2);m.push(S),y===0?v+=S:y<g&&(v+=2*S)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];Jo(e,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),h.setRenderTarget(e),h.render(c,fc)}};function qd(s,t,e){let i=new Ui(s,t,e);return i.texture.mapping=kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Yd(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Zd(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Cc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kf(s){let t=new WeakMap,e=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=t.get(r);a!==void 0&&(t.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Oo||r===Bo,o=r===Ds||r===Wn;if(a||o){let h=t.get(n),l=h!==void 0?h.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return e===null&&(e=new $o(s)),h=a?e.fromEquirectangular(n,h):e.fromCubemap(n,h),h.texture.pmremVersion=n.pmremVersion,t.set(n,h),h.texture;if(h!==void 0)return h.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(c)?(e===null&&(e=new $o(s)),h=a?e.fromEquirectangular(n):e.fromCubemap(n),h.texture.pmremVersion=n.pmremVersion,t.set(n,h),n.addEventListener("dispose",i),h.texture):null}}}return n},dispose:function(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}}}function $f(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Qf(s,t,e,i){let n={},r=new WeakMap;function a(h){let l=h.target;l.index!==null&&t.remove(l.index);for(let u in l.attributes)t.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let c=r.get(l);c&&(t.remove(c),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(h){let l=[],c=h.index,u=h.attributes.position,d=0;if(c!==null){let g=c.array;d=c.version;for(let m=0,v=g.length;m<v;m+=3){let _=g[m+0],x=g[m+1],y=g[m+2];l.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(hc(l)?gr:mr)(l,1);p.version=d;let f=r.get(h);f&&t.remove(f),r.set(h,p)}return{get:function(h,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,e.memory.geometries++),l},update:function(h){let l=h.attributes;for(let c in l)t.update(l[c],s.ARRAY_BUFFER)},getWireframeAttribute:function(h){let l=r.get(h);if(l){let c=h.index;c!==null&&l.version<c.version&&o(h)}else o(h);return r.get(h)}}}function tm(s,t,e){let i,n,r;function a(o,h,l){l!==0&&(s.drawElementsInstanced(i,h,n,o*r,l),e.update(h,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,h){s.drawElements(i,h,n,o*r),e.update(h,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,h,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,n,o,0,l);let c=0;for(let u=0;u<l;u++)c+=h[u];e.update(c,i,1)},this.renderMultiDrawInstances=function(o,h,l,c){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,h[d],c[d]);else{u.multiDrawElementsInstancedWEBGL(i,h,0,n,o,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=h[p]*c[p];e.update(d,i,1)}}}function em(s){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,i,n){switch(t.calls++,i){case s.TRIANGLES:t.triangles+=n*(e/3);break;case s.LINES:t.lines+=n*(e/2);break;case s.LINE_STRIP:t.lines+=n*(e-1);break;case s.LINE_LOOP:t.lines+=n*e;break;case s.POINTS:t.points+=n*e;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function im(s,t,e){let i=new WeakMap,n=new le;return{update:function(r,a,o){let h=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==c){let D=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*y*4*c),S=new pr(b,x,y,c);S.type=Si,S.needsUpdate=!0;let P=4*_;for(let R=0;R<c;R++){let O=g[R],k=m[R],F=v[R],H=x*y*4*R;for(let z=0;z<O.count;z++){let X=z*P;d===!0&&(n.fromBufferAttribute(O,z),b[H+X+0]=n.x,b[H+X+1]=n.y,b[H+X+2]=n.z,b[H+X+3]=0),p===!0&&(n.fromBufferAttribute(k,z),b[H+X+4]=n.x,b[H+X+5]=n.y,b[H+X+6]=n.z,b[H+X+7]=0),f===!0&&(n.fromBufferAttribute(F,z),b[H+X+8]=n.x,b[H+X+9]=n.y,b[H+X+10]=n.z,b[H+X+11]=F.itemSize===4?n.w:1)}}u={count:c,texture:S,size:new at(x,y)},i.set(a,u),a.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let f=0;f<h.length;f++)d+=h[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",h)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function nm(s,t,e,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,h=a.geometry,l=t.get(a,h);if(n.get(l)!==o&&(t.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(e.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return l},dispose:function(){n=new WeakMap}}}var fp=new ze,Jd=new br(1,1),mp=new pr,gp=new ja,vp=new vr,Kd=[],$d=[],Qd=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Kd[n];if(r===void 0&&(r=new Float32Array(n),Kd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function tl(s,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function sm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function am(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function om(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function lm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;ep.set(i),s.uniformMatrix2fv(this.addr,!1,ep),Se(e,i)}}function hm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;tp.set(i),s.uniformMatrix3fv(this.addr,!1,tp),Se(e,i)}}function cm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Qd.set(i),s.uniformMatrix4fv(this.addr,!1,Qd),Se(e,i)}}function um(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function pm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function fm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function mm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function vm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function _m(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function xm(s,t,e){let i=this.cache,n=e.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(Jd.compareFunction=oc,r=Jd):r=fp,e.setTexture2D(t||r,n)}function ym(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||gp,n)}function Mm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||vp,n)}function bm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||mp,n)}function Sm(s,t){s.uniform1fv(this.addr,t)}function Tm(s,t){let e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function wm(s,t){let e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Em(s,t){let e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Am(s,t){let e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cm(s,t){let e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rm(s,t){let e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pm(s,t){s.uniform1iv(this.addr,t)}function Im(s,t){s.uniform2iv(this.addr,t)}function Lm(s,t){s.uniform3iv(this.addr,t)}function Dm(s,t){s.uniform4iv(this.addr,t)}function Um(s,t){s.uniform1uiv(this.addr,t)}function Nm(s,t){s.uniform2uiv(this.addr,t)}function Fm(s,t){s.uniform3uiv(this.addr,t)}function Om(s,t){s.uniform4uiv(this.addr,t)}function Bm(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);be(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||fp,r[a])}function zm(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);be(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||gp,r[a])}function km(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);be(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||vp,r[a])}function Gm(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);be(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||mp,r[a])}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=(function(n){switch(n){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return hm;case 35676:return cm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return pm;case 35669:case 35673:return fm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return bm}})(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(n){switch(n){case 5126:return Sm;case 35664:return Tm;case 35665:return wm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Gm}})(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},xc=/(\w+)(\])?(\[|\.)?/g;function ip(s,t){s.seq.push(t),s.map[t.id]=t}function Vm(s,t,e){let i=s.name,n=i.length;for(xc.lastIndex=0;;){let r=xc.exec(i),a=xc.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o|=0),l===void 0||l==="["&&a+2===n){ip(e,l===void 0?new yc(o,s,t):new Mc(o,s,t));break}{let c=e.map[o];c===void 0&&(c=new bc(o),ip(e,c)),e=c}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n);Vm(r,t.getUniformLocation(e,r.name),this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function np(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Hm=0,sp=new kt;function rp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=(s.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+(function(o,h){let l=o.split(`
`),c=[],u=Math.max(h-6,0),d=Math.min(h+6,l.length);for(let p=u;p<d;p++){let f=p+1;c.push(`${f===h?">":" "} ${f}: ${l[p]}`)}return c.join(`
`)})(s.getShaderSource(t),a)}return n}function Wm(s,t){let e=(function(i){ee._getMatrix(sp,ee.workingColorSpace,i);let n=`mat3( ${sp.elements.map(r=>r.toFixed(4))} )`;switch(ee.getTransfer(i)){case cr:return[n,"LinearTransferOETF"];case ne:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(s,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case vd:e="Cineon";break;case _d:e="ACESFilmic";break;case yd:e="AgX";break;case Md:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new C;function jm(){return ee.getLuminanceCoefficients(Ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ko.x.toFixed(4)}, ${Ko.y.toFixed(4)}, ${Ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xr(s){return s!==""}function ap(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function op(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(qm,Zm)}var Ym=new Map;function Zm(s,t){let e=Wt[t];if(e===void 0){let i=Ym.get(t);if(i===void 0)throw new Error("Can not resolve #include <"+t+">");e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Sc(e)}var Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(s){return s.replace(Jm,Km)}function Km(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function hp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $m(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=(function(k){let F="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===bh?F="SHADOWMAP_TYPE_PCF":k.shadowMapType===Ro?F="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Fi&&(F="SHADOWMAP_TYPE_VSM"),F})(e),l=(function(k){let F="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Ds:case Wn:F="ENVMAP_TYPE_CUBE";break;case kr:F="ENVMAP_TYPE_CUBE_UV"}return F})(e),c=(function(k){let F="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===Wn&&(F="ENVMAP_MODE_REFRACTION"),F})(e),u=(function(k){let F="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case dd:F="ENVMAP_BLENDING_MULTIPLY";break;case pd:F="ENVMAP_BLENDING_MIX";break;case fd:F="ENVMAP_BLENDING_ADD"}return F})(e),d=(function(k){let F=k.envMapCubeUVHeight;if(F===null)return null;let H=Math.log2(F)-2,z=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:z,maxMip:H}})(e),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)})(e),f=(function(k){let F=[];for(let H in k){let z=k[H];z!==!1&&F.push("#define "+H+" "+z)}return F.join(`
`)})(r),g=n.createProgram(),m,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),v.length>0&&(v+=`
`)):(m=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),v=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Wt.tonemapping_pars_fragment:"",e.toneMapping!==en?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Sc(a),a=ap(a,e),a=op(a,e),o=Sc(o),o=ap(o,e),o=op(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+a,y=_+v+o,b=np(n,n.VERTEX_SHADER,x),S=np(n,n.FRAGMENT_SHADER,y);function P(k){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(g)||"",H=n.getShaderInfoLog(b)||"",z=n.getShaderInfoLog(S)||"",X=F.trim(),j=H.trim(),st=z.trim(),J=!0,mt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,S);else{let yt=rp(n,b,"vertex"),_t=rp(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+yt+`
`+_t)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):j!==""&&st!==""||(mt=!1);mt&&(k.diagnostics={runnable:J,programLog:X,vertexShader:{log:j,prefix:m},fragmentShader:{log:st,prefix:v}})}n.deleteShader(b),n.deleteShader(S),D=new zs(n,g),R=(function(F,H){let z={},X=F.getProgramParameter(H,F.ACTIVE_ATTRIBUTES);for(let j=0;j<X;j++){let st=F.getActiveAttrib(H,j),J=st.name,mt=1;st.type===F.FLOAT_MAT2&&(mt=2),st.type===F.FLOAT_MAT3&&(mt=3),st.type===F.FLOAT_MAT4&&(mt=4),z[J]={type:st.type,location:F.getAttribLocation(H,J),locationSize:mt}}return z})(n,g)}let D,R;n.attachShader(g,b),n.attachShader(g,S),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return D===void 0&&P(this),D},this.getAttributes=function(){return R===void 0&&P(this),R};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(g,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var Qm=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}};function tg(s,t,e,i,n,r,a){let o=new fr,h=new Tc,l=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,x,y){let b=x.fog,S=y.geometry,P=m.isMeshStandardMaterial?x.environment:null,D=(m.isMeshStandardMaterial?e:t).get(m.envMap||P),R=D&&D.mapping===kr?D.image.height:null,O=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let k=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,F=k!==void 0?k.length:0,H,z,X,j,st=0;if(S.morphAttributes.position!==void 0&&(st=1),S.morphAttributes.normal!==void 0&&(st=2),S.morphAttributes.color!==void 0&&(st=3),O){let Pe=Bi[O];H=Pe.vertexShader,z=Pe.fragmentShader}else H=m.vertexShader,z=m.fragmentShader,h.update(m),X=h.getVertexShaderID(m),j=h.getFragmentShaderID(m);let J=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),yt=y.isInstancedMesh===!0,_t=y.isBatchedMesh===!0,Ct=!!m.map,rt=!!m.matcap,tt=!!D,ot=!!m.aoMap,Et=!!m.lightMap,Nt=!!m.bumpMap,w=!!m.normalMap,T=!!m.displacementMap,B=!!m.emissiveMap,L=!!m.metalnessMap,M=!!m.roughnessMap,A=m.anisotropy>0,U=m.clearcoat>0,I=m.dispersion>0,Y=m.iridescence>0,G=m.sheen>0,V=m.transmission>0,$=A&&!!m.anisotropyMap,pt=U&&!!m.clearcoatMap,it=U&&!!m.clearcoatNormalMap,dt=U&&!!m.clearcoatRoughnessMap,xt=Y&&!!m.iridescenceMap,Mt=Y&&!!m.iridescenceThicknessMap,Vt=G&&!!m.sheenColorMap,Ft=G&&!!m.sheenRoughnessMap,$t=!!m.specularMap,lt=!!m.specularColorMap,wt=!!m.specularIntensityMap,Ht=V&&!!m.transmissionMap,Me=V&&!!m.thicknessMap,ft=!!m.gradientMap,te=!!m.alphaMap,qt=m.alphaTest>0,Ge=!!m.alphaHash,Vi=!!m.extensions,N=en;m.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(N=s.toneMapping));let Te={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:z,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:_t,batchingColor:_t&&y._colorsTexture!==null,instancing:yt,instancingColor:yt&&y.instanceColor!==null,instancingMorph:yt&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Bn,alphaToCoverage:!!m.alphaToCoverage,map:Ct,matcap:rt,envMap:tt,envMapMode:tt&&D.mapping,envMapCubeUVHeight:R,aoMap:ot,lightMap:Et,bumpMap:Nt,normalMap:w,displacementMap:d&&T,emissiveMap:B,normalMapObjectSpace:w&&m.normalMapType===Cd,normalMapTangentSpace:w&&m.normalMapType===Ad,metalnessMap:L,roughnessMap:M,anisotropy:A,anisotropyMap:$,clearcoat:U,clearcoatMap:pt,clearcoatNormalMap:it,clearcoatRoughnessMap:dt,dispersion:I,iridescence:Y,iridescenceMap:xt,iridescenceThicknessMap:Mt,sheen:G,sheenColorMap:Vt,sheenRoughnessMap:Ft,specularMap:$t,specularColorMap:lt,specularIntensityMap:wt,transmission:V,transmissionMap:Ht,thicknessMap:Me,gradientMap:ft,opaque:m.transparent===!1&&m.blending===Br&&m.alphaToCoverage===!1,alphaMap:te,alphaTest:qt,alphaHash:Ge,combine:m.combine,mapUv:Ct&&g(m.map.channel),aoMapUv:ot&&g(m.aoMap.channel),lightMapUv:Et&&g(m.lightMap.channel),bumpMapUv:Nt&&g(m.bumpMap.channel),normalMapUv:w&&g(m.normalMap.channel),displacementMapUv:T&&g(m.displacementMap.channel),emissiveMapUv:B&&g(m.emissiveMap.channel),metalnessMapUv:L&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:$&&g(m.anisotropyMap.channel),clearcoatMapUv:pt&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(m.sheenRoughnessMap.channel),specularMapUv:$t&&g(m.specularMap.channel),specularColorMapUv:lt&&g(m.specularColorMap.channel),specularIntensityMapUv:wt&&g(m.specularIntensityMap.channel),transmissionMapUv:Ht&&g(m.transmissionMap.channel),thicknessMapUv:Me&&g(m.thicknessMap.channel),alphaMapUv:te&&g(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(w||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(Ct||te),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:y.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:st,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&_.length>0,shadowMapType:s.shadowMap.type,toneMapping:N,decodeVideoTexture:Ct&&m.map.isVideoTexture===!0&&ee.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:B&&m.emissiveMap.isVideoTexture===!0&&ee.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ce,flipSided:m.side===ei,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Vi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vi&&m.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(s.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],_;if(v){let x=Bi[v];_=zd.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let x=0,y=c.length;x<y;x++){let b=c[x];if(b.cacheKey===v){_=b,++_.usedTimes;break}}return _===void 0&&(_=new $m(s,v,m,r),c.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){h.remove(m)},programs:c,dispose:function(){h.dispose()}}}function eg(){let s=new WeakMap;return{has:function(t){return s.has(t)},get:function(t){let e=s.get(t);return e===void 0&&(e={},s.set(t,e)),e},remove:function(t){s.delete(t)},update:function(t,e,i){s.get(t)[e]=i},dispose:function(){s=new WeakMap}}}function ig(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function up(){let s=[],t=0,e=[],i=[],n=[];function r(a,o,h,l,c,u){let d=s[t];return d===void 0?(d={id:a.id,object:a,geometry:o,material:h,groupOrder:l,renderOrder:a.renderOrder,z:c,group:u},s[t]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=h,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=c,d.group=u),t++,d}return{opaque:e,transmissive:i,transparent:n,init:function(){t=0,e.length=0,i.length=0,n.length=0},push:function(a,o,h,l,c,u){let d=r(a,o,h,l,c,u);h.transmission>0?i.push(d):h.transparent===!0?n.push(d):e.push(d)},unshift:function(a,o,h,l,c,u){let d=r(a,o,h,l,c,u);h.transmission>0?i.unshift(d):h.transparent===!0?n.unshift(d):e.unshift(d)},finish:function(){for(let a=t,o=s.length;a<o;a++){let h=s[a];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(a,o){e.length>1&&e.sort(a||ig),i.length>1&&i.sort(o||cp),n.length>1&&n.sort(o||cp)}}}function ng(){let s=new WeakMap;return{get:function(t,e){let i=s.get(t),n;return i===void 0?(n=new up,s.set(t,[n])):e>=i.length?(n=new up,i.push(n)):n=i[e],n},dispose:function(){s=new WeakMap}}}function sg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new zt};break;case"SpotLight":e={position:new C,direction:new C,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new C,halfWidth:new C,halfHeight:new C}}return s[t.id]=e,e}}}var rg=0;function ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function og(s){let t=new sg,e=(function(){let o={};return{get:function(h){if(o[h.id]!==void 0)return o[h.id];let l;switch(h.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3}}return o[h.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);let n=new C,r=new Bt,a=new Bt;return{setup:function(o){let h=0,l=0,c=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,_=0,x=0,y=0,b=0;o.sort(ag);for(let P=0,D=o.length;P<D;P++){let R=o[P],O=R.color,k=R.intensity,F=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*k,l+=O.g*k,c+=O.b*k;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],k);b++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,j=e.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=R.shadow.matrix,m++}i.directional[u]=z,u++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(k),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[p]=z;let X=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,X.updateMatrices(R),R.castShadow&&y++),i.spotLightMatrix[p]=X.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=H,_++}p++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(O).multiplyScalar(k),z.halfWidth.set(.5*R.width,0,0),z.halfHeight.set(0,.5*R.height,0),i.rectArea[f]=z,f++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let X=R.shadow,j=e.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=R.shadow.matrix,v++}i.point[d]=z,d++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(k),z.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[g]=z,g++}}f>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=l,i.ambient[2]=c;let S=i.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===g&&S.numDirectionalShadows===m&&S.numPointShadows===v&&S.numSpotShadows===_&&S.numSpotMaps===x&&S.numLightProbes===b||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=g,S.numDirectionalShadows=m,S.numPointShadows=v,S.numSpotShadows=_,S.numSpotMaps=x,S.numLightProbes=b,i.version=rg++)},setupView:function(o,h){let l=0,c=0,u=0,d=0,p=0,f=h.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),l++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=i.point[c];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),c++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function dp(s){let t=new og(s),e=[],i=[],n={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,e.length=0,i.length=0},state:n,setupLights:function(){t.setup(e)},setupLightsView:function(r){t.setupView(e,r)},pushLight:function(r){e.push(r)},pushShadow:function(r){i.push(r)}}}function lg(s){let t=new WeakMap;return{get:function(e,i=0){let n=t.get(e),r;return n===void 0?(r=new dp(s),t.set(e,[r])):i>=n.length?(r=new dp(s),n.push(r)):r=n[i],r},dispose:function(){t=new WeakMap}}}function hg(s,t,e){let i=new Mn,n=new at,r=new at,a=new le,o=new vo({depthPacking:Ed}),h=new _o,l={},c=e.maxTextureSize,u={[Is]:ei,[ei]:Is,[Ce]:Ce},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new he;f.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new re(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let v=this.type;function _(S,P){let D=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ui(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(P,null,D,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(P,null,D,p,g,null)}function x(S,P,D,R){let O=null,k=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)O=k;else if(O=D.isPointLight===!0?h:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=O.uuid,H=P.uuid,z=l[F];z===void 0&&(z={},l[F]=z);let X=z[H];X===void 0&&(X=O.clone(),z[H]=X,P.addEventListener("dispose",b)),O=X}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=R===Fi?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,D.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(s.properties.get(O).light=D),O}function y(S,P,D,R,O){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===Fi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let F=t.update(S),H=S.material;if(Array.isArray(H)){let z=F.groups;for(let X=0,j=z.length;X<j;X++){let st=z[X],J=H[st.materialIndex];if(J&&J.visible){let mt=x(S,J,R,O);S.onBeforeShadow(s,S,P,D,F,mt,st),s.renderBufferDirect(D,null,F,mt,S,st),S.onAfterShadow(s,S,P,D,F,mt,st)}}}else if(H.visible){let z=x(S,H,R,O);S.onBeforeShadow(s,S,P,D,F,z,null),s.renderBufferDirect(D,null,F,z,S,null),S.onAfterShadow(s,S,P,D,F,z,null)}}let k=S.children;for(let F=0,H=k.length;F<H;F++)y(k[F],P,D,R,O)}function b(S){S.target.removeEventListener("dispose",b);for(let P in l){let D=l[P],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}this.render=function(S,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let R=s.getRenderTarget(),O=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),F=s.state;F.setBlending(wn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=v!==Fi&&this.type===Fi,z=v===Fi&&this.type!==Fi;for(let X=0,j=S.length;X<j;X++){let st=S[X],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let mt=J.getFrameExtents();if(n.multiply(mt),r.copy(J.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/mt.x),n.x=r.x*mt.x,J.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/mt.y),n.y=r.y*mt.y,J.mapSize.y=r.y)),J.map===null||H===!0||z===!0){let _t=this.type!==Fi?{minFilter:Li,magFilter:Li}:{};J.map!==null&&J.map.dispose(),J.map=new Ui(n.x,n.y,_t),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}s.setRenderTarget(J.map),s.clear();let yt=J.getViewportCount();for(let _t=0;_t<yt;_t++){let Ct=J.getViewport(_t);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),F.viewport(a),J.updateMatrices(st,_t),i=J.getFrustum(),y(P,D,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===Fi&&_(J,D),J.needsUpdate=!1}v=this.type,m.needsUpdate=!1,s.setRenderTarget(R,O,k)}}var cg={[Po]:Io,[Lo]:No,[Do]:Fo,[zr]:Uo,[Io]:Po,[No]:Lo,[Fo]:Do,[Uo]:zr};function ug(s,t){let e=new function(){let M=!1,A=new le,U=null,I=new le(0,0,0,0);return{setMask:function(Y){U===Y||M||(s.colorMask(Y,Y,Y,Y),U=Y)},setLocked:function(Y){M=Y},setClear:function(Y,G,V,$,pt){pt===!0&&(Y*=$,G*=$,V*=$),A.set(Y,G,V,$),I.equals(A)===!1&&(s.clearColor(Y,G,V,$),I.copy(A))},reset:function(){M=!1,U=null,I.set(-1,0,0,0)}}},i=new function(){let M=!1,A=!1,U=null,I=null,Y=null;return{setReversed:function(G){if(A!==G){let V=t.get("EXT_clip_control");G?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),A=G;let $=Y;Y=null,this.setClear($)}},getReversed:function(){return A},setTest:function(G){G?tt(s.DEPTH_TEST):ot(s.DEPTH_TEST)},setMask:function(G){U===G||M||(s.depthMask(G),U=G)},setFunc:function(G){if(A&&(G=cg[G]),I!==G){switch(G){case Po:s.depthFunc(s.NEVER);break;case Io:s.depthFunc(s.ALWAYS);break;case Lo:s.depthFunc(s.LESS);break;case zr:s.depthFunc(s.LEQUAL);break;case Do:s.depthFunc(s.EQUAL);break;case Uo:s.depthFunc(s.GEQUAL);break;case No:s.depthFunc(s.GREATER);break;case Fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}I=G}},setLocked:function(G){M=G},setClear:function(G){Y!==G&&(A&&(G=1-G),s.clearDepth(G),Y=G)},reset:function(){M=!1,U=null,I=null,Y=null,A=!1}}},n=new function(){let M=!1,A=null,U=null,I=null,Y=null,G=null,V=null,$=null,pt=null;return{setTest:function(it){M||(it?tt(s.STENCIL_TEST):ot(s.STENCIL_TEST))},setMask:function(it){A===it||M||(s.stencilMask(it),A=it)},setFunc:function(it,dt,xt){U===it&&I===dt&&Y===xt||(s.stencilFunc(it,dt,xt),U=it,I=dt,Y=xt)},setOp:function(it,dt,xt){G===it&&V===dt&&$===xt||(s.stencilOp(it,dt,xt),G=it,V=dt,$=xt)},setLocked:function(it){M=it},setClear:function(it){pt!==it&&(s.clearStencil(it),pt=it)},reset:function(){M=!1,A=null,U=null,I=null,Y=null,G=null,V=null,$=null,pt=null}}},r=new WeakMap,a=new WeakMap,o={},h={},l=new WeakMap,c=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new zt(0,0,0),b=0,S=!1,P=null,D=null,R=null,O=null,k=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,z=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=z>=2);let j=null,st={},J=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),yt=new le().fromArray(J),_t=new le().fromArray(mt);function Ct(M,A,U,I){let Y=new Uint8Array(4),G=s.createTexture();s.bindTexture(M,G),s.texParameteri(M,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(M,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let V=0;V<U;V++)M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY?s.texImage3D(A,0,s.RGBA,1,1,I,0,s.RGBA,s.UNSIGNED_BYTE,Y):s.texImage2D(A+V,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Y);return G}let rt={};function tt(M){o[M]!==!0&&(s.enable(M),o[M]=!0)}function ot(M){o[M]!==!1&&(s.disable(M),o[M]=!1)}rt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),e.setClear(0,0,0,1),i.setClear(1),n.setClear(0),tt(s.DEPTH_TEST),i.setFunc(zr),T(!1),B(Mh),tt(s.CULL_FACE),w(wn);let Et={[Ls]:s.FUNC_ADD,[qu]:s.FUNC_SUBTRACT,[Yu]:s.FUNC_REVERSE_SUBTRACT};Et[Zu]=s.MIN,Et[Ju]=s.MAX;let Nt={[Ku]:s.ZERO,[$u]:s.ONE,[Qu]:s.SRC_COLOR,[ed]:s.SRC_ALPHA,[od]:s.SRC_ALPHA_SATURATE,[rd]:s.DST_COLOR,[nd]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[id]:s.ONE_MINUS_SRC_ALPHA,[ad]:s.ONE_MINUS_DST_COLOR,[sd]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[hd]:s.ONE_MINUS_CONSTANT_COLOR,[cd]:s.CONSTANT_ALPHA,[ud]:s.ONE_MINUS_CONSTANT_ALPHA};function w(M,A,U,I,Y,G,V,$,pt,it){if(M!==wn){if(d===!1&&(tt(s.BLEND),d=!0),M===ju)Y=Y||A,G=G||U,V=V||I,A===f&&Y===v||(s.blendEquationSeparate(Et[A],Et[Y]),f=A,v=Y),U===g&&I===m&&G===_&&V===x||(s.blendFuncSeparate(Nt[U],Nt[I],Nt[G],Nt[V]),g=U,m=I,_=G,x=V),$.equals(y)!==!1&&pt===b||(s.blendColor($.r,$.g,$.b,pt),y.copy($),b=pt),p=M,S=!1;else if(M!==p||it!==S){if(f===Ls&&v===Ls||(s.blendEquation(s.FUNC_ADD),f=Ls,v=Ls),it)switch(M){case Br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sh:s.blendFunc(s.ONE,s.ONE);break;case Th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,_=null,x=null,y.set(0,0,0),b=0,p=M,S=it}}else d===!0&&(ot(s.BLEND),d=!1)}function T(M){P!==M&&(M?s.frontFace(s.CW):s.frontFace(s.CCW),P=M)}function B(M){M!==Wu?(tt(s.CULL_FACE),M!==D&&(M===Mh?s.cullFace(s.BACK):M===Xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ot(s.CULL_FACE),D=M}function L(M,A,U){M?(tt(s.POLYGON_OFFSET_FILL),O===A&&k===U||(s.polygonOffset(A,U),O=A,k=U)):ot(s.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:i,stencil:n},enable:tt,disable:ot,bindFramebuffer:function(M,A){return h[M]!==A&&(s.bindFramebuffer(M,A),h[M]=A,M===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=A),M===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(M,A){let U=c,I=!1;if(M){U=l.get(A),U===void 0&&(U=[],l.set(A,U));let Y=M.textures;if(U.length!==Y.length||U[0]!==s.COLOR_ATTACHMENT0){for(let G=0,V=Y.length;G<V;G++)U[G]=s.COLOR_ATTACHMENT0+G;U.length=Y.length,I=!0}}else U[0]!==s.BACK&&(U[0]=s.BACK,I=!0);I&&s.drawBuffers(U)},useProgram:function(M){return u!==M&&(s.useProgram(M),u=M,!0)},setBlending:w,setMaterial:function(M,A){M.side===Ce?ot(s.CULL_FACE):tt(s.CULL_FACE);let U=M.side===ei;A&&(U=!U),T(U),M.blending===Br&&M.transparent===!1?w(wn):w(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),e.setMask(M.colorWrite);let I=M.stencilWrite;n.setTest(I),I&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),L(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):ot(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:B,setLineWidth:function(M){M!==R&&(H&&s.lineWidth(M),R=M)},setPolygonOffset:L,setScissorTest:function(M){M?tt(s.SCISSOR_TEST):ot(s.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=s.TEXTURE0+F-1),j!==M&&(s.activeTexture(M),j=M)},bindTexture:function(M,A,U){U===void 0&&(U=j===null?s.TEXTURE0+F-1:j);let I=st[U];I===void 0&&(I={type:void 0,texture:void 0},st[U]=I),I.type===M&&I.texture===A||(j!==U&&(s.activeTexture(U),j=U),s.bindTexture(M,A||rt[M]),I.type=M,I.texture=A)},unbindTexture:function(){let M=st[j];M!==void 0&&M.type!==void 0&&(s.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,A){let U=a.get(A);U===void 0&&(U=new WeakMap,a.set(A,U));let I=U.get(M);I===void 0&&(I=s.getUniformBlockIndex(A,M.name),U.set(M,I))},uniformBlockBinding:function(M,A){let U=a.get(A).get(M);r.get(A)!==U&&(s.uniformBlockBinding(A,U,M.__bindingPointIndex),r.set(A,U))},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){yt.equals(M)===!1&&(s.scissor(M.x,M.y,M.z,M.w),yt.copy(M))},viewport:function(M){_t.equals(M)===!1&&(s.viewport(M.x,M.y,M.z,M.w),_t.copy(M))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},j=null,st={},h={},l=new WeakMap,c=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new zt(0,0,0),b=0,S=!1,P=null,D=null,R=null,O=null,k=null,yt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),e.reset(),i.reset(),n.reset()}}}function dg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),l=new at,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function f(w,T){return p?new OffscreenCanvas(w,T):dr("canvas")}function g(w,T,B){let L=1,M=Nt(w);if((M.width>B||M.height>B)&&(L=B/Math.max(M.width,M.height)),L<1){if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let A=Math.floor(L*M.width),U=Math.floor(L*M.height);u===void 0&&(u=f(A,U));let I=T?f(A,U):u;return I.width=A,I.height=U,I.getContext("2d").drawImage(w,0,0,A,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+A+"x"+U+")."),I}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),w}return w}function m(w){return w.generateMipmaps}function v(w){s.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(w,T,B,L,M=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=T;if(T===s.RED&&(B===s.FLOAT&&(A=s.R32F),B===s.HALF_FLOAT&&(A=s.R16F),B===s.UNSIGNED_BYTE&&(A=s.R8)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(A=s.R8UI),B===s.UNSIGNED_SHORT&&(A=s.R16UI),B===s.UNSIGNED_INT&&(A=s.R32UI),B===s.BYTE&&(A=s.R8I),B===s.SHORT&&(A=s.R16I),B===s.INT&&(A=s.R32I)),T===s.RG&&(B===s.FLOAT&&(A=s.RG32F),B===s.HALF_FLOAT&&(A=s.RG16F),B===s.UNSIGNED_BYTE&&(A=s.RG8)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(A=s.RG8UI),B===s.UNSIGNED_SHORT&&(A=s.RG16UI),B===s.UNSIGNED_INT&&(A=s.RG32UI),B===s.BYTE&&(A=s.RG8I),B===s.SHORT&&(A=s.RG16I),B===s.INT&&(A=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(A=s.RGB8UI),B===s.UNSIGNED_SHORT&&(A=s.RGB16UI),B===s.UNSIGNED_INT&&(A=s.RGB32UI),B===s.BYTE&&(A=s.RGB8I),B===s.SHORT&&(A=s.RGB16I),B===s.INT&&(A=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(A=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(A=s.RGBA16UI),B===s.UNSIGNED_INT&&(A=s.RGBA32UI),B===s.BYTE&&(A=s.RGBA8I),B===s.SHORT&&(A=s.RGBA16I),B===s.INT&&(A=s.RGBA32I)),T===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(A=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(A=s.R11F_G11F_B10F)),T===s.RGBA){let U=M?cr:ee.getTransfer(L);B===s.FLOAT&&(A=s.RGBA32F),B===s.HALF_FLOAT&&(A=s.RGBA16F),B===s.UNSIGNED_BYTE&&(A=U===ne?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(A=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(A=s.RGB5_A1)}return A!==s.R16F&&A!==s.R32F&&A!==s.RG16F&&A!==s.RG32F&&A!==s.RGBA16F&&A!==s.RGBA32F||t.get("EXT_color_buffer_float"),A}function y(w,T){let B;return w?T===null||T===jn||T===Fs?B=s.DEPTH24_STENCIL8:T===Si?B=s.DEPTH32F_STENCIL8:T===Us&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===Fs?B=s.DEPTH_COMPONENT24:T===Si?B=s.DEPTH_COMPONENT32F:T===Us&&(B=s.DEPTH_COMPONENT16),B}function b(w,T){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Li&&w.minFilter!==Di?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function S(w){let T=w.target;T.removeEventListener("dispose",S),(function(B){let L=i.get(B);if(L.__webglInit===void 0)return;let M=B.source,A=d.get(M);if(A){let U=A[L.__cacheKey];U.usedTimes--,U.usedTimes===0&&D(B),Object.keys(A).length===0&&d.delete(M)}i.remove(B)})(T),T.isVideoTexture&&c.delete(T)}function P(w){let T=w.target;T.removeEventListener("dispose",P),(function(B){let L=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(L.__webglFramebuffer[A]))for(let U=0;U<L.__webglFramebuffer[A].length;U++)s.deleteFramebuffer(L.__webglFramebuffer[A][U]);else s.deleteFramebuffer(L.__webglFramebuffer[A]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[A])}else{if(Array.isArray(L.__webglFramebuffer))for(let A=0;A<L.__webglFramebuffer.length;A++)s.deleteFramebuffer(L.__webglFramebuffer[A]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let A=0;A<L.__webglColorRenderbuffer.length;A++)L.__webglColorRenderbuffer[A]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[A]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let M=B.textures;for(let A=0,U=M.length;A<U;A++){let I=i.get(M[A]);I.__webglTexture&&(s.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(M[A])}i.remove(B)})(T)}function D(w){let T=i.get(w);s.deleteTexture(T.__webglTexture);let B=w.source;delete d.get(B)[T.__cacheKey],a.memory.textures--}let R=0;function O(w,T){let B=i.get(w);if(w.isVideoTexture&&(function(L){let M=a.render.frame;c.get(L)!==M&&(c.set(L,M),L.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let L=w.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void st(B,w,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}let k={[ys]:s.REPEAT,[Ms]:s.CLAMP_TO_EDGE,[bs]:s.MIRRORED_REPEAT},F={[Li]:s.NEAREST,[bd]:s.NEAREST_MIPMAP_NEAREST,[Gr]:s.NEAREST_MIPMAP_LINEAR,[Di]:s.LINEAR,[zo]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},H={[Rd]:s.NEVER,[Nd]:s.ALWAYS,[Pd]:s.LESS,[oc]:s.LEQUAL,[Id]:s.EQUAL,[Ud]:s.GEQUAL,[Ld]:s.GREATER,[Dd]:s.NOTEQUAL};function z(w,T){if(T.type!==Si||t.has("OES_texture_float_linear")!==!1||T.magFilter!==Di&&T.magFilter!==zo&&T.magFilter!==Gr&&T.magFilter!==Xn&&T.minFilter!==Di&&T.minFilter!==zo&&T.minFilter!==Gr&&T.minFilter!==Xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,k[T.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,k[T.wrapT]),w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY||s.texParameteri(w,s.TEXTURE_WRAP_R,k[T.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,F[T.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,F[T.minFilter]),T.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Li||T.minFilter!==Gr&&T.minFilter!==Xn||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function X(w,T){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",S));let L=T.source,M=d.get(L);M===void 0&&(M={},d.set(L,M));let A=(function(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()})(T);if(A!==w.__cacheKey){M[A]===void 0&&(M[A]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),M[A].usedTimes++;let U=M[w.__cacheKey];U!==void 0&&(M[w.__cacheKey].usedTimes--,U.usedTimes===0&&D(T)),w.__cacheKey=A,w.__webglTexture=M[A].texture}return B}function j(w,T,B){return Math.floor(Math.floor(w/B)/T)}function st(w,T,B){let L=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(L=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(L=s.TEXTURE_3D);let M=X(w,T),A=T.source;e.bindTexture(L,w.__webglTexture,s.TEXTURE0+B);let U=i.get(A);if(A.version!==U.__version||M===!0){e.activeTexture(s.TEXTURE0+B);let I=ee.getPrimaries(ee.workingColorSpace),Y=T.colorSpace===qn?null:ee.getPrimaries(T.colorSpace),G=T.colorSpace===qn||I===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let V=g(T.image,!1,n.maxTextureSize);V=Et(T,V);let $=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),it,dt=x(T.internalFormat,$,pt,T.colorSpace,T.isVideoTexture);z(L,T);let xt=T.mipmaps,Mt=T.isVideoTexture!==!0,Vt=U.__version===void 0||M===!0,Ft=A.dataReady,$t=b(T,V);if(T.isDepthTexture)dt=y(T.format===Hr,T.type),Vt&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,dt,V.width,V.height):e.texImage2D(s.TEXTURE_2D,0,dt,V.width,V.height,0,$,pt,null));else if(T.isDataTexture)if(xt.length>0){Mt&&Vt&&e.texStorage2D(s.TEXTURE_2D,$t,dt,xt[0].width,xt[0].height);for(let lt=0,wt=xt.length;lt<wt;lt++)it=xt[lt],Mt?Ft&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,it.width,it.height,$,pt,it.data):e.texImage2D(s.TEXTURE_2D,lt,dt,it.width,it.height,0,$,pt,it.data);T.generateMipmaps=!1}else Mt?(Vt&&e.texStorage2D(s.TEXTURE_2D,$t,dt,V.width,V.height),Ft&&(function(lt,wt,Ht,Me){let ft=lt.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt.width,wt.height,Ht,Me,wt.data);else{ft.sort((N,Te)=>N.start-Te.start);let te=0;for(let N=1;N<ft.length;N++){let Te=ft[te],Pe=ft[N],de=Te.start+Te.count,Rn=j(Pe.start,wt.width,4),Pn=j(Te.start,wt.width,4);Pe.start<=de+1&&Rn===Pn&&j(Pe.start+Pe.count-1,wt.width,4)===Rn?Te.count=Math.max(Te.count,Pe.start+Pe.count-Te.start):(++te,ft[te]=Pe)}ft.length=te+1;let qt=s.getParameter(s.UNPACK_ROW_LENGTH),Ge=s.getParameter(s.UNPACK_SKIP_PIXELS),Vi=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,wt.width);for(let N=0,Te=ft.length;N<Te;N++){let Pe=ft[N],de=Math.floor(Pe.start/4),Rn=Math.ceil(Pe.count/4),Pn=de%wt.width,Zs=Math.floor(de/wt.width),oa=Rn;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pn),s.pixelStorei(s.UNPACK_SKIP_ROWS,Zs),e.texSubImage2D(s.TEXTURE_2D,0,Pn,Zs,oa,1,Ht,Me,wt.data)}lt.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,qt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,Vi)}})(T,V,$,pt)):e.texImage2D(s.TEXTURE_2D,0,dt,V.width,V.height,0,$,pt,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,dt,xt[0].width,xt[0].height,V.depth);for(let lt=0,wt=xt.length;lt<wt;lt++)if(it=xt[lt],T.format!==Ti)if($!==null)if(Mt){if(Ft)if(T.layerUpdates.size>0){let Ht=pc(it.width,it.height,T.format,T.type);for(let Me of T.layerUpdates){let ft=it.data.subarray(Me*Ht/it.data.BYTES_PER_ELEMENT,(Me+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,Me,it.width,it.height,1,$,ft)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,it.width,it.height,V.depth,$,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,dt,it.width,it.height,V.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,it.width,it.height,V.depth,$,pt,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,dt,it.width,it.height,V.depth,0,$,pt,it.data)}else{Mt&&Vt&&e.texStorage2D(s.TEXTURE_2D,$t,dt,xt[0].width,xt[0].height);for(let lt=0,wt=xt.length;lt<wt;lt++)it=xt[lt],T.format!==Ti?$!==null?Mt?Ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,it.width,it.height,$,it.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,dt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Ft&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,it.width,it.height,$,pt,it.data):e.texImage2D(s.TEXTURE_2D,lt,dt,it.width,it.height,0,$,pt,it.data)}else if(T.isDataArrayTexture)if(Mt){if(Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,dt,V.width,V.height,V.depth),Ft)if(T.layerUpdates.size>0){let lt=pc(V.width,V.height,T.format,T.type);for(let wt of T.layerUpdates){let Ht=V.data.subarray(wt*lt/V.data.BYTES_PER_ELEMENT,(wt+1)*lt/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,wt,V.width,V.height,1,$,pt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,$,pt,V.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,dt,V.width,V.height,V.depth,0,$,pt,V.data);else if(T.isData3DTexture)Mt?(Vt&&e.texStorage3D(s.TEXTURE_3D,$t,dt,V.width,V.height,V.depth),Ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,$,pt,V.data)):e.texImage3D(s.TEXTURE_3D,0,dt,V.width,V.height,V.depth,0,$,pt,V.data);else if(T.isFramebufferTexture){if(Vt)if(Mt)e.texStorage2D(s.TEXTURE_2D,$t,dt,V.width,V.height);else{let lt=V.width,wt=V.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,dt,lt,wt,0,$,pt,null),lt>>=1,wt>>=1}}else if(xt.length>0){if(Mt&&Vt){let lt=Nt(xt[0]);e.texStorage2D(s.TEXTURE_2D,$t,dt,lt.width,lt.height)}for(let lt=0,wt=xt.length;lt<wt;lt++)it=xt[lt],Mt?Ft&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,$,pt,it):e.texImage2D(s.TEXTURE_2D,lt,dt,$,pt,it);T.generateMipmaps=!1}else if(Mt){if(Vt){let lt=Nt(V);e.texStorage2D(s.TEXTURE_2D,$t,dt,lt.width,lt.height)}Ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,$,pt,V)}else e.texImage2D(s.TEXTURE_2D,0,dt,$,pt,V);m(T)&&v(L),U.__version=A.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function J(w,T,B,L,M,A){let U=r.convert(B.format,B.colorSpace),I=r.convert(B.type),Y=x(B.internalFormat,U,I,B.colorSpace),G=i.get(T),V=i.get(B);if(V.__renderTarget=T,!G.__hasExternalTextures){let $=Math.max(1,T.width>>A),pt=Math.max(1,T.height>>A);M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY?e.texImage3D(M,A,Y,$,pt,T.depth,0,U,I,null):e.texImage2D(M,A,Y,$,pt,0,U,I,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,L,M,V.__webglTexture,0,tt(T)):(M===s.TEXTURE_2D||M>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,L,M,V.__webglTexture,A),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(w,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),T.depthBuffer){let L=T.depthTexture,M=L&&L.isDepthTexture?L.type:null,A=y(T.stencilBuffer,M),U=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,I=tt(T);ot(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I,A,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,I,A,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,A,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,U,s.RENDERBUFFER,w)}else{let L=T.textures;for(let M=0;M<L.length;M++){let A=L[M],U=r.convert(A.format,A.colorSpace),I=r.convert(A.type),Y=x(A.internalFormat,U,I,A.colorSpace),G=tt(T);B&&ot(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,G,Y,T.width,T.height):ot(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,Y,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Y,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=i.get(T.depthTexture);B.__renderTarget=T,B.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let L=B.__webglTexture,M=tt(T);if(T.depthTexture.format===Vr)ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,L,0,M):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,L,0);else{if(T.depthTexture.format!==Hr)throw new Error("Unknown depthTexture format");ot(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,L,0,M):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,L,0)}}function _t(w){let T=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let L=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),L){let M=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,L.removeEventListener("dispose",M)};L.addEventListener("dispose",M),T.__depthDisposeCallback=M}T.__boundDepthTexture=L}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let L=w.texture.mipmaps;L&&L.length>0?yt(T.__webglFramebuffer[0],w):yt(T.__webglFramebuffer,w)}else if(B){T.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[L]),T.__webglDepthbuffer[L]===void 0)T.__webglDepthbuffer[L]=s.createRenderbuffer(),mt(T.__webglDepthbuffer[L],w,!1);else{let M=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer[L];s.bindRenderbuffer(s.RENDERBUFFER,A),s.framebufferRenderbuffer(s.FRAMEBUFFER,M,s.RENDERBUFFER,A)}}else{let L=w.texture.mipmaps;if(L&&L.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),mt(T.__webglDepthbuffer,w,!1);else{let M=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,A),s.framebufferRenderbuffer(s.FRAMEBUFFER,M,s.RENDERBUFFER,A)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}let Ct=[],rt=[];function tt(w){return Math.min(n.maxSamples,w.samples)}function ot(w){let T=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(w,T){let B=w.colorSpace,L=w.format,M=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Bn&&B!==qn&&(ee.getTransfer(B)===ne?L===Ti&&M===Oi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Nt(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=function(){let w=R;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),R+=1,w},this.resetTextureUnits=function(){R=0},this.setTexture2D=O,this.setTexture2DArray=function(w,T){let B=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version?st(B,w,T):e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)},this.setTexture3D=function(w,T){let B=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version?st(B,w,T):e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)},this.setTextureCube=function(w,T){let B=i.get(w);w.version>0&&B.__version!==w.version?(function(L,M,A){if(M.image.length!==6)return;let U=X(L,M),I=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+A);let Y=i.get(I);if(I.version!==Y.__version||U===!0){e.activeTexture(s.TEXTURE0+A);let G=ee.getPrimaries(ee.workingColorSpace),V=M.colorSpace===qn?null:ee.getPrimaries(M.colorSpace),$=M.colorSpace===qn||G===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let ft=0;ft<6;ft++)dt[ft]=pt||it?it?M.image[ft].image:M.image[ft]:g(M.image[ft],!0,n.maxCubemapSize),dt[ft]=Et(M,dt[ft]);let xt=dt[0],Mt=r.convert(M.format,M.colorSpace),Vt=r.convert(M.type),Ft=x(M.internalFormat,Mt,Vt,M.colorSpace),$t=M.isVideoTexture!==!0,lt=Y.__version===void 0||U===!0,wt=I.dataReady,Ht,Me=b(M,xt);if(z(s.TEXTURE_CUBE_MAP,M),pt){$t&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Ft,xt.width,xt.height);for(let ft=0;ft<6;ft++){Ht=dt[ft].mipmaps;for(let te=0;te<Ht.length;te++){let qt=Ht[te];M.format!==Ti?Mt!==null?$t?wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te,0,0,qt.width,qt.height,Mt,qt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te,Ft,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te,0,0,qt.width,qt.height,Mt,Vt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te,Ft,qt.width,qt.height,0,Mt,Vt,qt.data)}}}else{if(Ht=M.mipmaps,$t&&lt){Ht.length>0&&Me++;let ft=Nt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Ft,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(it){$t?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,dt[ft].width,dt[ft].height,Mt,Vt,dt[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ft,dt[ft].width,dt[ft].height,0,Mt,Vt,dt[ft].data);for(let te=0;te<Ht.length;te++){let qt=Ht[te].image[ft].image;$t?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te+1,0,0,qt.width,qt.height,Mt,Vt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te+1,Ft,qt.width,qt.height,0,Mt,Vt,qt.data)}}else{$t?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Mt,Vt,dt[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ft,Mt,Vt,dt[ft]);for(let te=0;te<Ht.length;te++){let qt=Ht[te];$t?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te+1,0,0,Mt,Vt,qt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te+1,Ft,Mt,Vt,qt.image[ft])}}}m(M)&&v(s.TEXTURE_CUBE_MAP),Y.__version=I.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version})(B,w,T):e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)},this.rebindTextures=function(w,T,B){let L=i.get(w);T!==void 0&&J(L.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&_t(w)},this.setupRenderTarget=function(w){let T=w.texture,B=i.get(w),L=i.get(T);w.addEventListener("dispose",P);let M=w.textures,A=w.isWebGLCubeRenderTarget===!0,U=M.length>1;if(U||(L.__webglTexture===void 0&&(L.__webglTexture=s.createTexture()),L.__version=T.version,a.memory.textures++),A){B.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[I]=[];for(let Y=0;Y<T.mipmaps.length;Y++)B.__webglFramebuffer[I][Y]=s.createFramebuffer()}else B.__webglFramebuffer[I]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)B.__webglFramebuffer[I]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(U)for(let I=0,Y=M.length;I<Y;I++){let G=i.get(M[I]);G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&ot(w)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let I=0;I<M.length;I++){let Y=M[I];B.__webglColorRenderbuffer[I]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[I]);let G=r.convert(Y.format,Y.colorSpace),V=r.convert(Y.type),$=x(Y.internalFormat,G,V,Y.colorSpace,w.isXRRenderTarget===!0),pt=tt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+I,s.RENDERBUFFER,B.__webglColorRenderbuffer[I])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(A){e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture),z(s.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)J(B.__webglFramebuffer[I][Y],w,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y);else J(B.__webglFramebuffer[I],w,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(T)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(U){for(let I=0,Y=M.length;I<Y;I++){let G=M[I],V=i.get(G),$=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,V.__webglTexture),z($,G),J(B.__webglFramebuffer,w,G,s.COLOR_ATTACHMENT0+I,$,0),m(G)&&v($)}e.unbindTexture()}else{let I=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,L.__webglTexture),z(I,T),T.mipmaps&&T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)J(B.__webglFramebuffer[Y],w,T,s.COLOR_ATTACHMENT0,I,Y);else J(B.__webglFramebuffer,w,T,s.COLOR_ATTACHMENT0,I,0);m(T)&&v(I),e.unbindTexture()}w.depthBuffer&&_t(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let B=0,L=T.length;B<L;B++){let M=T[B];if(m(M)){let A=_(w),U=i.get(M).__webglTexture;e.bindTexture(A,U),v(A),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ot(w)===!1){let T=w.textures,B=w.width,L=w.height,M=s.COLOR_BUFFER_BIT,A=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,U=i.get(w),I=T.length>1;if(I)for(let G=0;G<T.length;G++)e.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let Y=w.texture.mipmaps;Y&&Y.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let G=0;G<T.length;G++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(M|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(M|=s.STENCIL_BUFFER_BIT)),I){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,U.__webglColorRenderbuffer[G]);let V=i.get(T[G]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,B,L,0,0,B,L,M,s.NEAREST),h===!0&&(Ct.length=0,rt.length=0,Ct.push(s.COLOR_ATTACHMENT0+G),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ct.push(A),rt.push(A),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,rt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),I)for(let G=0;G<T.length;G++){e.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,U.__webglColorRenderbuffer[G]);let V=i.get(T[G]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,U.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.TEXTURE_2D,V,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&h){let T=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ot}function pg(s,t){return{convert:function(e,i=qn){let n,r=ee.getTransfer(i);if(e===Oi)return s.UNSIGNED_BYTE;if(e===Go)return s.UNSIGNED_SHORT_4_4_4_4;if(e===Vo)return s.UNSIGNED_SHORT_5_5_5_1;if(e===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(e===Ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(e===Ah)return s.BYTE;if(e===Ch)return s.SHORT;if(e===Us)return s.UNSIGNED_SHORT;if(e===ko)return s.INT;if(e===jn)return s.UNSIGNED_INT;if(e===Si)return s.FLOAT;if(e===Ns)return s.HALF_FLOAT;if(e===Sd)return s.ALPHA;if(e===Td)return s.RGB;if(e===Ti)return s.RGBA;if(e===Vr)return s.DEPTH_COMPONENT;if(e===Hr)return s.DEPTH_STENCIL;if(e===Ho)return s.RED;if(e===Wo)return s.RED_INTEGER;if(e===wd)return s.RG;if(e===Ih)return s.RG_INTEGER;if(e===Lh)return s.RGBA_INTEGER;if(e===Xo||e===jo||e===qo||e===Yo)if(r===ne){if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(e===Xo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===jo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Yo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=t.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(e===Xo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===jo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Yo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Dh||e===Uh||e===Nh||e===Fh){if(n=t.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(e===Dh)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Uh)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Nh)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Fh)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Oh||e===Bh||e===zh){if(n=t.get("WEBGL_compressed_texture_etc"),n===null)return null;if(e===Oh||e===Bh)return r===ne?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(e===zh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(e===kh||e===Gh||e===Vh||e===Hh||e===Wh||e===Xh||e===jh||e===qh||e===Yh||e===Zh||e===Jh||e===Kh||e===$h||e===Qh){if(n=t.get("WEBGL_compressed_texture_astc"),n===null)return null;if(e===kh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Gh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Vh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Hh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Wh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Xh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===jh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===qh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Yh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Zh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Jh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Kh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===$h)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Qh)return r===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===tc||e===ec||e===ic){if(n=t.get("EXT_texture_compression_bptc"),n===null)return null;if(e===tc)return r===ne?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===ec)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===ic)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===nc||e===sc||e===rc||e===ac){if(n=t.get("EXT_texture_compression_rgtc"),n===null)return null;if(e===nc)return n.COMPRESSED_RED_RGTC1_EXT;if(e===sc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===rc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===ac)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Fs?s.UNSIGNED_INT_24_8:s[e]!==void 0?s[e]:null}}}var Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bi({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends tn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding!="undefined",m=new Ec,v={},_=e.getContextAttributes(),x=null,y=null,b=[],S=[],P=new at,D=null,R=new Ue;R.viewport=new le;let O=new Ue;O.viewport=new le;let k=[R,O],F=new Co,H=null,z=null;function X(rt){let tt=S.indexOf(rt.inputSource);if(tt===-1)return;let ot=b[tt];ot!==void 0&&(ot.update(rt.inputSource,rt.frame,l||a),ot.dispatchEvent({type:rt.type,data:rt.inputSource}))}function j(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",j),n.removeEventListener("inputsourceschange",st);for(let rt=0;rt<b.length;rt++){let tt=S[rt];tt!==null&&(S[rt]=null,b[rt].disconnect(tt))}H=null,z=null,m.reset();for(let rt in v)delete v[rt];t.setRenderTarget(x),p=null,d=null,u=null,n=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function st(rt){for(let tt=0;tt<rt.removed.length;tt++){let ot=rt.removed[tt],Et=S.indexOf(ot);Et>=0&&(S[Et]=null,b[Et].disconnect(ot))}for(let tt=0;tt<rt.added.length;tt++){let ot=rt.added[tt],Et=S.indexOf(ot);if(Et===-1){for(let w=0;w<b.length;w++){if(w>=S.length){S.push(ot),Et=w;break}if(S[w]===null){S[w]=ot,Et=w;break}}if(Et===-1)break}let Nt=b[Et];Nt&&Nt.connect(ot)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let tt=b[rt];return tt===void 0&&(tt=new Es,b[rt]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(rt){let tt=b[rt];return tt===void 0&&(tt=new Es,b[rt]=tt),tt.getGripSpace()},this.getHand=function(rt){let tt=b[rt];return tt===void 0&&(tt=new Es,b[rt]=tt),tt.getHandSpace()},this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(rt){if(n=rt,n!==null){if(x=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",j),n.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ot=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Hr:Vr,ot=_.stencil?Fs:jn);let Nt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ui(d.textureWidth,d.textureHeight,{format:Ti,type:Oi,depthTexture:new br(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ui(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await n.requestReferenceSpace(o),Ct.setContext(n),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let J=new C,mt=new C;function yt(rt,tt){tt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(tt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(n===null)return;let tt=rt.near,ot=rt.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),F.near=O.near=R.near=tt,F.far=O.far=R.far=ot,H===F.near&&z===F.far||(n.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,z=F.far),F.layers.mask=6|rt.layers.mask,R.layers.mask=3&F.layers.mask,O.layers.mask=5&F.layers.mask;let Et=rt.parent,Nt=F.cameras;yt(F,Et);for(let w=0;w<Nt.length;w++)yt(Nt[w],Et);Nt.length===2?(function(w,T,B){J.setFromMatrixPosition(T.matrixWorld),mt.setFromMatrixPosition(B.matrixWorld);let L=J.distanceTo(mt),M=T.projectionMatrix.elements,A=B.projectionMatrix.elements,U=M[14]/(M[10]-1),I=M[14]/(M[10]+1),Y=(M[9]+1)/M[5],G=(M[9]-1)/M[5],V=(M[8]-1)/M[0],$=(A[8]+1)/A[0],pt=U*V,it=U*$,dt=L/(-V+$),xt=dt*-V;if(T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(xt),w.translateZ(dt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),M[10]===-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Mt=U+dt,Vt=I+dt,Ft=pt-xt,$t=it+(L-xt),lt=Y*I/Vt*Mt,wt=G*I/Vt*Mt;w.projectionMatrix.makePerspective(Ft,$t,lt,wt,Mt,Vt),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(F,R,O):F.projectionMatrix.copy(R.projectionMatrix),(function(w,T,B){B===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(B.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Ha*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(rt,F,Et)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return h},this.setFoveation=function(rt){h=rt,d!==null&&(d.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(rt){return v[rt]};let _t=null,Ct=new pp;Ct.setAnimationLoop(function(rt,tt){if(c=tt.getViewerPose(l||a),f=tt,c!==null){let ot=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Et=!1;ot.length!==F.cameras.length&&(F.cameras.length=0,Et=!0);for(let w=0;w<ot.length;w++){let T=ot[w],B=null;if(p!==null)B=p.getViewport(T);else{let M=u.getViewSubImage(d,T);B=M.viewport,w===0&&(t.setRenderTargetTextures(y,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(y))}let L=k[w];L===void 0&&(L=new Ue,L.layers.enable(w),L.viewport=new le,k[w]=L),L.matrix.fromArray(T.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(T.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(B.x,B.y,B.width,B.height),w===0&&(F.matrix.copy(L.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Et===!0&&F.cameras.push(L)}let Nt=n.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let w=u.getDepthInformation(ot[0]);w&&w.isValid&&w.texture&&m.init(w,n.renderState)}if(Nt&&Nt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let w=0;w<ot.length;w++){let T=ot[w].camera;if(T){let B=v[T];B||(B=new Sr,v[T]=B);let L=u.getCameraImage(T);B.sourceTexture=L}}}}for(let ot=0;ot<b.length;ot++){let Et=S[ot],Nt=b[ot];Et!==null&&Nt!==void 0&&Nt.update(Et,tt,l||a)}_t&&_t(rt,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),f=null}),this.setAnimationLoop=function(rt){_t=rt},this.dispose=function(){}}},Jn=new Qe,fg=new Bt;function mg(s,t){function e(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,e(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,e(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,e(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===ei&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,e(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===ei&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,e(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,e(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,e(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=t.get(r),o=a.envMap,h=a.envMapRotation;o&&(n.envMap.value=o,Jn.copy(h),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),n.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Jn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,e(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,e(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,cc(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(l,c,u){l.ior.value=c.ior,c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===ei&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,l.specularIntensityMapTransform))})(n,r,h)):r.isMeshMatcapMaterial?(i(n,r),(function(l,c){c.matcap&&(l.matcap.value=c.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(l,c){let u=t.get(c).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,e(c.map,l.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale})(n,r)):r.isPointsMaterial?(function(l,c,u,d){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*u,l.scale.value=.5*d,c.map&&(l.map.value=c.map,e(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,e(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,e(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,e(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function gg(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,x=16;for(let b=0,S=v.length;b<S;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let D=0,R=P.length;D<R;D++){let O=P[D],k=Array.isArray(O.value)?O.value:[O.value];for(let F=0,H=k.length;F<H;F++){let z=l(k[F]),X=_%x,j=X%z.boundary,st=X+j;_+=j,st!==0&&x-st<z.storage&&(_+=x-st),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=z.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=s.createBuffer(),x=m.__size,y=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_})(u),n[u.id]=p,u.addEventListener("dispose",c));let f=d.program;i.updateUBOMapping(u,f);let g=t.render.frame;r[u.id]!==g&&((function(m){let v=n[m.id],_=m.uniforms,x=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let y=0,b=_.length;y<b;y++){let S=Array.isArray(_[y])?_[y]:[_[y]];for(let P=0,D=S.length;P<D;P++){let R=S[P];if(h(R,y,P,x)===!0){let O=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],F=0;for(let H=0;H<k.length;H++){let z=k[H],X=l(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,O+F,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var Qo=class{constructor(t={}){let{canvas:e=Fd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Be;let S=0,P=0,D=null,R=-1,O=null,k=new le,F=new le,H=null,z=new zt(0),X=0,j=e.width,st=e.height,J=1,mt=null,yt=null,_t=new le(0,0,j,st),Ct=new le(0,0,j,st),rt=!1,tt=new Mn,ot=!1,Et=!1,Nt=new Bt,w=new C,T=new le,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function M(){return D===null?J:1}let A,U,I,Y,G,V,$,pt,it,dt,xt,Mt,Vt,Ft,$t,lt,wt,Ht,Me,ft,te,qt,Ge,Vi,N=i;function Te(E,W){return e.getContext(E,W)}try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rn,!1),e.addEventListener("webglcontextrestored",Pn,!1),e.addEventListener("webglcontextcreationerror",Zs,!1),N===null){let W="webgl2";if(N=Te(W,E),N===null)throw Te(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Pe(){A=new $f(N),A.init(),qt=new pg(N,A),U=new qf(N,A,t,qt),I=new ug(N,A),U.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),Y=new em(N),G=new eg,V=new dg(N,A,I,G,U,qt,Y),$=new Zf(y),pt=new Kf(y),it=new Vf(N),Ge=new Xf(N,it),dt=new Qf(N,it,Y,Ge),xt=new nm(N,dt,it,Y),Me=new im(N,U,V),lt=new Yf(G),Mt=new tg(y,$,pt,A,U,Ge,lt),Vt=new mg(y,G),Ft=new ng,$t=new lg(A),Ht=new Wf(y,$,pt,I,xt,p,h),wt=new hg(y,xt,U),Vi=new gg(N,Y,U,I),ft=new jf(N,A,Y),te=new tm(N,A,Y),Y.programs=Mt.programs,y.capabilities=U,y.extensions=A,y.properties=G,y.renderLists=Ft,y.shadowMap=wt,y.state=I,y.info=Y}Pe();let de=new Ac(y,N);function Rn(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Pn(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=Y.autoReset,W=wt.enabled,Z=wt.autoUpdate,et=wt.needsUpdate,q=wt.type;Pe(),Y.autoReset=E,wt.enabled=W,wt.autoUpdate=Z,wt.needsUpdate=et,wt.type=q}function Zs(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oa(E){let W=E.target;W.removeEventListener("dispose",oa),(function(Z){(function(et){let q=G.get(et).programs;q!==void 0&&(q.forEach(function(nt){Mt.releaseProgram(nt)}),et.isShaderMaterial&&Mt.releaseShaderCache(et))})(Z),G.remove(Z)})(W)}function Sl(E,W,Z){E.transparent===!0&&E.side===Ce&&E.forceSinglePass===!1?(E.side=ei,E.needsUpdate=!0,ha(E,W,Z),E.side=Is,E.needsUpdate=!0,ha(E,W,Z),E.side=Ce):ha(E,W,Z)}this.xr=de,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=A.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=A.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize(j,st,!1))},this.getSize=function(E){return E.set(j,st)},this.setSize=function(E,W,Z=!0){de.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=E,st=W,e.width=Math.floor(E*J),e.height=Math.floor(W*J),Z===!0&&(e.style.width=E+"px",e.style.height=W+"px"),this.setViewport(0,0,E,W))},this.getDrawingBufferSize=function(E){return E.set(j*J,st*J).floor()},this.setDrawingBufferSize=function(E,W,Z){j=E,st=W,J=Z,e.width=Math.floor(E*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,W,Z,et){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,W,Z,et),I.viewport(k.copy(_t).multiplyScalar(J).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,W,Z,et){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,W,Z,et),I.scissor(F.copy(Ct).multiplyScalar(J).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){I.setScissorTest(rt=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,Z=!0){let et=0;if(E){let q=!1;if(D!==null){let nt=D.texture.format;q=nt===Lh||nt===Ih||nt===Wo}if(q){let nt=D.texture.type,gt=nt===Oi||nt===jn||nt===Us||nt===Fs||nt===Go||nt===Vo,vt=Ht.getClearColor(),bt=Ht.getClearAlpha(),It=vt.r,Dt=vt.g,Lt=vt.b;gt?(f[0]=It,f[1]=Dt,f[2]=Lt,f[3]=bt,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=It,g[1]=Dt,g[2]=Lt,g[3]=bt,N.clearBufferiv(N.COLOR,0,g))}else et|=N.COLOR_BUFFER_BIT}W&&(et|=N.DEPTH_BUFFER_BIT),Z&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rn,!1),e.removeEventListener("webglcontextrestored",Pn,!1),e.removeEventListener("webglcontextcreationerror",Zs,!1),Ht.dispose(),Ft.dispose(),$t.dispose(),G.dispose(),$.dispose(),pt.dispose(),xt.dispose(),Ge.dispose(),Vi.dispose(),Mt.dispose(),de.dispose(),de.removeEventListener("sessionstart",$c),de.removeEventListener("sessionend",Qc),In.stop()},this.renderBufferDirect=function(E,W,Z,et,q,nt){W===null&&(W=B);let gt=q.isMesh&&q.matrixWorld.determinant()<0,vt=(function(Jt,pe,Ae,jt,Ot){pe.isScene!==!0&&(pe=B),V.resetTextureUnits();let fi=pe.fog,El=jt.isMeshStandardMaterial?pe.environment:null,ca=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bn,hn=(jt.isMeshStandardMaterial?pt:$).get(jt.envMap||El),Ei=jt.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,rs=!!Ae.attributes.tangent&&(!!jt.normalMap||jt.anisotropy>0),Hi=!!Ae.morphAttributes.position,Al=!!Ae.morphAttributes.normal,as=!!Ae.morphAttributes.color,ru=en;jt.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(ru=y.toneMapping));let au=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,Gp=au!==void 0?au.length:0,Kt=G.get(jt),Vp=v.state.lights;if(ot===!0&&(Et===!0||Jt!==O)){let ni=Jt===O&&jt.id===R;lt.setState(jt,Jt,ni)}let mi=!1;jt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Vp.state.version||Kt.outputColorSpace!==ca||Ot.isBatchedMesh&&Kt.batching===!1?mi=!0:Ot.isBatchedMesh||Kt.batching!==!0?Ot.isBatchedMesh&&Kt.batchingColor===!0&&Ot.colorTexture===null||Ot.isBatchedMesh&&Kt.batchingColor===!1&&Ot.colorTexture!==null||Ot.isInstancedMesh&&Kt.instancing===!1?mi=!0:Ot.isInstancedMesh||Kt.instancing!==!0?Ot.isSkinnedMesh&&Kt.skinning===!1?mi=!0:Ot.isSkinnedMesh||Kt.skinning!==!0?Ot.isInstancedMesh&&Kt.instancingColor===!0&&Ot.instanceColor===null||Ot.isInstancedMesh&&Kt.instancingColor===!1&&Ot.instanceColor!==null||Ot.isInstancedMesh&&Kt.instancingMorph===!0&&Ot.morphTexture===null||Ot.isInstancedMesh&&Kt.instancingMorph===!1&&Ot.morphTexture!==null||Kt.envMap!==hn||jt.fog===!0&&Kt.fog!==fi?mi=!0:Kt.numClippingPlanes===void 0||Kt.numClippingPlanes===lt.numPlanes&&Kt.numIntersection===lt.numIntersection?(Kt.vertexAlphas!==Ei||Kt.vertexTangents!==rs||Kt.morphTargets!==Hi||Kt.morphNormals!==Al||Kt.morphColors!==as||Kt.toneMapping!==ru||Kt.morphTargetsCount!==Gp)&&(mi=!0):mi=!0:mi=!0:mi=!0:mi=!0:(mi=!0,Kt.__version=jt.version);let Ln=Kt.currentProgram;mi===!0&&(Ln=ha(jt,pe,Ot));let ou=!1,Js=!1,Cl=!1,_e=Ln.getUniforms(),cn=Kt.uniforms;if(I.useProgram(Ln.program)&&(ou=!0,Js=!0,Cl=!0),jt.id!==R&&(R=jt.id,Js=!0),ou||O!==Jt){I.buffers.depth.getReversed()&&Jt.reversedDepth!==!0&&(Jt._reversedDepth=!0,Jt.updateProjectionMatrix()),_e.setValue(N,"projectionMatrix",Jt.projectionMatrix),_e.setValue(N,"viewMatrix",Jt.matrixWorldInverse);let ni=_e.map.cameraPosition;ni!==void 0&&ni.setValue(N,w.setFromMatrixPosition(Jt.matrixWorld)),U.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(Jt.far+1)/Math.LN2)),(jt.isMeshPhongMaterial||jt.isMeshToonMaterial||jt.isMeshLambertMaterial||jt.isMeshBasicMaterial||jt.isMeshStandardMaterial||jt.isShaderMaterial)&&_e.setValue(N,"isOrthographic",Jt.isOrthographicCamera===!0),O!==Jt&&(O=Jt,Js=!0,Cl=!0)}if(Ot.isSkinnedMesh){_e.setOptional(N,Ot,"bindMatrix"),_e.setOptional(N,Ot,"bindMatrixInverse");let ni=Ot.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),_e.setValue(N,"boneTexture",ni.boneTexture,V))}Ot.isBatchedMesh&&(_e.setOptional(N,Ot,"batchingTexture"),_e.setValue(N,"batchingTexture",Ot._matricesTexture,V),_e.setOptional(N,Ot,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",Ot._indirectTexture,V),_e.setOptional(N,Ot,"batchingColorTexture"),Ot._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",Ot._colorsTexture,V));let Rl=Ae.morphAttributes;Rl.position===void 0&&Rl.normal===void 0&&Rl.color===void 0||Me.update(Ot,Ae,Ln),(Js||Kt.receiveShadow!==Ot.receiveShadow)&&(Kt.receiveShadow=Ot.receiveShadow,_e.setValue(N,"receiveShadow",Ot.receiveShadow)),jt.isMeshGouraudMaterial&&jt.envMap!==null&&(cn.envMap.value=hn,cn.flipEnvMap.value=hn.isCubeTexture&&hn.isRenderTargetTexture===!1?-1:1),jt.isMeshStandardMaterial&&jt.envMap===null&&pe.environment!==null&&(cn.envMapIntensity.value=pe.environmentIntensity),Js&&(_e.setValue(N,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&(gi=Cl,(Ai=cn).ambientLightColor.needsUpdate=gi,Ai.lightProbe.needsUpdate=gi,Ai.directionalLights.needsUpdate=gi,Ai.directionalLightShadows.needsUpdate=gi,Ai.pointLights.needsUpdate=gi,Ai.pointLightShadows.needsUpdate=gi,Ai.spotLights.needsUpdate=gi,Ai.spotLightShadows.needsUpdate=gi,Ai.rectAreaLights.needsUpdate=gi,Ai.hemisphereLights.needsUpdate=gi),fi&&jt.fog===!0&&Vt.refreshFogUniforms(cn,fi),Vt.refreshMaterialUniforms(cn,jt,J,st,v.state.transmissionRenderTarget[Jt.id]),zs.upload(N,nu(Kt),cn,V));var Ai,gi;if(jt.isShaderMaterial&&jt.uniformsNeedUpdate===!0&&(zs.upload(N,nu(Kt),cn,V),jt.uniformsNeedUpdate=!1),jt.isSpriteMaterial&&_e.setValue(N,"center",Ot.center),_e.setValue(N,"modelViewMatrix",Ot.modelViewMatrix),_e.setValue(N,"normalMatrix",Ot.normalMatrix),_e.setValue(N,"modelMatrix",Ot.matrixWorld),jt.isShaderMaterial||jt.isRawShaderMaterial){let ni=jt.uniformsGroups;for(let Pl=0,Hp=ni.length;Pl<Hp;Pl++){let lu=ni[Pl];Vi.update(lu,Ln),Vi.bind(lu,Ln)}}return Ln})(E,W,Z,et,q);I.setMaterial(et,gt);let bt=Z.index,It=1;if(et.wireframe===!0){if(bt=dt.getWireframeAttribute(Z),bt===void 0)return;It=2}let Dt=Z.drawRange,Lt=Z.attributes.position,Xt=Dt.start*It,ce=(Dt.start+Dt.count)*It;nt!==null&&(Xt=Math.max(Xt,nt.start*It),ce=Math.min(ce,(nt.start+nt.count)*It)),bt!==null?(Xt=Math.max(Xt,0),ce=Math.min(ce,bt.count)):Lt!=null&&(Xt=Math.max(Xt,0),ce=Math.min(ce,Lt.count));let ge=ce-Xt;if(ge<0||ge===1/0)return;let ve;Ge.setup(q,et,vt,Z,bt);let ue=ft;if(bt!==null&&(ve=it.get(bt),ue=te,ue.setIndex(ve)),q.isMesh)et.wireframe===!0?(I.setLineWidth(et.wireframeLinewidth*M()),ue.setMode(N.LINES)):ue.setMode(N.TRIANGLES);else if(q.isLine){let Jt=et.linewidth;Jt===void 0&&(Jt=1),I.setLineWidth(Jt*M()),q.isLineSegments?ue.setMode(N.LINES):q.isLineLoop?ue.setMode(N.LINE_LOOP):ue.setMode(N.LINE_STRIP)}else q.isPoints?ue.setMode(N.POINTS):q.isSprite&&ue.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Jt=q._multiDrawStarts,pe=q._multiDrawCounts,Ae=q._multiDrawCount,jt=bt?it.get(bt).bytesPerElement:1,Ot=G.get(et).currentProgram.getUniforms();for(let fi=0;fi<Ae;fi++)Ot.setValue(N,"_gl_DrawID",fi),ue.render(Jt[fi]/jt,pe[fi])}else if(q.isInstancedMesh)ue.renderInstances(Xt,ge,q.count);else if(Z.isInstancedBufferGeometry){let Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pe=Math.min(Z.instanceCount,Jt);ue.renderInstances(Xt,ge,pe)}else ue.render(Xt,ge)},this.compile=function(E,W,Z=null){Z===null&&(Z=E),v=$t.get(Z),v.init(W),x.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let et=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let nt=q.material;if(nt)if(Array.isArray(nt))for(let gt=0;gt<nt.length;gt++){let vt=nt[gt];Sl(vt,Z,q),et.add(vt)}else Sl(nt,Z,q),et.add(nt)}),v=x.pop(),et},this.compileAsync=function(E,W,Z=null){let et=this.compile(E,W,Z);return new Promise(q=>{function nt(){et.forEach(function(gt){G.get(gt).currentProgram.isReady()&&et.delete(gt)}),et.size!==0?setTimeout(nt,10):q(E)}A.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Tl=null;function $c(){In.stop()}function Qc(){In.start()}let In=new pp;function wl(E,W,Z,et){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||tt.intersectsSprite(E)){et&&T.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Nt);let nt=xt.update(E),gt=E.material;gt.visible&&m.push(E,nt,gt,Z,T.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||tt.intersectsObject(E))){let nt=xt.update(E),gt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),T.copy(E.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),T.copy(nt.boundingSphere.center)),T.applyMatrix4(E.matrixWorld).applyMatrix4(Nt)),Array.isArray(gt)){let vt=nt.groups;for(let bt=0,It=vt.length;bt<It;bt++){let Dt=vt[bt],Lt=gt[Dt.materialIndex];Lt&&Lt.visible&&m.push(E,nt,Lt,Z,T.z,Dt)}}else gt.visible&&m.push(E,nt,gt,Z,T.z,null)}}let q=E.children;for(let nt=0,gt=q.length;nt<gt;nt++)wl(q[nt],W,Z,et)}function tu(E,W,Z,et){let q=E.opaque,nt=E.transmissive,gt=E.transparent;v.setupLightsView(Z),ot===!0&&lt.setGlobalState(y.clippingPlanes,Z),et&&I.viewport(k.copy(et)),q.length>0&&la(q,W,Z),nt.length>0&&la(nt,W,Z),gt.length>0&&la(gt,W,Z),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function eu(E,W,Z,et){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[et.id]===void 0&&(v.state.transmissionRenderTarget[et.id]=new Ui(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Ns:Oi,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let q=v.state.transmissionRenderTarget[et.id],nt=et.viewport||k;q.setSize(nt.z*y.transmissionResolutionScale,nt.w*y.transmissionResolutionScale);let gt=y.getRenderTarget(),vt=y.getActiveCubeFace(),bt=y.getActiveMipmapLevel();y.setRenderTarget(q),y.getClearColor(z),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),L&&Ht.render(Z);let It=y.toneMapping;y.toneMapping=en;let Dt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),v.setupLightsView(et),ot===!0&&lt.setGlobalState(y.clippingPlanes,et),la(E,Z,et),V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q),A.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Xt=0,ce=W.length;Xt<ce;Xt++){let ge=W[Xt],ve=ge.object,ue=ge.geometry,Jt=ge.material,pe=ge.group;if(Jt.side===Ce&&ve.layers.test(et.layers)){let Ae=Jt.side;Jt.side=ei,Jt.needsUpdate=!0,iu(ve,Z,et,ue,Jt,pe),Jt.side=Ae,Jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q))}y.setRenderTarget(gt,vt,bt),y.setClearColor(z,X),Dt!==void 0&&(et.viewport=Dt),y.toneMapping=It}function la(E,W,Z){let et=W.isScene===!0?W.overrideMaterial:null;for(let q=0,nt=E.length;q<nt;q++){let gt=E[q],vt=gt.object,bt=gt.geometry,It=gt.group,Dt=gt.material;Dt.allowOverride===!0&&et!==null&&(Dt=et),vt.layers.test(Z.layers)&&iu(vt,W,Z,bt,Dt,It)}}function iu(E,W,Z,et,q,nt){E.onBeforeRender(y,W,Z,et,q,nt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,W,Z,et,E,nt),q.transparent===!0&&q.side===Ce&&q.forceSinglePass===!1?(q.side=ei,q.needsUpdate=!0,y.renderBufferDirect(Z,W,et,q,E,nt),q.side=Is,q.needsUpdate=!0,y.renderBufferDirect(Z,W,et,q,E,nt),q.side=Ce):y.renderBufferDirect(Z,W,et,q,E,nt),E.onAfterRender(y,W,Z,et,q,nt)}function ha(E,W,Z){W.isScene!==!0&&(W=B);let et=G.get(E),q=v.state.lights,nt=v.state.shadowsArray,gt=q.state.version,vt=Mt.getParameters(E,q.state,nt,W,Z),bt=Mt.getProgramCacheKey(vt),It=et.programs;et.environment=E.isMeshStandardMaterial?W.environment:null,et.fog=W.fog,et.envMap=(E.isMeshStandardMaterial?pt:$).get(E.envMap||et.environment),et.envMapRotation=et.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",oa),It=new Map,et.programs=It);let Dt=It.get(bt);if(Dt!==void 0){if(et.currentProgram===Dt&&et.lightsStateVersion===gt)return su(E,vt),Dt}else vt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(vt,y),Dt=Mt.acquireProgram(vt,bt),It.set(bt,Dt),et.uniforms=vt.uniforms;let Lt=et.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Lt.clippingPlanes=lt.uniform),su(E,vt),et.needsLights=(function(Xt){return Xt.isMeshLambertMaterial||Xt.isMeshToonMaterial||Xt.isMeshPhongMaterial||Xt.isMeshStandardMaterial||Xt.isShadowMaterial||Xt.isShaderMaterial&&Xt.lights===!0})(E),et.lightsStateVersion=gt,et.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.lightProbe.value=q.state.probe,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.directionalShadowMap.value=q.state.directionalShadowMap,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotShadowMap.value=q.state.spotShadowMap,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMap.value=q.state.pointShadowMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Dt,et.uniformsList=null,Dt}function nu(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function su(E,W){let Z=G.get(E);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}In.setAnimationLoop(function(E){Tl&&Tl(E)}),typeof self!="undefined"&&In.setContext(self),this.setAnimationLoop=function(E){Tl=E,de.setAnimationLoop(E),E===null?In.stop():In.start()},de.addEventListener("sessionstart",$c),de.addEventListener("sessionend",Qc),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,W,D),v=$t.get(E,x.length),v.init(W),x.push(v),Nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),tt.setFromProjectionMatrix(Nt,Qi,W.reversedDepth),Et=this.localClippingEnabled,ot=lt.init(this.clippingPlanes,Et),m=Ft.get(E,_.length),m.init(),_.push(m),de.enabled===!0&&de.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&wl(nt,W,-1/0,y.sortObjects)}wl(E,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(mt,yt),L=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,L&&Ht.addToRenderList(m,E),this.info.render.frame++,ot===!0&&lt.beginShadows();let Z=v.state.shadowsArray;wt.render(Z,E,W),ot===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(v.setupLights(),W.isArrayCamera){let nt=W.cameras;if(q.length>0)for(let gt=0,vt=nt.length;gt<vt;gt++)eu(et,q,E,nt[gt]);L&&Ht.render(E);for(let gt=0,vt=nt.length;gt<vt;gt++){let bt=nt[gt];tu(m,E,bt,bt.viewport)}}else q.length>0&&eu(et,q,E,W),L&&Ht.render(E),tu(m,E,W);D!==null&&P===0&&(V.updateMultisampleRenderTarget(D),V.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,W),Ge.resetDefaultState(),R=-1,O=null,x.pop(),x.length>0?(v=x[x.length-1],ot===!0&&lt.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,W,Z){let et=G.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),G.get(E.texture).__webglTexture=W,G.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Z,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let Z=G.get(E);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let Bp=N.createFramebuffer();this.setRenderTarget=function(E,W=0,Z=0){D=E,S=W,P=Z;let et=!0,q=null,nt=!1,gt=!1;if(E){let vt=G.get(E);if(vt.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(vt.__webglFramebuffer===void 0)V.setupRenderTarget(E);else if(vt.__hasExternalTextures)V.rebindTextures(E,G.get(E.texture).__webglTexture,G.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(vt.__boundDepthTexture!==Dt){if(Dt!==null&&G.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(gt=!0);let It=G.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(q=Array.isArray(It[W])?It[W][Z]:It[W],nt=!0):q=E.samples>0&&V.useMultisampledRTT(E)===!1?G.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?It[Z]:It,k.copy(E.viewport),F.copy(E.scissor),H=E.scissorTest}else k.copy(_t).multiplyScalar(J).floor(),F.copy(Ct).multiplyScalar(J).floor(),H=rt;if(Z!==0&&(q=Bp),I.bindFramebuffer(N.FRAMEBUFFER,q)&&et&&I.drawBuffers(E,q),I.viewport(k),I.scissor(F),I.setScissorTest(H),nt){let vt=G.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,vt.__webglTexture,Z)}else if(gt){let vt=W;for(let bt=0;bt<E.textures.length;bt++){let It=G.get(E.textures[bt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+bt,It.__webglTexture,Z,vt)}}else if(E!==null&&Z!==0){let vt=G.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,Z)}R=-1},this.readRenderTargetPixels=function(E,W,Z,et,q,nt,gt,vt=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=G.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){I.bindFramebuffer(N.FRAMEBUFFER,bt);try{let It=E.textures[vt],Dt=It.format,Lt=It.type;if(!U.textureFormatReadable(Dt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Lt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=E.width-et&&Z>=0&&Z<=E.height-q&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt),N.readPixels(W,Z,et,q,qt.convert(Dt),qt.convert(Lt),nt))}finally{let It=D!==null?G.get(D).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,W,Z,et,q,nt,gt,vt=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=G.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){if(W>=0&&W<=E.width-et&&Z>=0&&Z<=E.height-q){I.bindFramebuffer(N.FRAMEBUFFER,bt);let It=E.textures[vt],Dt=It.format,Lt=It.type;if(!U.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt),N.readPixels(W,Z,et,q,qt.convert(Dt),qt.convert(Lt),0);let ce=D!==null?G.get(D).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,ce);let ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Od(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(Xt),N.deleteSync(ge),nt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,Z=0){let et=Math.pow(2,-Z),q=Math.floor(E.image.width*et),nt=Math.floor(E.image.height*et),gt=W!==null?W.x:0,vt=W!==null?W.y:0;V.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,gt,vt,q,nt),I.unbindTexture()};let zp=N.createFramebuffer(),kp=N.createFramebuffer();this.copyTextureToTexture=function(E,W,Z=null,et=null,q=0,nt=null){let gt,vt,bt,It,Dt,Lt,Xt,ce,ge;nt===null&&(q!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=q,q=0):nt=0);let ve=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(Z!==null)gt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Dt=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let Ei=Math.pow(2,-q);gt=Math.floor(ve.width*Ei),vt=Math.floor(ve.height*Ei),bt=E.isDataArrayTexture?ve.depth:E.isData3DTexture?Math.floor(ve.depth*Ei):1,It=0,Dt=0,Lt=0}et!==null?(Xt=et.x,ce=et.y,ge=et.z):(Xt=0,ce=0,ge=0);let ue=qt.convert(W.format),Jt=qt.convert(W.type),pe;W.isData3DTexture?(V.setTexture3D(W,0),pe=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(V.setTexture2DArray(W,0),pe=N.TEXTURE_2D_ARRAY):(V.setTexture2D(W,0),pe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let Ae=N.getParameter(N.UNPACK_ROW_LENGTH),jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ot=N.getParameter(N.UNPACK_SKIP_PIXELS),fi=N.getParameter(N.UNPACK_SKIP_ROWS),El=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,It),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let ca=E.isDataArrayTexture||E.isData3DTexture,hn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let Ei=G.get(E),rs=G.get(W),Hi=G.get(Ei.__renderTarget),Al=G.get(rs.__renderTarget);I.bindFramebuffer(N.READ_FRAMEBUFFER,Hi.__webglFramebuffer),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let as=0;as<bt;as++)ca&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(E).__webglTexture,q,Lt+as),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(W).__webglTexture,nt,ge+as)),N.blitFramebuffer(It,Dt,gt,vt,Xt,ce,gt,vt,N.DEPTH_BUFFER_BIT,N.NEAREST);I.bindFramebuffer(N.READ_FRAMEBUFFER,null),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||G.has(E)){let Ei=G.get(E),rs=G.get(W);I.bindFramebuffer(N.READ_FRAMEBUFFER,zp),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,kp);for(let Hi=0;Hi<bt;Hi++)ca?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ei.__webglTexture,q,Lt+Hi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ei.__webglTexture,q),hn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rs.__webglTexture,nt,ge+Hi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rs.__webglTexture,nt),q!==0?N.blitFramebuffer(It,Dt,gt,vt,Xt,ce,gt,vt,N.COLOR_BUFFER_BIT,N.NEAREST):hn?N.copyTexSubImage3D(pe,nt,Xt,ce,ge+Hi,It,Dt,gt,vt):N.copyTexSubImage2D(pe,nt,Xt,ce,It,Dt,gt,vt);I.bindFramebuffer(N.READ_FRAMEBUFFER,null),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(pe,nt,Xt,ce,ge,gt,vt,bt,ue,Jt,ve.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(pe,nt,Xt,ce,ge,gt,vt,bt,ue,ve.data):N.texSubImage3D(pe,nt,Xt,ce,ge,gt,vt,bt,ue,Jt,ve):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,nt,Xt,ce,gt,vt,ue,Jt,ve.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,nt,Xt,ce,ve.width,ve.height,ue,ve.data):N.texSubImage2D(N.TEXTURE_2D,nt,Xt,ce,gt,vt,ue,Jt,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ae),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,fi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,El),nt===0&&W.generateMipmaps&&N.generateMipmap(pe),I.unbindTexture()},this.initRenderTarget=function(E){G.get(E).__webglFramebuffer===void 0&&V.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?V.setTextureCube(E,0):E.isData3DTexture?V.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?V.setTexture2DArray(E,0):V.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){S=0,P=0,D=null,I.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Pt=(...s)=>new C(...s),xp=Math.PI*2,yp=Pt(0,1,0),{sin:me,cos:li,abs:Pc,PI:$n}=Math,vg=new We({vertexColors:!0,shininess:17,specular:1381658,side:Ce}),Ic=new We({vertexColors:!0,shininess:40,specular:3420475,side:Ce});function En(s,t=vg){let e=[],i=[],n=[],r=[],a=(u,d,p=Pt(),f=[0,0,0],g=[1,1,1])=>{let m=new zt(d);u.scale(...g),u.applyMatrix4(new Bt().makeRotationFromEuler(new Qe(...f))),u.translate(p.x,p.y,p.z);let v=e.length/3,{position:_,normal:x}=u.attributes;e.push(..._.array),i.push(...x.array);for(let y=0;y<_.count;y++)n.push(m.r,m.g,m.b);for(let y of u.index.array)r.push(y+v);u.dispose()},o=(u,d,p,f,g,m,v,_=[0,0,0],x=16)=>a(new Ps(1,x,Math.max(7,x*.67|0)),u,Pt(d,p,f),_,[g,m,v]),h=(u,d,p=28,f=0)=>{let g=[],m=[];d.forEach(([_,x,y=x,b=0,S=0],P)=>{for(let D=0;D<p;D++){let R=xp*D/p,O=1+f*li(R*16)*(1-P/d.length);if(g.push(S+x*me(R)*O,_+f*.035*li(R*16),b+y*li(R)*O),P){let k=(P-1)*p+D,F=(P-1)*p+(D+1)%p;m.push(k,F,k+p,F,F+p,k+p)}}});let v=new he;v.setAttribute("position",new At(g,3)),v.setIndex(m),v.computeVertexNormals(),a(v,u)},l=(u,d,p=.01,f=6,g=!1)=>a(new Tn(new Sn(d.map(m=>Pt(...m)),g),Math.max(8,d.length*3),p,f,g),u);function c(){let u=new he;for(let[p,f]of[["position",e],["normal",i],["color",n]])u.setAttribute(p,new At(f,3));u.setIndex(r);let d=new re(u,t);return d.castShadow=!0,d.receiveShadow=!0,s.add(d),d}return{oval:o,profile:h,tube:l,finish:c}}var Xe=16776439,nn=16757116,Mp=16730431,Qn=1319498,jr=381381;function _g(s,t){let{oval:e,tube:i,finish:n}=En(s,Ic),r=t?5514265:2236727,a=t?7878692:3617875;e(nn,0,-.018,-.045,.322,.323,.306,[],32),e(r,0,.066,.036,.359,.346,.338,[],32);for(let o of[-1,1]){e(nn,.306*o,-.046,-.026,.06,.081,.052),e(15170145,.322*o,-.044,-.067,.028,.043,.017),t&&e(jr,.327*o,-.104,-.056,.019,.019,.018);let h=[0,-o*.32,0];e(Xe,.124*o,-.033,-.322,.081,.096,.023,h),e(4333623,.119*o,-.034,-.337,.056,.077,.024,h),e(1513001,.118*o,-.023,-.354,.043,.063,.017,h),e(Xe,.119*o-.016,-.001,-.371,.018,.022,.011),e(16748670,.196*o,-.131,-.268,.054,.021,.01,[0,-o*.63,0]),i(r,[[o*.05,.077,-.331],[o*.129,.113,-.31],[o*.195,.103,-.274]],.013),i(r,[[o*.049,-.008,-.339],[o*.119,.058,-.336],[o*.211,.018,-.293]],.01),e(r,o*.279,.115,-.121,.07,.17,.109,[.12,0,o*.25])}if(e(nn,0,-.108,-.342,.035,.028,.026),i(9450027,[[-.072,-.175,-.294],[0,-.198,-.291],[.072,-.175,-.294]],.009),t){e(a,-.108,.232,-.206,.244,.113,.145,[0,0,.42],24),e(r,.181,.223,-.174,.177,.103,.132,[0,0,-.57],22);for(let o=-4;o<=4;o++){let h=o*.316;i(o%2?6630428:7616801,[[me(h)*.285,-.109,.04+li(h)*.28],[me(h)*.35,.068,.038+li(h)*.331],[me(h)*.275,.241,.05+li(h)*.28],[me(h)*.085,.346,.21]],.011)}e(jr,0,.354,.226,.14,.105,.125)}else{for(let o=-3;o<=3;o++)e(o%2?a:r,o*.079,.309-Pc(o)*.022,-.05,.108,.2-Pc(o)*.012,.2,[.12,0,-.46],14);e(Xe,0,.173,0,.373,.079,.375),e(3369983,0,.177,0,.376,.036,.378)}return n()}function xg(s){let{profile:t,tube:e,finish:i}=En(s,Ic);t(6301976,[[-.59,.001,.001,.49,.158],[-.55,.068,.065,.395,.086],[-.452,.125,.106,.34,.014],[-.3,.17,.155,.302,-.034],[-.17,.195,.18,.269,-.035],[-.04,.18,.193,.218,-.024],[.082,.146,.17,.159],[.133,.106,.099,.122],[.14,0,0,.118]]);for(let r=-3;r<=3;r++){let a=r*.36;e(r%2?7746340:5317398,[[.064*me(a),.11,.14+.068*li(a)],[.18*me(a)-.032,-.06,.22+.19*li(a)],[.165*me(a)-.039,-.28,.299+.153*li(a)],[.116*me(a)+.018,-.457,.34+.101*li(a)],[.145,-.574,.49]],.014)}let n=i();return n.position.set(0,.393,.238),n}function yg(s,t){let{oval:e,tube:i,profile:n,finish:r}=En(s);if(n(t?Mp:2377412,[[.008,.148,.129],[.047,.217,.179],[.163,.187,.152],[.312,.23,.16],[.398,.247,.157],[.456,.17,.113],[.458,0]]),n(t?14035242:Qn,[[-.006,.186,.15],[.022,.211,.169],[.07,.217,.181]]),e(nn,0,.501,0,.095,.131,.104),t){e(15018802,0,.353,.128,.222,.161,.106,[-.27,0,0]),e(16736337,0,.437,.07,.263,.09,.201),i(16744818,[[-.19,.429,.156],[0,.454,.266],[.19,.429,.156]],.017);for(let o of[-1,1])i(Xe,[[.045*o,.425,-.119],[.067*o,.266,-.161],[.086*o,.22,-.162]],.008)}else for(let o of[-1,1])i(Xe,[[.044*o,.3,-.161],[.182*o,.399,-.109],[.222*o,.405,-.017]],.025);return r()}function Mg(s,t){let{tube:e,oval:i,finish:n}=En(s,Ic),r=t?jr:16756263;e(Qn,[[0,-.17,0],[0,.05,0],[0,.218,0]],.035),e(Xe,[[0,-.146,0],[0,0,0],[0,.143,0]],.038);for(let o=0;o<7;o++)e(13554144,[[-.03,-.129+o*.04,-.024],[0,-.119+o*.04,-.038],[.03,-.109+o*.04,-.024]],.003);i(r,0,-.157,0,.047,.02,.047);for(let o of[-1,1])e(Qn,[[0,.166,0],[.059*o,.302,0],[.185*o,.455,0]],.023);let a=(o,h=0)=>[.218*Math.sin(o),.604+.279*Math.cos(o),h];e(Qn,Array.from({length:32},(o,h)=>a(xp*h/32)),.024,8,!0),e(r,Array.from({length:25},(o,h)=>a(-2.1+4.2*h/24)),.026,8);for(let o=-6;o<=6;o++){let h=o/7,l=Math.sqrt(1-h*h),c=h*.218,u=.604+.279*h;e(14678271,[[c,.604-.279*l,0],[c,.604+.279*l,0]],.0029,3),e(14678271,[[-.218*l,u,0],[.218*l,u,0]],.0029,3)}return n()}function el(s,t,e){let{oval:i,profile:n,finish:r}=En(s);return t==="sleeve"?(i(e?Mp:2377412,0,.39,0,.108,.602,.105),n(e?15217460:Xe,[[.74,.092],[.82,.099],[.95,.089],[1,.078]]),e&&n(16738643,[[.74,.094],[.791,.099]])):t==="arm"?(i(nn,0,.43,0,.074,.69,.074),n(e?jr:Xe,[[.636,.064],[.685,.077],[.878,.074],[.89,.06]])):t==="leg"?(i(nn,0,.416,0,.109,.78,.114),e||n(Qn,[[-.21,.112],[0,.132],[.75,.135],[.78,.111]])):(i(nn,0,.414,0,.083,.702,.086),n(Xe,[[.401,.081],[.433,.094],[.575,.086],[1,.074]]),n(e?jr:Qn,[[.484,.094],[.55,.091]])),r()}function bg(s,t){let{oval:e,tube:i,finish:n}=En(s),r=t?899006:2316508;e(2306138,0,-.085,-.066,.119,.043,.214),e(Xe,0,-.061,-.064,.124,.069,.22),e(r,0,-.014,-.059,.12,.102,.202),e(Xe,0,-.018,-.187,.109,.066,.09);for(let a=0;a<3;a++)i(Xe,[[-.073,.041,-.07-a*.037],[0,.081-a*.012,-.07-a*.037],[.073,.041,-.07-a*.037]],.01);return e(Xe,0,.006,.118,.062,.026,.023),n()}function il(s,t,e){let i=e.clone().sub(t);s.scale.y=i.length(),s.position.copy(t),s.quaternion.setFromUnitVectors(yp,i.normalize())}function _p(s,t,e,i){let n=t.clone().sub(s),r=Math.sqrt(Math.max(3e-4,i*i-n.lengthSq()*.25));return n.normalize(),e.addScaledVector(n,-e.dot(n)).normalize(),s.clone().lerp(t,.5).addScaledVector(e,r)}var qr=class{constructor(t,e){this.root=new Ki,t.add(this.root),this.girl=e,this.torso=yg(this.root,e),this.head=_g(this.root,e),e&&(this.hair=xg(this.head));let i=En(this.root);e?(i.profile(Xe,[[-.198,.321,.258],[-.182,.319,.252],[-.036,.249,.192],[.044,.181,.141]],96,.059),i.profile(16748947,[[-.18,.32,.255],[-.171,.317,.254]],96,.056)):i.oval(Qn,0,-.049,0,.24,.143,.172),this.pelvis=i.finish(),this.limbs=[-1,1].map(n=>{let r=En(this.root);return r.oval(nn,0,0,0,.077,.093,.082),r.oval(nn,-n*.052,.02,-.046,.043,.059,.04),{s:n,hand:r.finish(),arm:el(this.root,"arm",e),sleeve:el(this.root,"sleeve",e),thigh:el(this.root,"leg",e),calf:el(this.root,"calf",e),shoe:bg(this.root,e)}}),this.racket=Mg(this.root,e)}pose(t,e,i){var rt;let n=t.side,r=this.girl?i:1;this.root.scale.x=r,this.root.rotation.y=this.girl?0:$n,this.root.position.set(t.x,0,t.z);let a=e.clock,o=ht(Math.hypot(t.dx,t.dz)*.29,0,1),l=e.phase==="point"&&e.winner===n?Math.max(0,me((e.t-.18)*7.3))*ht((1-e.t)*3,0,1):0,c=t.hitAge<.56,u=t.hitAge,d=tt=>(tt=ht(tt,0,1),tt*tt*(3-2*tt)),p=(c&&t.swingSide||t.sideHit)*n*r,f=t.overhead||t.serve&&(c||e.phase==="toss"),g=!f&&t.lob,m=!f&&!g&&t.volley,v=c?0:d(t.drive||0),_=c?0:d(t.wind)*(1-v),x=c?1-d(u/(m?.095:.155)):v,y=c?d(u/(m?.105:.2))*(1-d((u-.265)/.3)):0,b=_*(m?.42:1),S=f?x*.125:x*.042,P=t.dx*n*r,D=e.lab||e.opt.enhanced&&t.side===1,R=t.dive,O=(R==null?void 0:R.extension)||0,k=(R==null?void 0:R.air)||0,F=(R==null?void 0:R.brace)||0,H=((R==null?void 0:R.dir)||1)*r,z=t.slide||0,X=(t.slideDir||1)*r,j=t.air||0,J=(.81*j-.235*z+.815+.018*me(a*5)+.052*o*Pc(me(t.step))-(f?.164:D?.19:.115)*b+S+.23*l)*(1-O)+(.39+.61*k)*O-.13*((R==null?void 0:R.plant)||0),mt=D&&c&&!f&&t.force||0,yt=(p*(-b*(f?1.12:D?1.54:1.04)+y*(m?.33:1.17+.53*mt)+x*(p<0?-.84:.17))-P*.038)*(1-O),_t=-X*.36*z+(-.03*P+p*(f?-.19*b+.22*x:.09*y))*(1-O)-H*O*1.31;this.pelvis.position.y=J,this.pelvis.rotation.set(.05,yt*.49+p*.21*me($n*v),_t*.65),this.torso.position.set(0,J,0),this.torso.rotation.set(-.12-.16*o+(f?.31*b-.23*y:-.14*b)-.4*F,yt,_t,"YXZ");let Ct=Pt(0,.44,0).applyQuaternion(this.torso.quaternion).add(this.torso.position);this.head.position.copy(Ct).add(Pt(.017*P,.302,-.02)),this.head.rotation.set(.045*me(a*3)+.045*_,yt*.32-(e.ball?ht((e.ball.x-t.x)*.087,-.52,.52)*n*r:0),_t*.55),this.hair&&this.hair.rotation.set(-.12-.29*o+.14*me(a*5)-.69*y,-.57+.15*me(a*4)+yt*.76,P*.11+.18*li(a*4));for(let{s:tt,hand:ot,arm:Et,sleeve:Nt,thigh:w,calf:T,shoe:B}of this.limbs){let L=t.step+(tt<0?$n:0),M=Math.max(0,li(L))*o,A=Pt(tt*.121,J,0),U=tt===p,I=U?.22:-.22,Y=Pt(tt*(.315+(f?-.125:.14)*b+.055*x)+.225*me(L)*o*Math.sign(P),.13+.213*M+.235*l+(U?.17*y:0)+(f?.108*x:0),I*(b+x)*(f?1.6:1)+(U?f?.38:-.29:-.1)*y+.18*me(L)*o);z&&Y.lerp(Pt(tt*(tt===X?.61:.83),.105,tt===X?-.28:.24),z),j&&Y.lerp(Pt(.28*tt,1.02+(tt<0?.26:0),tt<0?.56:-.32),j),O&&Y.lerp(Pt(-H*(tt===H?.58:.81),.14+k*(tt===H?.44:.77),.16+.32*tt),O);let G=_p(A,Y,Pt(.39*tt,0,-1),.395);il(w,A,G),il(T,G,Y),B.position.copy(Y),B.rotation.set(-M*.76,-tt*.34+yt*.28,-.12*P*o);let V=Pt(.209*tt,.371,0).applyQuaternion(this.torso.quaternion).add(this.torso.position),$=Pt(tt*(.234+.098*o),J+.164+.055*me(L)*o,-.47+.17*o*me(L)),pt=ht(c?t.hitHeight:((rt=e.intercept)==null?void 0:rt.y)||1,.65,D?1.72:1.45),it=f?Pt(.38,1.77,-.27):Pt(p*(m?.46:.55),pt+(g?-.095:0),m?-.51:-.38),dt=f?Pt(.54,1.38,.23):Pt(p*.52,J+(m?.46:.28),m?-.24:.22);D&&t.live&&!f&&(dt.x=ht(t.live.x*r*.55,-.68,.72),dt.y=ht(1.22+t.live.y*.48,.63,1.65),dt.z=ht(-t.live.z*.44,-.54,.28)),j&&(it.y+=.81*j,dt.y+=.91*j,dt.z+=.36*j);let xt=f?Pt(-.36,J+.1,-.39):m?Pt(.25*p,J+.48,-.56):g?Pt(.05*p,1.55,-.51):Pt(-p*.31,J+.65,-.41);if(D&&!f){let lt=t.load||0;dt.x=ht(dt.x*1.25+p*lt*.16,-.86,.86),dt.z+=.18+.19*lt,dt.y+=.09+.16*lt,xt.x-=p*(.13+.27*mt),xt.y+=.13+.24*mt}let Mt=me($n*v),Vt=me($n*ht(u/.2,0,1))*(c?1:0),Ft=Pt(.26,J+.18,-.45).lerp(dt,_).lerp(it,x);if(Ft.y-=Mt*(f?.04:m?.02:.17),Ft.z+=Mt*(f?.27:.11),c&&Ft.copy(it).lerp(xt,d(u/(m?.105:.2))).lerp(Pt(.26,J+.18,-.45),d((u-.265)/.3)),Ft.z-=(m?.052:.21)*Vt,Ft.z-=.31*mt*Vt,D&&(Ft.y+=.13*Vt),tt===1){$.copy(Ft);let lt=Pt(.54,.77,-.32),wt=f?Pt(.36,.89,.34):m?Pt(.63*p,.71,-.15):Pt(.72*p,.53,.68);D&&!f&&wt.set(.91*p,.72,.94);let Ht=f?Pt(.28,.93,-.28):Pt(.94*p,g?.16:.03,-.14),Me=f?Pt(-.78,-.46,.32):m?Pt(.56*p,.56,-.6):g?Pt(-.38*p,.95,-.08):Pt(-.58*p,.65,.54);if(mt&&!g&&Me.set(-p*(.65+.3*mt),.76,.58+.28*mt),lt.lerp(wt,_).lerp(Ht,x),f){let ft=Pt(.12,-.91,.54);lt.lerp(ft,Math.sin($n*Math.pow(v,.68))),Ft.x+=.12*Mt,$.copy(Ft)}else lt.z+=.57*Mt,lt.y-=Mt*(m?0:.58);if(c&&lt.copy(Ht).lerp(Me,d(u/(m?.105:.2))).lerp(Pt(.54,.77,-.32),d((u-.265)/.3)),lt.z-=Vt*.89,O){let ft=ht((R.age+.04)*5,0,1);$.lerp(Pt(H*(.94-.28*ft),J+.18+.26*ft,-.36),O),lt.lerp(Pt(H,.33+.38*ft,-.23-.35*ft),O)}if(D&&t.contact&&u<.145){let ft=t.contact,te=Pt((ft.x-t.x)*r,ft.y,ft.z-t.z),qt=lt.clone().normalize(),Ge=te.addScaledVector(qt,t.rim?-.806:-.604);Ge.z+=(.034+.065*(t.force||0))*me($n*u/.145),$.lerp(Ge,1-d(u/.145))}this.racket.position.copy($),this.racket.quaternion.setFromUnitVectors(yp,lt.normalize()),this.racket.rotateY((g?.38:.12)*p*(_+x)-.4*y)}else p<0&&!f?$.lerp(Ft.clone().add(Pt(-.135,.028,-.015)),ht(_+x+y*1.8,0,1)):(j?$.lerp(Pt(-.45,J+.72-.55*x,-.36),j):f&&!c?$.copy(Ll(t.wind)):$.lerp(Pt(-.18,J+.48,-.57),_),$.lerp(Pt(-.26,J+.21,-.31),x),$.lerp(Pt(-.45,J+.32,.17),y));O&&tt!==1&&$.lerp(Pt(H*.28,J-.23-.05*F,.38-.86*F),O),ot.position.copy($);let $t=_p(V,$,Pt(.46*tt,-1,.68),.307);il(Nt,V,$t),il(Et,$t,$)}}};function bp(s){let t={base:1718353,trim:11169091,shine:16768153,seat:8737846,leaves:2323791,bloom:16341863,pot:5588025},e={},i={},n=[[1454920,8606776,16773064,11037246,1071424,16072285,8934715],[1118765,3417446,6356991,4661396,4598105,16669389,1644595],[7813164,13536321,16760910,9910054,10316565,16758290,9189415]],r=new Mi,a=new Rs(1,0),o=$s(244);for(let c of Object.keys(t))e[c]=c==="shine"?new Ni:new We({shininess:21}),i[c]=[];let h=(c,u,d,p,f,g,m,v=0)=>{let _=new Ee;_.position.set(u,d,p),_.scale.set(f,g,m),_.rotation.z=v,_.updateMatrix(),i[c].push(_.matrix)};for(let c of[-1,1]){let u=c*8.75;h("base",u,.105,0,.26,.21,32),h("trim",u,1.03,0,.15,.089,32),h("shine",u-c*.08,1.03,0,.018,.027,32),h("shine",u-c*.133,.16,0,.015,.044,32);for(let d=0;d<16;d++){let p=2*d-15;h("base",u,.56,p,.12,1.13,.12),h("trim",u,1.125,p,.16,.09,.16),h("base",u,.49,p,.039,.04,2.1)}for(let d of[-11,-4,4,11]){let p=c*7.98;for(let f=0;f<4;f++)h("seat",p+c*(f*.129-.2),.48,d,.12,.082,2.7);for(let f=0;f<3;f++)h("seat",p+c*.283,.67+f*.126,d,.08,.11,2.7);for(let f of[-.93,.93])h("base",p+c*.24,.46,d+f,.089,.91,.092),h("base",p-c*.17,.217,d+f,.089,.434,.092),h("base",p,.396,d+f,.63,.068,.092)}for(let d of[-14,-7.6,0,7.6,14]){let p=c*8;h("pot",p,.263,d,.89,.526,1.93),h("trim",p,.522,d,.966,.12,1.995);for(let f=0;f<76;f++){let g=.17+o()*.23;h(f%4===0?"bloom":"leaves",p+.75*(o()-.5),.54+o()*.27+(f%4===0?.18:0),d+(o()-.5)*1.78,.069+o()*.113,f%4===0?.11:g,.175,o()*1.6-.8)}h("base",u,1.25,d,.302,.43,.302),h("shine",u,1.51,d,.255,.34,.255),h("trim",u,1.735,d,.428,.11,.428)}}for(let c of Object.keys(i)){let u=new yr(c==="leaves"||c==="bloom"?a:r,e[c],i[c].length);i[c].forEach((d,p)=>u.setMatrixAt(p,d)),u.receiveShadow=!0,u.castShadow=c!=="bloom"&&c!=="leaves",s.add(u)}let l=new We({color:7574458,transparent:!0,opacity:.27,side:Ce,depthWrite:!1});for(let c of[-1,1]){let u=new re(new oi(32,.846),l);u.position.set(c*8.75,.619,0),u.rotation.y=Math.PI/2,s.add(u)}return{set(c){Object.keys(e).forEach((u,d)=>e[u].color.setHex(n[c][d]))},pulse(c,u){e.shine.color.setHex(n[c][2]).lerp(new zt(16449394),u)}}}var Zr=(...s)=>new C(...s),Gs=Math.PI,je=2*Gs,ts=s=>{if(globalThis.rallyFiles&&globalThis.rallyFiles[s])return globalThis.rallyFiles[s];var t;return((t=globalThis.rallyFiles)===null||t===void 0?void 0:t[s])||"assets/"+s},{sin:Yr,cos:Sg,pow:Tg}=Math,qe=[{name:"\u96EA\u5CF0\u6668\u5149",en:"ALPINE GLOW",tag:"\u745E\u58EB\u963F\u5C14\u5351\u65AF",time:"06:20",zone:"\u6668\u66E6",ground:"#2186b4",paint:"#1752a5",line:"#f7ffff",sky:16775149,fill:11783149,sun:16768429,rim:16760199,metal:1452872,light:6810879,spark:"#bafaff"},{name:"\u9713\u8679\u9CB8\u6E7E",en:"NEON BAY",tag:"\u672A\u6765\u4E1C\u4EAC",time:"21:45",zone:"\u591C\u5E55",ground:"#203c64",paint:"#313674",line:"#e8fcff",sky:14409471,fill:9532652,sun:9235199,rim:16733881,metal:1581118,light:6942207,spark:"#46f5ff"},{name:"\u91D1\u9619\u79CB\u5EAD",en:"GOLDEN COURT",tag:"\u4E1C\u65B9\u7687\u57CE",time:"17:10",zone:"\u66AE\u8272",ground:"#397364",paint:"#377d65",line:"#fff9e8",sky:16772565,fill:14074285,sun:16768156,rim:16758869,metal:5646121,light:16763745,spark:"#ffce5e"}];function Lc(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d");e(n,s,t);let r=new Mr(i);return r.colorSpace=Be,r.anisotropy=4,r}function Sp(s){let t=qe[s],e=$s(1024);return Lc(1536,2048,(i,n,r)=>{i.translate(n/2,r/2),i.scale(64,64),i.fillStyle=t.ground,i.fillRect(-12,-16,24,32),i.fillStyle=t.paint,i.fillRect(-5.485,-11.885,5.485*2,11.885*2),i.strokeStyle=t.line,i.lineWidth=.064,i.strokeRect(-5.485,-11.885,5.485*2,2*11.885),i.strokeRect(-4.115,-11.885,4.115*2,2*11.885),i.strokeRect(-4.115,-6.4,4.115*2,2*6.4),i.beginPath(),i.moveTo(0,-6.4),i.lineTo(0,6.4);for(let l of[-1,1])i.moveTo(0,11.885*l),i.lineTo(0,(11.885-.15)*l);i.stroke(),i.fillStyle="#ffffff8a",i.textAlign="center",i.font="italic 900 0.44px Arial",i.save(),i.scale(.01,.01),i.font="italic 900 53px Arial",i.fillText("R A L L Y    T R I P",0,-1328),i.restore();for(let l of[-1,1])i.save(),i.translate(l*7.25,-3),i.rotate(-Gs/2),i.scale(.01,.01),i.font="italic 900 66px Arial",i.fillStyle="#ffffff73",i.fillText(t.en,0,0),i.restore();let o=i.createLinearGradient(-7,7,6,-8);if(o.addColorStop(0,"rgba(3,8,47,.22)"),o.addColorStop(.54,"rgba(255,255,255,.03)"),o.addColorStop(1,["#ffe5be35","#00d9ff2d","#ffeea44a"][s]),i.fillStyle=o,i.fillRect(-12,-16,24,32),s!==1)for(let l=0;l<18;l++){let c=l%2?1:-1,u=c*(6.9+e()*3.9),d=e()*33-16;for(let p=0;p<68;p++){let f=u+(e()-.5)*3.8,g=d+(e()-.5)*3.6,m=i.createRadialGradient(f,g,0,f,g,.12+e()*.54);m.addColorStop(0,"rgba(8,24,46,.15)"),m.addColorStop(1,"rgba(15,28,50,0)"),i.fillStyle=m,i.fillRect(f-.72,g-.72,1.44,1.44)}}else for(let l=0;l<55;l++){let c=(e()*6+5.55)*(l%2?1:-1),u=e()*30-15,d=i.createLinearGradient(c,u-3,c,u+3);d.addColorStop(0,"#00000000"),d.addColorStop(.5,l%3?"#009fff45":"#ec3ffa58"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(c,u-3,.04+e()*.29,6)}for(let l of[-1,1]){i.save(),i.scale(l,1),i.fillStyle=["#a67550","#132550","#d6ae84"][s],i.fillRect(8.74,-16,4,32);for(let c=0;c<32;c+=s===0?.29:1.22){let u=c-16;i.fillStyle="rgba(255,248,225,"+e()*.13+")",i.fillRect(8.74,u,4,s===0?.286:1.2),i.fillStyle="rgba(5,10,25,.38)",i.fillRect(8.74,u,4,.02)}i.fillStyle="#081d4c36",i.fillRect(8.73,-16,.21,32),i.restore()}let h=i.getImageData(0,0,n,r);for(let l=0;l<h.data.length;l+=4){let c=(e()-.5)*16;h.data[l]+=c,h.data[l+1]+=c,h.data[l+2]+=c}i.putImageData(h,0,0)})}function wg(){let s=Lc(128,128,t=>{t.fillStyle="#091326ef";for(let e=0;e<128;e+=16)t.fillRect(e,0,2,128),t.fillRect(0,e,128,2)});return s.wrapS=s.wrapT=ys,s.repeat.set(27,2.06),s}function Eg(s){let t=new oi(12.8,1,48,1),e=t.attributes.position;for(let h=0;h<e.count;h++){let l=e.getY(h)>0;e.setY(h,l?.914+.156*(e.getX(h)/6.4)**2:.015)}let i=new re(t,new Ni({map:wg(),side:Ce,transparent:!0,depthWrite:!1}));s.add(i);let n=new re(new Tn(new Sn([Zr(-6.4,1.07,0),Zr(0,.914,0),Zr(6.4,1.07,0)]),48,.029,6),new We({color:16777215}));n.castShadow=!0,s.add(n);let r=new re(new Mi(.042,.929,.033),n.material);r.position.y=.46,s.add(r);let a=new We({color:1582907}),o=new We({color:5306330});for(let h of[-1,1])for(let[l,c,u,d]of[[.063,1.136,.568,a],[.073,.045,1.132,o],[.095,.085,.045,a],[.064,.04,.926,o]]){let p=new re(new kn(l,l,c,14),d);p.position.set(h*6.4,u,0),p.castShadow=!0,s.add(p)}return{posts:a,cap:o}}var Cn=(s,t,e,i,n,r,a=2)=>{s.beginPath(),s.ellipse(t,e,i,n,0,0,je),s.lineWidth=a,s.strokeStyle=r,s.stroke()},al=class{constructor(t,e,i,n=!1){this.canvas=t,this.fx=e,this.ctx=e.getContext("2d"),this.sky=i,this.cam=new Ue(36,16/9,.1,90),this.trail=[],this.flares=[],this.pulses=[],this.kick=0,this.zoom=0;let r=$s(412);if(this.motes=Array.from({length:54},()=>({x:r(),y:r(),speed:.025+r()*.074,r:r()*3+1,a:r()*je})),n){this.lite=!0,this.actors=[0,1].map(a=>{let o=new Image;o.onerror=()=>{o.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u5458\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF08athlete"+a+".webp\uFF09\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u5458\u4EE3\u66FF\u3002")};let h=ts("athlete"+a+".webp");return o.src=h.startsWith("assets/")?h+"?v=140":h,o}),this.plate=new Image,this.plate.onload=()=>this.paintPlate(),this.plate.onerror=()=>{this.plate.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u573A\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u573A\u4EE3\u66FF\u3002"),this.paintPlate()},this.canvas2d=t.getContext("2d"),this.resize();return}{let a=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),o=a==null?void 0:a.getExtension("WEBGL_debug_renderer_info");this.software=!!o&&/SwiftShader|llvmpipe|software/i.test(a.getParameter(o.UNMASKED_RENDERER_WEBGL)),this.renderer=new Qo({canvas:t,context:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});let h=this.renderer;h.setClearColor(0,0),h.shadowMap.enabled=!0,h.shadowMap.type=Ro,this.scene=new _r,this.hemi=new Fr(16774900,9676510,2.05),this.sun=new Hn(16771788,2.18),this.sun.position.set(8,11,-7),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:65}),this.sun.position.multiplyScalar(2);let l=this.software?512:1536;this.sun.shadow.mapSize.set(l,l),this.sun.shadow.bias=-32e-5,this.sun.shadow.normalBias=.021,this.back=new Hn(16760979,1.75),this.back.position.set(-3,2,-5);let c=new Hn(16775670,.96);c.position.set(-3,6,4),this.scene.add(this.hemi,this.sun,this.back,c),this.p=new qr(this.scene,!0),this.cpu=new qr(this.scene,!1),this.net=Eg(this.scene),this.maps=[],this.surround=bp(this.scene);let u=new oi(120,32,100,1),d=u.attributes.uv;for(let f=0;f<d.count;f++){let g=u.attributes.position.getX(f),m=Math.abs(g);d.setX(f,.5+Math.sign(g)*(m<=9.6?m:9.6+(m-9.6)*.045)/24)}this.floor=new re(u,new We({specular:197381,shininess:8})),this.floor.rotation.x=-Gs/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);let p=Lc(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#020a21a8"),g.addColorStop(1,"#09102b00"),f.fillStyle=g,f.fillRect(0,0,128,128)});this.feet=[0,1].map(()=>{let f=new re(new oi(1.8,1.15),new Ni({map:p,transparent:!0,depthWrite:!1}));return f.rotation.x=-Gs/2,this.scene.add(f),f}),this.setCourt(0),this.resize()}}setCourt(t){var e,i;let n=this.theme=qe[t];if(this.index=t,this.sky.src=ts("sky"+t+".png"),this.lite){this.plate.src=ts("court"+t+".webp"),this.clear();return}(i=(e=this.maps)[t])!==null&&i!==void 0||(e[t]=Sp(t)),this.floor.material.map=this.maps[t],this.floor.material.needsUpdate=!0,this.floor.material.map.wrapS=bs,this.net.posts.color.setHex(n.metal),this.net.cap.color.setHex(n.light),this.surround.set(t),this.floor.material.color.setHex(t===1?12105439:14411002),this.hemi.color.setHex(n.sky),this.hemi.groundColor.setHex(n.fill),this.sun.color.setHex(n.sun),this.back.color.setHex(n.rim),this.back.intensity=t===1?2.35:1.18,this.hemi.intensity=t===2?1.85:2.06,this.clear()}clear(){this.pulses=[],this.flares=[],this.trail=[],this.zoom=0,this.kick=0}cancelTransition(){this.wipe&&(this.wipe.old.hidden=!0),this.wipe=null}warm(){if(!this.warmed){this.warmed=[];for(let n=0;n<3;n++){var t,e,i;for(let r of["sky"+n+".png",...this.lite?["court"+n+".webp"]:[]]){let a=new Image;a.src=ts(r),this.warmed.push(a),a.decode&&a.decode().catch(()=>{})}this.lite||(i=(t=this.maps)[e=n])!==null&&i!==void 0||(t[e]=Sp(n))}}}transition(t,e,i){var n,r,a,o;if(this.cancelTransition(),i.still){this.setCourt(t);return}let h=document.getElementById("portal"),l=h.getContext("2d"),c=(n=(r=e.ball)===null||r===void 0?void 0:r.x)!==null&&n!==void 0?n:0,u=(a=(o=e.ball)===null||o===void 0?void 0:o.z)!==null&&a!==void 0?a:-9,[d,p]=this.project(c,.01,u);h.width=this.w,h.height=this.h,this.sky.naturalWidth&&l.drawImage(this.sky,0,0,this.w,this.sky.clientHeight),this.lite||this.renderer.render(this.scene,this.cam),l.drawImage(this.canvas,0,0,this.w,this.h),h.hidden=!1,this.wipe={old:h,c:l,originX:d,originY:p,age:0},this.setCourt(t)}paintTransition(t){if(!this.wipe||t<=0)return;let{old:e,c:i,originX:n,originY:r}=this.wipe;this.wipe.age+=t;let a=ht(this.wipe.age/.53,0,1),o=Math.hypot(this.w,this.h)*Math.pow(a,1.48);if(a===1){this.cancelTransition();return}i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(n,r,o,0,je),i.fill(),i.restore(),i.save(),i.shadowBlur=24,i.shadowColor=this.theme.spark,i.globalAlpha=.83*(1-a),Cn(i,n,r,o,o,this.theme.spark,12),Cn(i,n,r,o*.99,o*.99,"white",3),i.restore()}resize(t=(e=>(e=this.quality)!==null&&e!==void 0?e:1)()){this.quality=t,this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let e=Math.min(window.devicePixelRatio||1,1.65,(this.software?1080:1860)/this.w)*t;this.lite||(this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1));let i=Math.min(window.devicePixelRatio||1,2,2130/Math.max(this.w,this.h)),n=Math.round(this.w*i),r=Math.round(this.h*i);this.fx.width!==n&&(this.fx.width=n),this.fx.height!==r&&(this.fx.height=r),this.ctx.setTransform(i,0,0,i,0,0),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.lite&&(this.canvas.width=this.fx.width,this.canvas.height=this.fx.height,this.cam.aspect=ht(this.w/this.h,1.69,2.4),this.cam.position.set(0,4.41,21.24),this.cam.rotation.x=-.207,this.cam.fov=36,this.labView==="high"&&this.labCamera(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.paintPlate())}paintPlate(){if(this.labView==="high")return this.paintFallbackCourt();if(!this.plate.complete||!this.plate.naturalWidth){this.canvas2d&&this.w&&this.paintFallbackCourt();return}let t=this.plate,e=t.naturalWidth*this.cam.aspect/2.4;this.canvas2d.clearRect(0,0,this.canvas.width,this.canvas.height),this.canvas2d.drawImage(t,(t.naturalWidth-e)/2,0,e,t.naturalHeight,0,0,this.canvas.width,this.canvas.height),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}paintFallbackCourt(){let t=this.canvas2d,e=this.canvas.width,i=this.canvas.height;t.clearRect(0,0,e,i);let n=this.project(0,0,-16)[1]/this.h*i,r=t.createLinearGradient(0,n,0,i);r.addColorStop(0,"#1d4e89"),r.addColorStop(1,"#0d2c5c"),t.fillStyle=r,t.fillRect(0,n,e,i-n);let a=e/this.w,o=i/this.h,h=(l,c,u,d)=>{let p=this.project(l,0,c),f=this.project(u,0,d);t.beginPath(),t.moveTo(p[0]*a,p[1]*o),t.lineTo(f[0]*a,f[1]*o),t.stroke()};if(t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=Math.max(2,i*.004),h(-5.5,-11,5.5,-11),h(-5.5,11,5.5,11),h(-5.5,-11,-5.5,11),h(5.5,-11,5.5,11),h(-4.1,-6.4,4.1,-6.4),h(-4.1,6.4,4.1,6.4),h(0,-6.4,0,6.4),h(-6.2,0,6.2,0),this.labView==="high"){h(0,-6.4,0,6.4);let l=this.project(-6.2,1,0),c=this.project(6.2,0,0);t.fillStyle="#051e3a99",t.fillRect(l[0]*a,l[1]*o,(c[0]-l[0])*a,(c[1]-l[1])*o),t.fillStyle="white",t.fillRect(l[0]*a,l[1]*o,(c[0]-l[0])*a,3*o)}this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}drawSilhouette(t,e,i,n,r,a,o){let h=r*1.9,l=n*1.1;t.save(),t.translate(e,i),t.fillStyle="rgba(4,22,55,.45)",t.beginPath(),t.ellipse(0,0,n*.62,r*.155,0,0,je),t.fill(),t.scale(o,1),t.fillStyle=a===1?"#ff5d73":"#39c2ff",t.strokeStyle=a===1?"#ff5d73":"#39c2ff",t.lineCap="round",t.beginPath(),t.arc(0,-h*.92,h*.11,0,je),t.fill(),t.lineWidth=h*.13,t.beginPath(),t.moveTo(0,-h*.8),t.lineTo(0,-h*.42),t.stroke(),t.lineWidth=h*.09,t.beginPath(),t.moveTo(0,-h*.42),t.lineTo(-l*.34,0),t.moveTo(0,-h*.42),t.lineTo(l*.34,0),t.moveTo(0,-h*.72),t.lineTo(-l*.42,-h*.48),t.moveTo(0,-h*.72),t.lineTo(l*.5,-h*.58),t.stroke(),t.lineWidth=Math.max(2,h*.025),t.strokeStyle="#eaffb0",t.beginPath(),t.ellipse(l*.72,-h*.66,l*.3,h*.17,-.6,0,je),t.stroke(),t.restore()}drawActors(t){let e=this.ctx;for(let i of t.lab?[t.p]:[t.cpu,t.p]){if(i.dive&&i.dive.extension>.02){let x=i.dive,y=x.extension,b=(F,H,z=0)=>this.project(i.x+F*x.dir,H,i.z+z),S=b(0,.8+y*(.61*x.air-.41)),P=b(.43*y,1.21+y*(.61*x.air-.71)),D=b(.73*y,1.58+y*(.61*x.air-.93)),R=i.contact&&i.hitAge<.12?this.project(i.contact.x,i.contact.y,i.contact.z):b(1.14+.48*y,1.13+.16*y,-.46),O=Math.abs(b(1,0)[0]-b(0,0)[0]);e.save(),e.lineCap="round";let k=(F,H,z,X)=>{e.strokeStyle=X,e.lineWidth=O*z,e.beginPath(),e.moveTo(...F),e.lineTo(...H),e.stroke()};k(b(-.31,0),b(.31,0),.14,"#09193455");for(let F of[-1,1]){let H=b(F*.22-y*.78,.11+x.air*(.66+F*.16),F*.28);k(S,H,.125,"#ffcb91"),k(H,[H[0]+O*.09,H[1]],.14,"#e7fffb")}k(S,P,.38,"#ff4937"),k(P,b(.19,.22+.61*x.air),.1,"#ffcb91"),k(P,R,.047,"#52fff1"),k(P,[P[0]*.48+R[0]*.52,P[1]*.48+R[1]*.52],.11,"#ffcb91"),e.strokeStyle="#70ffe0",e.beginPath(),e.ellipse(...R,O*.24,O*.16,0,0,je),e.stroke(),k(D,[D[0]+1,D[1]],.52,"#6b2b20"),e.restore();continue}let n=i.side,r=this.actors[n===1?0:1],a=n===1?t.opt.hand:1;if(r.failed||!r.complete||!r.naturalWidth){let[x,y]=this.project(i.x,0,i.z),[b]=this.project(i.x+1,0,i.z);this.drawSilhouette(e,x,y,b-x,(y-this.project(i.x,2,i.z)[1])/1.91,n,a);continue}let[o,h]=this.project(i.x,0,i.z),[l]=this.project(i.x+1,0,i.z),c=l-o,u=(h-this.project(i.x,2,i.z)[1])/1.91,d=t.phase==="point"&&t.winner===n&&t.t>.18&&t.t<.66,p=Math.floor(t.clock*7)%8;if(d)p=92+Math.floor((t.t-.18)/.06);else if(i.hitAge<.555||i.wind>.08||i.serve&&t.phase==="toss"){let x=i.hitAge<.555,y=(x&&i.swingSide||i.sideHit)*n*a,b=i.overhead||i.serve&&(t.phase==="toss"||x),S=b?72:i.lob?100:i.volley?140:32,P=x?7+Math.min(12,Math.floor(i.hitAge/.043)):i.drive>0?3+Math.min(4,Math.round(i.drive*4)):b?Math.round(i.wind*3):ht(Math.ceil(i.wind*4)-1,0,3);p=S+(!b&&y<0?20:0)+P}else Math.hypot(i.dx,i.dz)>.45&&(p=8+(i.dx*a>0?12:0)+Math.floor(i.step*6/Gs)%12);let f=r.naturalWidth/12,g=r.naturalHeight/15,m=p%12*f,v=Math.floor(p/12)*g;e.save(),e.translate(o,h),e.fillStyle="#04163760",e.beginPath(),e.ellipse(0,0,c*.62,u*.155,0,0,je),e.fill(),e.save(),e.transform(a*.67,-.035,.55,-.32,0,0),e.globalAlpha=.18,e.drawImage(r,m,v,f,g,-c*1.86,-u*2.84,c*3.72,u*3.1),e.restore();let _=.81*(i.air||0);if(e.translate(0,-u*_),i.slide&&(e.rotate(.34*i.slideDir*i.slide),e.scale(1+.13*i.slide,1-.17*i.slide)),i.contact&&i.hitAge<.19){let[x,y]=this.project(i.contact.x,i.contact.y,i.contact.z),b=i.serve||i.overhead,S=b?.55*n*a:(i.volley&&!i.lob?1.06:1.15)*i.swingSide,P=b?2.33+_:1.04,D=b?.44:i.volley&&!i.lob?.6:.47,R=n===1?.35:.16,O=1-i.hitAge/.19,k=(P+n*D*R)/Math.hypot(1,R);e.translate(ht(x-o-c*S,-c*.35,c*.35)*O,ht(y-h+u*k,-u*.32,u*.32)*O)}e.scale(a,1),e.drawImage(r,m,v,f,g,-c*1.86,-u*2.84,c*3.72,u*3.1),e.restore()}}project(t,e,i){{let n=Zr(t,e,i).project(this.cam);return[(1+n.x)*this.w*.5,(1-n.y)*this.h*.5]}}event(t,e,i){if(t==="setup"){this.clear();return}if(t==="hit"){this.trail=[],this.kick=e.side===1?e.q*(e.sweet?.106:.062):0,this.pulses.push({age:0,position:e.position,hit:!0,sweet:e.sweet,strength:e.side===1?e.q:.45});let n=e.side<0?"#94e8ff":e.q>.73?"#e4ff3f":"#fff";this.burst(e.position,n,e.side===1?Math.round(6+21*e.q):7)}else t==="bounce"?this.pulses.push({age:0,position:{x:e.x,y:.02,z:e.z},good:e.good}):t==="point"&&e.winner===1&&this.burst(i.ball,this.theme.spark,34)}burst(t,e,i){for(let n=0;n<i;n++){let r=Math.random()*je,a=.13+Math.random()*.38;this.flares.push({position:t,age:0,color:e,dx:a*Sg(r),dy:a*Yr(r),life:.17+Math.random()*.36})}}setLabView(t){this.labView=t,this.trail=[],this.lite&&this.resize()}labCamera(t=0){let e=this.w/this.h,i=Math.max(0,1.56/e-1)*9,n=this.cam;n.aspect=e,n.position.set(0,10.8+i*.42,25.65+i-t),n.rotation.x=-.463,n.fov=34.5+Math.max(0,1.22-e)*17,n.updateProjectionMatrix(),n.updateMatrixWorld()}render(t,e,i){let{w:n,h:r,cam:a,ctx:o}=this;if(o.clearRect(0,0,n,r),this.lite){o.save();try{this.drawActors(t)}catch(u){o.restore(),this.fx.width=this.fx.width;let d=this.fx.width/n;o.setTransform(d,0,0,d,0,0);for(let p of this.actors)p.failed=!0;this.drawActors(t),console.warn("Player image unavailable",u)}o.restore()}else{let u=n/r,d=i.still?0:this.kick;this.kick*=Math.exp(-e*14);let p=u<1.72?(1.72/u-1)*8:0,f=i.still?0:Tg(1-ht(t.clock/1.45,0,1),3);if(a.position.set(0,4.41+p*.36+f*.75,21.24+p+f*2.6-d),a.rotation.x=-.207-f*.046,a.fov=36+Math.max(0,1.25-u)*18,(t.lab||t.opt.enhanced)&&this.labView==="high")this.labCamera(d);else if(t.lab&&i.high!==!1){let m=Math.max(0,1.62/u-1)*8;a.position.set(0,7.15+m*.32,23.65+m-d),a.rotation.x=-.357,a.fov=34.8+Math.max(0,1.22-u)*17}a.updateProjectionMatrix(),a.updateMatrixWorld();let g=this.project(0,0,-16)[1];if(this.sky.style.height=g+1+"px",this.p.pose(t.p,t,t.opt.hand),this.cpu.root.visible=this.feet[1].visible=!t.lab,t.lab||this.cpu.pose(t.cpu,t,1),this.feet[0].position.set(t.p.x,.008,t.p.z),this.feet[1].position.set(t.cpu.x,.008,t.cpu.z),this.surround.pulse(this.index,t.phase==="point"&&t.winner===1?Math.max(0,Yr(t.t*5)):0),this.renderer.render(this.scene,a),!this.blankChecked&&(this.blankFrames=(this.blankFrames||0)+1,this.blankFrames>=30)){this.blankChecked=!0;try{let m=this.renderer.getContext(),v=new Uint8Array(4),_=0;for(let x=1;x<=4;x++)m.readPixels(Math.floor(m.drawingBufferWidth*x/5),Math.floor(m.drawingBufferHeight*.25),1,1,m.RGBA,m.UNSIGNED_BYTE,v),v[3]>8&&_++;!_&&window.__rallyGraphicsBlank&&window.__rallyGraphicsBlank()}catch(m){}}}let h=r/780,l=this.project(0,0,-16)[1],c=t.phase==="point"&&t.winner===1;if(!i.still){let u=t.clock;for(let d of this.motes){let p=(d.x+.028*Yr(u+d.a)+.055*u*d.speed)%1,f=(d.y+u*d.speed)%1;!c&&p>.165&&p<.835&&f>.26||(o.save(),o.translate(p*n,f*r),o.rotate(d.a+u*2),o.globalAlpha=(.3+.23*Yr(d.a+u*2))*(c?1:.76),o.fillStyle=this.theme.spark,o.beginPath(),o.ellipse(0,0,d.r*h*(this.index===2?2.2:1),d.r*h*.65,0,0,je),o.fill(),o.restore())}if(c){let d=t.t/1.72,p=o.createLinearGradient(0,0,0,l),f=parseInt(this.theme.spark.slice(1),16),g="rgba("+(f>>16)+","+(f>>8&255)+","+(f&255)+",";p.addColorStop(0,g+".416)"),p.addColorStop(1,g+"0)"),o.globalAlpha=Math.max(0,Yr(Gs*d)),o.fillStyle=p,o.fillRect(0,0,n,l),o.globalAlpha=1}}if(t.target!=null&&!["point","end"].includes(t.phase)){let u=t.target*Wi.x;this.mark(u,Wi.z,Wi.rx,Wi.rz,"#deff4c",.42)}if(t.p.slide&&!i.still){let u=t.p,d=u.slideDir;o.save(),o.lineCap="round";for(let p of[-.2,.22]){let f=this.project(u.x-d*(.65+1.2*u.slide),.02,u.z+p),g=this.project(u.x-d*.48,.02,u.z+p);o.strokeStyle="rgba(225,248,255,"+.48*u.slide+")",o.lineWidth=4*h,o.beginPath(),o.moveTo(...f),o.lineTo(...g),o.stroke()}o.restore()}if(i.guide&&t.incoming&&t.f&&t.t<t.f.time&&this.mark(t.f.x,t.f.z,.28+.34*(1-t.t/t.f.time),.42,"#fbff91",.22),(t.lab||t.opt.enhanced)&&!this.lite&&!i.still&&t.p.contact&&t.p.hitAge<.36){let u=this.p.racket.localToWorld(Zr(0,.604,0)),[d,p]=this.project(u.x,u.y,u.z),f=this.sweep||(this.sweep=[]);for((!f.length||f[f.length-1].t!==t.clock)&&f.push({x:d,y:p,t:t.clock});f.length&&t.clock-f[0].t>.095;)f.shift();o.save(),o.lineCap="round";for(let g=1;g<f.length;g++){let m=g/f.length;o.globalAlpha=m*.54*(1-t.p.hitAge/.36),o.strokeStyle=t.p.force>.73?"#fff599":"#9cfaff",o.lineWidth=(4+9*(t.p.force||0))*h*m,o.beginPath(),o.moveTo(f[g-1].x,f[g-1].y),o.lineTo(f[g].x,f[g].y),o.stroke()}o.restore()}else this.sweep=null;if(t.ball&&!["point","end","fault"].includes(t.phase)&&this.drawBall(t,e,i),i.still?(this.cancelTransition(),this.pulses.length=0,this.flares.length=0):this.paintTransition(e),!i.still){this.pulses=this.pulses.filter(u=>(u.age+=e)<.36);for(let u of this.pulses){let{x:d,y:p,z:f}=u.position,g=u.age/.36;o.globalAlpha=1-g;let[m,v]=this.project(d,p,f),_=(u.hit?(6+39*g)*(.58+.82*u.strength):5+47*g)*h*18/(a.position.z-f);if(u.sweet&&g<.55){let x=Math.sqrt(g/.55);Cn(o,m,v,_*1.32,_*1.32,"#fff",h*4*(1-x)),o.save(),o.translate(m,v),o.lineWidth=2*h,o.strokeStyle="#edff85",o.beginPath();for(let y=0;y<8;y++)o.rotate(Math.PI/4),o.moveTo(_*1.5,0),o.lineTo(_*(1.5+(y%2?.6:1.15)*(1-x)),0);o.stroke(),o.restore()}Cn(o,m,v,_,_*(u.hit?1:.36),u.hit?u.strength>.8?"#e4ff3f":"#ffffdb":u.good?"#c8ff64":"#ff7861",2.1*h)}this.flares=this.flares.filter(u=>(u.age+=e)<u.life);for(let u of this.flares){let{x:d,y:p,z:f}=u.position,[g,m]=this.project(d,p,f),v=u.age/u.life,_=r*u.age*13/(a.position.z-f);o.globalAlpha=1-v,o.strokeStyle=u.color,o.lineWidth=2.6*h,o.beginPath(),o.moveTo(g+u.dx*_,m+u.dy*_+v*v*18),o.lineTo(g+u.dx*_*.76,m+u.dy*_*.76+v*v*18),o.stroke()}o.globalAlpha=1}}mark(t,e,i,n,r,a){let[o,h]=this.project(t,0,e),l=this.ctx,c=this.project(t+i,0,e)[0]-o,u=this.project(t,0,e+n)[1]-h;l.globalAlpha=a,l.fillStyle=r,l.beginPath(),l.ellipse(o,h,c,u,0,0,je),l.fill(),l.globalAlpha=1,Cn(l,o,h,c,u,r,1.6),Cn(l,o,h,c*.48,u*.48,"#ffffff90",1)}drawBall(t,e,i){let{x:n,y:r,z:a}=t.ball,[o,h]=this.project(n,r,a),[l,c]=this.project(n,.02,a),u=this.ctx,d=this.h/780,p=t.lab||t.opt.enhanced,f=ht(this.project(n+(p?.155:.105),r,a)[0]-o,(p?8.6:6)*d,(p?17:15)*d),g=p?[["#efff38","#ff6b26","#00d5e5"],["#5effce","#167cff","#ffec31"],["#ff5484","#ffd527","#703dff"],["#40e7ff","#a442ff","#eaff37"]][((t.count||1)+3)%4]:null;u.fillStyle="rgba(3,9,33,"+ht(.55-r*.09,.24,.5)+")",u.beginPath(),u.ellipse(l,c,f*1.13,f*.41,0,0,je),u.fill();let m=p&&t.f?t.t-t.f.time:1;if(p&&!i.still&&m>=0&&m<.26){let[x,y]=this.project(t.f.x,.025,t.f.z),b=m/.26,S=f*(1+Math.sqrt(b)*3.9);Cn(u,x,y,S,S*.5,"rgba(255,248,147,"+(1-b)+")",d*(3-2*b))}let v=p?t.incoming?.105:.155:.107;if(this.trail=this.trail.filter(x=>t.clock-x.t<v),p&&!i.still){let x=!t.incoming&&t.p.force>.73,y=t.incoming?g[0]:x?"#ffad39":"#47eaff";u.save(),u.lineCap="round",u.lineJoin="round";let b=this.trail.concat({x:o,y:h,t:t.clock});for(let S=0;S<2;S++)for(let P=1;P<b.length;P++){let D=b[P-1],R=b[P],O=1-(t.clock-D.t)/v;u.strokeStyle=S?"#ffffde":y,u.globalAlpha=O*(S?.92:.66),u.lineWidth=Math.max(.5,f*O*(S?.47:x?2.2:1.5)),u.beginPath(),u.moveTo(D.x,D.y),u.lineTo(R.x,R.y),u.stroke()}u.restore()}else if(!i.still)for(let x of this.trail){let y=ht(1-(t.clock-x.t)/.107,0,1);u.lineWidth=f*1.25*y,u.strokeStyle="rgba(239,255,94,"+.16*y+")",u.beginPath(),u.moveTo(x.x,x.y),u.lineTo(o,h),u.stroke()}if(e>0&&(!this.trail.length||this.trail[this.trail.length-1].t!==t.clock)&&this.trail.push({t:t.clock,x:o,y:h}),u.save(),u.translate(o,h),p&&!i.still&&m>=0&&m<.145){let x=1-.31*Math.exp(-m*48)+.21*Math.sin(Math.PI*m/.145);u.scale(1/x,x)}u.shadowColor=g?g[0]:"#ebff55",u.shadowBlur=f*1.36;let _=u.createRadialGradient(-f*.34,-f*.4,0,0,0,f);if(_.addColorStop(0,"#ffffbf"),_.addColorStop(.5,"#f2ff15"),_.addColorStop(1,"#bad60a"),u.fillStyle=_,u.beginPath(),u.arc(0,0,f,0,je),u.fill(),u.shadowBlur=0,g){u.save(),u.clip(),u.rotate(i.still?0:t.clock*(t.incoming?7:10)),u.fillStyle=g[0],u.fillRect(-f,-f,2*f,2*f);for(let y=1;y<=2;y++)u.rotate(Math.PI),u.beginPath(),u.moveTo(-f,-f),u.lineTo(f,-f),u.lineTo(f,-.53*f),u.bezierCurveTo(.57*f,.17*f,-.49*f,.14*f,-f,-.54*f),u.closePath(),u.fillStyle=g[y],u.fill(),u.strokeStyle="#fff",u.lineWidth=.115*f,u.stroke();u.restore();let x=u.createRadialGradient(-.32*f,-.45*f,0,0,0,f);x.addColorStop(0,"#ffffffaf"),x.addColorStop(.48,"#ffffff00"),x.addColorStop(1,"#0d104665"),u.beginPath(),u.arc(0,0,f,0,je),u.fillStyle=x,u.fill(),u.strokeStyle="#fffef1",u.lineWidth=Math.max(1,f*.11),u.stroke()}else u.lineWidth=1,u.strokeStyle="#47420a94",u.stroke(),u.rotate(t.clock*8),u.strokeStyle="#ffffed",u.lineWidth=f*.124,u.beginPath(),u.moveTo(-.87*f,.4*f),u.bezierCurveTo(.2*f,1.1*f,-.2*f,-1.1*f,.87*f,-.4*f),u.stroke();if(u.restore(),i.guide&&t.left<.69&&!t.missed&&!(t.phase==="toss"&&t.server===-1)){let x=t.left-(t.sweetSpot||.065),y=ht(Math.abs(x)/.64,0,1),b=t.timing&&Math.abs(x)<(t.lab||t.opt.enhanced?.059:.058),S=f+(8+y*36)*d;Cn(u,o,h,S,S,t.timing?b?"#fff":x<0?"#ff9866":"#e6ff36":"#ffffffbd",(b?4.5:3)*d)}}};var ol=s=>{var t;return s&&Number.isFinite(s.x+s.y)&&((t=s.visibility)!==null&&t!==void 0?t:1)>.44&&s.x>0&&s.x<1&&s.y>0&&s.y<1},ll=class{constructor(){this.reset()}reset(t=-1e3){this.point=null,this.target=null,this.committed=null,this.ready=t+450,this.time=-1/0,this.since=0}move(t,e){let i=ht(.5+t.x/t.width*.69,.024,.976),n=ht(.5-t.y/t.width*.63,.024,.976);if(e-this.time>260||!this.point)this.point={x:i,y:n},this.target=null,this.since=e;else{let r=this.point,a=Math.hypot(i-r.x,n-r.y),o=1-Math.exp(-(e-this.time)/(a>.08?42:98));r.x+=(i-r.x)*o,r.y+=(n-r.y)*o}return this.time=e,this.point}dwell(t,e){if(this.target!==t&&(this.target=t,this.since=e),this.committed!==t&&(this.committed=null),!t||this.committed||e<this.ready)return 0;let i=ht((e-Math.max(this.since,this.ready))/1050,0,1);return i===1&&(this.committed=t),i}};function Dc(s,t=1,e=4/3){if(!s||!ol(s[11])||!ol(s[12]))return null;let i=t===1?16:15,n=s[i],r=s[i-2],a=s[11],o=s[12];if(!ol(n))return null;let h=(a.x+o.x)/2,l=(a.y+o.y)/2,c=Math.hypot(o.x-a.x,(o.y-a.y)/e);return c<.048||c>.7?null:{width:c,cx:h,cy:l,x:h-n.x,y:(l-n.y)/e,z:((a.z||0)+(o.z||0))/2-(n.z||0),elbow:ol(r)?h-r.x:0,px:1-n.x,py:n.y,raise:(l-n.y)/e/c}}function Uc(s,t){let e=s[0],i=s[s.length-1],n=i.x-e.x,r=i.y-e.y,a=r>=t&&r>Math.abs(n)*2.25,o=Math.hypot(n,r),h=0;if(!a&&Math.abs(n)>=t)for(let c of s){let u=(c.x-e.x)/n;u>.12&&u<.88&&(h=Math.max(h,Math.abs(c.y-e.y-u*r)*Math.abs(n)/o))}let l=h>Math.max(t*.28,o*.16);return{lift:a,cross:l,dir:a&&Math.abs(n)<r*.55?0:Math.sign(n)}}function Tp(s,t,e,i,n,r=!1){return s.pending={gesture:t,path:e,min:i,frame:r,until:n+210},Nc(s,null,n),t}function Nc(s,t,e){let i=s.pending;if(!i||e>i.until){s.pending=null;return}let{path:n,min:r,frame:a,gesture:o}=i;t&&n.push(t);let h=n[0],l=n[n.length-1],c=a?.1:r/.46,u=0,d=0,p=0,f=0,g=0,m=0;for(let b=1;b<n.length;b++){let S=n[b],P=n[b-1];u=Math.max(u,Math.abs(S.x-h.x)),d=Math.max(d,S.y-h.y),p+=Math.max(0,P.y-S.y),S.y-P.y>.09*c&&m++;let D=O=>Math.hypot(S.x-O.x,S.y-O.y,a?0:(S.z-O.z)*.45);f=Math.max(f,D(h));let R=b-1;for(;R>0&&S.t-n[R].t<65;)R--;g=Math.max(g,D(n[R])*1e3/Math.max(a?45:60,S.t-n[R].t))}let v=ht(f/c/(a?3.15:2.05),0,1),_=ht(g/c/(a?22:12),0,1);o.power=ht(.09+.49*v+.42*_,.16,1);let x=l.y-h.y,y=l.x-h.x;o.range=f,a&&Math.abs(y)>.065&&Math.abs(y)>Math.abs(x)*.52&&(o.side=-Math.sign(y)),o.lift=m>=2&&l.t-h.t>=80&&x>c*(a?1.45:.92)&&u<x*.36&&p<x*.16&&d-x<x*.1,o.cross=!o.lift&&Math.abs(y)>Math.max(r*1.6,Math.abs(x)*1.2)&&Uc(n,r).cross,o.dir=o.lift?0:Math.abs(y)>Math.max((a?.18:.25)*c,Math.abs(x)*.42)?Math.sign(y):0}var hl=class{constructor(){this.scale=0,this.gain=1,this.reset()}reset(){this.queue=[],this.pending=null,this.idle=!0,this.overhead=!1,this.last=-1e5,this.previous=null,this.slowAt=0}rearm(){this.idle=!0,this.pending=null,this.queue=this.previous?[this.previous]:[]}read(t,e,i=!1){if(!t){this.queue=[],this.pending=null,this.previous=null;return}(!this.previous||e-this.previous.t>340)&&(this.queue=[],this.pending=null,this.previous=null,this.scale=t.width),this.scale=.95*this.scale+.05*ht(t.width,this.scale*.73,this.scale*1.22);let n=this.scale,r=this.previous,a={t:e,x:t.x/n,y:t.y/n,z:t.z/n,e:t.elbow/n};if(r){if(e<=r.t)return;let y=ht((e-r.t)/54,.45,.93);for(let b of["x","y","z","e"])a[b]=r[b]+y*(a[b]-r[b])}for(this.previous=a,this.queue.push(a);this.queue.length>2&&e-this.queue[0].t>205;)this.queue.shift();if(!r)return;let o=Math.hypot(a.x-r.x,a.y-r.y)*1e3/Math.max(e-r.t,20);if(!this.idle){Nc(this,a,e),o>1.85&&(this.slowAt=e),e-this.last>450&&e-this.slowAt>85&&(this.idle=!0,this.queue=[a]);return}let h=this.queue[0],l=(e-h.t)/1e3;if(l<.055||a.y<-1.42||a.y>1.75)return;let c=a.x-h.x,u=a.y-h.y,d=a.z-h.z,p=a.e-h.e,f=(i?.3:.46)/this.gain,g=Math.abs(c)>f&&Math.abs(c)/l>(i?1.84:2.42),m=d>.34&&u>f*.58&&u/l>1.36,v=u>f*1.25&&u/l>2.75,_=this.overhead&&h.y>.38&&-u>f&&-u/l>2.2;if(!(g||m||v||_)||Math.abs(c)>(l>.14&&Math.abs(p)>.24?3.65:2.65)||Math.abs(u)>2.55||Math.abs(p)<.025&&Math.abs(c)<f*1.42&&!m&&!v&&!_)return;this.idle=!1,this.last=this.slowAt=e;let x=Math.abs(c)>Math.max(.27,Math.abs(u)*.59)?Math.sign(c):0;return Tp(this,{dir:x,side:Math.abs(h.x)>.31?Math.sign(h.x):-x},this.queue.slice(),f,e)}},Jr=class{constructor(t=96,e=72){this.w=t,this.h=e,this.prev=new Uint8Array(t*e),this.curr=new Uint8Array(t*e),this.changes=new Int8Array(t*e),this.candidate=null,this.time=-1/0,this.last=-1/0,this.first=null,this.activity=0}takeFallback(t){let e=this.candidate;if(!(!e||t-e.time<(this.path&&this.path.length>1?165:88))&&(this.candidate=null,!(t-e.time>360||t-this.last<420)))return this.first=null,this.last=t,e.gesture}rearm(){this.candidate=null,this.last=-1/0,this.first=null,this.pending=null}read(t,e,i=!1){let{prev:n,curr:r,w:a,h:o}=this,h=0,l=0,c=0,u=0;for(let H=0;H<r.length;H++){let z=H*4;r[H]=t[z]+t[z+1]*2+t[z+2]>>2,u+=r[H]-n[H]}u/=r.length;let d=this.changes,p=Math.max(11,Math.abs(u)*.55);for(let H=0;H<r.length;H++){let z=r[H]-n[H],X=z-u;d[H]=Math.abs(z)<p?0:X>p?1:X<-p?-1:0}let f=0,g=0,m=0,v=0,_=0;for(let H=2;H<o*.94;H++)for(let z=2;z<a-2;z++){let X=H*a+z,j=d[X];if(!j)continue;let st=(d[X-1]===j)+(d[X+1]===j)+(d[X-a]===j)+(d[X+a]===j);if(st<2)continue;let J=st+(d[X-a-1]===j)+(d[X-a+1]===j)+(d[X+a-1]===j)+(d[X+a+1]===j);J<5||(J===8&&_++,j>0&&(f++,g+=z,m+=H),h++,l+=z,c+=H,v+=Math.abs(r[X]-n[X]-u))}let x=e-this.time;_<2&&v<h*28&&(h=0);let y=i?10:14;(h>=y||x>=155)&&(this.curr=n,this.prev=r,this.time=e);let b=h/(a*o);if(this.activity=Math.min(1,b/.055),x>460||b>.39){this.candidate=null,this.pending=null,this.first=null,this.activity=0;return}let S=h-f;if(f>=7&&S>=7&&Math.min(f,S)>=h*.14&&b<.24&&e-this.last>=420&&v/h>=13){let H=((l-g)/S-g/f)/a,z=((c-m)/S-m/f)/o,X=Math.hypot(H,z);X>.054&&X<.83&&(!this.candidate||e-this.candidate.time>360)&&(this.candidate={time:e,gesture:{dir:0,side:0,range:X,power:ht(.34+X*.9+Math.min(.2,b*5),.38,.89),singlePair:!0}})}if(h<y){this.first&&e-this.first.t>130&&(this.first=null);return}let P=1-l/(h*a),D=c/(h*o),R={x:P,y:-D,t:e};if(Nc(this,R,e),!this.first||e-this.first.t>450){this.path=[R],this.first={x:P,y:D,t:e};return}this.path.push(R);let O=P-this.first.x,k=D-this.first.y;if(e-this.first.t<32||e-this.last<420||Math.hypot(O,k)<.019&&b<(i?.01:.016))return;let F=this.first.x-.5;return this.first=null,this.last=e,this.candidate=null,Tp(this,{side:Math.abs(F)>.085?Math.sign(F):-Math.sign(O)},this.path.slice(),.055,e,!0)}};function Ag(s){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)return navigator.mediaDevices.getUserMedia(s);let t=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia;if(t)return new Promise((i,n)=>t.call(navigator,s,i,n));let e=new Error("mediaDevices \u4E0D\u5B58\u5728");return e.name="NotSupportedError",Promise.reject(e)}function Cg(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia)}var cl=class{constructor(t,e,i){this.video=t,this.onFrame=e,this.onError=i,this.reader=new hl,this.hand=1,this.id=0,this.active=!1}stop(){var t,e;this.id++,this.opening=!1,clearTimeout(this.hint),clearTimeout(this.playCheck),this.cancelWait&&this.cancelWait(),this.cancelWait=null,this.reader.reset(),this.active=!1,this.busy=!1,(t=this.stream)===null||t===void 0||t.getTracks().forEach(i=>i.stop()),this.stream=null,this.video.srcObject=null,(e=this.worker)===null||e===void 0||e.terminate(),this.worker=null,this.simple=!1,this.flow=null,this.surface=null,this.lastPixels=null,this.blocked=!1,clearTimeout(this.loop),clearTimeout(this.timeout),clearTimeout(this.frameWatch)}suspend(t){var e;this.reader.reset(),(e=this.stream)===null||e===void 0||e.getVideoTracks().forEach(i=>{i.enabled=!t}),t||(this.lastPixels=null,this.blockedAt=null,this.frameAt=performance.now(),this.stream&&this.video.paused&&this.playVideo())}useSimple(){var t,e;if(!((t=this.stream)!==null&&t!==void 0&&t.active)||this.video.readyState<2)return!1;this.id++,clearTimeout(this.timeout),clearTimeout(this.loop),(e=this.worker)===null||e===void 0||e.terminate(),this.worker=null,this.busy=!1,this.flow=new Jr,this.lastPixels=null,this.blocked=!1,this.blockedAt=null,this.readFailures=0;let i=document.createElement("canvas");i.width=this.flow.w,i.height=this.flow.h,this.surface=i.getContext("2d",{willReadFrequently:!0}),this.opening=!1,this.cancelWait&&this.cancelWait(),this.cancelWait=null,clearTimeout(this.playCheck),this.requestedSimple=this.simple=this.active=!0,this.previousFrame=-1,this.latency=0;let n=this.id;this.stream.getVideoTracks()[0].onended=()=>{n===this.id&&this.onError("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")};let r=this.id;return clearTimeout(this.frameWatch),this.frameWatch=setTimeout(()=>{r===this.id&&this.simple&&(this.stop(),this.onError("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762\uFF08\u9996\u5E27\u8D85\u65F6\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"))},1e4),this.capture(this.id),!0}playVideo(){let t=this.video;t.muted=!0,t.playsInline=!0;let e=t.play();e&&e.catch&&e.catch(()=>{})}async start(t=!1,e=!1){this.stop(),this.requestedSimple=t,this.requestedBasic=e,this.opening=!0;let i=this.id,n=o=>{i===this.id&&this.onStatus&&this.onStatus(o)},r=o=>{i===this.id&&(this.stop(),this.onError(o))};if(window.isSecureContext===!1)return r("\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7684 HTTPS \u7F51\u5740\uFF0C\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u7533\u8BF7\u6444\u50CF\u5934\u3002");let a=document.permissionsPolicy||document.featurePolicy;if(a&&a.allowsFeature&&!a.allowsFeature("camera"))return r("\u5F53\u524D\u9875\u9762\u7981\u6B62\u8C03\u7528\u6444\u50CF\u5934\u3002\u8BF7\u5728 Chrome \u72EC\u7ACB\u6807\u7B7E\u9875\u6253\u5F00\u6E38\u620F\u3002");if(!Cg())return r("\u6B64\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7F51\u5740\u3002");try{n("\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934 \xB7 \u8BF7\u5728\u5F39\u7A97\u4E2D\u5141\u8BB8");let o=async d=>{let f=await Ag({audio:!1,video:d});return i!==this.id?(f.getTracks().forEach(g=>g.stop()),null):f},h=()=>{i!==this.id||this.stream||(n("\u4ECD\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u54CD\u5E94 \xB7 \u672A\u5F39\u7A97\u53EF\u8BD5\u9ED8\u8BA4\u955C\u5934"),this.onPrompt&&this.onPrompt("pending"),navigator.permissions&&navigator.permissions.query&&navigator.permissions.query({name:"camera"}).then(d=>{if(!(i!==this.id||this.stream)){if(d.state==="denied")return r("\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u5E94\u7528\u6743\u9650\u548C\u6D4F\u89C8\u5668\u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u76F8\u673A\u3002");d.state==="granted"&&n("\u7F51\u7AD9\u6743\u9650\u5DF2\u5141\u8BB8 \xB7 \u7B49\u5F85\u7CFB\u7EDF\u6253\u5F00\u955C\u5934")}}).catch(()=>{}))};this.hint=setTimeout(h,4500);let l;try{l=await o(e?!0:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}})}catch(d){if(i!==this.id)return;if(!e&&["OverconstrainedError","ConstraintNotSatisfiedError","NotFoundError","TypeError","NotReadableError","AbortError"].includes(d.name))n("\u524D\u7F6E\u955C\u5934\u6CA1\u6709\u5C31\u7EEA \xB7 \u6B63\u5728\u5C1D\u8BD5\u9ED8\u8BA4\u955C\u5934"),l=await o(!0);else throw d}if(!l)return;if(i===this.id&&clearTimeout(this.hint),i!==this.id){l.getTracks().forEach(d=>d.stop());return}this.stream=l,this.onPrompt&&this.onPrompt("stream"),n("\u5DF2\u62FF\u5230\u6444\u50CF\u5934\uFF0C\u6B63\u5728\u6253\u5F00\u753B\u9762\u2026");try{this.video.srcObject=l}catch(d){}if(this.video.srcObject!==l)try{this.video.src=URL.createObjectURL(l)}catch(d){}if(document.hidden&&this.suspend(!0),l.getVideoTracks()[0].onended=()=>r("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"),this.playVideo(),await new Promise((d,p)=>{this.cancelWait=d;let f=0,g=()=>{if(i!==this.id)return d();if(!document.hidden){if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return d();if(f+=150,f===3e3&&this.onPrompt&&this.onPrompt("play"),f>=15e3)return p(new Error("\u955C\u5934\u5DF2\u6388\u6743\uFF0C\u4F46\u6CA1\u6709\u9001\u6765\u753B\u9762\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u76F8\u673A\u7684\u5E94\u7528\uFF0C\u518D\u8BD5\u9ED8\u8BA4\u955C\u5934\u3002"))}this.playCheck=setTimeout(g,150)};g()}),i!==this.id)return;if(this.cancelWait=null,this.opening=!1,t||typeof createImageBitmap!="function")return this.useSimple()?void 0:r("\u6444\u50CF\u5934\u753B\u9762\u672A\u5C31\u7EEA\uFF0C\u514D\u6821\u51C6\u6A21\u5F0F\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002");n("\u6B63\u5728\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026"),this.timeout=setTimeout(()=>r("\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u8D85\u65F6\uFF08worker \u672A\u5C31\u7EEA\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),15e3);let c=globalThis.rallyVision?globalThis.rallyVision():void 0,u=this.worker=new Worker(c&&c.worker||"src/pose-worker.js");u.onerror=d=>r("\u52A8\u4F5C\u8BC6\u522B\u542F\u52A8\u5931\u8D25"+(d&&d.message?"\uFF08"+d.message+"\uFF09":"")+"\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),u.onmessage=({data:d})=>{if(i!==this.id)return;if(d.error){console.error(d.error),r("\u59FF\u6001\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF08"+String(d.error).slice(0,120)+"\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002");return}if(d.ready){clearTimeout(this.timeout),this.active=!0,this.latency=0,this.fps=0,this.frameAt=performance.now(),this.previousFrame=-1,this.capture(i);return}if(this.busy=!1,document.hidden)return;let p=performance.now();this.latency=this.latency*.8+(p-d.stamp)*.2,this.fps=.85*this.fps+.15*(1e3/Math.max(p-this.frameAt,16)),this.frameAt=p;let f=this.video.videoWidth/this.video.videoHeight,g=Dc(d.lm,this.hand,f),m=Dc(d.lm,-this.hand,f),v=this.reader.read(g,d.stamp,this.compact);this.onFrame({lm:d.lm,a:g,other:m,swing:v,stamp:d.stamp,now:p})},u.postMessage({init:!0,assets:c})}catch(o){let h={NotAllowedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",PermissionDeniedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",DevicesNotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotReadableError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",TrackStartError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotSupportedError:"\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"}[o.name];r(h||"\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\uFF1A"+(o.step?o.step+"\u8D85\u65F6":o.message||"\u672A\u77E5\u9519\u8BEF")+"\uFF08"+(o.name||"Error")+"\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002")}}async capture(t){if(t!==this.id)return;this.loop=setTimeout(()=>this.capture(t),16);let e=this.video;if(document.hidden||this.busy||e.readyState<2||this.previousFrame===e.currentTime)return;this.previousFrame=e.currentTime,this.busy=!0;let i=performance.now();try{if(this.simple){let{w:r,h:a}=this.flow;this.surface.drawImage(e,0,0,r,a);let o=this.surface.getImageData(0,0,r,a).data;this.readFailures=0;let h=this.stream.getVideoTracks()[0],l=0,c=!this.lastPixels;for(let f=0;f<o.length;f+=4)o[f]+o[f+1]+o[f+2]>54&&l++,!c&&(o[f]!==this.lastPixels[f]||o[f+1]!==this.lastPixels[f+1]||o[f+2]!==this.lastPixels[f+2])&&(c=!0);c&&(this.changedAt=i),this.lastPixels=o;let u=l<r*a*.01,d=i-this.changedAt>6e3;if(h.muted||!h.enabled||u||d){this.busy=!1,this.blocked=!0,this.blockedAt==null&&(this.blockedAt=i),i-this.blockedAt>1100&&this.onError((d?"\u6444\u50CF\u5934\u753B\u9762\u5DF2\u51BB\u7ED3\u3002":"\u6444\u50CF\u5934\u5173\u95ED\u6216\u753B\u9762\u8FC7\u6697\u3002")+"\u8BF7\u6253\u5F00\u6444\u50CF\u5934\u5F00\u5173\u3001\u79FB\u5F00\u906E\u6321\uFF0C\u518D\u91CD\u8BD5\u8FDE\u63A5\u3002");return}this.blocked&&(this.flow=new Jr(r,a)),this.blocked=!1,this.blockedAt=null;let p=this.flow.read(o,i,this.compact);clearTimeout(this.frameWatch),this.busy=!1,this.onFrame({simple:!0,swing:p,activity:this.flow.activity,now:i});return}let n=await createImageBitmap(e);if(t!==this.id){n.close();return}if(document.hidden){n.close(),this.busy=!1;return}this.worker.postMessage({frame:n,stamp:i},[n])}catch(n){t===this.id&&(this.busy=!1,this.simple&&++this.readFailures>=5&&this.onError("\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\u753B\u9762\uFF0C\u8BF7\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173\u540E\u91CD\u8BD5\u3002"))}}};var ul=class{constructor(){this.enabled=!0,this.court=0}unlock(){if(!(!this.enabled||!window.AudioContext)){if(!this.ctx){let t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.master=t.createGain();e.gain.value=.58;let i=t.createDynamicsCompressor();e.connect(i),i.connect(t.destination);let r=(this.noise=t.createBuffer(1,t.sampleRate*1.5,t.sampleRate)).getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}mute(t){this.enabled=!t,this.master&&this.master.gain.setTargetAtTime(t?0:.58,this.ctx.currentTime,.022)}tick(t,e,i,n,r=0,a=0,o=!1,h=.003){if(!this.ctx||!this.enabled)return;let l=this.ctx,c=l.currentTime+r,u=l.createStereoPanner(),d=l.createGain();u.pan.value=Math.max(-.8,Math.min(.8,a*.14)),d.connect(u),u.connect(this.master),d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(n,c+h),d.gain.exponentialRampToValueAtTime(1e-4,c+i);let p=o?l.createBufferSource():l.createOscillator(),f=p.frequency;if(o){p.buffer=this.noise;let g=l.createBiquadFilter();g.type="bandpass",g.Q.value=.75,p.connect(g),g.connect(d),f=g.frequency}else p.connect(d);f.setValueAtTime(t,c),f.exponentialRampToValueAtTime(e,c+i),p.start(c),p.stop(c+i+.01)}play(t,e={}){if(!(!this.enabled||!this.ctx)){if(t==="swing"&&this.tick(680,2300,.105,.13,0,e.side,!0),t==="net"&&(this.tick(950,157,.19,.43,0,0,!0),this.tick(126,64,.14,.14)),t==="feed"&&this.tick(217,92,.081,.18),t==="slide"&&this.tick(1850,290,.22,.12,0,e.x,!0),t==="launch"&&this.tick(450,1700,.159,.095,0,e.side,!0),t==="land"&&(this.tick(135,63,.103,.22,0,e.x),this.tick(1680,275,.22,.13,0,e.x,!0)),t==="hit"&&e.rim){this.tick(3460,520,.052,.49,0,e.position.x,!0),this.tick(944,461,.065,.23,0,e.position.x);return}if(t==="hit"){if(e.stroke!=null){let r=e.position.x,a=e.q;this.tick(3600+1800*a,1050,.028,.28+.65*a,0,r,!0,65e-5),this.tick(265+112*a,119,.099,.31+.48*a,.001,r,!1,.0014),this.tick(1390,470,.065,.14+.36*a,.003,r,!0,.001),this.tick(174,83,.132,.6*a*a,.004,r),a>.68&&(this.tick(1970,290,.082,.42*a,.004,r,!0,.001),this.tick(3530,650,.12,.085*a,.063,-r,!0,.002)),e.sweet&&(this.tick(875,574,.068,.19+.11*a,.001,r,!1,.001),this.tick(5980,2420,.018,.39,.002,r,!0,6e-4));return}let i=e.position.x,n=(e.side===1?1:.6)*(.24+.88*e.q);if(this.tick(195+e.q*212,81,.143,.7*n,0,i),this.tick(1220+1050*e.q,343,.085,.73*n,0,i,!0),this.tick(658,310,.076,.18*n,.005,i),e.side===1&&(this.tick(246+58*e.q,138,.098,.39*n,0,i),this.tick(2900,740,.027,.53*n,0,i,!0)),e.sweet&&(this.tick(4620,1670,.034,.42*n,0,i,!0),this.tick(786,568,.122,.22*n,.004,i),this.tick(148,73,.138,.32*n,.011,i)),e.side===1&&e.q>.5){let r=(e.q-.5)*2;this.tick(172,68,.16,.64*r,0,i),this.tick(3380,950,.042,.54*r,.002,i,!0),this.tick(920,146,.115,.44*r,.008,i,!0),this.tick(109,58,.19,.37*r,.014,i)}this.court!==1&&this.tick(1050,120,.32,.113*n,this.court===0?.127:.071,-i,!0)}t==="bounce"&&(this.tick(412,117,.131,.29,0,e.x),this.tick(1290,510,.06,.23,0,e.x,!0)),t==="early"&&this.tick(564,2730,.155,.12,0,0,!0),t==="armed"&&this.tick(430,1850,.105,.11,0,0,!0),t==="toss"&&this.tick(218,652,.16,.09),t==="click"&&this.tick(920,530,.078,.16),t==="swap"&&(this.tick(469,2300,.23,.16,0,0,!0),this.tick(681,421,.123,.18,.04)),(t==="fault"||t==="point"&&e.winner===-1)&&this.tick(191,71,.36,.25),t==="point"&&e.winner===1&&(this.tick(540,1610,.41,.21),this.tick(1700,530,.96,.22,0,0,!0),this.court===1&&this.tick(197,414,1.28,.17,.096),this.court===2&&this.tick(1898,1878,.9,.095,.13))}}};async function wp(s,t){let e=document.createElement("canvas");e.width=1600,e.height=1e3;let i=e.getContext("2d"),n=(v,_,x,y,b="white",S="800",P=!1)=>{i.fillStyle=b,i.font=(P?"italic ":"")+S+" "+y+'px "Segoe UI","Microsoft YaHei",sans-serif',i.fillText(v,_,x)},r=[...s].sort((v,_)=>_.stats.best-v.stats.best)[0],a=r.court,o=qe[a],h=document.querySelectorAll("#covers img")[a];h.decode&&await h.decode().catch(()=>{}),i.fillStyle="#091833",i.fillRect(0,0,1600,1e3),h.naturalWidth&&i.drawImage(h,0,0,1600,900);let l=i.createLinearGradient(0,0,1100,0);l.addColorStop(0,"rgba(4,19,45,.93)"),l.addColorStop(1,"rgba(3,21,57,0)"),i.fillStyle=l,i.fillRect(0,0,1600,900),l=i.createLinearGradient(0,420,0,850),l.addColorStop(0,"rgba(6,21,50,0)"),l.addColorStop(1,"#091833"),i.fillStyle=l,i.fillRect(0,420,1600,480);let c="#dcff40",u="#c5dbef";n("RALLY TRIP    /    \u6325\u62CD\u53BB\u65C5\u884C",80,96,34,c,"900",!0),n(t==="warp"?"\u4E00\u7403\u7A7F\u8D8A":t==="tour"?"\u73AF\u7403\u8D5B\u7EAA\u5FF5":o.name,72,275,106,"white","900",!0),n(t==="tour"?s.map(v=>qe[v.court].name).join("   /   "):o.en+"    \xB7    "+o.tag,80,349,32);let d=v=>s.reduce((_,x)=>_+x.stats[v],0),p=Math.round(d("hits")*100/Math.max(1,d("tries"))),f=t==="warp"?r.stats.points+"":t==="practice"?r.stats.legalReturns+" / 10":t==="tour"?s.filter(v=>v.won).length+" / "+s.length:r.scores.join(" : ");n(f,75,590,142,c,"900",!0),n(t==="warp"?"\u603B\u5206 \xB7 "+r.stats.streak+" \u8FDE\u51FB \xB7 \u7A7F\u8D8A "+r.stats.portals+" \u6B21":t==="practice"?"\u56DE\u5230\u754C\u5185":t==="tour"?"\u83B7\u80DC\u7AD9\u6570":"\u6700\u7EC8\u6BD4\u5206",84,655,34),(t==="quick"||t==="tour")&&s.filter(v=>v.won).reverse().forEach((v,_)=>{i.save(),i.translate(1440-_*151,609+_%2*21),i.rotate(.24-_*.21),i.shadowBlur=20,i.shadowColor="rgba(0,0,0,.6)",i.shadowOffsetY=10,i.drawImage(Nl(v.court),-94,-94,188,188),i.restore()});let g=[t==="practice"?["\u76EE\u6807\u547D\u4E2D",r.stats.targets+" / 6"]:["\u6700\u957F\u76F8\u6301",r.stats.best+" \u62CD"],[t==="practice"?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387",p+"%"],["\u5B8C\u7F8E\u51FB\u7403",d("perfect")+" \u6B21"],["\u6700\u5FEB\u51FA\u7403",Math.max(...s.map(v=>v.stats.fast))+" km/h"]];i.fillStyle="rgba(255,255,255,.33)",i.fillRect(80,740,1440,2),g.forEach(([v,_],x)=>{n(v,84+x*376,816,30,u),n(_,78+x*376,891,58)}),n("TENNIS   /   TRAVEL LOG                                         "+new Date().toLocaleDateString("zh-CN"),80,959,23,u);let m=document.createElement("a");m.download="\u6325\u62CD\u53BB\u65C5\u884C-"+o.name+".png",m.href=e.toDataURL("image/png"),m.click()}function Rg(s){let{clock:t,t:e,phase:i,rally:n,winner:r,hitter:a,missed:o}=s;return{clock:t,t:e,phase:i,rally:n,winner:r,hitter:a,missed:o,server:s.server,portals:s.stats.portals,ball:s.ball?Qt({},s.ball):null,count:s.count,p:Ie(Qt({},s.p),{live:null,dive:s.p.dive?Qt({},s.p.dive):null}),cpu:Qt({},s.cpu),opt:{enhanced:s.opt.enhanced,hand:s.opt.hand},left:99,target:null,incoming:!1}}var dl=class{constructor(){this.reset()}reset(){this.best=null,this.rating=-1,this.pending=[],this.nextTick=0,this.speed=.65,this.paused=!1,this.position=0,this.frames=null}sample(t,e=!1){if(!(!e&&t.clock<this.nextTick))for(this.nextTick=t.clock+1/70,this.pending.push(Rg(t));this.pending[0].clock<t.clock-8.8;)this.pending.shift()}event(t,e){if(t==="setup"||t==="fault"){this.pending=[],this.nextTick=0;return}if((t==="hit"||t==="bounce")&&this.sample(e,!0),t==="point"&&e.rally>0&&this.pending.length>1){this.sample(e,!0);let i=e.rally+(e.winner===1?8:0)+(e.reason==="\u5236\u80DC\u5206"?3:0);i>=this.rating&&(this.rating=i,this.best=this.pending.slice())}}play(){var t;return(t=this.best)!==null&&t!==void 0&&t.length?(this.frames=this.best,this.start=this.frames[0].clock,this.duration=this.frames[this.frames.length-1].clock-this.start+.75,this.position=0,this.paused=!1,this.speed=.65,!0):!1}seek(t){this.position=this.duration*ht(t,0,1)}advance(t){this.paused||(this.position+=t*this.speed),this.position>=this.duration&&(this.position=this.duration,this.paused=!0);let e=this.start+this.position,i=0,n=this.frames.length-1;for(;i<n;){let c=i+n+1>>1;this.frames[c].clock<=e?i=c:n=c-1}let r=this.frames[i],a=this.frames[i+1];if(!a)return Ie(Qt({},r),{t:e-r.clock,clock:e});if(r.phase!==a.phase||r.hitter!==a.hitter)return r;let o=ht((e-r.clock)/Math.max(1e-4,a.clock-r.clock),0,1),h=(c,u)=>c+(u-c)*o,l=(c,u)=>{if(!c||!u)return null;let d=Qt({},c);for(let p of["x","y","z","dx","dz","wind","step","hitAge","drive"])Number.isFinite(u[p])&&Number.isFinite(c[p])&&(d[p]=h(c[p],u[p]));return d};return Ie(Qt({},r),{clock:e,t:h(r.t,a.t),p:l(r.p,a.p),cpu:l(r.cpu,a.cpu),ball:l(r.ball,a.ball)})}};var Pg={book:"M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",gear:"M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",full:"M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5",moon:"M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z",go:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",check:"M5 12l5 5L20 7",play:"M6 4v16l14-8Z",pause:"M6 5h3v14H6zM15 5h3v14h-3z",close:"M6 6l12 12m0-12L6 18",camera:"M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3",key:"M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8",rotate:"M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z",download:"M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5",retry:"M4 10a8 8 0 1 1 1 7M4 4v6h6",home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"},Kr=s=>'<svg viewBox="0 0 24 24" fill="'+(["pause","play"].includes(s)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(s==="check"?3:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Pg[s]+'"/></svg>',es=s=>"<i>"+Kr(s)+"</i>",Q=s=>document.getElementById(s),ie=(s,t,e="secondary",i="")=>'<button class="'+e+'" data-act="'+s+'">'+(i?es(i):"")+t+"</button>";function Zt(s,t){let e=Q(s);e.textContent!==String(t)&&(e.textContent=t)}function hi(s,t){let e=Q(s);e.dataset.html!==t&&(e.innerHTML=t,e.dataset.html=t)}function Fc(s,t){try{var e;return(e=JSON.parse(localStorage.getItem("rt."+s)))!==null&&e!==void 0?e:t}catch(i){return t}}function Oc(s,t){try{localStorage.setItem("rt."+s,JSON.stringify(t))}catch(e){}}var Ep;function Ye(s){Q("toast").hidden=!1,Zt("toast",s),clearTimeout(Ep),Ep=setTimeout(()=>Q("toast").hidden=!0,2600)}function pl(s,t,e="calview",i={}){let n=Q(e);if(!n)return;let r=n.clientWidth,a=n.clientHeight;(n.width!==r*2||n.height!==a*2)&&(n.width=r*2,n.height=a*2);let o=n.getContext("2d"),h=n.width,l=n.height;o.clearRect(0,0,h,l),o.strokeStyle="#ffffff24",o.lineWidth=2;for(let g=-6;e==="calview"&&g<=6;g++)o.beginPath(),o.moveTo(h/2+l*g*.18,0),o.lineTo(h/2+l*g*.18,l),o.stroke(),o.beginPath(),o.moveTo(0,l/2+g*.18*l),o.lineTo(h,l/2+g*.18*l),o.stroke();let c=[[.5,.24],[.4,.44],[.6,.44],[.27,.53],[.72,.53],[.25,.28],[.76,.28],[.425,.89],[.575,.89]],u=[0,11,12,13,14,15,16,23,24].map((g,m)=>{var v;let _=s==null?void 0:s[g];if(!_&&s)return null;let x=_?1-_.x:c[m][0],y=_?_.y:c[m][1];return[h/2+(x-.5)*Math.min(h,l*1.45),l*y,(v=_==null?void 0:_.visibility)!==null&&v!==void 0?v:1]}),d=i.step,p=i.now||performance.now();if(e==="calview"&&(d===1||d===2)){let g=d===1?-1:1;o.save(),o.translate(h/2,l*.5),o.scale(g,1);let m=-h*.3,v=h*.315;if(o.strokeStyle="#dfff6277",o.lineWidth=l*.014,o.lineCap="round",o.setLineDash([l*.026,l*.033]),o.beginPath(),o.moveTo(m,0),o.quadraticCurveTo(0,-l*.23,v,0),o.stroke(),o.setLineDash([]),o.strokeStyle="#e2ff54",o.lineWidth=l*.019,o.beginPath(),o.moveTo(v-l*.059,-l*.071),o.lineTo(v,0),o.lineTo(v-l*.092,l*.037),o.stroke(),!i.still){let _=Math.min(1,p%1570/1170);o.fillStyle="#deff40",o.shadowBlur=13,o.shadowColor="#e5ff65",o.beginPath(),o.arc((1-_)*m+_*v,-.46*l*_*(1-_),.025*l,0,2*Math.PI),o.fill()}o.restore()}let f=u[t===1?6:5];if(s&&f&&f[2]>=.44){let[g,m]=f;if(!i.still){let v=n.trail=(n.trail||[]).filter(_=>p-_.t<240);v.push({x:g,y:m,t:p}),o.save(),o.strokeStyle="#deff54",o.lineCap="round";for(let _=1;_<v.length;_++){let x=v[_-1],y=v[_],b=1-(p-x.t)/240;o.globalAlpha=b*.82,o.lineWidth=l*(.015+.05*b),o.beginPath(),o.moveTo(x.x,x.y),o.lineTo(y.x,y.y),o.stroke()}o.restore()}d===0&&i.hold>0&&(o.lineWidth=l*.017,o.strokeStyle="#e6ff39",o.beginPath(),o.arc(g,m,l*.076,-Math.PI/2,2*Math.PI*i.hold-Math.PI/2),o.stroke())}else n.trail=[];o.lineWidth=.026*l,o.lineCap="round";for(let[g,m]of[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])!u[g]||!u[m]||(o.strokeStyle=s?Math.min(u[g][2],u[m][2])<.44?"#ff955ca8":"#d7f9ff":"#aaccef77",o.beginPath(),o.moveTo(...u[g].slice(0,2)),o.lineTo(...u[m].slice(0,2)),o.stroke());for(let g=0;g<u.length;g++){if(!u[g])continue;let[m,v,_]=u[g];o.fillStyle=s?_<.44?"#ff9267":g===(t===1?6:5)?"#dcff40":"#52dfed":"#bdd4faba",o.beginPath(),o.arc(m,v,l*(g===0?.076:g===5||g===6?.047:.025),0,Math.PI*2),o.fill()}}var Tt=Qt({hand:1,hard:!1,guide:!0,slow:!1,compact:!1,lite:!1,still:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0},Fc("options",{}));function Ig(){try{let s=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"});if(!s)return!0;let t=s.getExtension("WEBGL_debug_renderer_info"),e=t&&/SwiftShader|llvmpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),i=s.getExtension("WEBGL_lose_context");return i&&i.loseContext(),!!e}catch(s){return!0}}var ki=!1,Ap=!1;function Hc(){return Ap||(Ap=!0,ki=Ig()),ki}var fl=Fc("passport",{}),Re=fl&&typeof fl=="object"&&!Array.isArray(fl)?fl:{};for(let s of["0","1","2"]){if(!(s in Re))continue;let t=Re[s];if(!t||typeof t!="object"||Array.isArray(t)){delete Re[s];continue}for(let e of["plays","wins","best"])Number.isFinite(t[e])||(t[e]=0)}Number.isFinite(Re.warpBest)||(Re.warpBest=0);Tt.hand=Tt.hand===-1?-1:1;var on=new ul,yl={quick:"\u5FEB\u901F\u8D5B",practice:"\u7EC3\u4E60\u573A",tour:"\u73AF\u7403\u8D5B",warp:"\u4E00\u7403\u7A7F\u8D8A"},ae=0,ye="quick",Rt="",Ut="home",Gt="",K,St,wi=[],ia=0,ns=0,Vs=0,ii=0,ci=0,is=!1,ss=!1,zc="",ln=!1,ke=0,Ze=0,rn=null,Gi=!1,kc=new ll,$r=0,ml=0,Fe=null,Ip=new pa,ut=new cl(Q("camera"),Og,jc);window.__rallyAssetError=s=>Ye(s);window.__rallyGraphicsBlank=()=>{if(ki||Ut!=="play")return;ki=!0;let s=St?St.index:ae;bl(),xl(s),Ye("3D\u753B\u9762\u672A\u6E32\u67D3\uFF0C\u5DF2\u5207\u6362\u7B80\u6613\u6A21\u5F0F")};ut.onStatus=s=>{let t=Q("calinfo");t&&(t.textContent=s)};ut.onPrompt=s=>{let t=Q("cameraHelp");t&&(t.hidden=s==="stream",t.hidden||(t.innerHTML=s==="play"?Oe(ie("playVideo","\u70B9\u51FB\u5F00\u542F\u6444\u50CF\u5934\u753B\u9762","primary","camera")):"<p>\u6CA1\u6709\u5F39\u7A97\uFF1F\u8BF7\u68C0\u67E5\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\u3001\u7CFB\u7EDF\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u5730\u5740\u680F\u91CC\u672C\u7AD9\u7684\u6444\u50CF\u5934\u6743\u9650\u3002\u8FD4\u56DE\u540E\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002</p>"+Oe(ie("basicCamera","\u8BD5\u7528\u9ED8\u8BA4\u955C\u5934","primary","camera"))))};var na=()=>matchMedia("(pointer:coarse)").matches?"touch":"keys",sa=()=>na()==="touch"?"\u6539\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6539\u7528\u6309\u952E",se=new dl,Qr=!1,sn=0,vl=[],Cp=0;ut.hand=Tt.hand;ut.compact=Tt.compact;on.mute(!Tt.sound);var js=()=>qe[ae].name,Lg=()=>ye==="warp"?"12 \u7403\u6311\u6218 \xB7 \u6BCF\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A\u4E00\u6B21\uFF0C\u5B8C\u7F8E\u51FB\u7403\u989D\u5916\u52A0 80 \u5206":ye==="quick"?"\u5148\u5F97 5 \u5206\u83B7\u80DC \xB7 \u9010\u5206\u8F6E\u6362\u53D1\u7403":ye==="tour"?"\u73AF\u6E38\u4E09\u5EA7\u7403\u573A \xB7 \u6BCF\u7AD9\u5148\u5F97 2 \u5206\u83B7\u80DC":"\u5341\u7403\u7EC3\u4E60 \xB7 \u5148\u63A5\u56DB\u7403\uFF0C\u518D\u7784\u51C6\u516D\u6B21",Dg=()=>Rt==="motion"?"\u4F53\u611F":Rt==="touch"?"\u89E6\u63A7":"\u6309\u952E",Oe=(...s)=>'<div class="footer">'+s.join("")+"</div>",di=(s,t)=>'<div class="kicker">'+s+'</div><h2 id="panelTitle">'+t+"</h2>",Ug='<button class="close" data-act="back" aria-label="\u5173\u95ED">'+es("close")+"</button>",Hs=(s,t,e,i,n=!1)=>'<button class="option '+(n?"best":"")+'" data-act="'+s+'">'+es(t)+"<div><strong>"+e+"</strong><small>"+i+"</small></div>"+es("right")+"</button>",ta=s=>Array.from(document.querySelectorAll(s));ta("[data-icon]").forEach(s=>s.innerHTML=Kr(s.dataset.icon));Q("venues").innerHTML=qe.map((s,t)=>'<button data-court="'+t+'" class="venue"><img alt="" src="'+ts("sky"+t+".png")+'">'+es("check")+"<b>"+s.name+"</b></button>").join("");function an(s,t=!0){ae=(s+3)%3;let e=qe[ae];on.court=ae,t&&on.play("swap"),ta("#covers img").forEach((i,n)=>i.classList.toggle("selected",n===ae)),ta(".venue").forEach((i,n)=>{i.classList.toggle("selected",n===ae),i.setAttribute("aria-pressed",n===ae)}),Zt("courtNo","0"+(ae+1)),Zt("courtEn",e.en),Zt("courtName",e.name),Zt("place",e.tag),Zt("time",e.time+"  "+e.zone),Q("sun").innerHTML=Kr(ae===1?"moon":"sun"),Q("heroText").classList.remove("arrive"),Q("heroText").offsetWidth,Q("heroText").classList.add("arrive")}function Wc(s){ye=s,ta("[data-mode]").forEach(t=>{t.classList.toggle("selected",t.dataset.mode===s),t.setAttribute("aria-pressed",t.dataset.mode===s)}),Q("start").querySelector("strong").textContent=s==="warp"?"\u5F00\u542F\u7A7F\u8D8A":s==="tour"?"\u51FA\u53D1\u73AF\u6E38":s==="practice"?"\u5F00\u59CB\u7EC3\u4E60":"\u5F00\u59CB\u6BD4\u8D5B"}function ea(){Oc("options",Tt),ut.hand=Tt.hand,ut.compact=Tt.compact,on.mute(!Tt.sound),document.querySelector('[data-icon="sound"]').innerHTML=Kr(Tt.sound?"sound":"mute"),Q("game").classList.toggle("still",Tt.still)}an(0,!1);Wc("quick");ea();window.__rallyReady&&window.__rallyReady();function pi(s,t,e=!1,i=!0){var n;Ys(),Q("mirror")&&(Q("mirror").srcObject=null);let r=Q("dialog");Gt=s,Q("veil").hidden=!1,Q("home").inert=!0,Q("stage").inert=!0,r.innerHTML=(i?Ug:"")+t,r.classList.toggle("wide",e),r.setAttribute("aria-labelledby","panelTitle"),r.scrollTop=0,(n=r.querySelector(".primary,.option"))===null||n===void 0||n.focus({preventScroll:!0})}function qs(){Ys(),Q("mirror")&&(Q("mirror").srcObject=null),Gt="",Q("veil").hidden=!0,Q("dialog").innerHTML="",Q("home").inert=!1,Q("stage").inert=!1,Q("cursor").hidden=!0}function _l(){Hc();let s=matchMedia("(pointer:coarse)").matches;pi("input",di(yl[ye]+"   /   "+qe[ae].en,"\u9009\u62E9\u64CD\u4F5C\u65B9\u5F0F")+"<p>"+js()+"\u3000\xB7\u3000"+Lg()+"</p>"+Hs("simple","camera","\u514D\u6821\u51C6\u5F00\u6253","\u6444\u50CF\u5934\u611F\u5E94\u52A8\u4F5C \xB7 \u7EFF\u5708\u4EAE\u65F6\u6325\u624B\uFF0C\u4E0D\u7528\u4E3E\u624B\u6216\u8BD5\u6325",!0)+Hs("motion","camera","\u7CBE\u51C6\u4F53\u611F","\u8BC6\u522B\u4EBA\u4F53\u9AA8\u67B6 \xB7 \u652F\u6301\u5DE6\u53F3\u624B\u548C\u9694\u7A7A\u64CD\u4F5C",!1)+Hs("direct","key",s?"\u89E6\u5C4F\u6E38\u73A9":"\u952E\u76D8 / \u9F20\u6807",s?"\u8F7B\u89E6\u629B\u7403\uFF0C\u70B9\u51FB\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u9009\u62E9\u51FB\u7403\u65B9\u5411":"\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u51FB\u5411\u5DE6\u3001\u4E2D\u3001\u53F3")+'<div class="line"><span>\u60EF\u7528\u624B</span>'+Rp("hand","\u5DE6\u624B","\u53F3\u624B")+"</div>"+(ye==="warp"?'<div class="line">\u4E2A\u4EBA\u6700\u9AD8\u5206 <strong>'+Number(Re.warpBest||0)+"</strong></div>":ye==="practice"?"":'<div class="line"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+Rp("hard","\u8F7B\u677E","\u7ADE\u6280")+"</div>")+'<button class="link" data-act="help">\u67E5\u770B\u73A9\u6CD5 '+es("right")+"</button>")}function Rp(s,t,e){let i=s==="hand"?Tt.hand===1:Tt[s];return'<div class="pick"><button data-opt="'+s+'" data-value="0" class="'+(i?"":"selected")+'">'+t+'</button><button data-opt="'+s+'" data-value="1" class="'+(i?"selected":"")+'">'+e+"</button></div>"}function Lp(){Hc();let s=(t,e,i)=>'<div class="line"><div>'+e+"<small>"+i+'</small></div><button class="toggle '+(Tt[t]?"on":"")+'" aria-label="'+e+'" aria-pressed="'+Tt[t]+'" data-opt="'+t+'"></button></div>';pi("settings",di("SETTINGS","\u504F\u597D\u8BBE\u7F6E")+s("sound","\u6E38\u620F\u97F3\u6548","\u51FB\u7403\u3001\u843D\u5730\u4E0E\u5F97\u5206\u53CD\u9988")+s("guide","\u8F85\u52A9\u63D0\u793A","\u663E\u793A\u843D\u70B9\u3001\u65F6\u673A\u5708\u548C\u8282\u594F\u6761")+s("slow","\u6162\u901F\u6765\u7403","\u964D\u4F4E\u98DE\u884C\u901F\u5EA6\uFF0C\u7559\u51FA\u66F4\u591A\u53CD\u5E94\u65F6\u95F4")+s("compact","\u5C0F\u5E45\u6325\u62CD","\u63D0\u9AD8\u77ED\u8DDD\u79BB\u6325\u62CD\u7684\u7075\u654F\u5EA6")+s("still","\u51CF\u5C11\u52A8\u6001\u6548\u679C","\u5173\u95ED\u955C\u5934\u63A8\u8FDB\u3001\u73AF\u5883\u7C92\u5B50\u548C\u51FB\u7403\u95EA\u5149")+(Ut==="home"&&!ki?s("lite","\u6D41\u7545\u4F18\u5148","\u4F7F\u7528\u9884\u6E32\u67D3\u52A8\u4F5C\uFF0C\u7ED9\u4F53\u611F\u8BC6\u522B\u7559\u51FA\u66F4\u591A\u6027\u80FD"):"")+Oe(ie("back","\u5B8C\u6210","primary","check")))}function Ng(){zc=Gt,pi("help",di("HOW TO PLAY","\u7B2C\u4E00\u62CD\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB")+'<div class="guide"><i>1</i><div><b>\u539F\u5730\u7AD9\u597D\uFF0C\u89D2\u8272\u81EA\u52A8\u8FFD\u7403</b><p>\u6B63\u5BF9\u955C\u5934\uFF0C\u7559\u8DB3\u6325\u81C2\u7A7A\u95F4\u3002\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u76F4\u63A5\u611F\u5E94\u753B\u9762\u91CC\u7684\u8FD0\u52A8\uFF0C\u8BF7\u56FA\u5B9A\u955C\u5934\u3001\u907F\u5F00\u8D70\u52A8\u7684\u4EBA\u3002\u300C\u7CBE\u51C6\u4F53\u611F\u300D\u4E3E\u60EF\u7528\u624B\uFF0C\u5411\u5DE6\u3001\u5411\u53F3\u5404\u8BD5\u6325\u4E00\u6B21\u3002</p></div><i>2</i><div><b>\u770B\u7403\u4E0A\u7684\u5706\u5708\uFF0C\u53D8\u7EFF\u65F6\u6325\u62CD</b><p>\u4F53\u611F\u6A21\u5F0F\u81EA\u52A8\u629B\u7403\u3002\u7528\u60EF\u7528\u624B\u4ECE\u4E00\u4FA7\u5411\u53E6\u4E00\u4FA7\u6325\u8FC7\u8EAB\u524D\uFF0C\u53F3\u624B\u6301\u62CD\u65F6\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u662F\u6B63\u624B\uFF0C\u4ECE\u5DE6\u5F80\u53F3\u662F\u53CD\u624B\u3002\u5DE6\u624B\u6301\u62CD\u65F6\u76F8\u53CD\u3002\u53D1\u7403\u7B49\u629B\u7403\u540E\u518D\u6325\u3002\u5FEB\u6325\u6253\u6DF1\uFF0C\u8F7B\u6321\u653E\u77ED\u3002\u659C\u5411\u4E0A\u6325\u6253\u6B63\u5E38\u56DE\u7403\uFF0C\u6301\u7EED\u7AD6\u76F4\u4E0A\u6311\u6253\u9AD8\u7403\uFF0C\u6A2A\u5411\u753B\u5F27\u6253\u5BF9\u89D2\uFF0C\u89E6\u5C4F\u4E5F\u80FD\u4E0A\u5212\u3001\u753B\u5F27\u3002\u767D\u5708\u65F6\u51FB\u7403\u6700\u4F73\uFF0C\u6A59\u5708\u504F\u665A\u3002\u952E\u76D8\u6309\u4F4F Shift \u51FB\u7403\u653E\u77ED\uFF0C\u2191 \u6311\u9AD8\u3002</p></div><i>3</i><div><b>\u63A7\u5236\u7EBF\u8DEF\uFF0C\u8C03\u52A8\u5BF9\u624B</b><p>\u952E\u76D8\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u76F4\u63A5\u56DE\u7403\u3002\u9F20\u6807\u6216\u89E6\u5C4F\u53EF\u70B9\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u3002\u63D0\u524D\u592A\u591A\u4F1A\u51FA\u754C\uFF0C\u9519\u8FC7\u4E24\u6B21\u53D1\u7403\u4E22\u4E00\u5206\u3002</p></div><i>4</i><div><b>\u56DB\u79CD\u73A9\u6CD5</b><p>\u5FEB\u901F\u8D5B\u62A2 5 \u5206\u3002\u73AF\u7403\u8D5B\u6BCF\u7AD9\u62A2 2 \u5206\uFF0C\u4E09\u7AD9\u8D62\u4E24\u7AD9\u593A\u51A0\u3002\u7EC3\u4E60\u573A\u540E\u516D\u7403\u7784\u51C6\u53D1\u5149\u5706\u3002\u4E00\u7403\u7A7F\u8D8A\u5171 12 \u7403\uFF0C\u6BCF\u8FDE\u56DE 2 \u7403\u6362\u666F\u3002\u6309 Esc \u6216\u53F3\u4E0A\u89D2\u6309\u94AE\u6682\u505C\uFF0C\u7CBE\u51C6\u4F53\u611F\u8FD8\u53EF\u53CC\u624B\u4E3E\u8FC7\u80A9\u4E00\u79D2\u6682\u505C\u3002</p></div></div>'+Oe(ie("back","\u77E5\u9053\u4E86","primary","check")))}function Fg(){let s=qe.map((e,i)=>{let n=Re[i];return'<div class="stamp '+(n?n.wins?"done":"":"dim")+'"><div class="stampView"><img class="stampSky" src="'+ts("sky"+i+".png")+'" alt="">'+(n!=null&&n.wins?Fl(i):"")+"</div><b>"+e.name+"</b><small>"+(n?(n.wins?"\u5DF2\u96C6\u7AE0 \xB7 "+n.wins+" \u80DC":"\u5DF2\u5230\u8BBF")+(n.best?"<br>\u6700\u957F "+n.best+" \u62CD":""):"\u5C1A\u672A\u5230\u8BBF")+"</small></div>"}).join(""),t=qe.filter((e,i)=>{var n;return(n=Re[i])===null||n===void 0?void 0:n.wins}).length;pi("passport",di("RALLY TRIP   /   PASSPORT","\u65C5\u884C\u62A4\u7167")+"<p>\u6536\u96C6\u8FDB\u5EA6 "+t+" / 3\u3000\xB7\u3000"+(t===3?"\u4E09\u5EA7\u7403\u573A\u7684\u7EAA\u5FF5\u7AE0\u90FD\u6536\u9F50\u4E86\uFF01":"\u8D62\u4E0B\u5FEB\u901F\u8D5B\u6216\u73AF\u7403\u8D5B\u4E2D\u7684\u4E00\u7AD9\uFF0C\u6536\u96C6\u5BF9\u5E94\u5370\u7AE0\u3002")+'</p><div class="stamps">'+s+'</div><p class="logNote">\u4E00\u7403\u7A7F\u8D8A\u6700\u9AD8\u5206\u3000<b>'+Number(Re.warpBest||0)+"</b>\u3000 \xB7\u3000\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>"+Oe(ie("back","\u8FD4\u56DE"),ie("goTour","\u53C2\u52A0\u73AF\u7403\u8D5B","primary","go")),!0)}function Ml(s){let t=Q("hands"),e=s?"\u5173\u95ED\u4F53\u611F":"\u4F53\u611F\u9009\u573A";t.classList.toggle("active",s),t.querySelector("b").innerText=e,t.title=s?"\u5173\u95ED\u6444\u50CF\u5934":"\u7528\u6444\u50CF\u5934\u9694\u7A7A\u9009\u573A",t.setAttribute("aria-label",e),t.setAttribute("aria-pressed",s),Q("motionHint").hidden=!s}function zi(s=!1){Q("hud").hidden=!1,Q("replayHud").hidden=!0,se.reset(),Qr=!1,qs(),Ut="home",ln=!1,ss=!1,Q("portal").hidden=!0,Gi=!1,Q("tracker").trail=[],Q("tracker").getContext("2d").clearRect(0,0,Q("tracker").width,Q("tracker").height),s&&ut.active?(Rt="motion",ci=performance.now(),ut.reader.reset()):(ut.stop(),Rt=""),Ml(Rt==="motion"),Q("home").hidden=!1,Q("stage").hidden=!0,Q("rotate").hidden=!0,K=null,wi=[],an(ae,!1),Q("start").focus({preventScroll:!0})}function Xc(){if(Gt==="lost"){zi();return}if(Gt==="help"){zc==="input"?_l():zc==="pause"?ui():qs();return}if(Gt==="settings"&&Ut==="play"){ui();return}if(Gt==="pause"){Xs();return}if(Gt==="cal"||Gt==="cameraError"){if(ut.stop(),Gi){zi();return}ln?ui():_l();return}if(Gt==="finish"||Gt==="error"){zi();return}qs()}function jc(s){if(ut.stop(),ss=!1,ln=Ut==="play",Ut==="home"&&Rt==="motion"&&(Rt="",Ml(!1),Gi=!0),(K==null?void 0:K.phase)==="end"||Ut==="clip"){Rt=na(),Ys(),Gt==="finish"&&ra(),Ye(Rt==="touch"?"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u6309\u952E\u6E38\u73A9");return}let t=ut.requestedSimple,e=t?ie("basicCamera","\u9ED8\u8BA4\u955C\u5934\u91CD\u8BD5","primary","camera"):ie("motion","\u91CD\u65B0\u8FDE\u63A5\u6444\u50CF\u5934","secondary","camera"),i=t?ie("simple","\u91CD\u8BD5\u524D\u7F6E\u955C\u5934","secondary","retry"):ie("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera");pi("cameraError",di("CAMERA",s.includes("\u6743\u9650")?"\u9700\u8981\u76F8\u673A\u6743\u9650":"\u6444\u50CF\u5934\u672A\u8FDE\u63A5")+'<p id="deviceError"></p>'+Oe(e,i)+Oe(Gi?ie("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):ie("direct",sa(),"secondary","key"))),Zt("deviceError",s.includes("\u6743\u9650")?"\u8BF7\u6253\u5F00\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\uFF0C\u5E76\u5728\u7CFB\u7EDF\u9690\u79C1\u8BBE\u7F6E\u548C\u6D4F\u89C8\u5668\u5730\u5740\u680F\u7684\u7F51\u7AD9\u6743\u9650\u4E2D\u5141\u8BB8\u4F7F\u7528\u6444\u50CF\u5934\u3002":s)}function gl(s=!1){Gi=s,ln=Ut==="play",ke=0,Ze=0,is=!1,ci=performance.now(),vl=[],ut.reader.gain=1,pi("cal",di("MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B"),"\u7A7A\u624B\u8BD5\u6325")+'<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">\u663E\u793A\u53D6\u666F</button></div><h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p id="calhint">\u8BA9\u80A9\u8180\u548C\u624B\u8155\u5165\u955C\u3002\u770B\u4E0D\u5230\u52A8\u4F5C\u65F6\u53EF\u76F4\u63A5\u514D\u6821\u51C6\u5F00\u6253\u3002</p>'+Oe(ie("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera"))+Oe(s?ie("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):ie("direct",sa(),"secondary","key"),ie("switchHand","\u5207\u6362\u60EF\u7528\u624B","secondary","retry"))+'<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">\u4EC5\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u5F55\u5236\u3001\u4E0D\u4E0A\u4F20</p>'),pl(null,Tt.hand),ut.hand=Tt.hand,ut.start()}function Gc(s=!1){ln=Ut==="play",Gi=!1,pi("cal",di("MOTION","\u514D\u6821\u51C6\u5F00\u6253")+'<h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p>\u5141\u8BB8\u6444\u50CF\u5934\u540E\u76F4\u63A5\u5F00\u59CB\u3002\u4FDD\u6301\u955C\u5934\u7A33\u5B9A\uFF0C\u7EFF\u5708\u4EAE\u65F6\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B\u3002\u4EC5\u672C\u673A\u5904\u7406\u3002</p><div id="cameraHelp" hidden></div>'+Oe(ie("direct",sa(),"secondary","key"))),(s||!ut.useSimple())&&ut.start(!0,s)}function Og({lm:s,a:t,other:e,swing:i,now:n,stamp:r=n,simple:a,activity:o}){if(a){if(ci=n,Gt==="cal"||Gt==="lost"){Rt="motion",ln||K&&Ut==="play"?(K.opt.motion=!0,Xs(!0)):Ws();return}if(Ut!=="play"||Gt||!K||!Q("rotate").hidden)return;let f=Q("live"),g=Math.max(Math.sqrt(o),(f.level||0)*Math.exp(-(n-(f.last||0))/240));if(f.last=n,f.level=g,f.style.setProperty("--motion",Math.round(g*100)+"%"),!Q("tracker").hidden&&ut.surface){let m=Q("tracker"),v=m.getContext("2d");v.setTransform(-1,0,0,1,m.width,0),v.drawImage(ut.surface.canvas,0,0,m.width,m.height),v.setTransform(1,0,0,1,0,0)}Vc(i,ut.flow);return}if(Gt==="cal"){var h,l;let f=ke===0&&((h=e==null?void 0:e.raise)!==null&&h!==void 0?h:-2)>((l=t==null?void 0:t.raise)!==null&&l!==void 0?l:-2)?-Tt.hand:Tt.hand;if(pl(s,f,"calview",{step:ke,now:n,still:Tt.still,hold:Ze?Math.min(1,(n-Ze)/480):0}),ta(".cal-steps b").forEach((m,v)=>m.classList.toggle("done",v<ke)),Zt("latency","\u672C\u673A\u8BC6\u522B\u3000\xB7\u3000"+Math.round(ut.fps)+" \u5E27/\u79D2\u3000\xB7\u3000\u5904\u7406 "+Math.round(ut.latency)+" ms"),ke===3)return;if(!t&&!(ke===0&&(e==null?void 0:e.raise)>.18)){ke===0&&(Ze=0),Zt("calinfo",s?"\u8BF7\u8BA9\u60EF\u7528\u624B\u548C\u53CC\u80A9\u5B8C\u6574\u5165\u955C":"\u8BF7\u7AD9\u5230\u53D6\u666F\u6846\u4E2D\u592E"),Zt("calhint","\u53EF\u70B9\u300C\u663E\u793A\u53D6\u666F\u300D\u68C0\u67E5\u7AD9\u4F4D\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u3002");return}if(ke===0){var c,u;if(Zt("calinfo","\u60EF\u7528\u624B\u4E3E\u5230\u80A9\u8180\u4E0A\u65B9\uFF0C\u4FDD\u6301\u534A\u79D2"),((c=t==null?void 0:t.raise)!==null&&c!==void 0?c:-2)>.18||((u=e==null?void 0:e.raise)!==null&&u!==void 0?u:-2)>.18){if(Ze||(Ze=n),n-Ze>480){var d,p;((d=e==null?void 0:e.raise)!==null&&d!==void 0?d:-2)>((p=t==null?void 0:t.raise)!==null&&p!==void 0?p:-2)&&(Tt.hand*=-1),ea(),ke=1,ut.reader.reset(),Ze=n,Q("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B")}}else Ze=0;return}let g=ke===1?-1:1;if(Zt("calinfo",ke===1?"01 / 02\u3000\u5411\u5DE6\u6325\u62CD \u2190":"02 / 02\u3000\u5411\u53F3\u6325\u62CD \u2192"),Zt("calhint",Ze&&n-Ze>6100?"\u8BD5\u7740\u52A0\u5FEB\u624B\u8155\u79FB\u52A8\uFF0C\u6CBF\u7BAD\u5934\u6325\u8FC7\u80F8\u524D\u3002":"\u7528"+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B")+"\u6CBF\u7BAD\u5934\u6325\u8FC7\u8EAB\u524D\uFF0C\u6325\u5B8C\u7A0D\u505C\u3002"),i&&i.dir===g&&n-Ze>180&&(vl.push(i.range),ke++,Ze=n,on.play("hit",{position:{x:0},side:1,q:.83}),ke===3)){ut.reader.gain=ht(.67/Math.min(...vl),.97,1.34),Zt("calinfo","\u8BD5\u6325\u6210\u529F\uFF01"),Zt("calhint",Gi?"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u6307\u5411\u7403\u573A\u6216\u6309\u94AE\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4\u3002":"\u7EFF\u5708\u4EAE\u8D77\u5C31\u6325\u62CD\u3002\u53CC\u624B\u4E3E\u8FC7\u80A9\u5E76\u4FDD\u6301\u4E00\u79D2\u53EF\u6682\u505C\u3002");let m=ut.id;setTimeout(()=>{Gt!=="cal"||ke!==3||m!==ut.id||(Rt="motion",ci=performance.now(),Gi?zi(!0):ln?(K.opt.motion=!0,K.opt.hand=Tt.hand,Xs(!0)):Ws())},1270)}return}if(Rt==="motion"){if(t?ci=n:n-ci>260&&!Q("cursor").hidden&&Ys(),Gt){Gt==="lost"?t?(is||(is=n),n-is>840&&(is=!1,Xs(!0))):is=!1:t&&["finish","pause","settings","help","passport"].includes(Gt)&&Bc(t,n);return}if(Ut==="home"){t&&Bc(t,n);return}if(Ut==="play"&&n-Cp>40)if(pl(s,Tt.hand,"tracker",{now:n,still:Tt.still}),Cp=n,(t==null?void 0:t.raise)>.42&&(e==null?void 0:e.raise)>.42&&ii<=0){if(sn||(sn=n),n-sn>1e3){sn=0,ui();return}}else sn=0;if(Ut==="clip"&&t&&Bc(t,n),Ut==="play"&&t&&!sn){if(K.high&&!K.queued&&!K.missed&&t.width>0){let f={x:t.x/t.width,y:t.y/t.width,z:t.z/t.width,stamp:r},g=K.p.live||Qt({},f),m=(r-g.stamp)/1e3,v=Math.hypot(f.x-g.x,f.y-g.y)/m,_=m>0&&m<.2?ht(.44+v*.105,.44,.96):1;for(let x of["x","y","z"])g[x]+=_*(f[x]-g[x]);g.stamp=r,K.p.live=g,K.left<=K.inputLimit&&(i=Ip.read(f,K.sideWanted,i)||i)}Vc(i,ut.reader)}}}var Dp=0;function Vc(s,t){if(!s||!K||K.queued||!Q("rotate").hidden)return;if(ii>0||K.missed||K.left>K.inputLimit||!(K.incoming||K.phase==="toss"&&K.server===1)){t.rearm();return}let e=K.swing(s.dir,s.power,s);ut.simple&&e==="armed"&&(Dp=performance.now()+500)}function Ys(){rn==null||rn.classList.remove("aimed"),rn=null,kc.reset(performance.now()),Q("cursor").hidden=!0}function Bc(s,t){var e;if(document.hidden)return;let i=kc.move(s,t),n=i.x*innerWidth,r=i.y*innerHeight,a=Q("cursor");a.hidden=!1,a.style.left=n+"px",a.style.top=r+"px";let o=(e=document.elementFromPoint(n,r))===null||e===void 0?void 0:e.closest("button");rn!==o&&(rn==null||rn.classList.remove("aimed"),rn=o,o==null||o.classList.add("aimed"));let h=kc.dwell(o,t);a.style.setProperty("--f",h*100+"%"),h===1&&o.click()}function bl(){var s,t,e;let i=St,n=Q("gl");St=null,i==null||i.cancelTransition(),n.removeEventListener("webglcontextlost",Up),n.replaceWith(n.cloneNode()),i==null||(s=i.renderer)===null||s===void 0||s.dispose(),i!=null&&(t=i.renderer)!==null&&t!==void 0&&t.getContext().isContextLost()||i==null||(e=i.renderer)===null||e===void 0||e.forceContextLoss()}function xl(s){St&&!!St.lite!==(ki||Tt.lite)&&bl(),St||(St=new al(Q("gl"),Q("fx"),Q("sky"),ki||Tt.lite),St.lite||Q("gl").addEventListener("webglcontextlost",Up)),St.lite||St.setLabView("high"),St.cancelTransition(),Q("portal").hidden=!0,St.setCourt(s),St.resize(),ye==="warp"&&St.warm()}function Up(s){if(s.currentTarget!==Q("gl")||!St||St.lite)return;s.preventDefault();let t=St.index;ki=!0,bl(),Ut!=="home"&&(xl(t),Ut==="clip"?(se.paused=!0,St.render(se.advance(0),0,Ie(Qt({},Tt),{guide:!1}))):K&&(!Gt&&["setup","toss","flight"].includes(K.phase)&&(ii=Math.max(2,ii)),St.render(K,0,Tt)),ns=performance.now(),Ye("\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F\uFF0C\u6BD4\u8D5B\u8FDB\u5EA6\u5DF2\u4FDD\u7559"))}function Ws(s=!1){Hc(),qs(),Ut="play",ln=!1,ss=!1,Ml(!1),Gi=!1,se.reset(),sn=0,Qr=!1,Q("tracker").hidden=Rt!=="motion"||ut.simple,s||(wi=[],ia=ae),Q("home").hidden=!0,Q("stage").hidden=!1;try{try{xl(ae)}catch(t){if(ki||Tt.lite)throw t;ki=!0,bl(),xl(ae),Ye("\u5DF2\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F")}Q("warpTag").hidden=!0}catch(t){console.error(t),ut.stop(),pi("error",di("GRAPHICS","\u65E0\u6CD5\u5EFA\u7ACB 3D \u753B\u9762")+"<p>\u8BF7\u5728 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u662F\u5426\u5F00\u542F\u3002</p>"+Oe(ie("back","\u8FD4\u56DE\u9009\u573A","primary")));return}K=new fa({practice:ye==="practice",warp:ye==="warp",hard:Tt.hard&&!["practice","warp"].includes(ye),to:ye==="tour"?2:5,hand:Tt.hand,slow:Tt.slow,simple:Rt==="motion"&&ut.simple,motion:Rt==="motion"},zg),ii=Rt==="motion"?3:1.65,ns=performance.now(),ci=ns,Vs=0,Q("grade").textContent="",Q("grade").dataset.html="",hi("callout",""),Q("live").hidden=Rt!=="motion",Q("touchzones").hidden=Rt!=="touch",ut.reader.reset(),aa(),Zc(),St.render(K,0,Tt)}function ui(){Ut!=="play"||!K||K.phase==="end"||(ss=!1,pi("pause",di("PAUSED   /   "+js(),"\u6BD4\u8D5B\u6682\u505C")+"<p>"+yl[ye]+"\u3000\xB7\u3000"+Dg()+"\u3000\xB7\u3000"+(K.warp?K.stats.points+" \u5206":K.practice?"\u7B2C "+(K.index+1)+" \u7403":K.scores.join(" : "))+"</p>"+Hs("resume","play","\u7EE7\u7EED\u6BD4\u8D5B","\u5012\u6570\u7ED3\u675F\u540E\u6062\u590D\u5F53\u524D\u753B\u9762",!0)+Hs("settings","gear","\u8C03\u6574\u8F85\u52A9","\u97F3\u6548\u3001\u6162\u901F\u7403\u3001\u63D0\u793A\u548C\u7075\u654F\u5EA6")+Hs("change",Rt==="motion"?"key":"camera",Rt==="motion"?sa():"\u5207\u6362\u5230\u4F53\u611F","\u4FDD\u7559\u5DF2\u6709\u6BD4\u5206\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206")+Oe(ie("home","\u9000\u51FA\u6BD4\u8D5B","secondary","home"),ie("help","\u73A9\u6CD5\u8BF4\u660E","secondary","help")),!1,!1))}function Xs(s=!1){if(Rt==="motion"&&!ut.active){ut.requestedSimple?Gc(ut.requestedBasic):gl();return}qs(),K.opt.simple=Rt==="motion"&&ut.simple,ut.simple&&ut.flow&&ut.flow.rearm(),s&&K.replay(),K.phase!=="end"&&(ii=["point","fault"].includes(K.phase)?0:3,ss=!1,ln=!1,ci=ns=performance.now(),ut.reader.reset(),Q("live").hidden=Rt!=="motion",Q("touchzones").hidden=Rt!=="touch",Q("tracker").hidden=Rt!=="motion"||ut.simple,Qr=!1,sn=0,aa(),Zc(),St.render(K,0,Tt))}function Bg(){if(ut.simple){jc("\u6444\u50CF\u5934\u753B\u9762\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u5F53\u524D\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u8FDE\u955C\u5934\u6216\u5207\u6362\u5230\u89E6\u5C4F\u7EE7\u7EED\u3002");return}ss=!0,is=!1,pi("lost",di("TRACKING PAUSED","\u6682\u65F6\u770B\u4E0D\u5230\u6325\u62CD\u624B")+"<p>\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BA9\u80A9\u3001\u8098\u548C\u60EF\u7528\u624B\u91CD\u65B0\u5165\u955C\uFF0C\u7AD9\u7A33\u540E\u81EA\u52A8\u5012\u6570\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206\u3002</p>"+Oe(ie("simple","\u514D\u6821\u51C6\u7EE7\u7EED","primary","camera"))+Oe(ie("direct",sa(),"secondary","key"),ie("motion","\u91CD\u65B0\u6821\u51C6","primary","camera"))+ie("home","\u8FD4\u56DE\u9009\u573A","link"),!1,!1)}function Pp(){ut.stop(),Rt=na(),Ut==="play"&&K?(K.opt.motion=!1,Xs(!0)):Ws()}function zg(s,t){if(se.event(s,K),s==="setup"){St==null||St.clear(),Vs=0;return}if(Rt==="motion"&&(s==="toss"||s==="hit")&&(ut.reader.overhead=s==="toss"?K.server===1:t.side===-1&&K.p.overhead,(s==="toss"||t.side===-1)&&(Ip.reset(),ut.reader.rearm(),ut.flow&&ut.flow.rearm())),on.play(s,t),St.event(s,t,K),s==="end"){kg();return}if(s==="warp"&&(t.swap&&(an(ae+1),St.transition(ae,K,Tt)),hi("grade","<strong>+"+t.award+"</strong><small>"+(t.swap?"\u7A7F\u8D8A \xB7 "+js():"\u518D\u56DE\u4E00\u7403\u7A7F\u8D8A")+"</small>"),Vs=K.clock+1.07),s==="reach"&&(hi("grade","<strong>\u5DEE\u4E00\u6B65</strong><small>\u6765\u7403\u8D85\u51FA\u63A5\u7403\u8303\u56F4</small>"),Vs=K.clock+.7),s==="grade"||s==="early"){let e=s==="early"?"\u518D\u7B49\u4E00\u4E0B":{perfect:"\u5B8C\u7F8E\u51FB\u7403",good:"\u597D\u7403",soon:"\u6325\u65E9\u4E86",late:"\u6325\u665A\u4E86"}[t.result],i=s==="early"?"\u7B49\u7403\u9760\u8FD1\u518D\u6325":(t.dir<0?"\u5DE6\u8DEF":t.dir>0?"\u53F3\u8DEF":"\u4E2D\u8DEF")+"\u3000"+K.speed+" km/h",n=s==="early"?"":t.stroke+" \xB7 "+e,r=s==="early"?"":'<span class="pace"><i style="width:'+Math.round(t.power*100)+'%"></i></span><small>'+(Math.abs(t.offset)<25?"\u6B63\u4E2D\u751C\u533A":(t.offset>0?"\u65E9 ":"\u665A ")+Math.abs(t.offset)+" ms")+"\u3000\u529B\u5EA6 "+Math.round(t.power*100)+"%</small>";hi("grade","<strong>"+(n||e)+"</strong><small>"+i+"</small>"+r),Vs=K.clock+.89}if(s==="fault"&&hi("callout",(K.assisted&&t.reason==="\u9519\u8FC7\u629B\u7403"?"\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u6B21\u53EF\u70B9\u7403\u573A":t.reason)+"<small>"+(t.letBall?"\u672C\u6B21\u53D1\u7403\u91CD\u6765":"\u8FD8\u6709\u4E00\u6B21\u53D1\u7403\u673A\u4F1A")+"</small>"),s==="point"){let e=t.winner===1,i=K.warp?e?"\u6311\u6218\u5B8C\u6210":"\u8FDE\u51FB\u4E2D\u65AD":K.practice?t.reason:e?"\u6211\u65B9\u5F97\u5206":"\u5BF9\u624B\u5F97\u5206",n=K.warp?K.stats.points+" \u5206 \xB7 "+K.stats.tries+" / 12":K.practice?K.index+1+" / 10":t.reason+"\u3000\xB7\u3000"+K.scores.join(" : ");t.reason==="\u672A\u63A5\u5230\u7403"&&!K.duel&&(n=K.failures>=2?"\u7403\u843D\u5730\u65F6\u5F00\u59CB\u5F15\u62CD":"\u7B49\u5706\u5708\u53D8\u7EFF\u518D\u6325\u62CD"),hi("callout",(e?"<strong>"+i+"</strong>":i)+"<small>"+n+"</small>")}}function kg(){var s,t;let e=K.stats,i={court:ae,stats:Qt({},e),scores:[...K.scores],won:K.scores[0]>K.scores[1]};wi.push(i);let n=(t=Re[s=ae])!==null&&t!==void 0?t:Re[s]={wins:0,best:0,plays:0};if(n.plays++,n.best=Math.max(n.best,e.best),!K.practice&&!K.warp&&i.won&&n.wins++,K.warp){i.record=e.points>(Re.warpBest||0),Re.warpBest=Math.max(e.points,Re.warpBest||0);for(let a=0;a<=Math.min(2,e.portals);a++){var r;let o=(ia+a)%3;(r=Re[o])!==null&&r!==void 0||(Re[o]={wins:0,best:0,plays:0})}}Oc("passport",Re),ra()}function Gg(){let s={ok:"\u6210\u529F",wide:"\u504F\u79BB\u76EE\u6807",out:"\u51FA\u754C\u6216\u4E0B\u7F51",miss:"\u672A\u63A5\u5230"};return'<ol class="drills" aria-label="\u524D\u56DB\u7403\u81EA\u7531\u56DE\u7403\uFF0C\u540E\u516D\u7403\u76EE\u6807\u533A\u7ED3\u679C">'+K.drills.map((e,i)=>{let n=e.target==null?"\u81EA\u7531":["\u5DE6\u8DEF","\u4E2D\u8DEF","\u53F3\u8DEF"][1+e.target],r=e.success?"\u2713":e.outcome==="wide"?"\u504F":e.outcome==="out"?"\u51FA":"\xD7";return'<li class="'+e.outcome+'" aria-label="\u7B2C '+(i+1)+" \u7403\uFF0C"+n+"\uFF0C"+s[e.outcome]+'"><small>'+(i<4?i+1:["\u5DE6","\u4E2D","\u53F3"][1+e.target])+"</small><b>"+r+"</b></li>"}).join("")+'</ol><p class="tip">'+mu(K.drills,Rt==="motion")+"</p>"}function ra(){let s=wi[wi.length-1],t=s.stats,e=ye==="tour",i=e&&wi.length<3,n=wi.filter(g=>g.won).length,r=i?[s]:wi,a=g=>r.reduce((m,v)=>m+v.stats[g],0),o=g=>Math.max(...r.map(m=>m.stats[g])),h=Math.round(a("hits")*100/Math.max(1,a("tries"))),l=K.practice?"\u5341\u7403\u7EC3\u4E60\u5B8C\u6210":s.won?"\u6BD4\u8D5B\u80DC\u5229\uFF01":"\u60DC\u8D25\uFF0C\u518D\u6765\u4E00\u5C40",c=K.practice?t.legalReturns+" / 10":s.scores.join(" : "),u=K.practice?"\u56DE\u5230\u754C\u5185\u3000\xB7\u3000\u5B8C\u7F8E\u51FB\u7403 "+t.perfect+" \u6B21":s.won?"\u5DF2\u6536\u96C6\u300C"+js()+"\u300D\u5370\u7AE0":"\u5C1D\u8BD5\u628A\u7403\u6253\u5411\u5BF9\u624B\u7684\u53E6\u4E00\u4FA7";e&&!i&&(l=n>=2?"\u73AF\u7403\u51A0\u519B\uFF01":"\u73AF\u7403\u8D5B\u5B8C\u6210",c=n+" : "+(3-n),u=wi.map(g=>qe[g.court].name+" "+g.scores.join("\u2013")).join("\u3000")),K.warp&&(l=s.record?"\u7A7F\u8D8A\u65B0\u7EAA\u5F55\uFF01":"\u7A7F\u8D8A\u6311\u6218\u5B8C\u6210",c=t.points+" \u5206",u="\u56DE\u7403\u6210\u529F "+t.legalReturns+" / 12\u3000\xB7\u3000\u7A7F\u8D8A "+t.portals+" \u6B21");let d=(g,m)=>"<div><b>"+g+"</b><span>"+m+"</span></div>",p=!K.warp&&!K.practice?r.filter(g=>g.won):[],f=p.length?'<div class="trophies">'+p.map(g=>Fl(g.court)).join("")+"</div>":"";pi("finish",di(yl[ye]+"   /   "+js(),l)+f+'<div class="result"><span>'+c+"</span><p>"+u+'</p></div><div class="stats">'+d(K.warp?t.streak:K.practice?t.targets+"/6":o("best"),K.warp?"\u6700\u9AD8\u8FDE\u51FB":K.practice?"\u76EE\u6807\u547D\u4E2D":"\u6700\u957F\u76F8\u6301")+d(h+"%",K.practice?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387")+d(o("fast"),"\u6700\u5FEB km/h")+"</div>"+(K.practice?Gg():"<p>\u5B8C\u7F8E\u51FB\u7403 "+a("perfect")+" \u6B21"+(i?"\u3000\xB7\u3000\u4E0B\u4E00\u7AD9 "+qe[(ae+1)%3].name:"")+"</p>")+Oe(Rt==="motion"&&!ut.simple?ie("lobby","\u4F53\u611F\u9009\u573A","secondary","camera"):ie("home","\u6362\u7403\u573A","secondary","home"),ie(i?"continue":"replay",i?"\u524D\u5F80\u4E0B\u4E00\u7AD9":"\u518D\u6765\u4E00\u5C40","primary",i?"go":"retry"))+'<div class="links">'+(se.best?ie("watch","\u7CBE\u5F69\u56DE\u653E","link","play"):"")+(Rt==="motion"?ie("home","\u5173\u95ED\u4F53\u611F","link","close"):"")+ie("card","\u4FDD\u5B58\u65C5\u884C\u660E\u4FE1\u7247","link","download")+"</div>"+(Rt==="motion"&&!ut.simple?'<p class="ghost">\u79FB\u52A8\u60EF\u7528\u624B\u9009\u62E9\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4</p>':""),!1,!1)}function Vg(){se.play()&&(qs(),Ut="clip",Q("hud").hidden=!0,Q("replayHud").hidden=!1,St.clear(),aa(),qc(),Zt("speedBtn","0.65\xD7"))}function qc(){if(St.cancelTransition(),St.clear(),ye!=="warp")return;let s=(ia+se.advance(0).portals)%3;St.index!==s&&St.setCourt(s)}function Yc(){St.index!==ae&&St.setCourt(ae),St.cancelTransition(),Ut="play",Q("hud").hidden=!1,Q("replayHud").hidden=!0,Q("rotate").hidden=!0,St.clear(),ra()}function Np(){if(se.position>=se.duration){se.seek(0),qc(),se.paused=!1;return}se.paused=!se.paused}Q("scrub").addEventListener("input",s=>{se.seek(+s.target.value/1e3),qc()});function Zc(){let s=K,t=s.practice,e=Rt==="motion",i=Rt==="touch";if(Zt("boardLabel",t?"\u7EC3\u4E60\u573A \xB7 "+Math.min(10,s.index+1)+"/10":(ye==="tour"?"\u7B2C "+(wi.length+1)+" \u7AD9":"\u5FEB\u901F\u8D5B")+" \xB7 \u62A2 "+s.opt.to+" \u5206"),Zt("name1",t?"\u754C\u5185":"\u6211\u65B9"),Zt("name2",t?"\u76EE\u6807":"\u5BF9\u624B"),Zt("score1",t?s.stats.legalReturns:s.scores[0]),Zt("score2",t?s.stats.targets:s.scores[1]),Q("serve1").hidden=t||s.server!==1,Q("serve2").hidden=t||s.server!==-1,Zt("statusTop",js()),Zt("statusBot",t?s.target==null?"\u81EA\u7531\u56DE\u7403":["\u7784\u51C6\u5DE6\u4FA7","\u7784\u51C6\u4E2D\u8DEF","\u7784\u51C6\u53F3\u4FA7"][s.target+1]:s.scores.every(l=>l===s.opt.to-1)?"\u51B3\u80DC\u5206":s.rally>0?"\u76F8\u6301 "+s.rally+" \u62CD":s.server===1?s.fault?"\u4E8C\u53D1":"\u6211\u65B9\u53D1\u7403":"\u5BF9\u624B\u53D1\u7403"),e){let l=performance.now()-ci>430;Q("live").classList.toggle("flow",!!ut.simple),Q("live").classList.toggle("warn",l),Zt("live",l?"\u8BF7\u4FDD\u6301\u5165\u955C":ut.simple?performance.now()<Dp?"\u25CF \u52A8\u4F5C\u611F\u5E94 \xB7 \u5DF2\u8BC6\u522B":"\u25CF  \u52A8\u4F5C\u611F\u5E94":sn?"\u4FDD\u6301\u4E3E\u624B\u6682\u505C":"\u25CF  \u4F53\u611F\u5728\u7EBF")}if(s.warp){let l=s.stats;Zt("boardLabel","\u4E00\u7403\u7A7F\u8D8A \xB7 "+Math.min(l.tries+(s.hitter===1&&s.phase==="flight"&&s.t<s.f.time||s.phase==="point"?0:1),12)+"/12"),Zt("name1","\u5F97\u5206"),Zt("name2","\u7A7F\u8D8A"),Zt("score1",l.points),Zt("score2",l.portals),Q("serve1").hidden=Q("serve2").hidden=!0,Zt("statusBot",l.tries>=11?"\u6700\u540E\u51B2\u523A":l.combo%2?"\u518D\u56DE 1 \u7403\u7A7F\u8D8A":"\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A"),Q("warpTag").hidden=!l.combo,l.combo&&hi("warpTag","\xD7 "+l.combo+"<b>COMBO</b>")}s.clock>=Vs&&hi("grade",""),["point","fault"].includes(s.phase)||hi("callout","");let n="",r=!1,a=s.phase==="toss"&&s.server===1;if(ii>0&&!["point","fault"].includes(s.phase))hi("callout","<strong>"+Math.ceil(ii)+"</strong><small>"+(e?ut.simple?"\u7EFF\u5708\u4EAE\u65F6\u6325\u62CD\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A":"\u7A7A\u624B\u6325\u62CD\u3000\xB7\u3000\u81EA\u52A8\u8DD1\u4F4D":i?"\u70B9\u51FB\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u51FB\u7403":"\u2190\u3000\u7A7A\u683C\u3000\u2192\u3000\u63A7\u5236\u7EBF\u8DEF")+"</small>");else if(s.phase==="point"||s.phase==="fault"){let l=Math.max(1,Math.ceil((s.practice?.84:1.14)-s.t));n=(s.phase==="fault"?"\u91CD\u65B0\u53D1\u7403":"\u81EA\u52A8\u7EE7\u7EED")+" \xB7 "+l+" \u79D2"+(i?"\u3000\u8F7B\u89E6\u8DF3\u8FC7":"")}else if(s.ready)n=e?"\u51C6\u5907\u81EA\u52A8\u629B\u7403":i?"\u8F6E\u5230\u4F60\u53D1\u7403 \xB7 \u8F7B\u89E6\u5C4F\u5E55\u629B\u7403":"\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u629B\u7403",i&&s.t>1.2&&hi("callout","<strong>\u8F6E\u5230\u4F60\u53D1\u7403</strong><small>\u8F7B\u89E6\u7403\u573A\u4EFB\u610F\u4F4D\u7F6E\u629B\u7403</small>");else if((s.incoming||a)&&!s.missed){var o,h;s.high&&s.f.jump&&s.left>=-s.grace?(r=s.timing,n=s.queued?"\u817E\u7A7A\u6263\u6740\uFF01":r?"\u6263\u6740\uFF01":"\u51C6\u5907\u8DF3\u8D77\u6263\u6740"):s.queued?n=a?"\u5DF2\u63A5\u6536 \xB7 \u53D1\u7403":s.p.sideHit===s.opt.hand?"\u6B63\u624B \xB7 \u8FCE\u7403":"\u53CD\u624B \xB7 \u8FCE\u7403":s.left<-s.grace?n="\u9519\u8FC7\u51FB\u7403\u70B9":s.timing?(r=!0,n=e?"\u6325\u62CD\uFF01":i?"\u51FB\u7403\uFF01":"\u51FB\u7403\uFF01\u3000\u2190\u3000\u7A7A\u683C\u3000\u2192"):a?n=s.t<.36?s.opt.hand===1?"\u5DE6\u624B\u629B\u7403":"\u53F3\u624B\u629B\u7403":s.opt.hand===1?"\u53F3\u624B\u51C6\u5907\u6263\u51FB":"\u5DE6\u624B\u51C6\u5907\u6263\u51FB":s.left<.89&&Tt.guide&&(n=(o=s.f)!==null&&o!==void 0&&o.volley?s.intercept.y>1.68?"\u9AD8\u7403 \xB7 \u51C6\u5907\u6263\u6740":"\u7F51\u524D \xB7 \u51C6\u5907\u622A\u51FB":(h=s.f)!==null&&h!==void 0&&h.drop?"\u77ED\u7403 \xB7 \u5411\u524D\u8FFD":s.p.sideHit===s.opt.hand?"\u6B63\u624B\u51C6\u5907":"\u53CD\u624B\u51C6\u5907")}if(e&&ut.simple&&s.missed&&(a||s.incoming)&&(n="\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u4E00\u7403\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A"),Zt("instruction",n),Q("instruction").classList.toggle("hot",r),Q("meter").hidden=!(Tt.guide&&ii<=0&&(s.incoming||a)&&!s.missed&&!s.queued&&s.left<.93),!Q("meter").hidden){let l=p=>100*ht((.93-p)/1.15,0,1)+"%",c=Q("meter").firstElementChild;c.style.left=l(s.window),c.style.width=(s.window+s.grace)/1.15*100+"%";let u=100*(s.window-s.sweetSpot)/(s.window+s.grace),d=100*.058/(s.window+s.grace);c.style.background=`linear-gradient(90deg,#ade342 ${u-d}%,white ${u-d}% ${u+d}%,#ade342 ${u+d}%)`,Q("meter").lastElementChild.style.left=l(s.left)}}function aa(){Fe=null;let s=innerHeight>innerWidth;Q("rotate").hidden=!((Ut==="play"||Ut==="clip")&&!Gt&&s),Ut!=="home"&&St&&(St.resize(),Ut==="play"&&Gt&&K&&St.render(K,0,Tt))}function Fp(s){requestAnimationFrame(Fp);try{Hg(s)}catch(t){if(console.error(t),Ut==="clip"){Yc(),Ye("\u56DE\u653E\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u8FD4\u56DE\u6210\u7EE9\u9875");return}if(Ut==="play"&&K&&St&&!Gt){if(K.phase==="end"){pi("finish",di(yl[ye],"\u6BD4\u8D5B\u7ED3\u675F")+"<p>"+K.scores.join(" : ")+"</p>"+Oe(ie("home","\u6362\u7403\u573A","secondary","home"),ie("replay","\u518D\u6765\u4E00\u5C40","primary","retry")),!1,!1);return}Tt.still?(ui(),Ye("\u753B\u9762\u4E2D\u65AD\uFF0C\u7EE7\u7EED\u6BD4\u8D5B\u53EF\u6062\u590D")):(Tt.still=!0,St.clear(),Ye("\u5DF2\u5173\u95ED\u7279\u6548\uFF0C\u6BD4\u8D5B\u7EE7\u7EED"))}}}function Hg(s){let t=ht((s-ns)/1e3,0,.1);if(ns=s,Rt==="motion"&&ut.active&&Gt!=="cal"){let e=s-ci;Ut==="home"&&Zt("motionHint",e>700?"\u8BF7\u4FDD\u6301\u5165\u955C\uFF0C\u79BB\u5F00 30 \u79D2\u5C06\u5173\u95ED\u6444\u50CF\u5934":"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u505C\u7559\u4E00\u79D2\u9009\u62E9"),e>3e4&&(Ut==="home"||Ut==="clip"||Gt)&&(ut.stop(),Rt=na(),Ml(!1),Ys(),Ut==="play"&&K&&(K.opt.motion=!1,Gt==="finish"?ra():ui()),Ye("\u957F\u65F6\u95F4\u672A\u5165\u955C\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"))}if(Ut==="clip"&&Q("rotate").hidden){let e=se.advance(t),i=(ia+e.portals)%3;ye==="warp"&&i!==St.index&&St.transition(i,e,Tt),St.render(e,se.paused?0:t*se.speed,Ie(Qt({},Tt),{guide:!1})),Q("scrub").value=Math.round(1e3*se.position/se.duration),Zt("clipBtn",se.paused?se.position>=se.duration?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C")}if(Ut==="play"&&St&&K&&!Gt&&Q("rotate").hidden){if(Rt==="motion"&&!ss&&s-ci>(ut.simple?3e3:1450)&&K.phase!=="point"){Bg();return}if(Rt==="motion"&&ut.simple&&ut.blocked){Zt("live","\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173");return}if(Qr=Rt==="motion"&&s-ci>480&&["toss","flight"].includes(K.phase),Qr){Zt("live",ut.simple?"\u7B49\u5F85\u6444\u50CF\u5934\u753B\u9762":"\u8BF7\u4FDD\u6301\u5165\u955C");return}if(ii>0)ii-=t;else{if(Rt==="motion"&&K.ready&&K.t>.84&&K.toss(),Rt==="motion"&&ut.simple&&ut.flow){let e=ut.flow.takeFallback(performance.now());e&&Vc(e,ut.flow)}K.opt.lag=Rt==="motion"?ut.latency:0,K.update(t),(K.phase==="flight"||K.phase==="toss")&&se.sample(K)}K.phase!=="end"&&(Zc(),St.render(K,t,Tt),t>.044?($r++,ml=0):($r=Math.max(0,$r-1),ml++),!St.lite&&$r>19&&St.quality>.61&&(St.resize(St.quality-.2),$r=0),!St.lite&&ml>360&&St.quality<.99&&(St.resize(Math.min(1,St.quality+.2)),ml=0))}}requestAnimationFrame(Fp);function Jc(s){var t,e,i;switch(s){case"viewCamera":ut.simple&&(Q("tracker").hidden=!Q("tracker").hidden,Q("tracker").hidden&&Q("tracker").getContext("2d").clearRect(0,0,260,170));break;case"start":Rt==="motion"&&ut.active?Ws():_l();break;case"hands":Rt==="motion"?zi():gl(!0);break;case"lobby":zi(!0);break;case"home":zi();break;case"prev":an(ae-1);break;case"next":an(ae+1);break;case"sound":Tt.sound=!Tt.sound,ea(),on.unlock(),Ye(Tt.sound?"\u97F3\u6548\u5DF2\u5F00\u542F":"\u97F3\u6548\u5DF2\u5173\u95ED");break;case"full":(t=document.fullscreenElement?document.exitFullscreen():(e=(i=document.documentElement).requestFullscreen)===null||e===void 0?void 0:e.call(i))===null||t===void 0||t.catch(()=>Ye("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break;case"settings":Lp();break;case"help":Ng();break;case"back":Xc();break;case"passport":Fg();break;case"goTour":Wc("tour"),Jc("start");break;case"switchHand":Tt.hand*=-1,ea(),ke=0,Ze=0,vl=[],ut.reader.reset(),Zt("calhint","\u624B\u8155\u3001\u80A9\u8180\u548C\u624B\u8098\u8BF7\u4FDD\u6301\u5728\u753B\u9762\u4E2D\u3002"),Q("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B");break;case"motion":gl(Gt==="cameraError"&&Gi);break;case"basicCamera":Gc(!0);break;case"playVideo":ut.playVideo();break;case"simple":Gc();break;case"preview":{let n=Q("mirror");if(!n||!ut.stream){Ye("\u8BF7\u5148\u5141\u8BB8\u6444\u50CF\u5934\u8BBF\u95EE");break}n.hidden=!n.hidden,n.srcObject=n.hidden?null:ut.stream,document.querySelector(".previewBtn").textContent=n.hidden?"\u663E\u793A\u53D6\u666F":"\u9690\u85CF\u53D6\u666F";break}case"direct":Pp();break;case"change":Rt==="motion"?Pp():gl();break;case"pause":ui();break;case"resume":Xs();break;case"continue":an(ae+1),Ws(!0);break;case"replay":an(ia),Ws();break;case"watch":Vg();break;case"exitClip":Yc();break;case"toggleClip":Np();break;case"speed":se.speed=se.speed===.65?1:se.speed===1?.35:.65,Zt("speedBtn",se.speed+"\xD7");break;case"card":wp(wi,ye).catch(()=>Ye("\u672A\u80FD\u751F\u6210\u660E\u4FE1\u7247\uFF0C\u8BF7\u91CD\u8BD5"));break}}document.addEventListener("click",s=>{let t=s.target.closest("button");if(!t||t.disabled)return;on.unlock(),on.play("click");let e=t.dataset;if(e.court!=null&&an(+e.court),e.mode&&Wc(e.mode),e.act&&Jc(e.act),e.opt){let i=e.opt;Tt[i]=e.value!=null?i==="hand"?+e.value?1:-1:!!+e.value:!Tt[i],K&&(K.opt.slow=Tt.slow),ea(),Gt==="input"?_l():Lp()}});function Op(s,t=1,e=!1,i=!1){if(!(!K||Ut!=="play"||Gt||!Q("rotate").hidden)){if(ii>0){ii=0;return}if(["point","fault"].includes(K.phase)){K.t>.43&&K.advance();return}K.swing(s,t,{lift:e,cross:i})}}window.addEventListener("keydown",s=>{if(s.repeat||s.altKey||s.ctrlKey||s.metaKey)return;let t=s.code;if(Ut==="clip"){t==="Escape"&&Yc(),t==="Space"&&(s.preventDefault(),Np());return}if(t==="Escape"){Gt?Xc():Ut==="play"?ui():Rt==="motion"&&zi();return}if(Gt)return;if(Ut==="home"){(t==="ArrowLeft"||t==="ArrowRight")&&(s.preventDefault(),an(ae+(t==="ArrowLeft"?-1:1))),t==="Enter"&&document.activeElement===document.body&&Jc("start");return}let e={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:0,ArrowUp:0,KeyS:0}[t];e!=null&&(s.preventDefault(),Op(e,s.shiftKey?.26:1,t==="ArrowUp")),t==="KeyP"&&ui()});Q("stage").addEventListener("pointerdown",s=>{var t;Gt||s.isPrimary===!1||s.target.closest("[data-act]")||(Fe={path:[{x:s.clientX,y:-s.clientY}],started:performance.now(),x:s.clientX,y:s.clientY,dir:(t=s.target.closest("button"))===null||t===void 0?void 0:t.dataset.dir})});function Kc(s){Fe&&s.isPrimary!==!1&&Fe.path.push({x:s.clientX,y:-s.clientY})}Q("stage").addEventListener("pointermove",Kc);Q("stage").addEventListener("pointerup",s=>{if(Kc(s),!Fe||s.isPrimary===!1)return;if(Gt||Ut!=="play"||!Q("rotate").hidden){Fe=null;return}let t=s.clientX,e=t-Fe.x,{lift:i,cross:n,dir:r}=Uc(Fe.path,Math.max(32,innerHeight*.055)),a=i||n?r:Math.abs(e)>30?Math.sign(e):Fe.dir!=null?Number(Fe.dir):t<innerWidth*.38?-1:t>innerWidth*.62?1:0,o=Math.hypot(e,s.clientY-Fe.y)/innerHeight,h=Math.max(65,performance.now()-Fe.started),l=o<.045?1:.12+.45*ht(o/.34,0,1)+.43*ht(o*600/h,0,1);Fe=null,Op(a,l,i,n)});Q("stage").addEventListener("pointercancel",()=>Fe=null);if(!window.PointerEvent){let s=t=>({isPrimary:!0,clientX:t.clientX,clientY:t.clientY});Q("stage").addEventListener("touchstart",t=>{t.changedTouches[0]&&t.target.dispatchEvent(Object.assign(new Event("pointerdown",{bubbles:!0}),s(t.changedTouches[0])))},{passive:!0}),Q("stage").addEventListener("touchmove",t=>{t.changedTouches[0]&&Kc(t.changedTouches[0])},{passive:!0}),Q("stage").addEventListener("touchend",t=>{t.changedTouches[0]&&t.target.dispatchEvent(Object.assign(new Event("pointerup",{bubbles:!0}),s(t.changedTouches[0])))},{passive:!0}),Q("stage").addEventListener("touchcancel",()=>Fe=null)}document.addEventListener("visibilitychange",()=>{if(ut.suspend(document.hidden),!!document.hidden){if(Ys(),Gt==="cal"){if(ut.opening)return;Xc();return}Ut==="play"&&!Gt&&ui(),Ut==="clip"&&(se.paused=!0),Ut==="home"&&Rt==="motion"&&zi()}});window.addEventListener("pagehide",()=>{Fe=null,Ut==="play"&&!Gt&&ui(),ut.stop()});window.addEventListener("pageshow",s=>{s.persisted&&(ns=performance.now(),Gt==="cal"&&!ut.active?jc("\u5DF2\u79BB\u5F00\u6444\u50CF\u5934\u9875\u9762\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"):Rt==="motion"&&!ut.active&&(Ut==="home"?zi():K&&K.phase==="end"?(Rt=na(),Gt==="finish"&&ra()):(!Gt||Gt==="lost")&&ui()),aa())});window.addEventListener("resize",aa);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
