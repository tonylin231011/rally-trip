(()=>{var Hp=Object.defineProperty,Wp=Object.defineProperties;var Xp=Object.getOwnPropertyDescriptors;var cu=Object.getOwnPropertySymbols;var jp=Object.prototype.hasOwnProperty,qp=Object.prototype.propertyIsEnumerable;var hu=(r,t,e)=>t in r?Hp(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e,Qt=(r,t)=>{for(var e in t||(t={}))jp.call(t,e)&&hu(r,e,t[e]);if(cu)for(var e of cu(t))qp.call(t,e)&&hu(r,e,t[e]);return r},Ie=(r,t)=>Wp(r,Xp(t));var lt=(r,t,e)=>Math.max(t,Math.min(r,e)),Il=(r,t,e)=>r+lt(t-r,-e,e);function Ll(r){return{x:-.42-.18*r,y:.99+.9*r,z:-.36}}function uu(r,t){let e=lt((t-.34)/.65,0,1),i=Ll(lt(t/.51,0,2/3));return{x:r.x+r.sideHit*(i.x+(.55-i.x)*e),y:i.y+.1+.64*e+2.28*e*(1-e),z:r.z+r.side*(i.z-.08*e)}}var Wi={x:2.94,z:-9.15,rx:1.16,rz:2.12};function Yp(r,t,e){return((r-Wi.x*e)/Wi.rx)**2+((t-Wi.z)/Wi.rz)**2<=1}function du(r,t,e=0){return Math.abs(r)>4.115+.03||Math.abs(t)>(e?6.4:11.885)+.03?!1:!e||Math.sign(e)*r<=.03}function fu(r){return .914+.156*(r/6.4)**2}function da(r,t,e,i,n=!1){let a=(t-r.x)/i,o=(e-r.z)/i,c=(.065-r.y)/i+.5*11.6*i,l=-r.z/o,h=r.x+a*l,u=r.y+c*l-.5*11.6*l*l-.065-fu(h),d=lt((11.6*i-c)*.73,4.48,5.5),p=lt((11.885-.32-Math.abs(e))/(Math.abs(o)*.76),.17,.49);return{from:r,x:t,z:e,time:i,serve:n,vx:a,vy:c,vz:o,g:11.6,tn:l,clearance:u,bounceV:d,contact:i+p,second:i+2*d/11.6}}function un(r,t){return r.sampler?r.sampler(r,t):Kr(r,t)}function Kr(r,t){if(t<r.time)return{x:r.from.x+r.vx*t,z:r.from.z+r.vz*t,y:r.from.y+r.vy*t-r.g*t*t/2};let e=t-r.time;return{x:r.x+r.vx*e*(r.skid||.76),z:r.z+r.vz*e*(r.skid||.76),y:Math.max(.065,.065+r.bounceV*e-r.g*e*e/2)}}function $r(r=1){return()=>(r=1664525*r+1013904223>>>0,r/4294967296)}function pu(r){return{side:r,x:0,z:r*12,dx:0,dz:0,step:0,sideHit:r,hitAge:10,wind:0,hitHeight:1,serve:!1}}var ua=class{constructor(t={},e=()=>{},i=Math.random){this.opt=Qt({practice:!1,hard:!1,slow:!1,hand:1,motion:!1},t),this.emit=e,this.rand=i,this.p=pu(1),this.cpu=pu(-1),this.scores=[0,0],this.stats={best:0,tries:0,hits:0,perfect:0,targets:0,fast:0},this.stats=Ie(Qt({},this.stats),{combo:0,streak:0,portals:0,points:0,legalReturns:0}),this.clock=0,this.index=0,this.fault=0,this.failures=0,this.rally=0,this.drills=[],this.restart()}get side(){return this.index%2?-1:1}get practice(){return this.opt.practice}get warp(){return this.opt.warp}get server(){return this.practice||this.warp?-1:this.side}get boxSide(){return(Math.floor(this.index/2)%2?-1:1)*this.server}get ready(){return this.phase==="setup"&&this.server===1}get incoming(){return this.phase==="flight"&&this.hitter===-1}get left(){return this.phase==="toss"?.99-this.t:this.incoming?this.f.contact-this.t:99}get assisted(){return this.opt.motion&&this.opt.simple}get inputLimit(){return this.assisted?this.phase==="toss"?.79:.59:this.window+.055}get window(){return this.assisted?.46:this.opt.motion?.365:this.opt.hard?.16:.215}get grace(){return this.opt.motion?.155:.09}get duel(){return!this.practice&&!this.warp}get target(){return this.practice&&this.index>=4?[-1,1,0,1,-1,0][this.index-4]:null}get sweetSpot(){return this.opt.motion?.145:.065}get timing(){return this.left<=this.window&&this.left>=-this.grace}enter(t){this.phase=t,this.t=0}restart(){this.p.dive=this.p.live=null,this.checkpoint=Qt({},this.stats),this.attempt=null,this.enter("setup"),this.ball=null,this.f=null,this.queued=null,this.contactHold=0,this.missed=!1,this.rally=0,this.lock=0,this.pressure=0;for(let t of[this.p,this.cpu]){let e=t.side===this.server;t.x=this.practice||this.warp?0:e?this.boxSide*1.1:-this.boxSide*1.25,t.net=!1,t.overhead=t.lob=t.volley=!1,t.shot="",t.z=t.side*12.15,t.dx=t.dz=t.wind=t.drive=0,t.hitAge=10,t.contact=null,t.swingRate=1,t.serve=!1,t.sideHit=t.side===1?this.opt.hand:-1}this.emit("setup")}replay(){if(this.phase!=="end"){if(this.phase==="point"||this.phase==="fault"){this.advance();return}this.checkpoint&&(this.stats=Qt({},this.checkpoint)),this.restart()}}toss(){this.enter("toss");let t=this.server===1?this.p:this.cpu;t.sideHit=t.side===1?this.opt.hand:-1,t.serve=!0,this.ball=uu(t,0),this.emit("toss")}swing(t=0,e=.75,i={}){if(t=lt(t,-1,1),e=lt(e,0,1),this.ready)return this.toss(),"toss";if(this.queued||this.missed||this.lock>0||!(this.incoming||this.phase==="toss"&&this.server===1))return;let n=this.left;if(n>(this.high||this.assisted?this.inputLimit:this.window+.19))return this.assisted||(this.lock=.24,this.p.hitAge=0,this.p.serve=!1,this.emit("early")),"early";if(n<-this.grace)return;let s=this.incoming?i.side||this.p.sideHit:this.opt.hand;this.high&&this.emit("swing",{side:s});let a=this.high?lt(n*.53,0,.039):this.incoming?lt((n-.08)*.5,0,.095):0;return this.queued={dir:t,power:e,at:n,side:s,gesture:i,lead:a},this.incoming&&(!this.high||s===this.sideWanted)&&this.prepareStroke(s,a),this.phase!=="toss"&&(this.p.wind=1),n<=0?this.humanHit():this.emit("armed"),"armed"}prepareStroke(t,e){let i=un(this.f,this.f.contact-e);this.p.sideHit=t,this.runTo.x=lt(i.x-t*(this.f.volley?1.04:1.14),-5.5,5.5),this.runTo.z=i.z+.46}humanHit(){let{power:t,at:e,side:i,gesture:n}=this.queued,{lift:s,cross:a}=n,o=this.incoming?n.side||i:this.opt.hand;this.p.sideHit=o;let c=Number.isFinite(n.power)?lt(n.power,0,1):t,l=n.dir==null?this.queued.dir:lt(n.dir,-1,1);this.queued=null;let h=this.phase==="toss",u=!h&&this.f.volley;if(!h&&(this.duel||this.high)&&(this.high&&(o!==this.sideWanted||this.ball.y<.21||this.ball.y>1.85)||Math.abs(this.ball.x-this.p.x)>(this.p.dive?2.3:2.03)||Math.abs(this.ball.z-this.p.z)>2.32)){this.missed=!0,this.stats.tries++,this.p.hitAge=0,this.p.swingSide=o,this.emit("reach");return}let d=!h&&!!s,p=!h&&!d&&!!a,f=u&&!d&&!p&&this.ball.y>1.68,g=e-(this.high||n.range!=null?this.sweetSpot:.065),m=lt(1-Math.abs(g)/(g>0?this.window+.05:this.grace+.07),this.assisted?.26:0,1),v=Math.abs(g)<.058,_=!!this.high&&Math.abs(g)>.12,x=(.12+.88*c)*(.67+.33*m)*(_?.53:1);this.stats.tries++,this.stats.hits++,v&&this.stats.perfect++;let y,b,T,P=(this.rand()-.5)*(.12+(1-m)*.42),D=o===this.opt.hand?"\u6B63\u624B":"\u53CD\u624B",R=this.duel&&!h&&!f&&!d&&!p&&c<.3,O=h?"\u53D1\u7403":f?"\u9AD8\u538B\u6263\u6740":D+(d?"\u6311\u9AD8":p?"\u659C\u7EBF":R?"\u653E\u77ED":u?"\u622A\u51FB":c>.76?"\u5F3A\u653B":"");if(h)y=-this.boxSide*2+l*1.15+P,b=-(4.65+x*1.28),T=1.14-.36*x,m<.13&&(b=-6.85);else{let N=-o*lt(g*5,-1,1);y=l*(2.55+.95*m)+P+N*(this.assisted?.74:this.duel?1.46:.68),b=-(6.35+x*4.13+g*3.3),d?(y=l*2.65+P,b=-9-1.85*x,T=1.89+.36*c):p?(y=(Math.abs(this.ball.x)>.65?-Math.sign(this.ball.x):l||-o)*(3.05+.47*m)+P,b=-7.25-2.25*x,T=Math.hypot(y-this.ball.x,b-this.ball.z)/(13+11*x)):R?(b=-3.2-2*c,T=1.26):(u&&(b=-(4.7+x*3.15)),f&&(b=-5.6,y=l*3.25+P),T=Math.hypot(y-this.ball.x,b-this.ball.z)/(f?19+x*14:u?10+x*15:9.6+x*18.6)),m<.09&&g>0&&(l?y=Math.sign(l)*4.54:b=-12.38)}this.assisted&&n.singlePair&&!h&&(b=Math.max(b,-11.48));let G=v?"perfect":g>.095?"soon":g<-.075?"late":"good";if(this.practice&&(this.attempt={dir:l,result:G}),this.perfect=v,!h){let N=f?.55:u&&!d?1.06:1.15,W=f?this.opt.hand:o;this.p.dive||(this.p.x+=lt(this.ball.x-W*N-this.p.x,-.38,.38)),this.p.z+=lt(this.ball.z+.46-this.p.z,-.38,.38),this.p.dx=this.p.dz=0}this.p.overhead=!!f,this.p.net=this.duel&&!h&&!d&&!R&&(u||this.p.z<8.6||x>.72&&Math.abs(y)>2.25),this.p.shot=O,this.strike(1,y,b,T,h,x,{drop:R,lob:d,smash:f,volley:u,rim:_,clean:m>.18}),this.emit("grade",{result:G,dir:p?Math.sign(y):l,stroke:O,power:c,offset:Math.round(g*1e3)})}botHit(t=!1){let e=this.rand,i=this.opt.hard,n,s,a,o={};if(this.warp){let c=this.stats.tries;n=[-1.4,1.88,-2.57,1.7,2.15,-2.69,1.94,-2.44,-.5,2.44,-2.74,2.82][c],s=8.42+Math.sin(c*2.1)*.87,a=1.36-Math.min(.31,.031*this.stats.combo)}else if(this.practice)n=(this.index%2?1:-1)*(this.index<4?1.72:2.44),s=8.45,a=this.failures>=2?1.72:1.39,this.checkpoint=Qt({},this.stats),t=!1;else if(t)n=-this.boxSide*(1.2+e()*1.48),s=5.35+e()*.48,a=i?.88:1.02;else{let c=lt(Math.abs(this.cpu.x)/5+Math.abs(this.cpu.dx)*.06,0,1),l=i&&Math.abs(this.p.x)>.85?-Math.sign(this.p.x):e()>.5?1:-1;n=l*(.46+e()*2.4+(i?.48:0)),s=9.6-2.15*c+.36*e(),a=(i?1.03:1.23)+.16*c+.06*e();let h=this.f.volley,u=h&&this.ball.y>1.68,d=this.p.net&&!u&&e()<.32,p=!d&&!h&&!this.p.net&&this.rally>=3&&e()<.26;if(d){let f=c>.44||e()<.35;s=f?7.8:10.35,a=f?1.42:2.06}else p?(s=3.6+e(),a=1.28):h?(s=4.4+e()*2.3,n=l*(2.75+e()*.81),a=u?.46:.69):this.p.net&&(n=l*(3.23+e()*.7),a=1.04);this.cpu.net=!d&&(h||this.cpu.z>-8.8||p||this.rally>=3&&c<.62&&e()<.53),this.cpu.shot=u?"\u9AD8\u538B\u6263\u6740":d?"\u6311\u9AD8\u7403":p?"\u653E\u77ED":h?"\u622A\u51FB":"\u5E95\u7EBF\u8FDB\u653B",o={volley:h,smash:u,lob:d,drop:p,clean:!0}}this.strike(-1,n,s,a,t,.6,o)}strike(t,e,i,n,s,a,o={}){let c=t===1?this.p:this.cpu,l=t===1?this.cpu:this.p;this.hitter=t,this.contactHold=t===1?.016+.029*a+(this.perfect?.024*a:0):0,c.lob=!!o.lob,c.volley=!!o.volley,c.overhead=!!o.smash,l.overhead=l.lob=l.volley=!1,this.opt.enhanced&&(c.force=a,c.rim=!!o.rim,c.live=null),c.hitAge=0,c.swingRate=.74+.56*a,c.serve=s,c.hitHeight=this.ball.y,c.contact=Qt({},this.ball),c.swingSide=c.sideHit;let h=this.ball.z/(this.ball.z-i);if(o.clean&&!s&&h>0&&h<1){let f=fu(this.ball.x+(e-this.ball.x)*h)+.065+(o.drop?.14:.085);n=Math.max(n,Math.sqrt(Math.max(0,f-this.ball.y*(1-h)-.065*h)/(5.8*h*(1-h))))}this.f=o.path||da(Qt({},this.ball),e,i,n,s);let u=this.f;if(u.drop=!!o.drop,u.lob=!!o.lob,o.drop&&(u.bounceV=3.1,u.second=n+6.2/u.g,u.contact=n+.29),this.duel&&!s&&l.net){let f=lt(Math.abs(l.z)-1.25,2.65,6.8),g=(l.side*f-u.from.z)/u.vz;if(o.lob&&un(u,g).y>2.62){let m=(l.side*(f+1.9)-u.from.z)/u.vz;m<n-.12&&un(u,m).y<=2.62&&(g=m)}g>u.tn&&g<n-.05&&un(u,g).y<2.62?(u.contact=g,u.volley=l.volley=!0,l.overhead=un(u,g).y>1.68):o.lob&&(l.net=!1)}this.enter("flight"),this.missed=!1,this.queued=null,this.lock=0;let d=this.f;this.intercept=un(d,d.contact);let p=this.intercept.x;l.sideHit=Math.abs(p-l.x)<.48?t===1?-1:this.opt.hand:Math.sign(p-l.x),l.side===1&&Math.abs(p)>.55&&(l.sideHit=Math.sign(p)),this.runTo={x:lt(p-l.sideHit*1.12,-4.6,4.6),z:this.intercept.z+l.side*.43},this.reaction=t===1?(this.opt.hard?.15:.29)+.12*this.rand():.1,this.rally++,this.stats.best=Math.max(this.stats.best,this.rally),this.speed=Math.round(3.6*Math.hypot(d.vx,d.vz)*(1+(d.drag||0))),t===1&&(this.stats.fast=Math.max(this.stats.fast,this.speed)),this.emit("hit",{stroke:this.opt.enhanced&&t===1&&!s?c.swingSide:void 0,save:!!c.dive,rim:!!o.rim,sweet:t===1&&this.perfect,side:t,q:a,serve:s,speed:this.speed,position:Qt({},this.ball)})}faulted(t,e=!1){if(!e&&this.fault){this.finish(-this.server,"\u53CC\u8BEF");return}e||this.fault++,this.enter("fault"),this.emit("fault",{reason:t,letBall:e})}scoreWarp(){let t=this.stats;t.legalReturns++,t.combo++,t.streak=Math.max(t.streak,t.combo);let e=100+Math.min(5,t.combo-1)*20+(this.perfect?80:0);t.points+=e;let i=t.combo%2===0&&t.tries<12;i&&t.portals++,this.emit("warp",{award:e,swap:i,combo:t.combo}),this.checkpoint=Qt({},t)}finish(t,e){if(this.warp&&t!==1&&(this.stats.combo=0),this.practice){var i,n,s;let a=t===1,o=a&&(this.target==null||Yp(this.f.x,this.f.z,this.target));a&&this.stats.legalReturns++,this.target!=null&&o&&this.stats.targets++,this.drills.push({target:this.target,dir:(i=(n=this.attempt)===null||n===void 0?void 0:n.dir)!==null&&i!==void 0?i:null,timing:((s=this.attempt)===null||s===void 0?void 0:s.result)||"miss",landed:a,success:o,outcome:o?"ok":a?"wide":this.attempt?"out":"miss"}),this.failures=a?0:this.failures+1,a&&(e=this.target==null?"\u56DE\u7403\u6210\u529F":o?"\u547D\u4E2D\u76EE\u6807":"\u504F\u79BB\u76EE\u6807"),t=o?1:-1}this.scores[t===1?0:1]++,this.winner=t,this.reason=e,this.enter("point"),this.emit("point",{winner:t,reason:e})}advance(){if(this.phase==="point"){if(this.index++,this.fault=0,this.warp?this.stats.tries>=12:this.practice?this.index>=10:Math.max(...this.scores)>=(this.opt.to||5)){this.enter("end"),this.emit("end");return}}else if(this.phase!=="fault")return;this.restart()}move(t,e){if(t.hitAge+=e*(t.swingRate||1),t.side===1&&this.incoming&&this.queued){let m=this.queued.gesture.side;m&&m!==t.sideHit&&this.prepareStroke(m,this.queued.lead)}let i=this.phase==="flight"&&t.side!==this.hitter,n=i&&this.t>this.reaction,s=t.x,a=t.z;n?(s=this.runTo.x,a=this.runTo.z):!i&&this.phase==="flight"&&this.t>.16&&(s=t.net?this.f.x*.36:0,a=t.side*(t.net?3.45:12.06));let o=t.side===1&&i&&this.opt.motion?8.8:t.side===1||this.warp?7.3:i&&this.f.drag?this.opt.hard?6.4:5.6:this.opt.hard?3.94:3.47,c=t.net&&!i?t.side===1?6.9:5.45:i?o:t.side===1?o*.6:this.opt.hard?1.19:.88;if(t.dx=Il(t.dx,lt((s-t.x)*9,-c,c),e*32),t.dz=Il(t.dz,lt((a-t.z)*8,-c,c),e*28),i&&t.side===1&&this.queued){let m=Math.max(e,this.left-this.queued.lead);t.dx=lt((s-t.x)/m,-9,9),t.dz=lt((a-t.z)/m,-8,8)}t.x+=t.dx*e,t.z+=t.dz*e,t.step+=e*Math.hypot(t.dx,t.dz)*4.9;let l=i?lt((this.t-this.f.contact+.61)*2.5,0,1):this.phase==="toss"&&t.side===this.server?lt(this.t/.51,0,1):0;t.wind=Il(t.wind,this.missed?0:l,e*6);let h=i||this.phase==="toss"&&t.side===this.server,u=i?this.f.contact-this.t:.99-this.t;i&&t.side===1&&this.queued&&(t.lob=!!this.queued.gesture.lift,t.overhead=!!this.f.volley&&!t.lob&&!this.queued.gesture.cross&&un(this.f,this.f.contact).y>1.68);let d=t.side===1&&this.queued?this.queued.gesture.power:void 0,p=(i?.205:.245)/(Number.isFinite(d)?.8+.38*d:1),f=t.side===-1||this.queued,g=t.side===1&&this.queued?this.queued.lead:0;t.drive=h&&!this.missed?lt(1-(u-g)/p,0,f?1:.55):0}step(t){var e;if(this.phase==="end")return;if(this.contactHold>0){let s=Math.min(t,this.contactHold);if(this.contactHold-=s,t-=s,t<=0)return}this.opt.slow&&this.phase==="flight"&&(t*=.79),this.opt.motion&&this.left<.35&&this.left>-this.grace&&!this.missed&&!this.queued&&(t*=1-lt(((this.opt.lag||0)-65)/260,0,.48)),this.incoming&&!this.missed&&this.left<.14&&this.left>-this.grace&&(t*=this.opt.hard?.94:.84),this.opt.motion&&!this.queued&&!this.missed&&this.left<.11&&this.left>-this.grace&&(this.incoming||this.phase==="toss"&&this.server===1)&&(t*=this.assisted?.51:.72);let i=this.t;if(this.clock+=t,this.t+=t,this.lock-=t,this.move(this.p,t),this.move(this.cpu,t),this.phase==="point"||this.phase==="fault"){let s=this.practice?this.winner===1?.78:1.12:this.phase==="fault"?1.14:this.warp?1.34:1.52;this.t>s&&this.advance();return}if(this.phase==="setup"){let s=this.practice&&this.index>0?.62:.94;(this.practice||this.warp)&&this.t>s?(this.ball={x:-1.12,z:-11.7,y:1.08},this.botHit()):this.server===-1&&!this.practice&&!this.warp&&this.t>.83&&this.toss();return}if(this.phase==="toss"){let s=this.server===1?this.p:this.cpu;this.ball=uu(s,this.t),this.missed&&(this.ball.y=Math.max(.065,2.33-5*(this.t-.99))),this.t>=.99&&(this.server===-1?this.botHit(!0):this.queued?this.humanHit():this.t>.99+this.grace&&!this.missed?(this.missed=!0,this.p.wind=0):this.t>1.43&&(this.stats.tries++,this.faulted("\u9519\u8FC7\u629B\u7403")));return}let n=this.f;if(this.ball=un(n,this.t),i<n.tn&&this.t>=n.tn&&n.clearance<0){n.serve&&n.clearance>-.11&&du(n.x,n.z,n.from.x)?this.faulted("\u64E6\u7F51\u91CD\u53D1",!0):n.serve?this.faulted("\u53D1\u7403\u4E0B\u7F51"):this.finish(-this.hitter,"\u4E0B\u7F51");return}if(i<n.time&&this.t>=n.time){let s=du(n.x,n.z,n.serve?this.boxSide:0);if(this.emit("bounce",{x:n.x,z:n.z,good:s}),!s){n.serve?this.faulted("\u53D1\u7403\u51FA\u754C"):this.finish(-this.hitter,"\u51FA\u754C");return}if(this.warp&&this.hitter===1&&(this.scoreWarp(),this.stats.tries>=12)){this.finish(1,"\u7A7F\u8D8A\u5B8C\u6210");return}if(this.practice&&this.hitter===1){this.finish(1,"");return}}if(!this.missed&&this.t>=n.contact-(((e=this.queued)===null||e===void 0?void 0:e.lead)||0))if(this.hitter===1){let s=Math.abs(this.runTo.x-this.cpu.x);if(this.warp||s<(this.opt.hard?.82:.68)&&Math.abs(this.runTo.z-this.cpu.z)<1.52){this.botHit();return}this.missed=!0}else if(this.queued){this.humanHit();return}else this.t>n.contact+this.grace&&(this.missed=!0,this.stats.tries++);if(this.t>=n.second){let s=this.hitter===1?this.p:this.cpu,a=n.drop?"\u77ED\u7403\u5F97\u5206":n.lob?"\u6311\u9AD8\u8FC7\u9876":s.shot.includes("\u6263\u6740")?"\u6263\u6740\u5F97\u5206":s.shot.includes("\u622A\u51FB")?"\u622A\u51FB\u5F97\u5206":n.volley?"\u7A7F\u8D8A\u5F97\u5206":n.serve?"ACE":this.hitter===1?"\u5236\u80DC\u5206":"\u672A\u63A5\u5230\u7403";this.finish(this.hitter,a)}}update(t){for(;t>1e-8;){let e=Math.min(t,.008333333333333333);this.step(e),t-=e}}};function mu(r,t=!1){let e=i=>r.filter(n=>n.outcome===i).length;return e("miss")>=3?"\u5148\u7EC3\u8282\u594F\uFF0C\u7403\u843D\u5730\u65F6\u5C31\u5F00\u59CB\u5F15\u62CD\uFF0C\u7EFF\u5708\u4EAE\u8D77\u518D\u6325\u3002":e("out")>=2?"\u6709\u51E0\u62CD\u51FA\u4E86\u754C\uFF0C\u8BD5\u7740\u7B49\u5706\u5708\u518D\u6536\u7D27\u4E00\u70B9\u3002":r.some(i=>i.target===0&&i.outcome==="wide")?t?"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u624B\u8155\u5411\u524D\u4E0A\u65B9\u8F7B\u63D0\uFF0C\u5C11\u5F80\u4E24\u4FA7\u5E26\u3002":"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u753B\u9762\u4E2D\u592E\u3002":e("wide")?t?"\u8BD5\u7740\u6CBF\u76EE\u6807\u65B9\u5411\u6325\u8FC7\u8EAB\u524D\uFF0C\u5411\u5DE6\u6325\u6253\u5DE6\u8DEF\uFF0C\u5411\u53F3\u6325\u6253\u53F3\u8DEF\u3002":"\u5148\u770B\u8FDC\u573A\u76EE\u6807\uFF0C\u7B49\u7EFF\u5708\u4EAE\u8D77\u518D\u9009\u5BF9\u5E94\u65B9\u5411\u3002":e("miss")||e("out")?"\u6700\u540E\u516D\u7403\u76EF\u4F4F\u76EE\u6807\u5708\uFF0C\u6325\u5B8C\u7A0D\u505C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD\u3002":"\u5341\u7403\u5168\u90E8\u56DE\u5230\u754C\u5185\uFF0C\u516D\u4E2A\u76EE\u6807\u5168\u4E2D\uFF01\u53EF\u4EE5\u8BD5\u8BD5\u4E00\u7403\u7A7F\u8D8A\u4E86\u3002"}var pa=class{reset(){this.path=[],this.active=null}constructor(){this.reset()}read(t,e,i){let n=this.path;for(;n.length&&t.stamp-n[0].stamp>155;)n.shift();n.length||(this.active=null),n.push(t);let s=n.find(_=>t.stamp-_.stamp<=84)||n[0],a=s===t&&n.length>1?n[n.length-2]:s,o=(t.stamp-a.stamp)/1e3;if(o<.025)return;let c=t.x-a.x,l=t.y-a.y,h=t.z-a.z,u=-c*e,d=Math.hypot(c,l,.58*h)/o,p=lt(.14+d*.135,.18,1);if(this.active&&t.stamp-this.active.stamp<140){this.active.power=Math.max(this.active.power,p);return}let f=Math.max(a.x*e,t.x*e)>.12,g=h>.19&&l>-.13&&h/o>1.55,m=u>.155&&u/o>1.65,v=l>.32&&l/o>2.25&&Math.abs(c)<l*.55;if(!(!f||!m&&!g&&!v&&!i)&&!(u<-.09&&!g&&!v)&&!(!m&&!g&&!v&&i.side!==e))return this.active={side:e,stamp:t.stamp,power:Math.max(p,(i==null?void 0:i.power)||0),dir:lt(c/(.36+Math.max(0,h)),-1,1),lift:v&&l>.49},this.active}};function Jp(r,t){if(t<=r.time)return Kr(r,t+r.drag*t*(1-t/r.time));let e=Kr(r,t),i=t-r.time;e.y=.065+r.bounceV*i-.5*r.afterG*i*i;let n=r.retained*-Math.expm1(-2.8*i)/2.8;return e.x=r.x+r.vx*n,e.z=r.z+r.vz*n,e}function Kp(r,t){if(t<r.time)return Kr(r,t);let e=t-r.time,i=-Math.expm1(-r.resistance*e)/r.resistance;return{x:r.x+r.afterX*i,z:r.z+r.afterZ*i,y:.065+Math.max(0,e*(r.bounceV-.5*r.afterG*e))}}function $p(r,t,e,i){let s=4.05+(e-8)*1.25,a=(t-r.x)/(11.2-r.z),o=r.x+a*(s-r.z),c=Math.hypot(s-r.z,o-r.x)*3.6/i,l=da(r,o,s,c),h=lt(10.6/(c*c),l.g,48);if(l.clearance+=(h-l.g)*l.tn*(c-l.tn)/2,l.vy+=(h-l.g)*c/2,l.g=h,l.clearance<.14){let u=2*(.14-l.clearance)/(l.tn*(c-l.tn));l.g+=u,l.vy+=u*c/2,l.clearance=.14}return l.rise=.474,l.height=3.65,l.afterG=2*l.height/(l.rise*l.rise),l.bounceV=l.rise*l.afterG,l.second=l.time+2*l.rise,l.contact=l.time+.877,l.resistance=lt(.77+(i-90)*.009,.37,.9),l.afterZ=(11.2-s)*l.resistance/-Math.expm1(-l.resistance*(l.contact-l.time)),l.afterX=l.afterZ*a,l}function Qp(r,t,e,i,n,s,a){let o=(r.z-e)/(14+25*i+(n?2*i:0))+(a?.62:0),c=da(Qt({},r),t,e,o),l=c.tn/o;if(!s&&c.clearance<.105){let u=2*(.105-c.clearance)/(o*o*l*(1-l));c.g+=u,c.vy+=u*o/2,c.clearance=.105,c.bounceV=lt((c.g*o-c.vy)*.69,4.3,6.4),c.second=o+2*c.bounceV/c.g}c.drag=a?.05:s?.09:.18+.08*i,c.retained=.58*(1-c.drag),c.afterG=24,c.bounceV=8.3+3.9*i,c.second=o+2*c.bounceV/c.afterG;let h=1+c.drag;return c.netTime=2*c.tn/(h+Math.sqrt(h*h-4*c.drag*l)),c}function tf(r,t,e){r.wide&&e&&!t.dive&&r.left<=.415&&(t.dive={start:r.clock+r.left-.035,dir:r.sideWanted,landed:!1},r.emit("launch",{side:r.sideWanted}));let i=t.dive;if(i){let n=i.age=r.clock-i.start,s=a=>(a=lt(a,0,1),a*a*(3-2*a));i.extension=s((n+.3)/.25)*(1-s((n-.18)/.34)),i.air=Math.max(0,1-((n+.025)/.25)**2),i.plant=s((n+.38)/.105)*(1-s((n+.275)/.095)),i.brace=s((n-.045)/.18)*(1-s((n-.26)/.24)),t.x=i.dir*(.58+2.7*s((n+.3)/.49)+.25*s((n-.19)/.16)),t.dx=0,!i.landed&&n>=.225&&(i.landed=!0,r.emit("land",{x:t.x,z:t.z,good:!0})),n>.52&&(t.dive=null)}}var fa=class extends ua{constructor(t,e,i){super(Ie(Qt({},t),{enhanced:!0}),e,i)}get high(){var t;return this.incoming&&!!((t=this.f)!=null&&t.rise)}get sweetSpot(){return this.high?this.opt.motion?.098:.048:super.sweetSpot}get window(){return this.high?this.sweetSpot+.128:super.window}get inputLimit(){return this.high?this.sweetSpot+.17:super.inputLimit}get grace(){return this.high?.056:super.grace}swing(t,e,i={}){return this.high&&this.opt.simple&&(i=Ie(Qt({},i),{side:this.sideWanted})),super.swing(t,e,i)}strike(t,e,i,n,s,a,o={}){let c=!s&&!o.lob&&!o.drop&&!o.volley&&!o.smash;if(t===-1){if(this.wide=!1,this.count=(this.count||0)+1,c&&!this.p.net&&(this.ball.z<-6||!this.duel)){this.sideWanted=Math.sign(e)||1,this.wide=this.duel?Math.abs(e)>2.35:this.stats.tries%3===2;let l=this.sideWanted*(this.wide?4.05:Math.min(3.55,1.72+Math.abs(e))),h=this.warp?90+Math.min(12,this.stats.combo*2):this.practice&&this.failures>=2?76:this.opt.hard?102:90,u=$p(Qt({},this.ball),l,lt(i,7.3,8.8),h);u.sampler=Kp,o=Ie(Qt({},o),{path:u})}}else if(c&&!this.cpu.net&&this.ball.z>6){let l=Qp(this.ball,e,i,a,this.perfect,o.rim,!1);l.sampler=Jp,l.tn=l.netTime,o=Ie(Qt({},o),{path:l})}super.strike(t,e,i,n,s,a,o),t===1&&o.path&&(this.contactHold=.006+a*(this.perfect?.023:.01),this.reaction=this.opt.hard?.065:.105)}move(t,e){t===this.p&&this.high&&this.wide&&(this.runTo.x=.58*this.sideWanted),super.move(t,e),t===this.p&&(tf(this,t,this.high?this.intercept:null),t.load=this.high?lt((1.28-this.left)/.96,0,1):0,this.high&&!this.missed&&(t.wind=Math.max(t.wind,t.load),this.queued||(t.drive=0)))}};var ef=["#b2ecff","#79fcf6","#ffe197"],nf=["#0b3970","#343075","#8b3521"],Ul=["ALPINE GLOW","NEON BAY","GOLDEN COURT"],rf=[["M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z","M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12","M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23"],["M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z","M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1","M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35"],["M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28","M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25","M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28"]],Dl=[];function Nl(r){if(Dl[r])return Dl[r];let t=document.createElement("canvas");t.width=t.height=360;let e=t.getContext("2d"),i=nf[r],n=ef[r];e.scale(2,2),e.translate(90,90);let s=(o,c,l,h=1)=>{e.beginPath(),e.arc(0,0,o,0,2*Math.PI),c&&(e.fillStyle=c,e.fill()),l&&(e.strokeStyle=l,e.lineWidth=h,e.stroke())};s(87,n,i,2),s(81,null,i,4),s(57,null,i,2.5),e.strokeStyle=i,e.fillStyle=i,e.lineJoin="round",e.lineCap="round",e.save(),e.beginPath(),e.arc(0,0,53,0,2*Math.PI),e.clip();try{rf[r].forEach((o,c)=>{e.lineWidth=c===0?4.7:3.7,e.stroke(new Path2D(o))})}catch(o){e.font="bold 40px sans-serif",e.textAlign="center",e.fillText("0"+(r+1),0,14)}e.restore(),e.font='900 15px "Bahnschrift", "Arial", sans-serif',e.textAlign="center",e.textBaseline="middle";function a(o,c){for(let h=0;h<o.length;h++)e.save(),e.rotate(c*(h-(o.length-1)*.5)*.182),e.fillText(o[h],0,-c*68),e.restore()}a(Ul[r],1),a("RALLY  /  0"+(r+1),-1);for(let o of[-1,1]){e.save(),e.translate(o*68,0),e.beginPath(),e.moveTo(0,-8);for(let[c,l]of[[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])e.lineTo(c,l);e.closePath(),e.fill(),e.restore()}return Dl[r]=t,t}function Fl(r){try{return'<img class="badge" alt="'+Ul[r]+' \u7EAA\u5FF5\u7AE0" src="'+Nl(r).toDataURL("image/png")+'">'}catch(t){return'<span class="badge">'+Ul[r]+" \u2713</span>"}}var Hu=0,Mc=1,Wu=2;var bc=1,Ro=2,Fi=3,Ir=0,ti=1,Ce=2,wn=0,Bs=1,Sc=2,Tc=3,wc=4,Xu=5,Lr=100,ju=101,qu=102,Yu=103,Zu=104,Ju=200,Ku=201,$u=202,Qu=203,td=204,ed=205,id=206,nd=207,rd=208,sd=209,ad=210,od=211,ld=212,cd=213,hd=214,Po=0,Io=1,Lo=2,zs=3,Do=4,Uo=5,No=6,Fo=7,ud=0,dd=1,pd=2,en=0,fd=1,md=2,gd=3,vd=4,_d=5,xd=6,yd=7;var Ec=300,Dr=301,Wn=302,Oo=303,Bo=304,ks=306,yr=1e3,Mr=1001,br=1002,Li=1003,Md=1004;var Gs=1005;var Di=1006,zo=1007;var Xn=1008;var Oi=1009,Ac=1010,Cc=1011,Ur=1012,ko=1013,jn=1014,Si=1015,Nr=1016,Go=1017,Vo=1018,Fr=1020,Rc=35902,Pc=35899,bd=1021,Sd=1022,Ti=1023,Vs=1026,Hs=1027,Ho=1028,Wo=1029,Td=1030,Ic=1031;var Lc=1033,Xo=33776,jo=33777,qo=33778,Yo=33779,Dc=35840,Uc=35841,Nc=35842,Fc=35843,Oc=36196,Bc=37492,zc=37496,kc=37808,Gc=37809,Vc=37810,Hc=37811,Wc=37812,Xc=37813,jc=37814,qc=37815,Yc=37816,Zc=37817,Jc=37818,Kc=37819,$c=37820,Qc=37821,th=36492,eh=36494,ih=36495,nh=36283,rh=36284,sh=36285,ah=36286;var cs=2300,Va=2301,ka=2302,uc=2400,dc=2401,pc=2402;var wd=3201;var Ed=0,Ad=1,qn="",Be="srgb",Bn="srgb-linear",hs="linear",ne="srgb";var On=7680;var Cd=512,Rd=513,Pd=514,oh=515,Id=516,Ld=517,Dd=518,Ud=519,fc=35044;var lh="300 es",Qi=2e3,us=2001;var tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i!==void 0&&i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ga=Math.PI/180,Ha=180/Math.PI;function Or(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Le[255&r]+Le[r>>8&255]+Le[r>>16&255]+Le[r>>24&255]+"-"+Le[255&t]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[63&e|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[255&i]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function jt(r,t,e){return Math.max(t,Math.min(e,r))}function sf(r,t){return(r%t+t)%t}function Ol(r,t,e){return(1-e)*r+e*t}function Qr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return t[e+0]=c,t[e+1]=l,t[e+2]=h,void(t[e+3]=u);if(o===1)return t[e+0]=d,t[e+1]=p,t[e+2]=f,void(t[e+3]=g);if(u!==g||c!==d||l!==p||h!==f){let m=1-o,v=c*d+l*p+h*f+u*g,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let b=Math.sqrt(x),T=Math.atan2(b,v*_);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}let y=o*_;if(c=c*m+d*y,l=l*m+p*y,h=h*m+f*y,u=u*m+g*y,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return t[e]=o*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-o*p,t[e+2]=l*f+h*p+o*d-c*u,t[e+3]=h*f-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),p=c(n/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new C,gu=new yi,kt=class r{constructor(t,e,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l)}set(t,e,i,n,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],v=n[6],_=n[1],x=n[4],y=n[7],b=n[2],T=n[5],P=n[8];return s[0]=a*g+o*_+c*b,s[3]=a*m+o*x+c*T,s[6]=a*v+o*y+c*P,s[1]=l*g+h*_+u*b,s[4]=l*m+h*x+u*T,s[7]=l*v+h*y+u*P,s[2]=d*g+p*_+f*b,s[5]=d*m+p*x+f*T,s[8]=d*v+p*y+f*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=u*g,t[1]=(n*l-h*i)*g,t[2]=(o*i-n*a)*g,t[3]=d*g,t[4]=(h*e-n*c)*g,t[5]=(n*s-o*e)*g,t[6]=p*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new kt;function ch(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Nd(){let r=ds("canvas");return r.style.display="block",r}var vu={};function Sr(r){r in vu||(vu[r]=!0,console.warn(r))}function Fd(r,t,e){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}},e)})}var _u=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let r={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ne&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=xr(n.r),n.g=xr(n.g),n.b=xr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?hs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Bn]:{primaries:t,whitePoint:i,transfer:hs,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}var te=af();function $i(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function xr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var or,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=ds("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ds("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*$i(s[a]/255);return i.putImageData(n,0,0),e}if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(255*$i(e[i]/255)):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},of=0,Tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(kl(n[a].image)):s.push(kl(n[a]))}else s=kl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function kl(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Wa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,Gl=new C,ze=class r extends tn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Or(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i:console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case Mr:t.x=t.x<0?0:1;break;case br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case Mr:t.y=t.y<0?0:1;break;case br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null,ze.DEFAULT_MAPPING=Ec,ze.DEFAULT_ANISOTROPY=1;var le=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],g=c[2],m=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(p+1)/2,b=(v+1)/2,T=(h+d)/4,P=(u+g)/4,D=(f+m)/4;return x>y&&x>b?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=P/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=T/n,s=D/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=P/s,n=D/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new ze(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ps=class extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),ga.subVectors(this.max,ts),lr.subVectors(t.a,ts),cr.subVectors(t.b,ts),hr.subVectors(t.c,ts),dn.subVectors(cr,lr),pn.subVectors(hr,cr),Dn.subVectors(lr,hr);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Dn.z,Dn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Dn.z,0,-Dn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Dn.y,Dn.x,0];return!!Vl(e,lr,cr,hr,ga)&&(e=[1,0,0,0,1,0,0,0,1],!!Vl(e,lr,cr,hr,ga)&&(va.crossVectors(dn,pn),e=[va.x,va.y,va.z],Vl(e,lr,cr,hr,ga)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(vi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new C,new C,new C,new C,new C,new C,new C,new C],vi=new C,ma=new ri,lr=new C,cr=new C,hr=new C,dn=new C,pn=new C,Dn=new C,ts=new C,ga=new C,va=new C,Un=new C;function Vl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Un.fromArray(r,s);let o=n.x*Math.abs(Un.x)+n.y*Math.abs(Un.y)+n.z*Math.abs(Un.z),c=t.dot(Un),l=e.dot(Un),h=i.dot(Un);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cf=new ri,es=new C,Hl=new C,si=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);let e=es.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=.5*(i-this.radius);this.center.addScaledVector(es,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Hl)),this.expandByPoint(es.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new C,Wl=new C,_a=new C,fn=new C,Xl=new C,xa=new C,jl=new C,zn=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),fn.copy(this.origin).sub(Wl);let s=.5*t.distanceTo(e),a=-this.direction.dot(_a),o=fn.dot(this.direction),c=-fn.dot(_a),l=fn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wl).addScaledVector(_a,d),p}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,e)))}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,s){Xl.subVectors(e,t),xa.subVectors(i,t),jl.crossVectors(Xl,xa);let a,o=this.direction.dot(jl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fn.subVectors(this.origin,t);let c=a*this.direction.dot(xa.crossVectors(fn,xa));if(c<0)return null;let l=a*this.direction.dot(Xl.cross(fn));if(l<0||c+l>o)return null;let h=-a*fn.dot(jl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class r{constructor(t,e,i,n,s,a,o,c,l,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l,h,u,d,p,f,g,m)}set(t,e,i,n,s,a,o,c,l,h,u,d,p,f,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=f+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,g=l*u;e[0]=d+g*o,e[4]=f*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-f,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,f=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,p=a*l,f=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,uf)}lookAt(t,e,i){let n=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),mn.crossVectors(i,Ze),mn.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),mn.crossVectors(i,Ze)),mn.normalize(),ya.crossVectors(Ze,mn),n[0]=mn.x,n[4]=ya.x,n[8]=Ze.x,n[1]=mn.y,n[5]=ya.y,n[9]=Ze.y,n[2]=mn.z,n[6]=ya.z,n[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],_=i[3],x=i[7],y=i[11],b=i[15],T=n[0],P=n[4],D=n[8],R=n[12],O=n[1],G=n[5],N=n[9],W=n[13],z=n[2],H=n[6],Y=n[10],it=n[14],K=n[3],vt=n[7],Mt=n[11],ct=n[15];return s[0]=a*T+o*O+c*z+l*K,s[4]=a*P+o*G+c*H+l*vt,s[8]=a*D+o*N+c*Y+l*Mt,s[12]=a*R+o*W+c*it+l*ct,s[1]=h*T+u*O+d*z+p*K,s[5]=h*P+u*G+d*H+p*vt,s[9]=h*D+u*N+d*Y+p*Mt,s[13]=h*R+u*W+d*it+p*ct,s[2]=f*T+g*O+m*z+v*K,s[6]=f*P+g*G+m*H+v*vt,s[10]=f*D+g*N+m*Y+v*Mt,s[14]=f*R+g*W+m*it+v*ct,s[3]=_*T+x*O+y*z+b*K,s[7]=_*P+x*G+y*H+b*vt,s[11]=_*D+x*N+y*Y+b*Mt,s[15]=_*R+x*W+y*it+b*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14];return t[3]*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*p-i*c*p)+t[7]*(+e*c*p-e*l*d+s*a*d-n*a*p+n*l*h-s*c*h)+t[11]*(+e*l*u-e*o*p-s*a*u+i*a*p+s*o*h-i*l*h)+t[15]*(-n*o*h-e*c*u+e*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],g=t[13],m=t[14],v=t[15],_=u*m*l-g*d*l+g*c*p-o*m*p-u*c*v+o*d*v,x=f*d*l-h*m*l-f*c*p+a*m*p+h*c*v-a*d*v,y=h*g*l-f*u*l+f*o*p-a*g*p-h*o*v+a*u*v,b=f*u*c-h*g*c-f*o*d+a*g*d+h*o*m-a*u*m,T=e*_+i*x+n*y+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=_*P,t[1]=(g*d*s-u*m*s-g*n*p+i*m*p+u*n*v-i*d*v)*P,t[2]=(o*m*s-g*c*s+g*n*l-i*m*l-o*n*v+i*c*v)*P,t[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*p-i*c*p)*P,t[4]=x*P,t[5]=(h*m*s-f*d*s+f*n*p-e*m*p-h*n*v+e*d*v)*P,t[6]=(f*c*s-a*m*s-f*n*l+e*m*l+a*n*v-e*c*v)*P,t[7]=(a*d*s-h*c*s+h*n*l-e*d*l-a*n*p+e*c*p)*P,t[8]=y*P,t[9]=(f*u*s-h*g*s-f*i*p+e*g*p+h*i*v-e*u*v)*P,t[10]=(a*g*s-f*o*s+f*i*l-e*g*l-a*i*v+e*o*v)*P,t[11]=(h*o*s-a*u*s-h*i*l+e*u*l+a*i*p-e*o*p)*P,t[12]=b*P,t[13]=(h*g*n-f*u*n+f*i*d-e*g*d-h*i*m+e*u*m)*P,t[14]=(f*o*n-a*g*n-f*i*c+e*g*c+a*i*m-e*o*m)*P,t[15]=(a*u*n-h*o*n+h*i*c-e*u*c-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,_=c*l,x=c*h,y=c*u,b=i.x,T=i.y,P=i.z;return n[0]=(1-(g+v))*b,n[1]=(p+y)*b,n[2]=(f-x)*b,n[3]=0,n[4]=(p-y)*T,n[5]=(1-(d+v))*T,n[6]=(m+_)*T,n[7]=0,n[8]=(f+x)*P,n[9]=(m-_)*P,n[10]=(1-(d+g))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=ur.set(n[0],n[1],n[2]).length(),a=ur.set(n[4],n[5],n[6]).length(),o=ur.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],_i.copy(this);let c=1/s,l=1/a,h=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=l,_i.elements[5]*=l,_i.elements[6]*=l,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,g;if(c)f=s/(a-s),g=a*s/(a-s);else if(o===Qi)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==us)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,g;if(c)f=1/(a-s),g=a/(a-s);else if(o===Qi)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==us)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ur=new C,_i=new Ot,hf=new C(0,0,0),uf=new C(1,1,1),mn=new C,ya=new C,Ze=new C,yu=new Ot,Mu=new yi,$e=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},df=0,bu=new C,dr=new yi,qi=new Ot,Ma=new C,is=new C,pf=new C,ff=new yi,Su=new C(1,0,0),Tu=new C(0,1,0),wu=new C(0,0,1),Eu={type:"added"},mf={type:"removed"},pr={type:"childadded",child:null},ql={type:"childremoved",child:null},Ee=class r extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new C,e=new $e,i=new yi,n=new C(1,1,1);e._onChange(function(){i.setFromEuler(e,!1)}),i._onChange(function(){e.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ot},normalMatrix:{value:new kt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ma.copy(t):Ma.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(is,Ma,this.up):qi.lookAt(Ma,is,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),dr.setFromRotationMatrix(qi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ie(Qt({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>Qt({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Ee.DEFAULT_UP=new C(0,1,0),Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new C,Yi=new C,Yl=new C,Zi=new C,fr=new C,mr=new C,Au=new C,Zl=new C,Jl=new C,Kl=new C,$l=new le,Ql=new le,tc=new le,Ji=class r{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),xi.subVectors(t,e),n.cross(xi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){xi.subVectors(n,e),Yi.subVectors(i,e),Yl.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(Yi),c=xi.dot(Yl),l=Yi.dot(Yi),h=Yi.dot(Yl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return s.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zi)!==null&&Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,n,s,a,o,c){return this.getBarycoord(t,e,i,n,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zi.x),c.addScaledVector(a,Zi.y),c.addScaledVector(o,Zi.z),c)}static getInterpolatedAttribute(t,e,i,n,s,a){return $l.setScalar(0),Ql.setScalar(0),tc.setScalar(0),$l.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector($l,s.x),a.addScaledVector(Ql,s.y),a.addScaledVector(tc,s.z),a}static isFrontFacing(t,e,i,n){return xi.subVectors(i,e),Yi.subVectors(t,e),xi.cross(Yi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),.5*xi.cross(Yi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;fr.subVectors(n,i),mr.subVectors(s,i),Zl.subVectors(t,i);let c=fr.dot(Zl),l=mr.dot(Zl);if(c<=0&&l<=0)return e.copy(i);Jl.subVectors(t,n);let h=fr.dot(Jl),u=mr.dot(Jl);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(fr,a);Kl.subVectors(t,s);let p=fr.dot(Kl),f=mr.dot(Kl);if(f>=0&&p<=f)return e.copy(s);let g=p*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(mr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Au.subVectors(s,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(Au,o);let v=1/(m+g+d);return a=g*v,o=d*v,e.copy(i).addScaledVector(fr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ba={h:0,s:0,l:0};function ec(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=sf(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=ec(a,s,t+1/3),this.g=ec(a,s,t),this.b=ec(a,s,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Be){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return te.workingToColorSpace(De.copy(this),t),65536*Math.round(jt(255*De.r,0,255))+256*Math.round(jt(255*De.g,0,255))+Math.round(jt(255*De.b,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(De.copy(this),e);let i=De.r,n=De.g,s=De.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Be){te.workingToColorSpace(De.copy(this),t);let e=De.r,i=De.g,n=De.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(ba);let i=Ol(gn.h,ba.h,e),n=Ol(gn.s,ba.s,e),s=Ol(gn.l,ba.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Bt;Bt.NAMES=Od;var gf=0,yn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kg=vf();function vf(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var xe=new C,Sa=new rt,_f=0,Ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var ms=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gs=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ct=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},xf=0,ni=new Ot,ic=new Ee,gr=new C,Je=new ri,ns=new ri,we=new C,ce=class r extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Je.min,ns.min),Je.expandByPoint(we),we.addVectors(Je.max,ns.max),Je.expandByPoint(we)):(Je.expandByPoint(ns.min),Je.expandByPoint(ns.max))}Je.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)we.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(we));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)we.fromBufferAttribute(o,l),c&&(gr.fromBufferAttribute(t,l),we.add(gr)),n=Math.max(n,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<i.count;D++)o[D]=new C,c[D]=new C;let l=new C,h=new C,u=new C,d=new rt,p=new rt,f=new rt,g=new C,m=new C;function v(D,R,O){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,O),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,R),f.fromBufferAttribute(s,O),h.sub(l),u.sub(l),p.sub(d),f.sub(d);let G=1/(p.x*f.y-f.x*p.y);isFinite(G)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(G),o[D].add(g),o[R].add(g),o[O].add(g),c[D].add(m),c[R].add(m),c[O].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,R=_.length;D<R;++D){let O=_[D],G=O.start;for(let N=G,W=G+O.count;N<W;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new C,y=new C,b=new C,T=new C;function P(D){b.fromBufferAttribute(n,D),T.copy(b);let R=o[D];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),y.crossVectors(T,R);let O=y.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,O)}for(let D=0,R=_.length;D<R;++D){let O=_[D],G=O.start;for(let N=G,W=G+O.count;N<W;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(3*e.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let g=0,m=c.length;g<m;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let v=0;v<h;v++)d[f++]=l[p++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=t(n[o],i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=t(l[h],i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Ot,Nn=new zn,Ta=new si,Ru=new C,wa=new C,Ea=new C,Aa=new C,nc=new C,Ca=new C,Pu=new C,Ra=new C,se=class extends Ee{constructor(t=new ce,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Ca.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(nc.fromBufferAttribute(u,t),a?Ca.addScaledVector(nc,h):Ca.addScaledVector(nc.sub(e),h))}e.add(Ca)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Nn.copy(t.ray).recast(t.near),Ta.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(Ta,Ru)===null||Nn.origin.distanceToSquared(Ru)>(t.far-t.near)**2))return;Cu.copy(s).invert(),Nn.copy(t.ray).applyMatrix4(Cu),i.boundingBox!==null&&Nn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,e,Nn)}}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Pa(this,v,t,i,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Pa(this,a,t,i,l,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),e.push(n));else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Pa(this,v,t,i,l,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);f<g;f+=3)n=Pa(this,a,t,i,l,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}};function Pa(r,t,e,i,n,s,a,o,c,l){r.getVertexPosition(o,wa),r.getVertexPosition(c,Ea),r.getVertexPosition(l,Aa);let h=(function(u,d,p,f,g,m,v,_){let x;if(x=d.side===1?f.intersectTriangle(v,m,g,!0,_):f.intersectTriangle(g,m,v,d.side===0,_),x===null)return null;Ra.copy(_),Ra.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Ra);return y<p.near||y>p.far?null:{distance:y,point:Ra.clone(),object:u}})(r,t,e,i,wa,Ea,Aa,Pu);if(h){let u=new C;Ji.getBarycoord(Pu,wa,Ea,Aa,u),n&&(h.uv=Ji.getInterpolatedAttribute(n,o,c,l,u,new rt)),s&&(h.uv1=Ji.getInterpolatedAttribute(s,o,c,l,u,new rt)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Ji.getNormal(wa,Ea,Aa,d.normal),h.face=d,h.barycoord=u}return h}var Mi=class r extends ce{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function f(g,m,v,_,x,y,b,T,P,D,R){let O=y/P,G=b/D,N=y/2,W=b/2,z=T/2,H=P+1,Y=D+1,it=0,K=0,vt=new C;for(let Mt=0;Mt<Y;Mt++){let ct=Mt*G-W;for(let Rt=0;Rt<H;Rt++){let st=Rt*O-N;vt[g]=st*_,vt[m]=ct*x,vt[v]=z,l.push(vt.x,vt.y,vt.z),vt[g]=0,vt[m]=0,vt[v]=T>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Rt/P),u.push(1-Mt/D),it+=1}}for(let Mt=0;Mt<D;Mt++)for(let ct=0;ct<P;ct++){let Rt=d+ct+H*Mt,st=d+ct+H*(Mt+1),ot=d+(ct+1)+H*(Mt+1),at=d+(ct+1)+H*Mt;c.push(Rt,st,at),c.push(st,ot,at),K+=6}o.addGroup(p,K,R),p+=K,d+=it}f("z","y","x",-1,-1,i,e,t,a,s,0),f("z","y","x",1,-1,i,e,-t,a,s,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,s,4),f("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ne(r){let t={};for(let e=0;e<r.length;e++){let i=Yn(r[e]);for(let n in i)t[n]=i[n]}return t}function hh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Bd={clone:Yn,merge:Ne},bi=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yn(t.uniforms),this.uniformsGroups=(function(e){let i=[];for(let n=0;n<e.length;n++)i.push(e[n].clone());return i})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},wr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new C,Iu=new rt,Lu=new rt,Ue=class extends wr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Ha*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Ga*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Ha*Math.atan(Math.tan(.5*Ga*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Ga*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vr=-90,qa=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ue(vr,1,t,e);n.layers=this.layers,this.add(n);let s=new Ue(vr,1,t,e);s.layers=this.layers,this.add(s);let a=new Ue(vr,1,t,e);a.layers=this.layers,this.add(a);let o=new Ue(vr,1,t,e);o.layers=this.layers,this.add(o);let c=new Ue(vr,1,t,e);c.layers=this.layers,this.add(c);let l=new Ue(vr,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(t!==us)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vs=class extends ze{constructor(t=[],e=301,i,n,s,a,o,c,l,h){super(t,e,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mi(5,5,5),s=new bi({name:"CubemapFromEquirect",uniforms:Yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let a=new se(n,s),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Di),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Ki=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},yf={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var _s=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $g=new C;var Qg=new C,t0=new C,e0=new C,i0=new rt,n0=new rt,r0=new Ot,s0=new C,a0=new C,o0=new C,l0=new rt,c0=new rt,h0=new rt;var u0=new C,d0=new C;var p0=new C,f0=new le,m0=new le,g0=new C,v0=new Ot,_0=new C,x0=new si,y0=new Ot,M0=new zn;var Za=class extends ze{constructor(t=null,e=1,i=1,n,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new Ot,S0=new Ot;var xs=class extends Ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new Ot,Du=new Ot,Ia=[],Uu=new ri,Mf=new Ot,rs=new se,ss=new si,ys=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),Uu.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),ss.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=t*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(i),t.ray.intersectsSphere(ss)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,_r),Du.multiplyMatrices(i,_r),rs.matrixWorld=Du,rs.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let c=Ia[a];c.instanceId=s,c.object=this,e.push(c)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(n*this.count),n,this.count,Ho,Si));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rc=new C,bf=new C,Sf=new kt,Pi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=rc.subVectors(i,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(rc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sf.getNormalMatrix(t),n=this.coplanarPoint(rc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new si,Tf=new rt(.5,.5),La=new C,Mn=class{constructor(t=new Pi,e=new Pi,i=new Pi,n=new Pi,s=new Pi,a=new Pi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],g=s[9],m=s[10],v=s[11],_=s[12],x=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-a,p-h,v-f,b-_).normalize(),n[1].setComponents(l+a,p+h,v+f,b+_).normalize(),n[2].setComponents(l+o,p+u,v+g,b+x).normalize(),n[3].setComponents(l-o,p-u,v-g,b-x).normalize(),i)n[4].setComponents(c,d,m,y).normalize(),n[5].setComponents(l-c,p-d,v-m,b-y).normalize();else if(n[4].setComponents(l-c,p-d,v-m,b-y).normalize(),e===Qi)n[5].setComponents(l+c,p+d,v+m,b+y).normalize();else{if(e!==us)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(c,d,m,y).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=Tf.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Ot,Ri=new Mn,Ja=class r{constructor(){this.coordinateSystem=Qi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.containsPoint(t))return!0}return!1}clone(){return new r}};var mc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},T0=new Ot,w0=new Bt(1,1,1),E0=new Mn,A0=new Ja,C0=new ri,R0=new si,P0=new C,I0=new C,L0=new C,D0=new mc,U0=new se;var N0=new C,F0=new C,O0=new Ot,B0=new zn,z0=new si,k0=new C,G0=new C;var V0=new C,H0=new C;var W0=new Ot,X0=new zn,j0=new si,q0=new C;var Ms=class extends ze{constructor(t,e,i,n,s,a,o,c,l){super(t,e,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends ze{constructor(t,e,i=1014,n,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Vs&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ss=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ka=class r extends ce{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=2*i+s,g=n+1,m=new C,v=new C;for(let _=0;_<=f;_++){let x=0,y=0,b=0,T=0;if(_<=i){let R=_/i,O=R*Math.PI/2;y=-h-t*Math.cos(O),b=t*Math.sin(O),T=-t*Math.cos(O),x=R*u}else if(_<=i+s){let R=(_-i)/s;y=R*e-h,b=t,T=0,x=u+R*d}else{let R=(_-i-s)/i,O=R*Math.PI/2;y=h+t*Math.sin(O),b=t*Math.cos(O),T=t*Math.sin(O),x=u+d+R*u}let P=Math.max(0,Math.min(1,x/p)),D=0;_===0?D=.5/n:_===f&&(D=-.5/n);for(let R=0;R<=n;R++){let O=R/n,G=O*Math.PI*2,N=Math.sin(G),W=Math.cos(G);v.x=-b*W,v.y=y,v.z=b*N,o.push(v.x,v.y,v.z),m.set(-b*W,T,b*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(O+D,P)}if(_>0){let R=(_-1)*g;for(let O=0;O<n;O++){let G=R+O,N=R+O+1,W=_*g+O,z=_*g+O+1;a.push(G,N,W),a.push(N,z,W)}}}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$a=class r extends ce{constructor(t=1,e=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],c=[],l=new C,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class r extends ce{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,v=0;function _(x){let y=f,b=new rt,T=new C,P=0,D=x===!0?t:e,R=x===!0?1:-1;for(let G=1;G<=n;G++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),f++;let O=f;for(let G=0;G<=n;G++){let N=G/n*c+o,W=Math.cos(N),z=Math.sin(N);T.x=D*z,T.y=m*R,T.z=D*W,u.push(T.x,T.y,T.z),d.push(0,R,0),b.x=.5*W+.5,b.y=.5*z*R+.5,p.push(b.x,b.y),f++}for(let G=0;G<n;G++){let N=y+G,W=O+G;x===!0?h.push(W,W+1,N):h.push(W+1,W,N),P+=3}l.addGroup(v,P,x===!0?1:2),v+=P}(function(){let x=new C,y=new C,b=0,T=(e-t)/i;for(let P=0;P<=s;P++){let D=[],R=P/s,O=R*(e-t)+t;for(let G=0;G<=n;G++){let N=G/n,W=N*c+o,z=Math.sin(W),H=Math.cos(W);y.x=O*z,y.y=-R*i+m,y.z=O*H,u.push(y.x,y.y,y.z),x.set(z,T,H).normalize(),d.push(x.x,x.y,x.z),p.push(N,1-R),D.push(f++)}g.push(D)}for(let P=0;P<n;P++)for(let D=0;D<s;D++){let R=g[D][P],O=g[D+1][P],G=g[D+1][P+1],N=g[D][P+1];(t>0||D!==0)&&(h.push(R,O,N),b+=3),(e>0||D!==s-1)&&(h.push(O,G,N),b+=3)}l.addGroup(v,b,0),v+=b})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class r extends kn{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bn=class r extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];function o(p,f,g,m){let v=m+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let y=p.clone().lerp(g,x/v),b=f.clone().lerp(g,x/v),T=v-x;for(let P=0;P<=T;P++)_[x][P]=P===0&&x===v?y:y.clone().lerp(b,P/T)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let b=Math.floor(y/2);y%2==0?(c(_[x][b+1]),c(_[x+1][b]),c(_[x][b])):(c(_[x][b+1]),c(_[x+1][b+1]),c(_[x+1][b]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,f){let g=3*p;f.x=t[g+0],f.y=t[g+1],f.z=t[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new C,g=new C,m=new C;for(let v=0;v<e.length;v+=3)l(e[v+0],f),l(e[v+1],g),l(e[v+2],m),o(f,g,m,p)})(n),(function(p){let f=new C;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(i),(function(){let p=new C;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new C,g=new C,m=new C,v=new C,_=new rt,x=new rt,y=new rt;for(let b=0,T=0;b<s.length;b+=9,T+=6){f.set(s[b+0],s[b+1],s[b+2]),g.set(s[b+3],s[b+4],s[b+5]),m.set(s[b+6],s[b+7],s[b+8]),_.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=u(v);h(_,T+0,f,P),h(x,T+2,g,P),h(y,T+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],_=Math.max(g,m,v),x=Math.min(g,m,v);_>.9&&x<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(s.slice(),3)),this.setAttribute("uv",new Ct(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},to=class r extends bn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Da=new C,Ua=new C,sc=new C,Na=new Ji,eo=class extends ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),s=Math.cos(Ga*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:v}=Na;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Na.getNormal(sc),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],b=u[x],T=Na[h[_]],P=Na[h[x]],D=`${y}_${b}`,R=`${b}_${y}`;R in d&&d[R]?(sc.dot(d[R].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(P.x,P.y,P.z)),d[R]=null):D in d||(d[D]={index0:l[_],index1:l[x],normal:sc.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Da.fromBufferAttribute(o,g),Ua.fromBufferAttribute(o,m),p.push(Da.x,Da.y,Da.z),p.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Ct(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;a=e||t*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=e||(a.isVector2?new rt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],s=[],a=[],o=new C,c=new Ot;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(jt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(jt(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let f=1;f<=t;f++)s[f].applyMatrix4(c.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ar=class extends Qe{constructor(t=0,e=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){let i=e,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Ar{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let r=0,t=0,e=0,i=0;function n(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+t*s+e*a+i*(a*s)}}}var Fa=new C,ac=new uh,oc=new uh,lc=new uh,Sn=class extends Qe{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(Fa.subVectors(n[0],n[1]).add(n[0]),o=Fa);let u=n[l%s],d=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(Fa.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),ac.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,f,g,m),oc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,f,g,m),lc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),oc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),lc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(ac.calc(h),oc.calc(h),lc.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nu(r,t,e,i,n){let s=.5*(i-t),a=.5*(n-e),o=r*r;return(2*e-2*i+s+a)*(r*o)+(-3*e+3*i-2*s-a)*o+s*r+e}function os(r,t,e,i){return(function(n,s){let a=1-n;return a*a*s})(r,t)+(function(n,s){return 2*(1-n)*n*s})(r,e)+(function(n,s){return n*n*s})(r,i)}function ls(r,t,e,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ts=class extends Qe{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ls(t,n.x,s.x,a.x,o.x),ls(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends Qe{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ls(t,n.x,s.x,a.x,o.x),ls(t,n.y,s.y,a.y,o.y),ls(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ws=class extends Qe{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Qe{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends Qe{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(os(t,n.x,s.x,a.x),os(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},As=class extends Qe{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(os(t,n.x,s.x,a.x),os(t,n.y,s.y,a.y),os(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends Qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Nu(o,c.x,l.x,h.x,u.x),Nu(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},so=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:Sn,CubicBezierCurve:Ts,CubicBezierCurve3:no,EllipseCurve:Ar,LineCurve:ws,LineCurve3:ro,QuadraticBezierCurve:Es,QuadraticBezierCurve3:As,SplineCurve:Cs}),ao=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new so[n.type]().fromJSON(n))}return this}},Rs=class extends ao{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ws(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Es(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){let o=new Ts(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Cs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,s,a,o,c),this}absellipse(t,e,i,n,s,a,o,c){let l=new Ar(t,e,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ps=class extends Rs{constructor(t){super(t),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Rs().fromJSON(n))}return this}};function wf(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Fu(r,0,n,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=(function(h,u,d,p){let f=[];for(let g=0,m=u.length;g<m;g++){let v=Fu(h,u[g]*p,g<m-1?u[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),f.push(Df(v))}f.sort(Pf);for(let g=0;g<f.length;g++)d=If(f[g],d);return d})(r,t,s,e)),r.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<n;d+=e){let p=r[d],f=r[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Is(s,a,e,o,c,l,0),a}function Fu(r,t,e,i,n){let s;if(n===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=Ou(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Ou(a/i|0,r[a],r[a+1],s);return s&&Cr(s,s.next)&&(Ds(s),s=s.next),s}function Gn(r,t){if(!r)return r;t||(t=r);let e,i=r;do if(e=!1,i.steiner||!Cr(i,i.next)&&fe(i.prev,i,i.next)!==0)i=i.next;else{if(Ds(i),i=t=i.prev,i===i.next)break;e=!0}while(e||i!==t);return t}function Is(r,t,e,i,n,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=gc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let _=null;for(f=0;v;){f++;let x=v,y=0;for(let T=0;T<g&&(y++,x=x.nextZ,x);T++);let b=g;for(;y>0||b>0&&x;)y!==0&&(b===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,y--):(m=x,x=x.nextZ,b--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;v=x}_.nextZ=null,g*=2}while(f>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Af(r,i,n,s):Ef(r))t.push(c.i,r.i,l.i),Ds(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Is(r=Cf(Gn(r),t),t,e,i,n,s,2):a===2&&Rf(r,t,e,i,n,s):Is(Gn(r),t,e,i,n,s,1);break}}}function Ef(r){let t=r.prev,e=r,i=r.next;if(fe(t,e,i)>=0)return!1;let n=t.x,s=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),p=Math.max(o,c,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&as(n,o,s,c,a,l,f.x,f.y)&&fe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Af(r,t,e,i){let n=r.prev,s=r,a=r.next;if(fe(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),g=Math.max(o,c,l),m=Math.max(h,u,d),v=gc(p,f,t,e,i),_=gc(g,m,t,e,i),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&as(o,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&as(o,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cf(r,t){let e=r;do{let i=e.prev,n=e.next.next;!Cr(i,n)&&kd(i,e,e.next,n)&&Ls(i,n)&&Ls(n,i)&&(t.push(i.i,e.i,n.i),Ds(e),Ds(e.next),e=r=n),e=e.next}while(e!==r);return Gn(e)}function Rf(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uf(a,o)){let c=Gd(a,o);return a=Gn(a,a.next),c=Gn(c,c.next),Is(a,t,e,i,n,s,0),void Is(c,t,e,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Pf(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function If(r,t){let e=(function(n,s){let a=s,o=n.x,c=n.y,l,h=-1/0;if(Cr(n,a))return a;do{if(Cr(n,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&zd(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Ls(a,n)&&(g<f||g===f&&(a.x>l.x||a.x===l.x&&Lf(l,a)))&&(l=a,f=g)}a=a.next}while(a!==u);return l})(r,t);if(!e)return t;let i=Gd(e,r);return Gn(i,i.next),Gn(e,e.next)}function Lf(r,t){return fe(r.prev,r,t.prev)<0&&fe(t.next,r,r.next)<0}function gc(r,t,e,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*n|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Df(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function zd(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function as(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&zd(r,t,e,i,n,s,a,o)}function Uf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,i){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==i.i&&n.next.i!==i.i&&kd(n,n.next,e,i))return!0;n=n.next}while(n!==e);return!1})(r,t)&&(Ls(r,t)&&Ls(t,r)&&(function(e,i){let n=e,s=!1,a=(e.x+i.x)/2,o=(e.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==e);return s})(r,t)&&(fe(r.prev,r,t.prev)||fe(r,t.prev,t))||Cr(r,t)&&fe(r.prev,r,r.next)>0&&fe(t.prev,t,t.next)>0)}function fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Cr(r,t){return r.x===t.x&&r.y===t.y}function kd(r,t,e,i){let n=Ba(fe(r,t,e)),s=Ba(fe(r,t,i)),a=Ba(fe(e,i,r)),o=Ba(fe(e,i,t));return n!==s&&a!==o||!(n!==0||!Oa(r,e,t))||!(s!==0||!Oa(r,i,t))||!(a!==0||!Oa(e,r,i))||!(o!==0||!Oa(e,t,i))}function Oa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ba(r){return r>0?1:r<0?-1:0}function Ls(r,t){return fe(r.prev,r,r.next)<0?fe(r,t,r.next)>=0&&fe(r,r.prev,t)>=0:fe(r,t,r.prev)<0||fe(r,r.next,t)<0}function Gd(r,t){let e=vc(r.i,r.x,r.y),i=vc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ou(r,t,e,i){let n=vc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ds(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function vc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _c=class{static triangulate(t,e,i=2){return wf(t,e,i)}},Ii=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return .5*i}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Bu(t),zu(i,t);let a=t.length;e.forEach(Bu);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,zu(i,e[c]);let o=_c.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Bu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function zu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var oo=class r extends ce{constructor(t=new Ps([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let o=0,c=t.length;o<c;o++)a(t[o]);function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Nf,x,y,b,T,P,D=!1;v&&(x=v.getSpacedPoints(h),D=!0,d=!1,y=v.computeFrenetFrames(h,!1),b=new C,T=new C,P=new C),d||(m=0,p=0,f=0,g=0);let R=o.extractPoints(l),O=R.shape,G=R.holes;if(!Ii.isClockWise(O)){O=O.reverse();for(let L=0,M=G.length;L<M;L++){let A=G[L];Ii.isClockWise(A)&&(G[L]=A.reverse())}}function N(L){let M=10000000000000001e-36,A=L[0];for(let U=1;U<=L.length;U++){let I=U%L.length,j=L[I],k=j.x-A.x,V=j.y-A.y,tt=k*k+V*V,dt=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(A.x),Math.abs(A.y));tt<=M*dt*dt?(L.splice(I,1),U--):A=j}}N(O),G.forEach(N);let W=G.length,z=O;for(let L=0;L<W;L++){let M=G[L];O=O.concat(M)}function H(L,M,A){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(M,A)}let Y=O.length;function it(L,M,A){let U,I,j,k=L.x-M.x,V=L.y-M.y,tt=A.x-L.x,dt=A.y-L.y,et=k*k+V*V,ft=k*dt-V*tt;if(Math.abs(ft)>Number.EPSILON){let mt=Math.sqrt(et),wt=Math.sqrt(tt*tt+dt*dt),At=M.x-V/mt,Kt=M.y+k/mt,$t=((A.x-dt/wt-At)*dt-(A.y+tt/wt-Kt)*tt)/(k*dt-V*tt);U=At+k*$t-L.x,I=Kt+V*$t-L.y;let pt=U*U+I*I;if(pt<=2)return new rt(U,I);j=Math.sqrt(pt/2)}else{let mt=!1;k>Number.EPSILON?tt>Number.EPSILON&&(mt=!0):k<-Number.EPSILON?tt<-Number.EPSILON&&(mt=!0):Math.sign(V)===Math.sign(dt)&&(mt=!0),mt?(U=-V,I=k,j=Math.sqrt(et)):(U=k,I=V,j=Math.sqrt(et/2))}return new rt(U/j,I/j)}let K=[];for(let L=0,M=z.length,A=M-1,U=L+1;L<M;L++,A++,U++)A===M&&(A=0),U===M&&(U=0),K[L]=it(z[L],z[A],z[U]);let vt=[],Mt,ct,Rt=K.concat();for(let L=0,M=W;L<M;L++){let A=G[L];Mt=[];for(let U=0,I=A.length,j=I-1,k=U+1;U<I;U++,j++,k++)j===I&&(j=0),k===I&&(k=0),Mt[U]=it(A[U],A[j],A[k]);vt.push(Mt),Rt=Rt.concat(Mt)}if(m===0)ct=Ii.triangulateShape(z,G);else{let L=[],M=[];for(let A=0;A<m;A++){let U=A/m,I=p*Math.cos(U*Math.PI/2),j=f*Math.sin(U*Math.PI/2)+g;for(let k=0,V=z.length;k<V;k++){let tt=H(z[k],K[k],j);Et(tt.x,tt.y,-I),U===0&&L.push(tt)}for(let k=0,V=W;k<V;k++){let tt=G[k];Mt=vt[k];let dt=[];for(let et=0,ft=tt.length;et<ft;et++){let mt=H(tt[et],Mt[et],j);Et(mt.x,mt.y,-I),U===0&&dt.push(mt)}U===0&&M.push(dt)}}ct=Ii.triangulateShape(L,M)}let st=ct.length,ot=f+g;for(let L=0;L<Y;L++){let M=d?H(O[L],Rt[L],ot):O[L];D?(T.copy(y.normals[0]).multiplyScalar(M.x),b.copy(y.binormals[0]).multiplyScalar(M.y),P.copy(x[0]).add(T).add(b),Et(P.x,P.y,P.z)):Et(M.x,M.y,0)}for(let L=1;L<=h;L++)for(let M=0;M<Y;M++){let A=d?H(O[M],Rt[M],ot):O[M];D?(T.copy(y.normals[L]).multiplyScalar(A.x),b.copy(y.binormals[L]).multiplyScalar(A.y),P.copy(x[L]).add(T).add(b),Et(P.x,P.y,P.z)):Et(A.x,A.y,u/h*L)}for(let L=m-1;L>=0;L--){let M=L/m,A=p*Math.cos(M*Math.PI/2),U=f*Math.sin(M*Math.PI/2)+g;for(let I=0,j=z.length;I<j;I++){let k=H(z[I],K[I],U);Et(k.x,k.y,u+A)}for(let I=0,j=G.length;I<j;I++){let k=G[I];Mt=vt[I];for(let V=0,tt=k.length;V<tt;V++){let dt=H(k[V],Mt[V],U);D?Et(dt.x,dt.y+x[h-1].y,x[h-1].x+A):Et(dt.x,dt.y,u+A)}}}function at(L,M){let A=L.length;for(;--A>=0;){let U=A,I=A-1;I<0&&(I=L.length-1);for(let j=0,k=h+2*m;j<k;j++){let V=Y*j,tt=Y*(j+1);w(M+U+V,M+I+V,M+I+tt,M+U+tt)}}}function Et(L,M,A){c.push(L),c.push(M),c.push(A)}function Dt(L,M,A){S(L),S(M),S(A);let U=n.length/3,I=_.generateTopUV(i,n,U-3,U-2,U-1);B(I[0]),B(I[1]),B(I[2])}function w(L,M,A,U){S(L),S(M),S(U),S(M),S(A),S(U);let I=n.length/3,j=_.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);B(j[0]),B(j[1]),B(j[3]),B(j[1]),B(j[2]),B(j[3])}function S(L){n.push(c[3*L+0]),n.push(c[3*L+1]),n.push(c[3*L+2])}function B(L){s.push(L.x),s.push(L.y)}(function(){let L=n.length/3;if(d){let M=0,A=Y*M;for(let U=0;U<st;U++){let I=ct[U];Dt(I[2]+A,I[1]+A,I[0]+A)}M=h+2*m,A=Y*M;for(let U=0;U<st;U++){let I=ct[U];Dt(I[0]+A,I[1]+A,I[2]+A)}}else{for(let M=0;M<st;M++){let A=ct[M];Dt(A[2],A[1],A[0])}for(let M=0;M<st;M++){let A=ct[M];Dt(A[0]+Y*h,A[1]+Y*h,A[2]+Y*h)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,M=0;at(z,M),M+=z.length;for(let A=0,U=G.length;A<U;A++){let I=G[A];at(I,M),M+=I.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new Ct(n,3)),this.setAttribute("uv",new Ct(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i,n){if(n.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new so[n.type]().fromJSON(n)),new r(i,t.options)}},Nf={generateTopUV:function(r,t,e,i,n){let s=t[3*e],a=t[3*e+1],o=t[3*i],c=t[3*i+1],l=t[3*n],h=t[3*n+1];return[new rt(s,a),new rt(o,c),new rt(l,h)]},generateSideWallUV:function(r,t,e,i,n,s){let a=t[3*e],o=t[3*e+1],c=t[3*e+2],l=t[3*i],h=t[3*i+1],u=t[3*i+2],d=t[3*n],p=t[3*n+1],f=t[3*n+2],g=t[3*s],m=t[3*s+1],v=t[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new rt(a,1-c),new rt(l,1-u),new rt(d,1-f),new rt(g,1-v)]:[new rt(o,1-c),new rt(h,1-u),new rt(p,1-f),new rt(m,1-v)]}},Rr=class r extends bn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},lo=class r extends ce{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=jt(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,d=new rt,p=new C,f=new C,g=new C,m=0,v=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,v=t[_+1].y-t[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[_+1].x-t[_].x,v=t[_+1].y-t[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=e;_++){let x=i+_*h*n,y=Math.sin(x),b=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),o.push(d.x,d.y);let P=c[3*T+0]*y,D=c[3*T+1],R=c[3*T+0]*b;l.push(P,D,R)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,b=y,T=y+t.length,P=y+t.length+1,D=y+1;s.push(b,T,D),s.push(P,D,T)}this.setIndex(s),this.setAttribute("position",new Ct(a,3)),this.setAttribute("uv",new Ct(o,2)),this.setAttribute("normal",new Ct(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},co=class r extends bn{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},ai=class r extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let _=v*d-a;for(let x=0;x<l;x++){let y=x*u-s;f.push(y,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let x=_+l*v,y=_+l*(v+1),b=_+1+l*(v+1),T=_+1+l*v;p.push(x,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class r extends ce{constructor(t=.5,e=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/(n=Math.max(1,n)),p=new C,f=new rt;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let v=0;v<i;v++){let _=v+m,x=_,y=_+i+1,b=_+i+2,T=_+1;o.push(x,y,T),o.push(y,b,T)}}this.setIndex(o),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uo=class r extends ce{constructor(t=new Ps([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(e),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let _=f[m];Ii.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=Ii.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let _=f[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],x=_[0]+u,y=_[1]+u,b=_[2]+u;i.push(x,y,b),c+=3}}this.setIndex(i),this.setAttribute("position",new Ct(n,3)),this.setAttribute("normal",new Ct(s,3)),this.setAttribute("uv",new Ct(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i){if(i.shapes=[],Array.isArray(e))for(let n=0,s=e.length;n<s;n++){let a=e[n];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i})(this.parameters.shapes,t)}static fromJSON(t,e){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let a=e[t.shapes[n]];i.push(a)}return new r(i,t.curveSegments)}},Pr=class r extends ce{constructor(t=1,e=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let _=[],x=v/i,y=0;v===0&&a===0?y=.5/e:v===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let T=b/e;u.x=-t*Math.cos(n+T*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(n+T*s)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+y,1-x),_.push(l++)}h.push(_)}for(let v=0;v<i;v++)for(let _=0;_<e;_++){let x=h[v][_+1],y=h[v][_],b=h[v+1][_],T=h[v+1][_+1];(v!==0||a>0)&&p.push(x,y,T),(v!==i-1||c<Math.PI)&&p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},po=class r extends bn{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},fo=class r extends ce{constructor(t=1,e=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*s,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,v=(n+1)*(p-1)+f,_=(n+1)*p+f;a.push(g,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},mo=class r extends ce{constructor(t=1,e=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,v=new C;for(let x=0;x<=i;++x){let y=x/i*s*Math.PI*2;_(y,s,a,t,p),_(y+.01,s,a,t,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let b=0;b<=n;++b){let T=b/n*Math.PI*2,P=-e*Math.cos(T),D=e*Math.sin(T);u.x=p.x+(P*v.x+D*g.x),u.y=p.y+(P*v.y+D*g.y),u.z=p.z+(P*v.z+D*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(b/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let b=(n+1)*(x-1)+(y-1),T=(n+1)*x+(y-1),P=(n+1)*x+y,D=(n+1)*(x-1)+y;o.push(b,T,D),o.push(T,P,D)}function _(x,y,b,T,P){let D=Math.cos(x),R=Math.sin(x),O=b/y*x,G=Math.cos(O);P.x=T*(2+G)*.5*D,P.y=T*(2+G)*R*.5,P.z=T*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Tn=class r extends ce{constructor(t=new As(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new rt,h=new C,u=[],d=[],p=[],f=[];function g(m){h=t.getPointAt(m/e,h);let v=a.normals[m],_=a.binormals[m];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,b=Math.sin(y),T=-Math.cos(y);c.x=T*v.x+b*_.x,c.y=T*v.y+b*_.y,c.z=T*v.z+b*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<e;m++)g(m);g(s===!1?e:0),(function(){for(let m=0;m<=e;m++)for(let v=0;v<=n;v++)l.x=m/e,l.y=v/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=e;m++)for(let v=1;v<=n;v++){let _=(n+1)*(m-1)+(v-1),x=(n+1)*m+(v-1),y=(n+1)*m+v,b=(n+1)*(m-1)+v;f.push(_,x,b),f.push(x,y,b)}})()})(),this.setIndex(f),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new so[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},go=class extends ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new C,s=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),ku(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),ku(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ct(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ku(r,t,e){let i=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(i)!==!0&&e.has(n)!==!0&&(e.add(i),e.add(n),!0)}var Y0=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:Ka,CircleGeometry:$a,ConeGeometry:Qa,CylinderGeometry:kn,DodecahedronGeometry:to,EdgesGeometry:eo,ExtrudeGeometry:oo,IcosahedronGeometry:Rr,LatheGeometry:lo,OctahedronGeometry:co,PlaneGeometry:ai,PolyhedronGeometry:bn,RingGeometry:ho,ShapeGeometry:uo,SphereGeometry:Pr,TetrahedronGeometry:po,TorusGeometry:fo,TorusKnotGeometry:mo,TubeGeometry:Tn,WireframeGeometry:go});var He=class extends yn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vo=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}function Ff(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Vn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:s=t,o=2*e-i;break;case pc:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,c=2*i-e;break;case pc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=.5*(i-e),h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let b=0;b!==o;++b)s[b]=v*a[h+b]+_*a[l+b]+x*a[c+b]+y*a[u+b];return s}},yo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Mo=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Ff(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o];if(l!==t[o+1]&&(o!==1||l!==t[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=e[h+p];if(f!==e[u+p]||f!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ke.prototype.ValueTypeName="",Ke.prototype.TimeBufferType=Float32Array,Ke.prototype.ValueBufferType=Float32Array,Ke.prototype.DefaultInterpolation=Va;var _n=class extends Ke{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="bool",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=cs,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};bo.prototype.ValueTypeName="color";var So=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="number";var To=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)yi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Us=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};Us.prototype.ValueTypeName="quaternion",Us.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends Ke{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="string",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=cs,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};wo.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vd=new Eo,Ao=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fs=class extends Ns{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new Ot,Gu=new C,Vu=new C,xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Z0=new Ot,J0=new C,K0=new C;var Os=class extends wr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yc=class extends xc{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $0=new Ot,Q0=new Ot,tv=new Ot;var Co=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ev=new C,iv=new yi,nv=new C,rv=new C,sv=new C;var av=new C,ov=new yi,lv=new C,cv=new C;var dh="\\[\\]\\.:\\/",Of=new RegExp("["+dh+"]","g"),hc="[^"+dh+"]",Bf="[^"+dh.replace("\\.","")+"]",zf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",hc)+/(WCOD+)?/.source.replace("WCOD",Bf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc)+"$"),kf=["material","materials","bones","map"],oe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=zf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);kf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(l!==void 0){if(t[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t)}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=class{constructor(r,t,e){let i=e||oe.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,i)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray],oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var uv=new Ot;var dv=new rt;var pv=new C,fv=new C,mv=new C,gv=new C,vv=new C,_v=new C,xv=new C;var yv=new C;var Mv=new C,bv=new Ot,Sv=new Ot;var Tv=new C,wv=new Bt,Ev=new Bt;var Av=new C,Cv=new C,Rv=new C;var Pv=new C,Iv=new wr;var Lv=new ri;var Dv=new C;function ph(r,t,e,i){let n=(function(s){switch(s){case Oi:case Ac:return{byteLength:1,components:1};case Ur:case Cc:case Nr:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case jn:case ko:case Si:return{byteLength:4,components:1};case Rc:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(e){case 1021:return r*t;case Ho:case Wo:return r*t/n.components*n.byteLength;case 1030:case 1031:return r*t*2/n.components*n.byteLength;case 1022:return r*t*3/n.components*n.byteLength;case Ti:case 1033:return r*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Vf(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let i=t.get(e);i&&(r.deleteBuffer(i.buffer),t.delete(e))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let n=t.get(e);if(n===void 0)t.set(e,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(e,i));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,e,i),n.version=e.version}}}}var Vt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Bi={basic:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ne([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ne([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ne([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ne([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ne([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ne([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ne([ht.common,ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ne([ht.lights,ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Bi.physical={uniforms:Ne([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Zo={r:0,b:0,g:0},Zn=new $e,Hf=new Ot;function Wf(r,t,e,i,n,s,a){let o=new Bt(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v}function g(m,v){m.getRGB(Zo,hh(r)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,_=f(m);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===ks)?(l===void 0&&(l=new se(new Mi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Yn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Zn.copy(v.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(Zn)),l.material.toneMapped=te.getTransfer(_.colorSpace)!==ne,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new se(new ai(2,2),new bi({name:"BackgroundMaterial",uniforms:Yn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Xf(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let _=[],x=[],y=[];for(let b=0;b<e;b++)_[b]=0,x[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=s.newAttributes,y=s.enabledAttributes,b=s.attributeDivisors;x[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),b[v]!==_&&(r.vertexAttribDivisor(v,_),b[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==v[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function f(v,_,x,y,b,T,P){P===!0?r.vertexAttribIPointer(v,_,x,b,T):r.vertexAttribPointer(v,_,x,y,b,T)}function g(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,x,y,b){let T=!1,P=(function(D,R,O){let G=O.wireframe===!0,N=i[D.id];N===void 0&&(N={},i[D.id]=N);let W=N[R.id];W===void 0&&(W={},N[R.id]=W);let z=W[G];return z===void 0&&(z=l(r.createVertexArray()),W[G]=z),z})(y,x,_);s!==P&&(s=P,o(s.object)),T=(function(D,R,O,G){let N=s.attributes,W=R.attributes,z=0,H=O.getAttributes();for(let Y in H)if(H[Y].location>=0){let it=N[Y],K=W[Y];if(K===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),it===void 0||it.attribute!==K||K&&it.data!==K.data)return!0;z++}return s.attributesNum!==z||s.index!==G})(v,y,x,b),T&&(function(D,R,O,G){let N={},W=R.attributes,z=0,H=O.getAttributes();for(let Y in H)if(H[Y].location>=0){let it=W[Y];it===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let K={};K.attribute=it,it&&it.data&&(K.data=it.data),N[Y]=K,z++}s.attributes=N,s.attributesNum=z,s.index=G})(v,y,x,b),b!==null&&t.update(b,r.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(D,R,O,G){h();let N=G.attributes,W=O.getAttributes(),z=R.defaultAttributeValues;for(let H in W){let Y=W[H];if(Y.location>=0){let it=N[H];if(it===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),it!==void 0){let K=it.normalized,vt=it.itemSize,Mt=t.get(it);if(Mt===void 0)continue;let ct=Mt.buffer,Rt=Mt.type,st=Mt.bytesPerElement,ot=Rt===r.INT||Rt===r.UNSIGNED_INT||it.gpuType===ko;if(it.isInterleavedBufferAttribute){let at=it.data,Et=at.stride,Dt=it.offset;if(at.isInstancedInterleavedBuffer){for(let w=0;w<Y.locationSize;w++)d(Y.location+w,at.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let w=0;w<Y.locationSize;w++)u(Y.location+w);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let w=0;w<Y.locationSize;w++)f(Y.location+w,vt/Y.locationSize,Rt,K,Et*st,(Dt+vt/Y.locationSize*w)*st,ot)}else{if(it.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)d(Y.location+at,it.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let at=0;at<Y.locationSize;at++)u(Y.location+at);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let at=0;at<Y.locationSize;at++)f(Y.location+at,vt/Y.locationSize,Rt,K,vt*st,vt/Y.locationSize*at*st,ot)}}else if(z!==void 0){let K=z[H];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(Y.location,K);break;case 3:r.vertexAttrib3fv(Y.location,K);break;case 4:r.vertexAttrib4fv(Y.location,K);break;default:r.vertexAttrib1fv(Y.location,K)}}}}p()})(v,_,x,y),b!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let _=i[v];for(let x in _){let y=_[x];for(let b in y)c(y[b].object),delete y[b];delete _[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let x in _){let y=_[x];for(let b in y)c(y[b].object),delete y[b];delete _[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let x=i[_];if(x[v.id]===void 0)continue;let y=x[v.id];for(let b in y)c(y[b].object),delete y[b];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function jf(r,t,e){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),e.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),e.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];e.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)n(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];e.update(h,i,1)}}}function qf(r,t,e,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=e.logarithmicDepthBuffer===!0,l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===Ti||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Oi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Si&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Yf(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Pi,o=new kt,c={value:null,needsUpdate:!1};function l(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==f;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0})();else{let v=s?0:i,_=4*v,x=m.clippingState||null;c.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=e[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function Zf(r){let t=new WeakMap;function e(n,s){return s===Oo?n.mapping=Dr:s===Bo&&(n.mapping=Wn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Oo||s===Bo){if(t.has(n))return e(t.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ya(a.height);return o.fromEquirectangularTexture(r,n),t.set(n,o),n.addEventListener("dispose",i),e(o.texture,n.mapping)}return null}}}return n},dispose:function(){t=new WeakMap}}}var Hd=[.125,.215,.35,.446,.526,.582],Ws=20,fh=new Os,Wd=new Bt,mh=null,gh=0,vh=0,_h=!1,Kn=(1+Math.sqrt(5))/2,Br=1/Kn,Xd=[new C(-Kn,Br,0),new C(Kn,Br,0),new C(-Br,0,Kn),new C(Br,0,Kn),new C(0,Kn,-Br),new C(0,Kn,Br),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Jf=new C,$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=Jf}=s;mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mh,gh,vh),this._renderer.xr.enabled=_h,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===Wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Nr,format:Ti,colorSpace:Bn,depthBuffer:!1},n=jd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Hd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=Hd[d-a+4-1]:d===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,v=1+g,_=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,b=3,T=2,P=1,D=new Float32Array(b*y*x),R=new Float32Array(T*y*x),O=new Float32Array(P*y*x);for(let N=0;N<x;N++){let W=N%3*2/3-1,z=N>2?0:-1,H=[W,z,0,W+2/3,z,0,W+2/3,z+1,0,W,z,0,W+2/3,z+1,0,W,z+1,0];D.set(H,b*y*N),R.set(_,T*y*N);let Y=[N,N,N,N,N,N];O.set(Y,P*y*N)}let G=new ce;G.setAttribute("position",new Ve(D,b)),G.setAttribute("uv",new Ve(R,T)),G.setAttribute("faceIndex",new Ve(O,P)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Ws),h=new C(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})})(s,t,e)}return n}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,fh)}_sceneToCubeUV(t,e,i,n,s){let a=new Ue(90,1,e,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Wd),l.toneMapping=en,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ni({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),p=new se(new Mi,d),f=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,f=!0):(d.color.copy(Wd),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let _=this._cubeSize;Jo(n,v*_,m>2?_:0,_,_),l.setRenderTarget(n),f&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Dr||t.mapping===Wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],s);s.uniforms.envMap.value=t;let o=this._cubeSize;Jo(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,fh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Xd[(n-s-1)%Xd.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new se(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ws;g>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<Ws;++y){let b=y/f,T=Math.exp(-b*b/2);m.push(T),y===0?v+=T:y<g&&(v+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];Jo(e,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(e),c.render(h,fh)}};function jd(r,t,e){let i=new Ui(r,t,e);return i.texture.mapping=ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function qd(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Yd(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function Kf(r){let t=new WeakMap,e=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Oo||s===Bo,o=s===Dr||s===Wn;if(a||o){let c=t.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return e===null&&(e=new $o(r)),c=a?e.fromEquirectangular(n,c):e.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,t.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(e===null&&(e=new $o(r)),c=a?e.fromEquirectangular(n):e.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,t.set(n,c),n.addEventListener("dispose",i),c.texture):null}}}return n},dispose:function(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}}}function $f(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Qf(r,t,e,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&t.remove(l.index);for(let u in l.attributes)t.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(t.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let _=g[m+0],x=g[m+1],y=g[m+2];l.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(ch(l)?gs:ms)(l,1);p.version=d;let f=s.get(c);f&&t.remove(f),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,e.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)t.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function tm(r,t,e){let i,n,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(i,c,n,o*s,l),e.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(i,c,n,o*s),e.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];e.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,n,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];e.update(d,i,1)}}}function em(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,i,n){switch(t.calls++,i){case r.TRIANGLES:t.triangles+=n*(e/3);break;case r.LINES:t.lines+=n*(e/2);break;case r.LINE_STRIP:t.lines+=n*(e-1);break;case r.LINE_LOOP:t.lines+=n*e;break;case r.POINTS:t.points+=n*e;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function im(r,t,e){let i=new WeakMap,n=new le;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let D=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*y*4*h),T=new ps(b,x,y,h);T.type=Si,T.needsUpdate=!0;let P=4*_;for(let R=0;R<h;R++){let O=g[R],G=m[R],N=v[R],W=x*y*4*R;for(let z=0;z<O.count;z++){let H=z*P;d===!0&&(n.fromBufferAttribute(O,z),b[W+H+0]=n.x,b[W+H+1]=n.y,b[W+H+2]=n.z,b[W+H+3]=0),p===!0&&(n.fromBufferAttribute(G,z),b[W+H+4]=n.x,b[W+H+5]=n.y,b[W+H+6]=n.z,b[W+H+7]=0),f===!0&&(n.fromBufferAttribute(N,z),b[W+H+8]=n.x,b[W+H+9]=n.y,b[W+H+10]=n.z,b[W+H+11]=N.itemSize===4?n.w:1)}}u={count:h,texture:T,size:new rt(x,y)},i.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let d=0;for(let f=0;f<c.length;f++)d+=c[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function nm(r,t,e,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=t.get(a,c);if(n.get(l)!==o&&(t.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(e.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var pp=new ze,Zd=new bs(1,1),fp=new ps,mp=new ja,gp=new vs,Jd=[],Kd=[],$d=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);function kr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Jd[n];if(s===void 0&&(s=new Float32Array(n),Jd[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function tl(r,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function rm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function sm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function am(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function om(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function lm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;tp.set(i),r.uniformMatrix2fv(this.addr,!1,tp),be(e,i)}}function cm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;Qd.set(i),r.uniformMatrix3fv(this.addr,!1,Qd),be(e,i)}}function hm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;$d.set(i),r.uniformMatrix4fv(this.addr,!1,$d),be(e,i)}}function um(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function dm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function pm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function fm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function mm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function gm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function vm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function _m(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function xm(r,t,e){let i=this.cache,n=e.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Zd.compareFunction=oh,s=Zd):s=pp,e.setTexture2D(t||s,n)}function ym(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||mp,n)}function Mm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||gp,n)}function bm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||fp,n)}function Sm(r,t){r.uniform1fv(this.addr,t)}function Tm(r,t){let e=kr(t,this.size,2);r.uniform2fv(this.addr,e)}function wm(r,t){let e=kr(t,this.size,3);r.uniform3fv(this.addr,e)}function Em(r,t){let e=kr(t,this.size,4);r.uniform4fv(this.addr,e)}function Am(r,t){let e=kr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Cm(r,t){let e=kr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Rm(r,t){let e=kr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Pm(r,t){r.uniform1iv(this.addr,t)}function Im(r,t){r.uniform2iv(this.addr,t)}function Lm(r,t){r.uniform3iv(this.addr,t)}function Dm(r,t){r.uniform4iv(this.addr,t)}function Um(r,t){r.uniform1uiv(this.addr,t)}function Nm(r,t){r.uniform2uiv(this.addr,t)}function Fm(r,t){r.uniform3uiv(this.addr,t)}function Om(r,t){r.uniform4uiv(this.addr,t)}function Bm(r,t,e){let i=this.cache,n=t.length,s=tl(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||pp,s[a])}function zm(r,t,e){let i=this.cache,n=t.length,s=tl(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||mp,s[a])}function km(r,t,e){let i=this.cache,n=t.length,s=tl(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||gp,s[a])}function Gm(r,t,e){let i=this.cache,n=t.length,s=tl(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),be(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||fp,s[a])}var yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=(function(n){switch(n){case 5126:return rm;case 35664:return sm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return pm;case 35669:case 35673:return fm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return bm}})(e.type)}},Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(n){switch(n){case 5126:return Sm;case 35664:return Tm;case 35665:return wm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Gm}})(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;function ep(r,t){r.seq.push(t),r.map[t.id]=t}function Vm(r,t,e){let i=r.name,n=i.length;for(xh.lastIndex=0;;){let s=xh.exec(i),a=xh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){ep(e,l===void 0?new yh(o,r,t):new Mh(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new bh(o),ep(e,h)),e=h}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n);Vm(s,t.getUniformLocation(e,s.name),this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ip(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Hm=0,np=new kt;function rp(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=(r.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return n}function Wm(r,t){let e=(function(i){te._getMatrix(np,te.workingColorSpace,i);let n=`mat3( ${np.elements.map(s=>s.toFixed(4))} )`;switch(te.getTransfer(i)){case hs:return[n,"LinearTransferOETF"];case ne:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(r,t){let e;switch(t){case fd:e="Linear";break;case md:e="Reinhard";break;case gd:e="Cineon";break;case vd:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new C;function jm(){return te.getLuminanceCoefficients(Ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ko.x.toFixed(4)}, ${Ko.y.toFixed(4)}, ${Ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xs(r){return r!==""}function sp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(r){return r.replace(qm,Zm)}var Ym=new Map;function Zm(r,t){let e=Vt[t];if(e===void 0){let i=Ym.get(t);if(i===void 0)throw new Error("Can not resolve #include <"+t+">");e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Sh(e)}var Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(r){return r.replace(Jm,Km)}function Km(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function lp(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $m(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=(function(G){let N="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===bc?N="SHADOWMAP_TYPE_PCF":G.shadowMapType===Ro?N="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===Fi&&(N="SHADOWMAP_TYPE_VSM"),N})(e),l=(function(G){let N="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case Dr:case Wn:N="ENVMAP_TYPE_CUBE";break;case ks:N="ENVMAP_TYPE_CUBE_UV"}return N})(e),h=(function(G){let N="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Wn&&(N="ENVMAP_MODE_REFRACTION"),N})(e),u=(function(G){let N="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case ud:N="ENVMAP_BLENDING_MULTIPLY";break;case dd:N="ENVMAP_BLENDING_MIX";break;case pd:N="ENVMAP_BLENDING_ADD"}return N})(e),d=(function(G){let N=G.envMapCubeUVHeight;if(N===null)return null;let W=Math.log2(N)-2,z=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:z,maxMip:W}})(e),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)})(e),f=(function(G){let N=[];for(let W in G){let z=G[W];z!==!1&&N.push("#define "+W+" "+z)}return N.join(`
`)})(s),g=n.createProgram(),m,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xs).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xs).join(`
`),v.length>0&&(v+=`
`)):(m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),v=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Vt.tonemapping_pars_fragment:"",e.toneMapping!==en?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Sh(a),a=sp(a,e),a=ap(a,e),o=Sh(o),o=sp(o,e),o=ap(o,e),a=op(a),o=op(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+a,y=_+v+o,b=ip(n,n.VERTEX_SHADER,x),T=ip(n,n.FRAGMENT_SHADER,y);function P(G){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",W=n.getShaderInfoLog(b)||"",z=n.getShaderInfoLog(T)||"",H=N.trim(),Y=W.trim(),it=z.trim(),K=!0,vt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,b,T);else{let Mt=rp(n,b,"vertex"),ct=rp(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+Mt+`
`+ct)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):Y!==""&&it!==""||(vt=!1);vt&&(G.diagnostics={runnable:K,programLog:H,vertexShader:{log:Y,prefix:m},fragmentShader:{log:it,prefix:v}})}n.deleteShader(b),n.deleteShader(T),D=new zr(n,g),R=(function(N,W){let z={},H=N.getProgramParameter(W,N.ACTIVE_ATTRIBUTES);for(let Y=0;Y<H;Y++){let it=N.getActiveAttrib(W,Y),K=it.name,vt=1;it.type===N.FLOAT_MAT2&&(vt=2),it.type===N.FLOAT_MAT3&&(vt=3),it.type===N.FLOAT_MAT4&&(vt=4),z[K]={type:it.type,location:N.getAttribLocation(W,K),locationSize:vt}}return z})(n,g)}let D,R;n.attachShader(g,b),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return D===void 0&&P(this),D},this.getAttributes=function(){return R===void 0&&P(this),R};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(g,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var Qm=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wh(t),e.set(t,i)),i}},wh=class{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}};function tg(r,t,e,i,n,s,a){let o=new fs,c=new Th,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,x,y){let b=x.fog,T=y.geometry,P=m.isMeshStandardMaterial?x.environment:null,D=(m.isMeshStandardMaterial?e:t).get(m.envMap||P),R=D&&D.mapping===ks?D.image.height:null,O=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,N=G!==void 0?G.length:0,W,z,H,Y,it=0;if(T.morphAttributes.position!==void 0&&(it=1),T.morphAttributes.normal!==void 0&&(it=2),T.morphAttributes.color!==void 0&&(it=3),O){let Pe=Bi[O];W=Pe.vertexShader,z=Pe.fragmentShader}else W=m.vertexShader,z=m.fragmentShader,c.update(m),H=c.getVertexShaderID(m),Y=c.getFragmentShaderID(m);let K=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Mt=y.isInstancedMesh===!0,ct=y.isBatchedMesh===!0,Rt=!!m.map,st=!!m.matcap,ot=!!D,at=!!m.aoMap,Et=!!m.lightMap,Dt=!!m.bumpMap,w=!!m.normalMap,S=!!m.displacementMap,B=!!m.emissiveMap,L=!!m.metalnessMap,M=!!m.roughnessMap,A=m.anisotropy>0,U=m.clearcoat>0,I=m.dispersion>0,j=m.iridescence>0,k=m.sheen>0,V=m.transmission>0,tt=A&&!!m.anisotropyMap,dt=U&&!!m.clearcoatMap,et=U&&!!m.clearcoatNormalMap,ft=U&&!!m.clearcoatRoughnessMap,mt=j&&!!m.iridescenceMap,wt=j&&!!m.iridescenceThicknessMap,At=k&&!!m.sheenColorMap,Kt=k&&!!m.sheenRoughnessMap,$t=!!m.specularMap,pt=!!m.specularColorMap,yt=!!m.specularIntensityMap,Ht=V&&!!m.transmissionMap,Se=V&&!!m.thicknessMap,_t=!!m.gradientMap,ie=!!m.alphaMap,Yt=m.alphaTest>0,pi=!!m.alphaHash,Vi=!!m.extensions,F=en;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(F=r.toneMapping));let Te={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:z,defines:m.defines,customVertexShaderID:H,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ct,batchingColor:ct&&y._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&y.instanceColor!==null,instancingMorph:Mt&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Bn,alphaToCoverage:!!m.alphaToCoverage,map:Rt,matcap:st,envMap:ot,envMapMode:ot&&D.mapping,envMapCubeUVHeight:R,aoMap:at,lightMap:Et,bumpMap:Dt,normalMap:w,displacementMap:d&&S,emissiveMap:B,normalMapObjectSpace:w&&m.normalMapType===Ad,normalMapTangentSpace:w&&m.normalMapType===Ed,metalnessMap:L,roughnessMap:M,anisotropy:A,anisotropyMap:tt,clearcoat:U,clearcoatMap:dt,clearcoatNormalMap:et,clearcoatRoughnessMap:ft,dispersion:I,iridescence:j,iridescenceMap:mt,iridescenceThicknessMap:wt,sheen:k,sheenColorMap:At,sheenRoughnessMap:Kt,specularMap:$t,specularColorMap:pt,specularIntensityMap:yt,transmission:V,transmissionMap:Ht,thicknessMap:Se,gradientMap:_t,opaque:m.transparent===!1&&m.blending===Bs&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:Yt,alphaHash:pi,combine:m.combine,mapUv:Rt&&g(m.map.channel),aoMapUv:at&&g(m.aoMap.channel),lightMapUv:Et&&g(m.lightMap.channel),bumpMapUv:Dt&&g(m.bumpMap.channel),normalMapUv:w&&g(m.normalMap.channel),displacementMapUv:S&&g(m.displacementMap.channel),emissiveMapUv:B&&g(m.emissiveMap.channel),metalnessMapUv:L&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:tt&&g(m.anisotropyMap.channel),clearcoatMapUv:dt&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:et&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(m.sheenRoughnessMap.channel),specularMapUv:$t&&g(m.specularMap.channel),specularColorMapUv:pt&&g(m.specularColorMap.channel),specularIntensityMapUv:yt&&g(m.specularIntensityMap.channel),transmissionMapUv:Ht&&g(m.transmissionMap.channel),thicknessMapUv:Se&&g(m.thicknessMap.channel),alphaMapUv:ie&&g(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(w||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(Rt||ie),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:y.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:it,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:F,decodeVideoTexture:Rt&&m.map.isVideoTexture===!0&&te.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:B&&m.emissiveMap.isVideoTexture===!0&&te.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ce,flipSided:m.side===ti,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Vi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vi&&m.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],_;if(v){let x=Bi[v];_=Bd.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let x=0,y=h.length;x<y;x++){let b=h[x];if(b.cacheKey===v){_=b,++_.usedTimes;break}}return _===void 0&&(_=new $m(r,v,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function eg(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,i){r.get(t)[e]=i},dispose:function(){r=new WeakMap}}}function ig(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function cp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function hp(){let r=[],t=0,e=[],i=[],n=[];function s(a,o,c,l,h,u){let d=r[t];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[t]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),t++,d}return{opaque:e,transmissive:i,transparent:n,init:function(){t=0,e.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):e.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):e.unshift(d)},finish:function(){for(let a=t,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){e.length>1&&e.sort(a||ig),i.length>1&&i.sort(o||cp),n.length>1&&n.sort(o||cp)}}}function ng(){let r=new WeakMap;return{get:function(t,e){let i=r.get(t),n;return i===void 0?(n=new hp,r.set(t,[n])):e>=i.length?(n=new hp,i.push(n)):n=i[e],n},dispose:function(){r=new WeakMap}}}function rg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Bt};break;case"SpotLight":e={position:new C,direction:new C,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new C,halfWidth:new C,halfHeight:new C}}return r[t.id]=e,e}}}var sg=0;function ag(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function og(r){let t=new rg,e=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);let n=new C,s=new Ot,a=new Ot;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,_=0,x=0,y=0,b=0;o.sort(ag);for(let P=0,D=o.length;P<D;P++){let R=o[P],O=R.color,G=R.intensity,N=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=O.r*G,l+=O.g*G,h+=O.b*G;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],G);b++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=R.shadow.matrix,m++}i.directional[u]=z,u++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(G),z.distance=N,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[p]=z;let H=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,H.updateMatrices(R),R.castShadow&&y++),i.spotLightMatrix[p]=H.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=W,_++}p++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(O).multiplyScalar(G),z.halfWidth.set(.5*R.width,0,0),z.halfHeight.set(0,.5*R.height,0),i.rectArea[f]=z,f++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let H=R.shadow,Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=R.shadow.matrix,v++}i.point[d]=z,d++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(G),z.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[g]=z,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let T=i.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===p&&T.rectAreaLength===f&&T.hemiLength===g&&T.numDirectionalShadows===m&&T.numPointShadows===v&&T.numSpotShadows===_&&T.numSpotMaps===x&&T.numLightProbes===b||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,T.directionalLength=u,T.pointLength=d,T.spotLength=p,T.rectAreaLength=f,T.hemiLength=g,T.numDirectionalShadows=m,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=x,T.numLightProbes=b,i.version=sg++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,f=c.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),l++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function up(r){let t=new og(r),e=[],i=[],n={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,e.length=0,i.length=0},state:n,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){i.push(s)}}}function lg(r){let t=new WeakMap;return{get:function(e,i=0){let n=t.get(e),s;return n===void 0?(s=new up(r),t.set(e,[s])):i>=n.length?(s=new up(r),n.push(s)):s=n[i],s},dispose:function(){t=new WeakMap}}}function cg(r,t,e){let i=new Mn,n=new rt,s=new rt,a=new le,o=new vo({depthPacking:wd}),c=new _o,l={},h=e.maxTextureSize,u={[Ir]:ti,[ti]:Ir,[Ce]:Ce},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ce;f.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new se(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let v=this.type;function _(T,P){let D=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ui(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(P,null,D,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(P,null,D,p,g,null)}function x(T,P,D,R){let O=null,G=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)O=G;else if(O=D.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=O.uuid,W=P.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let H=z[W];H===void 0&&(H=O.clone(),z[W]=H,P.addEventListener("dispose",b)),O=H}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=R===Fi?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,D.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=D),O}function y(T,P,D,R,O){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Fi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let N=t.update(T),W=T.material;if(Array.isArray(W)){let z=N.groups;for(let H=0,Y=z.length;H<Y;H++){let it=z[H],K=W[it.materialIndex];if(K&&K.visible){let vt=x(T,K,R,O);T.onBeforeShadow(r,T,P,D,N,vt,it),r.renderBufferDirect(D,null,N,vt,T,it),T.onAfterShadow(r,T,P,D,N,vt,it)}}}else if(W.visible){let z=x(T,W,R,O);T.onBeforeShadow(r,T,P,D,N,z,null),r.renderBufferDirect(D,null,N,z,T,null),T.onAfterShadow(r,T,P,D,N,z,null)}}let G=T.children;for(let N=0,W=G.length;N<W;N++)y(G[N],P,D,R,O)}function b(T){T.target.removeEventListener("dispose",b);for(let P in l){let D=l[P],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}this.render=function(T,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let R=r.getRenderTarget(),O=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),N=r.state;N.setBlending(wn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=v!==Fi&&this.type===Fi,z=v===Fi&&this.type!==Fi;for(let H=0,Y=T.length;H<Y;H++){let it=T[H],K=it.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let vt=K.getFrameExtents();if(n.multiply(vt),s.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/vt.x),n.x=s.x*vt.x,K.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/vt.y),n.y=s.y*vt.y,K.mapSize.y=s.y)),K.map===null||W===!0||z===!0){let ct=this.type!==Fi?{minFilter:Li,magFilter:Li}:{};K.map!==null&&K.map.dispose(),K.map=new Ui(n.x,n.y,ct),K.map.texture.name=it.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let Mt=K.getViewportCount();for(let ct=0;ct<Mt;ct++){let Rt=K.getViewport(ct);a.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),N.viewport(a),K.updateMatrices(it,ct),i=K.getFrustum(),y(P,D,K.camera,it,this.type)}K.isPointLightShadow!==!0&&this.type===Fi&&_(K,D),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(R,O,G)}}var hg={[Po]:Io,[Lo]:No,[Do]:Fo,[zs]:Uo,[Io]:Po,[No]:Lo,[Fo]:Do,[Uo]:zs};function ug(r,t){let e=new function(){let M=!1,A=new le,U=null,I=new le(0,0,0,0);return{setMask:function(j){U===j||M||(r.colorMask(j,j,j,j),U=j)},setLocked:function(j){M=j},setClear:function(j,k,V,tt,dt){dt===!0&&(j*=tt,k*=tt,V*=tt),A.set(j,k,V,tt),I.equals(A)===!1&&(r.clearColor(j,k,V,tt),I.copy(A))},reset:function(){M=!1,U=null,I.set(-1,0,0,0)}}},i=new function(){let M=!1,A=!1,U=null,I=null,j=null;return{setReversed:function(k){if(A!==k){let V=t.get("EXT_clip_control");k?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),A=k;let tt=j;j=null,this.setClear(tt)}},getReversed:function(){return A},setTest:function(k){k?ot(r.DEPTH_TEST):at(r.DEPTH_TEST)},setMask:function(k){U===k||M||(r.depthMask(k),U=k)},setFunc:function(k){if(A&&(k=hg[k]),I!==k){switch(k){case Po:r.depthFunc(r.NEVER);break;case Io:r.depthFunc(r.ALWAYS);break;case Lo:r.depthFunc(r.LESS);break;case zs:r.depthFunc(r.LEQUAL);break;case Do:r.depthFunc(r.EQUAL);break;case Uo:r.depthFunc(r.GEQUAL);break;case No:r.depthFunc(r.GREATER);break;case Fo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}I=k}},setLocked:function(k){M=k},setClear:function(k){j!==k&&(A&&(k=1-k),r.clearDepth(k),j=k)},reset:function(){M=!1,U=null,I=null,j=null,A=!1}}},n=new function(){let M=!1,A=null,U=null,I=null,j=null,k=null,V=null,tt=null,dt=null;return{setTest:function(et){M||(et?ot(r.STENCIL_TEST):at(r.STENCIL_TEST))},setMask:function(et){A===et||M||(r.stencilMask(et),A=et)},setFunc:function(et,ft,mt){U===et&&I===ft&&j===mt||(r.stencilFunc(et,ft,mt),U=et,I=ft,j=mt)},setOp:function(et,ft,mt){k===et&&V===ft&&tt===mt||(r.stencilOp(et,ft,mt),k=et,V=ft,tt=mt)},setLocked:function(et){M=et},setClear:function(et){dt!==et&&(r.clearStencil(et),dt=et)},reset:function(){M=!1,A=null,U=null,I=null,j=null,k=null,V=null,tt=null,dt=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Bt(0,0,0),b=0,T=!1,P=null,D=null,R=null,O=null,G=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=z>=2);let Y=null,it={},K=r.getParameter(r.SCISSOR_BOX),vt=r.getParameter(r.VIEWPORT),Mt=new le().fromArray(K),ct=new le().fromArray(vt);function Rt(M,A,U,I){let j=new Uint8Array(4),k=r.createTexture();r.bindTexture(M,k),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let V=0;V<U;V++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(A,0,r.RGBA,1,1,I,0,r.RGBA,r.UNSIGNED_BYTE,j):r.texImage2D(A+V,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,j);return k}let st={};function ot(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function at(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}st[r.TEXTURE_2D]=Rt(r.TEXTURE_2D,r.TEXTURE_2D,1),st[r.TEXTURE_CUBE_MAP]=Rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[r.TEXTURE_2D_ARRAY]=Rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),st[r.TEXTURE_3D]=Rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),i.setClear(1),n.setClear(0),ot(r.DEPTH_TEST),i.setFunc(zs),S(!1),B(Mc),ot(r.CULL_FACE),w(wn);let Et={[Lr]:r.FUNC_ADD,[ju]:r.FUNC_SUBTRACT,[qu]:r.FUNC_REVERSE_SUBTRACT};Et[Yu]=r.MIN,Et[Zu]=r.MAX;let Dt={[Ju]:r.ZERO,[Ku]:r.ONE,[$u]:r.SRC_COLOR,[td]:r.SRC_ALPHA,[ad]:r.SRC_ALPHA_SATURATE,[rd]:r.DST_COLOR,[id]:r.DST_ALPHA,[Qu]:r.ONE_MINUS_SRC_COLOR,[ed]:r.ONE_MINUS_SRC_ALPHA,[sd]:r.ONE_MINUS_DST_COLOR,[nd]:r.ONE_MINUS_DST_ALPHA,[od]:r.CONSTANT_COLOR,[ld]:r.ONE_MINUS_CONSTANT_COLOR,[cd]:r.CONSTANT_ALPHA,[hd]:r.ONE_MINUS_CONSTANT_ALPHA};function w(M,A,U,I,j,k,V,tt,dt,et){if(M!==wn){if(d===!1&&(ot(r.BLEND),d=!0),M===Xu)j=j||A,k=k||U,V=V||I,A===f&&j===v||(r.blendEquationSeparate(Et[A],Et[j]),f=A,v=j),U===g&&I===m&&k===_&&V===x||(r.blendFuncSeparate(Dt[U],Dt[I],Dt[k],Dt[V]),g=U,m=I,_=k,x=V),tt.equals(y)!==!1&&dt===b||(r.blendColor(tt.r,tt.g,tt.b,dt),y.copy(tt),b=dt),p=M,T=!1;else if(M!==p||et!==T){if(f===Lr&&v===Lr||(r.blendEquation(r.FUNC_ADD),f=Lr,v=Lr),et)switch(M){case Bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFunc(r.ONE,r.ONE);break;case Tc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,_=null,x=null,y.set(0,0,0),b=0,p=M,T=et}}else d===!0&&(at(r.BLEND),d=!1)}function S(M){P!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),P=M)}function B(M){M!==Hu?(ot(r.CULL_FACE),M!==D&&(M===Mc?r.cullFace(r.BACK):M===Wu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):at(r.CULL_FACE),D=M}function L(M,A,U){M?(ot(r.POLYGON_OFFSET_FILL),O===A&&G===U||(r.polygonOffset(A,U),O=A,G=U)):at(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:i,stencil:n},enable:ot,disable:at,bindFramebuffer:function(M,A){return c[M]!==A&&(r.bindFramebuffer(M,A),c[M]=A,M===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=A),M===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(M,A){let U=h,I=!1;if(M){U=l.get(A),U===void 0&&(U=[],l.set(A,U));let j=M.textures;if(U.length!==j.length||U[0]!==r.COLOR_ATTACHMENT0){for(let k=0,V=j.length;k<V;k++)U[k]=r.COLOR_ATTACHMENT0+k;U.length=j.length,I=!0}}else U[0]!==r.BACK&&(U[0]=r.BACK,I=!0);I&&r.drawBuffers(U)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:w,setMaterial:function(M,A){M.side===Ce?at(r.CULL_FACE):ot(r.CULL_FACE);let U=M.side===ti;A&&(U=!U),S(U),M.blending===Bs&&M.transparent===!1?w(wn):w(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),e.setMask(M.colorWrite);let I=M.stencilWrite;n.setTest(I),I&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),L(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):at(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:B,setLineWidth:function(M){M!==R&&(W&&r.lineWidth(M),R=M)},setPolygonOffset:L,setScissorTest:function(M){M?ot(r.SCISSOR_TEST):at(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+N-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,A,U){U===void 0&&(U=Y===null?r.TEXTURE0+N-1:Y);let I=it[U];I===void 0&&(I={type:void 0,texture:void 0},it[U]=I),I.type===M&&I.texture===A||(Y!==U&&(r.activeTexture(U),Y=U),r.bindTexture(M,A||st[M]),I.type=M,I.texture=A)},unbindTexture:function(){let M=it[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,A){let U=a.get(A);U===void 0&&(U=new WeakMap,a.set(A,U));let I=U.get(M);I===void 0&&(I=r.getUniformBlockIndex(A,M.name),U.set(M,I))},uniformBlockBinding:function(M,A){let U=a.get(A).get(M);s.get(A)!==U&&(r.uniformBlockBinding(A,U,M.__bindingPointIndex),s.set(A,U))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){Mt.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),Mt.copy(M))},viewport:function(M){ct.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),ct.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,it={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Bt(0,0,0),b=0,T=!1,P=null,D=null,R=null,O=null,G=null,Mt.set(0,0,r.canvas.width,r.canvas.height),ct.set(0,0,r.canvas.width,r.canvas.height),e.reset(),i.reset(),n.reset()}}}function dg(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function f(w,S){return p?new OffscreenCanvas(w,S):ds("canvas")}function g(w,S,B){let L=1,M=Dt(w);if((M.width>B||M.height>B)&&(L=B/Math.max(M.width,M.height)),L<1){if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let A=Math.floor(L*M.width),U=Math.floor(L*M.height);u===void 0&&(u=f(A,U));let I=S?f(A,U):u;return I.width=A,I.height=U,I.getContext("2d").drawImage(w,0,0,A,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+A+"x"+U+")."),I}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),w}return w}function m(w){return w.generateMipmaps}function v(w){r.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(w,S,B,L,M=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=S;if(S===r.RED&&(B===r.FLOAT&&(A=r.R32F),B===r.HALF_FLOAT&&(A=r.R16F),B===r.UNSIGNED_BYTE&&(A=r.R8)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.R8UI),B===r.UNSIGNED_SHORT&&(A=r.R16UI),B===r.UNSIGNED_INT&&(A=r.R32UI),B===r.BYTE&&(A=r.R8I),B===r.SHORT&&(A=r.R16I),B===r.INT&&(A=r.R32I)),S===r.RG&&(B===r.FLOAT&&(A=r.RG32F),B===r.HALF_FLOAT&&(A=r.RG16F),B===r.UNSIGNED_BYTE&&(A=r.RG8)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RG8UI),B===r.UNSIGNED_SHORT&&(A=r.RG16UI),B===r.UNSIGNED_INT&&(A=r.RG32UI),B===r.BYTE&&(A=r.RG8I),B===r.SHORT&&(A=r.RG16I),B===r.INT&&(A=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RGB8UI),B===r.UNSIGNED_SHORT&&(A=r.RGB16UI),B===r.UNSIGNED_INT&&(A=r.RGB32UI),B===r.BYTE&&(A=r.RGB8I),B===r.SHORT&&(A=r.RGB16I),B===r.INT&&(A=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(A=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(A=r.RGBA16UI),B===r.UNSIGNED_INT&&(A=r.RGBA32UI),B===r.BYTE&&(A=r.RGBA8I),B===r.SHORT&&(A=r.RGBA16I),B===r.INT&&(A=r.RGBA32I)),S===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(A=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(A=r.R11F_G11F_B10F)),S===r.RGBA){let U=M?hs:te.getTransfer(L);B===r.FLOAT&&(A=r.RGBA32F),B===r.HALF_FLOAT&&(A=r.RGBA16F),B===r.UNSIGNED_BYTE&&(A=U===ne?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(A=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(A=r.RGB5_A1)}return A!==r.R16F&&A!==r.R32F&&A!==r.RG16F&&A!==r.RG32F&&A!==r.RGBA16F&&A!==r.RGBA32F||t.get("EXT_color_buffer_float"),A}function y(w,S){let B;return w?S===null||S===jn||S===Fr?B=r.DEPTH24_STENCIL8:S===Si?B=r.DEPTH32F_STENCIL8:S===Ur&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Fr?B=r.DEPTH_COMPONENT24:S===Si?B=r.DEPTH_COMPONENT32F:S===Ur&&(B=r.DEPTH_COMPONENT16),B}function b(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Li&&w.minFilter!==Di?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),(function(B){let L=i.get(B);if(L.__webglInit===void 0)return;let M=B.source,A=d.get(M);if(A){let U=A[L.__cacheKey];U.usedTimes--,U.usedTimes===0&&D(B),Object.keys(A).length===0&&d.delete(M)}i.remove(B)})(S),S.isVideoTexture&&h.delete(S)}function P(w){let S=w.target;S.removeEventListener("dispose",P),(function(B){let L=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(L.__webglFramebuffer[A]))for(let U=0;U<L.__webglFramebuffer[A].length;U++)r.deleteFramebuffer(L.__webglFramebuffer[A][U]);else r.deleteFramebuffer(L.__webglFramebuffer[A]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[A])}else{if(Array.isArray(L.__webglFramebuffer))for(let A=0;A<L.__webglFramebuffer.length;A++)r.deleteFramebuffer(L.__webglFramebuffer[A]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let A=0;A<L.__webglColorRenderbuffer.length;A++)L.__webglColorRenderbuffer[A]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[A]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let M=B.textures;for(let A=0,U=M.length;A<U;A++){let I=i.get(M[A]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(M[A])}i.remove(B)})(S)}function D(w){let S=i.get(w);r.deleteTexture(S.__webglTexture);let B=w.source;delete d.get(B)[S.__cacheKey],a.memory.textures--}let R=0;function O(w,S){let B=i.get(w);if(w.isVideoTexture&&(function(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let L=w.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void it(B,w,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}let G={[yr]:r.REPEAT,[Mr]:r.CLAMP_TO_EDGE,[br]:r.MIRRORED_REPEAT},N={[Li]:r.NEAREST,[Md]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[Di]:r.LINEAR,[zo]:r.LINEAR_MIPMAP_NEAREST,[Xn]:r.LINEAR_MIPMAP_LINEAR},W={[Cd]:r.NEVER,[Ud]:r.ALWAYS,[Rd]:r.LESS,[oh]:r.LEQUAL,[Pd]:r.EQUAL,[Dd]:r.GEQUAL,[Id]:r.GREATER,[Ld]:r.NOTEQUAL};function z(w,S){if(S.type!==Si||t.has("OES_texture_float_linear")!==!1||S.magFilter!==Di&&S.magFilter!==zo&&S.magFilter!==Gs&&S.magFilter!==Xn&&S.minFilter!==Di&&S.minFilter!==zo&&S.minFilter!==Gs&&S.minFilter!==Xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,G[S.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,G[S.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,G[S.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,N[S.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,N[S.minFilter]),S.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Li||S.minFilter!==Gs&&S.minFilter!==Xn||S.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function H(w,S){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let L=S.source,M=d.get(L);M===void 0&&(M={},d.set(L,M));let A=(function(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()})(S);if(A!==w.__cacheKey){M[A]===void 0&&(M[A]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),M[A].usedTimes++;let U=M[w.__cacheKey];U!==void 0&&(M[w.__cacheKey].usedTimes--,U.usedTimes===0&&D(S)),w.__cacheKey=A,w.__webglTexture=M[A].texture}return B}function Y(w,S,B){return Math.floor(Math.floor(w/B)/S)}function it(w,S,B){let L=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=r.TEXTURE_3D);let M=H(w,S),A=S.source;e.bindTexture(L,w.__webglTexture,r.TEXTURE0+B);let U=i.get(A);if(A.version!==U.__version||M===!0){e.activeTexture(r.TEXTURE0+B);let I=te.getPrimaries(te.workingColorSpace),j=S.colorSpace===qn?null:te.getPrimaries(S.colorSpace),k=S.colorSpace===qn||I===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let V=g(S.image,!1,n.maxTextureSize);V=Et(S,V);let tt=s.convert(S.format,S.colorSpace),dt=s.convert(S.type),et,ft=x(S.internalFormat,tt,dt,S.colorSpace,S.isVideoTexture);z(L,S);let mt=S.mipmaps,wt=S.isVideoTexture!==!0,At=U.__version===void 0||M===!0,Kt=A.dataReady,$t=b(S,V);if(S.isDepthTexture)ft=y(S.format===Hs,S.type),At&&(wt?e.texStorage2D(r.TEXTURE_2D,1,ft,V.width,V.height):e.texImage2D(r.TEXTURE_2D,0,ft,V.width,V.height,0,tt,dt,null));else if(S.isDataTexture)if(mt.length>0){wt&&At&&e.texStorage2D(r.TEXTURE_2D,$t,ft,mt[0].width,mt[0].height);for(let pt=0,yt=mt.length;pt<yt;pt++)et=mt[pt],wt?Kt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,et.width,et.height,tt,dt,et.data):e.texImage2D(r.TEXTURE_2D,pt,ft,et.width,et.height,0,tt,dt,et.data);S.generateMipmaps=!1}else wt?(At&&e.texStorage2D(r.TEXTURE_2D,$t,ft,V.width,V.height),Kt&&(function(pt,yt,Ht,Se){let _t=pt.updateRanges;if(_t.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt.width,yt.height,Ht,Se,yt.data);else{_t.sort((F,Te)=>F.start-Te.start);let ie=0;for(let F=1;F<_t.length;F++){let Te=_t[ie],Pe=_t[F],de=Te.start+Te.count,Rn=Y(Pe.start,yt.width,4),Pn=Y(Te.start,yt.width,4);Pe.start<=de+1&&Rn===Pn&&Y(Pe.start+Pe.count-1,yt.width,4)===Rn?Te.count=Math.max(Te.count,Pe.start+Pe.count-Te.start):(++ie,_t[ie]=Pe)}_t.length=ie+1;let Yt=r.getParameter(r.UNPACK_ROW_LENGTH),pi=r.getParameter(r.UNPACK_SKIP_PIXELS),Vi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,yt.width);for(let F=0,Te=_t.length;F<Te;F++){let Pe=_t[F],de=Math.floor(Pe.start/4),Rn=Math.ceil(Pe.count/4),Pn=de%yt.width,Zr=Math.floor(de/yt.width),oa=Rn;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Pn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Zr),e.texSubImage2D(r.TEXTURE_2D,0,Pn,Zr,oa,1,Ht,Se,yt.data)}pt.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Yt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,pi),r.pixelStorei(r.UNPACK_SKIP_ROWS,Vi)}})(S,V,tt,dt)):e.texImage2D(r.TEXTURE_2D,0,ft,V.width,V.height,0,tt,dt,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,ft,mt[0].width,mt[0].height,V.depth);for(let pt=0,yt=mt.length;pt<yt;pt++)if(et=mt[pt],S.format!==Ti)if(tt!==null)if(wt){if(Kt)if(S.layerUpdates.size>0){let Ht=ph(et.width,et.height,S.format,S.type);for(let Se of S.layerUpdates){let _t=et.data.subarray(Se*Ht/et.data.BYTES_PER_ELEMENT,(Se+1)*Ht/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,Se,et.width,et.height,1,tt,_t)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,V.depth,tt,et.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pt,ft,et.width,et.height,V.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Kt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,V.depth,tt,dt,et.data):e.texImage3D(r.TEXTURE_2D_ARRAY,pt,ft,et.width,et.height,V.depth,0,tt,dt,et.data)}else{wt&&At&&e.texStorage2D(r.TEXTURE_2D,$t,ft,mt[0].width,mt[0].height);for(let pt=0,yt=mt.length;pt<yt;pt++)et=mt[pt],S.format!==Ti?tt!==null?wt?Kt&&e.compressedTexSubImage2D(r.TEXTURE_2D,pt,0,0,et.width,et.height,tt,et.data):e.compressedTexImage2D(r.TEXTURE_2D,pt,ft,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Kt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,et.width,et.height,tt,dt,et.data):e.texImage2D(r.TEXTURE_2D,pt,ft,et.width,et.height,0,tt,dt,et.data)}else if(S.isDataArrayTexture)if(wt){if(At&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,ft,V.width,V.height,V.depth),Kt)if(S.layerUpdates.size>0){let pt=ph(V.width,V.height,S.format,S.type);for(let yt of S.layerUpdates){let Ht=V.data.subarray(yt*pt/V.data.BYTES_PER_ELEMENT,(yt+1)*pt/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,yt,V.width,V.height,1,tt,dt,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,tt,dt,V.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ft,V.width,V.height,V.depth,0,tt,dt,V.data);else if(S.isData3DTexture)wt?(At&&e.texStorage3D(r.TEXTURE_3D,$t,ft,V.width,V.height,V.depth),Kt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,tt,dt,V.data)):e.texImage3D(r.TEXTURE_3D,0,ft,V.width,V.height,V.depth,0,tt,dt,V.data);else if(S.isFramebufferTexture){if(At)if(wt)e.texStorage2D(r.TEXTURE_2D,$t,ft,V.width,V.height);else{let pt=V.width,yt=V.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(r.TEXTURE_2D,Ht,ft,pt,yt,0,tt,dt,null),pt>>=1,yt>>=1}}else if(mt.length>0){if(wt&&At){let pt=Dt(mt[0]);e.texStorage2D(r.TEXTURE_2D,$t,ft,pt.width,pt.height)}for(let pt=0,yt=mt.length;pt<yt;pt++)et=mt[pt],wt?Kt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,tt,dt,et):e.texImage2D(r.TEXTURE_2D,pt,ft,tt,dt,et);S.generateMipmaps=!1}else if(wt){if(At){let pt=Dt(V);e.texStorage2D(r.TEXTURE_2D,$t,ft,pt.width,pt.height)}Kt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,tt,dt,V)}else e.texImage2D(r.TEXTURE_2D,0,ft,tt,dt,V);m(S)&&v(L),U.__version=A.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function K(w,S,B,L,M,A){let U=s.convert(B.format,B.colorSpace),I=s.convert(B.type),j=x(B.internalFormat,U,I,B.colorSpace),k=i.get(S),V=i.get(B);if(V.__renderTarget=S,!k.__hasExternalTextures){let tt=Math.max(1,S.width>>A),dt=Math.max(1,S.height>>A);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?e.texImage3D(M,A,j,tt,dt,S.depth,0,U,I,null):e.texImage2D(M,A,j,tt,dt,0,U,I,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),at(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,M,V.__webglTexture,0,ot(S)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,M,V.__webglTexture,A),e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(w,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,w),S.depthBuffer){let L=S.depthTexture,M=L&&L.isDepthTexture?L.type:null,A=y(S.stencilBuffer,M),U=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=ot(S);at(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,A,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,A,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,A,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,w)}else{let L=S.textures;for(let M=0;M<L.length;M++){let A=L[M],U=s.convert(A.format,A.colorSpace),I=s.convert(A.type),j=x(A.internalFormat,U,I,A.colorSpace),k=ot(S);B&&at(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,j,S.width,S.height):at(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,w),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=i.get(S.depthTexture);B.__renderTarget=S,B.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let L=B.__webglTexture,M=ot(S);if(S.depthTexture.format===Vs)at(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0);else{if(S.depthTexture.format!==Hs)throw new Error("Unknown depthTexture format");at(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0)}}function ct(w){let S=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let L=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",M)};L.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=L}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let L=w.texture.mipmaps;L&&L.length>0?Mt(S.__webglFramebuffer[0],w):Mt(S.__webglFramebuffer,w)}else if(B){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=r.createRenderbuffer(),vt(S.__webglDepthbuffer[L],w,!1);else{let M=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}else{let L=w.texture.mipmaps;if(L&&L.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),vt(S.__webglDepthbuffer,w,!1);else{let M=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let Rt=[],st=[];function ot(w){return Math.min(n.maxSamples,w.samples)}function at(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(w,S){let B=w.colorSpace,L=w.format,M=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Bn&&B!==qn&&(te.getTransfer(B)===ne?L===Ti&&M===Oi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Dt(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=function(){let w=R;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),R+=1,w},this.resetTextureUnits=function(){R=0},this.setTexture2D=O,this.setTexture2DArray=function(w,S){let B=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version?it(B,w,S):e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(w,S){let B=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version?it(B,w,S):e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(w,S){let B=i.get(w);w.version>0&&B.__version!==w.version?(function(L,M,A){if(M.image.length!==6)return;let U=H(L,M),I=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+A);let j=i.get(I);if(I.version!==j.__version||U===!0){e.activeTexture(r.TEXTURE0+A);let k=te.getPrimaries(te.workingColorSpace),V=M.colorSpace===qn?null:te.getPrimaries(M.colorSpace),tt=M.colorSpace===qn||k===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let _t=0;_t<6;_t++)ft[_t]=dt||et?et?M.image[_t].image:M.image[_t]:g(M.image[_t],!0,n.maxCubemapSize),ft[_t]=Et(M,ft[_t]);let mt=ft[0],wt=s.convert(M.format,M.colorSpace),At=s.convert(M.type),Kt=x(M.internalFormat,wt,At,M.colorSpace),$t=M.isVideoTexture!==!0,pt=j.__version===void 0||U===!0,yt=I.dataReady,Ht,Se=b(M,mt);if(z(r.TEXTURE_CUBE_MAP,M),dt){$t&&pt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Se,Kt,mt.width,mt.height);for(let _t=0;_t<6;_t++){Ht=ft[_t].mipmaps;for(let ie=0;ie<Ht.length;ie++){let Yt=Ht[ie];M.format!==Ti?wt!==null?$t?yt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,0,0,Yt.width,Yt.height,wt,Yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,Kt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?yt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,0,0,Yt.width,Yt.height,wt,At,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie,Kt,Yt.width,Yt.height,0,wt,At,Yt.data)}}}else{if(Ht=M.mipmaps,$t&&pt){Ht.length>0&&Se++;let _t=Dt(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Se,Kt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(et){$t?yt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ft[_t].width,ft[_t].height,wt,At,ft[_t].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Kt,ft[_t].width,ft[_t].height,0,wt,At,ft[_t].data);for(let ie=0;ie<Ht.length;ie++){let Yt=Ht[ie].image[_t].image;$t?yt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,0,0,Yt.width,Yt.height,wt,At,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,Kt,Yt.width,Yt.height,0,wt,At,Yt.data)}}else{$t?yt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,wt,At,ft[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Kt,wt,At,ft[_t]);for(let ie=0;ie<Ht.length;ie++){let Yt=Ht[ie];$t?yt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,0,0,wt,At,Yt.image[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ie+1,Kt,wt,At,Yt.image[_t])}}}m(M)&&v(r.TEXTURE_CUBE_MAP),j.__version=I.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version})(B,w,S):e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(w,S,B){let L=i.get(w);S!==void 0&&K(L.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ct(w)},this.setupRenderTarget=function(w){let S=w.texture,B=i.get(w),L=i.get(S);w.addEventListener("dispose",P);let M=w.textures,A=w.isWebGLCubeRenderTarget===!0,U=M.length>1;if(U||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=S.version,a.memory.textures++),A){B.__webglFramebuffer=[];for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[I]=[];for(let j=0;j<S.mipmaps.length;j++)B.__webglFramebuffer[I][j]=r.createFramebuffer()}else B.__webglFramebuffer[I]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let I=0;I<S.mipmaps.length;I++)B.__webglFramebuffer[I]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(U)for(let I=0,j=M.length;I<j;I++){let k=i.get(M[I]);k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&at(w)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let I=0;I<M.length;I++){let j=M[I];B.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[I]);let k=s.convert(j.format,j.colorSpace),V=s.convert(j.type),tt=x(j.internalFormat,k,V,j.colorSpace,w.isXRRenderTarget===!0),dt=ot(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,tt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,B.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),vt(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(A){e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),z(r.TEXTURE_CUBE_MAP,S);for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)K(B.__webglFramebuffer[I][j],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,j);else K(B.__webglFramebuffer[I],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(S)&&v(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(U){for(let I=0,j=M.length;I<j;I++){let k=M[I],V=i.get(k),tt=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(tt=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(tt,V.__webglTexture),z(tt,k),K(B.__webglFramebuffer,w,k,r.COLOR_ATTACHMENT0+I,tt,0),m(k)&&v(tt)}e.unbindTexture()}else{let I=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,L.__webglTexture),z(I,S),S.mipmaps&&S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)K(B.__webglFramebuffer[j],w,S,r.COLOR_ATTACHMENT0,I,j);else K(B.__webglFramebuffer,w,S,r.COLOR_ATTACHMENT0,I,0);m(S)&&v(I),e.unbindTexture()}w.depthBuffer&&ct(w)},this.updateRenderTargetMipmap=function(w){let S=w.textures;for(let B=0,L=S.length;B<L;B++){let M=S[B];if(m(M)){let A=_(w),U=i.get(M).__webglTexture;e.bindTexture(A,U),v(A),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(at(w)===!1){let S=w.textures,B=w.width,L=w.height,M=r.COLOR_BUFFER_BIT,A=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=i.get(w),I=S.length>1;if(I)for(let k=0;k<S.length;k++)e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let j=w.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let k=0;k<S.length;k++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,U.__webglColorRenderbuffer[k]);let V=i.get(S[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,V,0)}r.blitFramebuffer(0,0,B,L,0,0,B,L,M,r.NEAREST),c===!0&&(Rt.length=0,st.length=0,Rt.push(r.COLOR_ATTACHMENT0+k),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Rt.push(A),st.push(A),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,st)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let k=0;k<S.length;k++){e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,U.__webglColorRenderbuffer[k]);let V=i.get(S[k]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,V,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let S=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=K,this.useMultisampledRTT=at}function pg(r,t){return{convert:function(e,i=qn){let n,s=te.getTransfer(i);if(e===Oi)return r.UNSIGNED_BYTE;if(e===Go)return r.UNSIGNED_SHORT_4_4_4_4;if(e===Vo)return r.UNSIGNED_SHORT_5_5_5_1;if(e===Rc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===Pc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===Ac)return r.BYTE;if(e===Cc)return r.SHORT;if(e===Ur)return r.UNSIGNED_SHORT;if(e===ko)return r.INT;if(e===jn)return r.UNSIGNED_INT;if(e===Si)return r.FLOAT;if(e===Nr)return r.HALF_FLOAT;if(e===bd)return r.ALPHA;if(e===Sd)return r.RGB;if(e===Ti)return r.RGBA;if(e===Vs)return r.DEPTH_COMPONENT;if(e===Hs)return r.DEPTH_STENCIL;if(e===Ho)return r.RED;if(e===Wo)return r.RED_INTEGER;if(e===Td)return r.RG;if(e===Ic)return r.RG_INTEGER;if(e===Lc)return r.RGBA_INTEGER;if(e===Xo||e===jo||e===qo||e===Yo)if(s===ne){if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(e===Xo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===jo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Yo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=t.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(e===Xo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===jo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===qo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Yo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Dc||e===Uc||e===Nc||e===Fc){if(n=t.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(e===Dc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Uc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Nc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Fc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Oc||e===Bc||e===zc){if(n=t.get("WEBGL_compressed_texture_etc"),n===null)return null;if(e===Oc||e===Bc)return s===ne?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(e===zc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(e===kc||e===Gc||e===Vc||e===Hc||e===Wc||e===Xc||e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc){if(n=t.get("WEBGL_compressed_texture_astc"),n===null)return null;if(e===kc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Gc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Vc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Hc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Wc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Xc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===jc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===qc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Yc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Zc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Jc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Kc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===$c)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Qc)return s===ne?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===th||e===eh||e===ih){if(n=t.get("EXT_texture_compression_bptc"),n===null)return null;if(e===th)return s===ne?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===eh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===ih)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===nh||e===rh||e===sh||e===ah){if(n=t.get("EXT_texture_compression_rgtc"),n===null)return null;if(e===nh)return n.COMPRESSED_RED_RGTC1_EXT;if(e===rh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===sh)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===ah)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Fr?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ss(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bi({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends tn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding!="undefined",m=new Eh,v={},_=e.getContextAttributes(),x=null,y=null,b=[],T=[],P=new rt,D=null,R=new Ue;R.viewport=new le;let O=new Ue;O.viewport=new le;let G=[R,O],N=new Co,W=null,z=null;function H(st){let ot=T.indexOf(st.inputSource);if(ot===-1)return;let at=b[ot];at!==void 0&&(at.update(st.inputSource,st.frame,l||a),at.dispatchEvent({type:st.type,data:st.inputSource}))}function Y(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",it);for(let st=0;st<b.length;st++){let ot=T[st];ot!==null&&(T[st]=null,b[st].disconnect(ot))}W=null,z=null,m.reset();for(let st in v)delete v[st];t.setRenderTarget(x),p=null,d=null,u=null,n=null,y=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function it(st){for(let ot=0;ot<st.removed.length;ot++){let at=st.removed[ot],Et=T.indexOf(at);Et>=0&&(T[Et]=null,b[Et].disconnect(at))}for(let ot=0;ot<st.added.length;ot++){let at=st.added[ot],Et=T.indexOf(at);if(Et===-1){for(let w=0;w<b.length;w++){if(w>=T.length){T.push(at),Et=w;break}if(T[w]===null){T[w]=at,Et=w;break}}if(Et===-1)break}let Dt=b[Et];Dt&&Dt.connect(at)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ot=b[st];return ot===void 0&&(ot=new Er,b[st]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(st){let ot=b[st];return ot===void 0&&(ot=new Er,b[st]=ot),ot.getGripSpace()},this.getHand=function(st){let ot=b[st];return ot===void 0&&(ot=new Er,b[st]=ot),ot.getHandSpace()},this.setFramebufferScaleFactor=function(st){s=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(st){if(n=st,n!==null){if(x=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,at=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Hs:Vs,at=_.stencil?Fr:jn);let Dt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Dt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ui(d.textureWidth,d.textureHeight,{format:Ti,type:Oi,depthTexture:new bs(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,ot),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ui(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Rt.setContext(n),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let K=new C,vt=new C;function Mt(st,ot){ot===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ot.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(n===null)return;let ot=st.near,at=st.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(at=m.depthFar)),N.near=O.near=R.near=ot,N.far=O.far=R.far=at,W===N.near&&z===N.far||(n.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,z=N.far),N.layers.mask=6|st.layers.mask,R.layers.mask=3&N.layers.mask,O.layers.mask=5&N.layers.mask;let Et=st.parent,Dt=N.cameras;Mt(N,Et);for(let w=0;w<Dt.length;w++)Mt(Dt[w],Et);Dt.length===2?(function(w,S,B){K.setFromMatrixPosition(S.matrixWorld),vt.setFromMatrixPosition(B.matrixWorld);let L=K.distanceTo(vt),M=S.projectionMatrix.elements,A=B.projectionMatrix.elements,U=M[14]/(M[10]-1),I=M[14]/(M[10]+1),j=(M[9]+1)/M[5],k=(M[9]-1)/M[5],V=(M[8]-1)/M[0],tt=(A[8]+1)/A[0],dt=U*V,et=U*tt,ft=L/(-V+tt),mt=ft*-V;if(S.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(mt),w.translateZ(ft),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),M[10]===-1)w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let wt=U+ft,At=I+ft,Kt=dt-mt,$t=et+(L-mt),pt=j*I/At*wt,yt=k*I/At*wt;w.projectionMatrix.makePerspective(Kt,$t,pt,yt,wt,At),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(N,R,O):N.projectionMatrix.copy(R.projectionMatrix),(function(w,S,B){B===null?w.matrix.copy(S.matrixWorld):(w.matrix.copy(B.matrixWorld),w.matrix.invert(),w.matrix.multiply(S.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Ha*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(st,N,Et)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(st){return v[st]};let ct=null,Rt=new dp;Rt.setAnimationLoop(function(st,ot){if(h=ot.getViewerPose(l||a),f=ot,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Et=!1;at.length!==N.cameras.length&&(N.cameras.length=0,Et=!0);for(let w=0;w<at.length;w++){let S=at[w],B=null;if(p!==null)B=p.getViewport(S);else{let M=u.getViewSubImage(d,S);B=M.viewport,w===0&&(t.setRenderTargetTextures(y,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(y))}let L=G[w];L===void 0&&(L=new Ue,L.layers.enable(w),L.viewport=new le,G[w]=L),L.matrix.fromArray(S.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(S.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(B.x,B.y,B.width,B.height),w===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Et===!0&&N.cameras.push(L)}let Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let w=u.getDepthInformation(at[0]);w&&w.isValid&&w.texture&&m.init(w,n.renderState)}if(Dt&&Dt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let w=0;w<at.length;w++){let S=at[w].camera;if(S){let B=v[S];B||(B=new Ss,v[S]=B);let L=u.getCameraImage(S);B.sourceTexture=L}}}}for(let at=0;at<b.length;at++){let Et=T[at],Dt=b[at];Et!==null&&Dt!==void 0&&Dt.update(Et,ot,l||a)}ct&&ct(st,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),f=null}),this.setAnimationLoop=function(st){ct=st},this.dispose=function(){}}},Jn=new $e,fg=new Ot;function mg(r,t){function e(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,e(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,e(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,e(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===ti&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,e(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===ti&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,e(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,e(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,c=a.envMapRotation;o&&(n.envMap.value=o,Jn.copy(c),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),n.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Jn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,hh(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ti&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let u=t.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,e(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,e(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,e(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,e(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,e(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function gg(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,x=16;for(let b=0,T=v.length;b<T;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let D=0,R=P.length;D<R;D++){let O=P[D],G=Array.isArray(O.value)?O.value:[O.value];for(let N=0,W=G.length;N<W;N++){let z=l(G[N]),H=_%x,Y=H%z.boundary,it=H+Y;_+=Y,it!==0&&x-it<z.storage&&(_+=x-it),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=z.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=t.render.frame;s[u.id]!==g&&((function(m){let v=n[m.id],_=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,b=_.length;y<b;y++){let T=Array.isArray(_[y])?_[y]:[_[y]];for(let P=0,D=T.length;P<D;P++){let R=T[P];if(c(R,y,P,x)===!0){let O=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],N=0;for(let W=0;W<G.length;W++){let z=G[W],H=l(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,O+N,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var Qo=class{constructor(t={}){let{canvas:e=Nd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Be;let T=0,P=0,D=null,R=-1,O=null,G=new le,N=new le,W=null,z=new Bt(0),H=0,Y=e.width,it=e.height,K=1,vt=null,Mt=null,ct=new le(0,0,Y,it),Rt=new le(0,0,Y,it),st=!1,ot=new Mn,at=!1,Et=!1,Dt=new Ot,w=new C,S=new le,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function M(){return D===null?K:1}let A,U,I,j,k,V,tt,dt,et,ft,mt,wt,At,Kt,$t,pt,yt,Ht,Se,_t,ie,Yt,pi,Vi,F=i;function Te(E,X){return e.getContext(E,X)}try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rn,!1),e.addEventListener("webglcontextrestored",Pn,!1),e.addEventListener("webglcontextcreationerror",Zr,!1),F===null){let X="webgl2";if(F=Te(X,E),F===null)throw Te(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Pe(){A=new $f(F),A.init(),Yt=new pg(F,A),U=new qf(F,A,t,Yt),I=new ug(F,A),U.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),j=new em(F),k=new eg,V=new dg(F,A,I,k,U,Yt,j),tt=new Zf(y),dt=new Kf(y),et=new Vf(F),pi=new Xf(F,et),ft=new Qf(F,et,j,pi),mt=new nm(F,ft,et,j),Se=new im(F,U,V),pt=new Yf(k),wt=new tg(y,tt,dt,A,U,pi,pt),At=new mg(y,k),Kt=new ng,$t=new lg(A),Ht=new Wf(y,tt,dt,I,mt,p,c),yt=new cg(y,mt,U),Vi=new gg(F,j,U,I),_t=new jf(F,A,j),ie=new tm(F,A,j),j.programs=wt.programs,y.capabilities=U,y.extensions=A,y.properties=k,y.renderLists=Kt,y.shadowMap=yt,y.state=I,y.info=j}Pe();let de=new Ah(y,F);function Rn(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Pn(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=j.autoReset,X=yt.enabled,Z=yt.autoUpdate,Q=yt.needsUpdate,q=yt.type;Pe(),j.autoReset=E,yt.enabled=X,yt.autoUpdate=Z,yt.needsUpdate=Q,yt.type=q}function Zr(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oa(E){let X=E.target;X.removeEventListener("dispose",oa),(function(Z){(function(Q){let q=k.get(Q).programs;q!==void 0&&(q.forEach(function(nt){wt.releaseProgram(nt)}),Q.isShaderMaterial&&wt.releaseShaderCache(Q))})(Z),k.remove(Z)})(X)}function Sl(E,X,Z){E.transparent===!0&&E.side===Ce&&E.forceSinglePass===!1?(E.side=ti,E.needsUpdate=!0,ca(E,X,Z),E.side=Ir,E.needsUpdate=!0,ca(E,X,Z),E.side=Ce):ca(E,X,Z)}this.xr=de,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=A.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=A.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(Y,it,!1))},this.getSize=function(E){return E.set(Y,it)},this.setSize=function(E,X,Z=!0){de.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=E,it=X,e.width=Math.floor(E*K),e.height=Math.floor(X*K),Z===!0&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X))},this.getDrawingBufferSize=function(E){return E.set(Y*K,it*K).floor()},this.setDrawingBufferSize=function(E,X,Z){Y=E,it=X,K=Z,e.width=Math.floor(E*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(ct)},this.setViewport=function(E,X,Z,Q){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,X,Z,Q),I.viewport(G.copy(ct).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(Rt)},this.setScissor=function(E,X,Z,Q){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,X,Z,Q),I.scissor(N.copy(Rt).multiplyScalar(K).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){I.setScissorTest(st=E)},this.setOpaqueSort=function(E){vt=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,Z=!0){let Q=0;if(E){let q=!1;if(D!==null){let nt=D.texture.format;q=nt===Lc||nt===Ic||nt===Wo}if(q){let nt=D.texture.type,gt=nt===Oi||nt===jn||nt===Ur||nt===Fr||nt===Go||nt===Vo,xt=Ht.getClearColor(),bt=Ht.getClearAlpha(),It=xt.r,Ut=xt.g,Lt=xt.b;gt?(f[0]=It,f[1]=Ut,f[2]=Lt,f[3]=bt,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=It,g[1]=Ut,g[2]=Lt,g[3]=bt,F.clearBufferiv(F.COLOR,0,g))}else Q|=F.COLOR_BUFFER_BIT}X&&(Q|=F.DEPTH_BUFFER_BIT),Z&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rn,!1),e.removeEventListener("webglcontextrestored",Pn,!1),e.removeEventListener("webglcontextcreationerror",Zr,!1),Ht.dispose(),Kt.dispose(),$t.dispose(),k.dispose(),tt.dispose(),dt.dispose(),mt.dispose(),pi.dispose(),Vi.dispose(),wt.dispose(),de.dispose(),de.removeEventListener("sessionstart",$h),de.removeEventListener("sessionend",Qh),In.stop()},this.renderBufferDirect=function(E,X,Z,Q,q,nt){X===null&&(X=B);let gt=q.isMesh&&q.matrixWorld.determinant()<0,xt=(function(Zt,pe,Ae,Xt,Ft){pe.isScene!==!0&&(pe=B),V.resetTextureUnits();let fi=pe.fog,El=Xt.isMeshStandardMaterial?pe.environment:null,ha=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bn,cn=(Xt.isMeshStandardMaterial?dt:tt).get(Xt.envMap||El),Ei=Xt.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,sr=!!Ae.attributes.tangent&&(!!Xt.normalMap||Xt.anisotropy>0),Hi=!!Ae.morphAttributes.position,Al=!!Ae.morphAttributes.normal,ar=!!Ae.morphAttributes.color,su=en;Xt.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(su=y.toneMapping));let au=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,kp=au!==void 0?au.length:0,Jt=k.get(Xt),Gp=v.state.lights;if(at===!0&&(Et===!0||Zt!==O)){let ii=Zt===O&&Xt.id===R;pt.setState(Xt,Zt,ii)}let mi=!1;Xt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Gp.state.version||Jt.outputColorSpace!==ha||Ft.isBatchedMesh&&Jt.batching===!1?mi=!0:Ft.isBatchedMesh||Jt.batching!==!0?Ft.isBatchedMesh&&Jt.batchingColor===!0&&Ft.colorTexture===null||Ft.isBatchedMesh&&Jt.batchingColor===!1&&Ft.colorTexture!==null||Ft.isInstancedMesh&&Jt.instancing===!1?mi=!0:Ft.isInstancedMesh||Jt.instancing!==!0?Ft.isSkinnedMesh&&Jt.skinning===!1?mi=!0:Ft.isSkinnedMesh||Jt.skinning!==!0?Ft.isInstancedMesh&&Jt.instancingColor===!0&&Ft.instanceColor===null||Ft.isInstancedMesh&&Jt.instancingColor===!1&&Ft.instanceColor!==null||Ft.isInstancedMesh&&Jt.instancingMorph===!0&&Ft.morphTexture===null||Ft.isInstancedMesh&&Jt.instancingMorph===!1&&Ft.morphTexture!==null||Jt.envMap!==cn||Xt.fog===!0&&Jt.fog!==fi?mi=!0:Jt.numClippingPlanes===void 0||Jt.numClippingPlanes===pt.numPlanes&&Jt.numIntersection===pt.numIntersection?(Jt.vertexAlphas!==Ei||Jt.vertexTangents!==sr||Jt.morphTargets!==Hi||Jt.morphNormals!==Al||Jt.morphColors!==ar||Jt.toneMapping!==su||Jt.morphTargetsCount!==kp)&&(mi=!0):mi=!0:mi=!0:mi=!0:mi=!0:(mi=!0,Jt.__version=Xt.version);let Ln=Jt.currentProgram;mi===!0&&(Ln=ca(Xt,pe,Ft));let ou=!1,Jr=!1,Cl=!1,_e=Ln.getUniforms(),hn=Jt.uniforms;if(I.useProgram(Ln.program)&&(ou=!0,Jr=!0,Cl=!0),Xt.id!==R&&(R=Xt.id,Jr=!0),ou||O!==Zt){I.buffers.depth.getReversed()&&Zt.reversedDepth!==!0&&(Zt._reversedDepth=!0,Zt.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",Zt.projectionMatrix),_e.setValue(F,"viewMatrix",Zt.matrixWorldInverse);let ii=_e.map.cameraPosition;ii!==void 0&&ii.setValue(F,w.setFromMatrixPosition(Zt.matrixWorld)),U.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(Zt.far+1)/Math.LN2)),(Xt.isMeshPhongMaterial||Xt.isMeshToonMaterial||Xt.isMeshLambertMaterial||Xt.isMeshBasicMaterial||Xt.isMeshStandardMaterial||Xt.isShaderMaterial)&&_e.setValue(F,"isOrthographic",Zt.isOrthographicCamera===!0),O!==Zt&&(O=Zt,Jr=!0,Cl=!0)}if(Ft.isSkinnedMesh){_e.setOptional(F,Ft,"bindMatrix"),_e.setOptional(F,Ft,"bindMatrixInverse");let ii=Ft.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),_e.setValue(F,"boneTexture",ii.boneTexture,V))}Ft.isBatchedMesh&&(_e.setOptional(F,Ft,"batchingTexture"),_e.setValue(F,"batchingTexture",Ft._matricesTexture,V),_e.setOptional(F,Ft,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",Ft._indirectTexture,V),_e.setOptional(F,Ft,"batchingColorTexture"),Ft._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",Ft._colorsTexture,V));let Rl=Ae.morphAttributes;Rl.position===void 0&&Rl.normal===void 0&&Rl.color===void 0||Se.update(Ft,Ae,Ln),(Jr||Jt.receiveShadow!==Ft.receiveShadow)&&(Jt.receiveShadow=Ft.receiveShadow,_e.setValue(F,"receiveShadow",Ft.receiveShadow)),Xt.isMeshGouraudMaterial&&Xt.envMap!==null&&(hn.envMap.value=cn,hn.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),Xt.isMeshStandardMaterial&&Xt.envMap===null&&pe.environment!==null&&(hn.envMapIntensity.value=pe.environmentIntensity),Jr&&(_e.setValue(F,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&(gi=Cl,(Ai=hn).ambientLightColor.needsUpdate=gi,Ai.lightProbe.needsUpdate=gi,Ai.directionalLights.needsUpdate=gi,Ai.directionalLightShadows.needsUpdate=gi,Ai.pointLights.needsUpdate=gi,Ai.pointLightShadows.needsUpdate=gi,Ai.spotLights.needsUpdate=gi,Ai.spotLightShadows.needsUpdate=gi,Ai.rectAreaLights.needsUpdate=gi,Ai.hemisphereLights.needsUpdate=gi),fi&&Xt.fog===!0&&At.refreshFogUniforms(hn,fi),At.refreshMaterialUniforms(hn,Xt,K,it,v.state.transmissionRenderTarget[Zt.id]),zr.upload(F,nu(Jt),hn,V));var Ai,gi;if(Xt.isShaderMaterial&&Xt.uniformsNeedUpdate===!0&&(zr.upload(F,nu(Jt),hn,V),Xt.uniformsNeedUpdate=!1),Xt.isSpriteMaterial&&_e.setValue(F,"center",Ft.center),_e.setValue(F,"modelViewMatrix",Ft.modelViewMatrix),_e.setValue(F,"normalMatrix",Ft.normalMatrix),_e.setValue(F,"modelMatrix",Ft.matrixWorld),Xt.isShaderMaterial||Xt.isRawShaderMaterial){let ii=Xt.uniformsGroups;for(let Pl=0,Vp=ii.length;Pl<Vp;Pl++){let lu=ii[Pl];Vi.update(lu,Ln),Vi.bind(lu,Ln)}}return Ln})(E,X,Z,Q,q);I.setMaterial(Q,gt);let bt=Z.index,It=1;if(Q.wireframe===!0){if(bt=ft.getWireframeAttribute(Z),bt===void 0)return;It=2}let Ut=Z.drawRange,Lt=Z.attributes.position,Wt=Ut.start*It,he=(Ut.start+Ut.count)*It;nt!==null&&(Wt=Math.max(Wt,nt.start*It),he=Math.min(he,(nt.start+nt.count)*It)),bt!==null?(Wt=Math.max(Wt,0),he=Math.min(he,bt.count)):Lt!=null&&(Wt=Math.max(Wt,0),he=Math.min(he,Lt.count));let ge=he-Wt;if(ge<0||ge===1/0)return;let ve;pi.setup(q,Q,xt,Z,bt);let ue=_t;if(bt!==null&&(ve=et.get(bt),ue=ie,ue.setIndex(ve)),q.isMesh)Q.wireframe===!0?(I.setLineWidth(Q.wireframeLinewidth*M()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(q.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),I.setLineWidth(Zt*M()),q.isLineSegments?ue.setMode(F.LINES):q.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else q.isPoints?ue.setMode(F.POINTS):q.isSprite&&ue.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,pe=q._multiDrawCounts,Ae=q._multiDrawCount,Xt=bt?et.get(bt).bytesPerElement:1,Ft=k.get(Q).currentProgram.getUniforms();for(let fi=0;fi<Ae;fi++)Ft.setValue(F,"_gl_DrawID",fi),ue.render(Zt[fi]/Xt,pe[fi])}else if(q.isInstancedMesh)ue.renderInstances(Wt,ge,q.count);else if(Z.isInstancedBufferGeometry){let Zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pe=Math.min(Z.instanceCount,Zt);ue.renderInstances(Wt,ge,pe)}else ue.render(Wt,ge)},this.compile=function(E,X,Z=null){Z===null&&(Z=E),v=$t.get(Z),v.init(X),x.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let Q=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let nt=q.material;if(nt)if(Array.isArray(nt))for(let gt=0;gt<nt.length;gt++){let xt=nt[gt];Sl(xt,Z,q),Q.add(xt)}else Sl(nt,Z,q),Q.add(nt)}),v=x.pop(),Q},this.compileAsync=function(E,X,Z=null){let Q=this.compile(E,X,Z);return new Promise(q=>{function nt(){Q.forEach(function(gt){k.get(gt).currentProgram.isReady()&&Q.delete(gt)}),Q.size!==0?setTimeout(nt,10):q(E)}A.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Tl=null;function $h(){In.stop()}function Qh(){In.start()}let In=new dp;function wl(E,X,Z,Q){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ot.intersectsSprite(E)){Q&&S.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);let nt=mt.update(E),gt=E.material;gt.visible&&m.push(E,nt,gt,Z,S.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ot.intersectsObject(E))){let nt=mt.update(E),gt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),S.copy(E.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),S.copy(nt.boundingSphere.center)),S.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)),Array.isArray(gt)){let xt=nt.groups;for(let bt=0,It=xt.length;bt<It;bt++){let Ut=xt[bt],Lt=gt[Ut.materialIndex];Lt&&Lt.visible&&m.push(E,nt,Lt,Z,S.z,Ut)}}else gt.visible&&m.push(E,nt,gt,Z,S.z,null)}}let q=E.children;for(let nt=0,gt=q.length;nt<gt;nt++)wl(q[nt],X,Z,Q)}function tu(E,X,Z,Q){let q=E.opaque,nt=E.transmissive,gt=E.transparent;v.setupLightsView(Z),at===!0&&pt.setGlobalState(y.clippingPlanes,Z),Q&&I.viewport(G.copy(Q)),q.length>0&&la(q,X,Z),nt.length>0&&la(nt,X,Z),gt.length>0&&la(gt,X,Z),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function eu(E,X,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new Ui(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Nr:Oi,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let q=v.state.transmissionRenderTarget[Q.id],nt=Q.viewport||G;q.setSize(nt.z*y.transmissionResolutionScale,nt.w*y.transmissionResolutionScale);let gt=y.getRenderTarget(),xt=y.getActiveCubeFace(),bt=y.getActiveMipmapLevel();y.setRenderTarget(q),y.getClearColor(z),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),L&&Ht.render(Z);let It=y.toneMapping;y.toneMapping=en;let Ut=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),at===!0&&pt.setGlobalState(y.clippingPlanes,Q),la(E,Z,Q),V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q),A.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Wt=0,he=X.length;Wt<he;Wt++){let ge=X[Wt],ve=ge.object,ue=ge.geometry,Zt=ge.material,pe=ge.group;if(Zt.side===Ce&&ve.layers.test(Q.layers)){let Ae=Zt.side;Zt.side=ti,Zt.needsUpdate=!0,iu(ve,Z,Q,ue,Zt,pe),Zt.side=Ae,Zt.needsUpdate=!0,Lt=!0}}Lt===!0&&(V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q))}y.setRenderTarget(gt,xt,bt),y.setClearColor(z,H),Ut!==void 0&&(Q.viewport=Ut),y.toneMapping=It}function la(E,X,Z){let Q=X.isScene===!0?X.overrideMaterial:null;for(let q=0,nt=E.length;q<nt;q++){let gt=E[q],xt=gt.object,bt=gt.geometry,It=gt.group,Ut=gt.material;Ut.allowOverride===!0&&Q!==null&&(Ut=Q),xt.layers.test(Z.layers)&&iu(xt,X,Z,bt,Ut,It)}}function iu(E,X,Z,Q,q,nt){E.onBeforeRender(y,X,Z,Q,q,nt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,X,Z,Q,E,nt),q.transparent===!0&&q.side===Ce&&q.forceSinglePass===!1?(q.side=ti,q.needsUpdate=!0,y.renderBufferDirect(Z,X,Q,q,E,nt),q.side=Ir,q.needsUpdate=!0,y.renderBufferDirect(Z,X,Q,q,E,nt),q.side=Ce):y.renderBufferDirect(Z,X,Q,q,E,nt),E.onAfterRender(y,X,Z,Q,q,nt)}function ca(E,X,Z){X.isScene!==!0&&(X=B);let Q=k.get(E),q=v.state.lights,nt=v.state.shadowsArray,gt=q.state.version,xt=wt.getParameters(E,q.state,nt,X,Z),bt=wt.getProgramCacheKey(xt),It=Q.programs;Q.environment=E.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(E.isMeshStandardMaterial?dt:tt).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",oa),It=new Map,Q.programs=It);let Ut=It.get(bt);if(Ut!==void 0){if(Q.currentProgram===Ut&&Q.lightsStateVersion===gt)return ru(E,xt),Ut}else xt.uniforms=wt.getUniforms(E),E.onBeforeCompile(xt,y),Ut=wt.acquireProgram(xt,bt),It.set(bt,Ut),Q.uniforms=xt.uniforms;let Lt=Q.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Lt.clippingPlanes=pt.uniform),ru(E,xt),Q.needsLights=(function(Wt){return Wt.isMeshLambertMaterial||Wt.isMeshToonMaterial||Wt.isMeshPhongMaterial||Wt.isMeshStandardMaterial||Wt.isShadowMaterial||Wt.isShaderMaterial&&Wt.lights===!0})(E),Q.lightsStateVersion=gt,Q.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.lightProbe.value=q.state.probe,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.directionalShadowMap.value=q.state.directionalShadowMap,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotShadowMap.value=q.state.spotShadowMap,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMap.value=q.state.pointShadowMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=Ut,Q.uniformsList=null,Ut}function nu(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function ru(E,X){let Z=k.get(E);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}In.setAnimationLoop(function(E){Tl&&Tl(E)}),typeof self!="undefined"&&In.setContext(self),this.setAnimationLoop=function(E){Tl=E,de.setAnimationLoop(E),E===null?In.stop():In.start()},de.addEventListener("sessionstart",$h),de.addEventListener("sessionend",Qh),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,X,D),v=$t.get(E,x.length),v.init(X),x.push(v),Dt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ot.setFromProjectionMatrix(Dt,Qi,X.reversedDepth),Et=this.localClippingEnabled,at=pt.init(this.clippingPlanes,Et),m=Kt.get(E,_.length),m.init(),_.push(m),de.enabled===!0&&de.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&wl(nt,X,-1/0,y.sortObjects)}wl(E,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(vt,Mt),L=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,L&&Ht.addToRenderList(m,E),this.info.render.frame++,at===!0&&pt.beginShadows();let Z=v.state.shadowsArray;yt.render(Z,E,X),at===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,q=m.transmissive;if(v.setupLights(),X.isArrayCamera){let nt=X.cameras;if(q.length>0)for(let gt=0,xt=nt.length;gt<xt;gt++)eu(Q,q,E,nt[gt]);L&&Ht.render(E);for(let gt=0,xt=nt.length;gt<xt;gt++){let bt=nt[gt];tu(m,E,bt,bt.viewport)}}else q.length>0&&eu(Q,q,E,X),L&&Ht.render(E),tu(m,E,X);D!==null&&P===0&&(V.updateMultisampleRenderTarget(D),V.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,X),pi.resetDefaultState(),R=-1,O=null,x.pop(),x.length>0?(v=x[x.length-1],at===!0&&pt.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,X,Z){let Q=k.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),k.get(E.texture).__webglTexture=X,k.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let Z=k.get(E);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};let Op=F.createFramebuffer();this.setRenderTarget=function(E,X=0,Z=0){D=E,T=X,P=Z;let Q=!0,q=null,nt=!1,gt=!1;if(E){let xt=k.get(E);if(xt.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(F.FRAMEBUFFER,null),Q=!1;else if(xt.__webglFramebuffer===void 0)V.setupRenderTarget(E);else if(xt.__hasExternalTextures)V.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(xt.__boundDepthTexture!==Ut){if(Ut!==null&&k.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(gt=!0);let It=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(q=Array.isArray(It[X])?It[X][Z]:It[X],nt=!0):q=E.samples>0&&V.useMultisampledRTT(E)===!1?k.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?It[Z]:It,G.copy(E.viewport),N.copy(E.scissor),W=E.scissorTest}else G.copy(ct).multiplyScalar(K).floor(),N.copy(Rt).multiplyScalar(K).floor(),W=st;if(Z!==0&&(q=Op),I.bindFramebuffer(F.FRAMEBUFFER,q)&&Q&&I.drawBuffers(E,q),I.viewport(G),I.scissor(N),I.setScissorTest(W),nt){let xt=k.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,xt.__webglTexture,Z)}else if(gt){let xt=X;for(let bt=0;bt<E.textures.length;bt++){let It=k.get(E.textures[bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+bt,It.__webglTexture,Z,xt)}}else if(E!==null&&Z!==0){let xt=k.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,Z)}R=-1},this.readRenderTargetPixels=function(E,X,Z,Q,q,nt,gt,xt=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){I.bindFramebuffer(F.FRAMEBUFFER,bt);try{let It=E.textures[xt],Ut=It.format,Lt=It.type;if(!U.textureFormatReadable(Ut))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Lt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=E.width-Q&&Z>=0&&Z<=E.height-q&&(E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xt),F.readPixels(X,Z,Q,q,Yt.convert(Ut),Yt.convert(Lt),nt))}finally{let It=D!==null?k.get(D).__webglFramebuffer:null;I.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,X,Z,Q,q,nt,gt,xt=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){if(X>=0&&X<=E.width-Q&&Z>=0&&Z<=E.height-q){I.bindFramebuffer(F.FRAMEBUFFER,bt);let It=E.textures[xt],Ut=It.format,Lt=It.type;if(!U.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xt),F.readPixels(X,Z,Q,q,Yt.convert(Ut),Yt.convert(Lt),0);let he=D!==null?k.get(D).__webglFramebuffer:null;I.bindFramebuffer(F.FRAMEBUFFER,he);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Fd(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(Wt),F.deleteSync(ge),nt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,Z=0){let Q=Math.pow(2,-Z),q=Math.floor(E.image.width*Q),nt=Math.floor(E.image.height*Q),gt=X!==null?X.x:0,xt=X!==null?X.y:0;V.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,gt,xt,q,nt),I.unbindTexture()};let Bp=F.createFramebuffer(),zp=F.createFramebuffer();this.copyTextureToTexture=function(E,X,Z=null,Q=null,q=0,nt=null){let gt,xt,bt,It,Ut,Lt,Wt,he,ge;nt===null&&(q!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=q,q=0):nt=0);let ve=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(Z!==null)gt=Z.max.x-Z.min.x,xt=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Ut=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let Ei=Math.pow(2,-q);gt=Math.floor(ve.width*Ei),xt=Math.floor(ve.height*Ei),bt=E.isDataArrayTexture?ve.depth:E.isData3DTexture?Math.floor(ve.depth*Ei):1,It=0,Ut=0,Lt=0}Q!==null?(Wt=Q.x,he=Q.y,ge=Q.z):(Wt=0,he=0,ge=0);let ue=Yt.convert(X.format),Zt=Yt.convert(X.type),pe;X.isData3DTexture?(V.setTexture3D(X,0),pe=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(V.setTexture2DArray(X,0),pe=F.TEXTURE_2D_ARRAY):(V.setTexture2D(X,0),pe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let Ae=F.getParameter(F.UNPACK_ROW_LENGTH),Xt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ft=F.getParameter(F.UNPACK_SKIP_PIXELS),fi=F.getParameter(F.UNPACK_SKIP_ROWS),El=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt);let ha=E.isDataArrayTexture||E.isData3DTexture,cn=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Ei=k.get(E),sr=k.get(X),Hi=k.get(Ei.__renderTarget),Al=k.get(sr.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,Hi.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let ar=0;ar<bt;ar++)ha&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,k.get(E).__webglTexture,q,Lt+ar),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,k.get(X).__webglTexture,nt,ge+ar)),F.blitFramebuffer(It,Ut,gt,xt,Wt,he,gt,xt,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||k.has(E)){let Ei=k.get(E),sr=k.get(X);I.bindFramebuffer(F.READ_FRAMEBUFFER,Bp),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,zp);for(let Hi=0;Hi<bt;Hi++)ha?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ei.__webglTexture,q,Lt+Hi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ei.__webglTexture,q),cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sr.__webglTexture,nt,ge+Hi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sr.__webglTexture,nt),q!==0?F.blitFramebuffer(It,Ut,gt,xt,Wt,he,gt,xt,F.COLOR_BUFFER_BIT,F.NEAREST):cn?F.copyTexSubImage3D(pe,nt,Wt,he,ge+Hi,It,Ut,gt,xt):F.copyTexSubImage2D(pe,nt,Wt,he,It,Ut,gt,xt);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(pe,nt,Wt,he,ge,gt,xt,bt,ue,Zt,ve.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(pe,nt,Wt,he,ge,gt,xt,bt,ue,ve.data):F.texSubImage3D(pe,nt,Wt,he,ge,gt,xt,bt,ue,Zt,ve):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,nt,Wt,he,gt,xt,ue,Zt,ve.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,nt,Wt,he,ve.width,ve.height,ue,ve.data):F.texSubImage2D(F.TEXTURE_2D,nt,Wt,he,gt,xt,ue,Zt,ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ae),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,fi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,El),nt===0&&X.generateMipmaps&&F.generateMipmap(pe),I.unbindTexture()},this.initRenderTarget=function(E){k.get(E).__webglFramebuffer===void 0&&V.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?V.setTextureCube(E,0):E.isData3DTexture?V.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?V.setTexture2DArray(E,0):V.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){T=0,P=0,D=null,I.reset(),pi.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var zt=(...r)=>new C(...r),_p=Math.PI*2,xp=zt(0,1,0),{sin:me,cos:oi,abs:Ph,PI:$n}=Math,vg=new He({vertexColors:!0,shininess:17,specular:1381658,side:Ce}),Ih=new He({vertexColors:!0,shininess:40,specular:3420475,side:Ce});function En(r,t=vg){let e=[],i=[],n=[],s=[],a=(u,d,p=zt(),f=[0,0,0],g=[1,1,1])=>{let m=new Bt(d);u.scale(...g),u.applyMatrix4(new Ot().makeRotationFromEuler(new $e(...f))),u.translate(p.x,p.y,p.z);let v=e.length/3,{position:_,normal:x}=u.attributes;e.push(..._.array),i.push(...x.array);for(let y=0;y<_.count;y++)n.push(m.r,m.g,m.b);for(let y of u.index.array)s.push(y+v);u.dispose()},o=(u,d,p,f,g,m,v,_=[0,0,0],x=16)=>a(new Pr(1,x,Math.max(7,x*.67|0)),u,zt(d,p,f),_,[g,m,v]),c=(u,d,p=28,f=0)=>{let g=[],m=[];d.forEach(([_,x,y=x,b=0,T=0],P)=>{for(let D=0;D<p;D++){let R=_p*D/p,O=1+f*oi(R*16)*(1-P/d.length);if(g.push(T+x*me(R)*O,_+f*.035*oi(R*16),b+y*oi(R)*O),P){let G=(P-1)*p+D,N=(P-1)*p+(D+1)%p;m.push(G,N,G+p,N,N+p,G+p)}}});let v=new ce;v.setAttribute("position",new Ct(g,3)),v.setIndex(m),v.computeVertexNormals(),a(v,u)},l=(u,d,p=.01,f=6,g=!1)=>a(new Tn(new Sn(d.map(m=>zt(...m)),g),Math.max(8,d.length*3),p,f,g),u);function h(){let u=new ce;for(let[p,f]of[["position",e],["normal",i],["color",n]])u.setAttribute(p,new Ct(f,3));u.setIndex(s);let d=new se(u,t);return d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}return{oval:o,profile:c,tube:l,finish:h}}var We=16776439,nn=16757116,yp=16730431,Qn=1319498,js=381381;function _g(r,t){let{oval:e,tube:i,finish:n}=En(r,Ih),s=t?5514265:2236727,a=t?7878692:3617875;e(nn,0,-.018,-.045,.322,.323,.306,[],32),e(s,0,.066,.036,.359,.346,.338,[],32);for(let o of[-1,1]){e(nn,.306*o,-.046,-.026,.06,.081,.052),e(15170145,.322*o,-.044,-.067,.028,.043,.017),t&&e(js,.327*o,-.104,-.056,.019,.019,.018);let c=[0,-o*.32,0];e(We,.124*o,-.033,-.322,.081,.096,.023,c),e(4333623,.119*o,-.034,-.337,.056,.077,.024,c),e(1513001,.118*o,-.023,-.354,.043,.063,.017,c),e(We,.119*o-.016,-.001,-.371,.018,.022,.011),e(16748670,.196*o,-.131,-.268,.054,.021,.01,[0,-o*.63,0]),i(s,[[o*.05,.077,-.331],[o*.129,.113,-.31],[o*.195,.103,-.274]],.013),i(s,[[o*.049,-.008,-.339],[o*.119,.058,-.336],[o*.211,.018,-.293]],.01),e(s,o*.279,.115,-.121,.07,.17,.109,[.12,0,o*.25])}if(e(nn,0,-.108,-.342,.035,.028,.026),i(9450027,[[-.072,-.175,-.294],[0,-.198,-.291],[.072,-.175,-.294]],.009),t){e(a,-.108,.232,-.206,.244,.113,.145,[0,0,.42],24),e(s,.181,.223,-.174,.177,.103,.132,[0,0,-.57],22);for(let o=-4;o<=4;o++){let c=o*.316;i(o%2?6630428:7616801,[[me(c)*.285,-.109,.04+oi(c)*.28],[me(c)*.35,.068,.038+oi(c)*.331],[me(c)*.275,.241,.05+oi(c)*.28],[me(c)*.085,.346,.21]],.011)}e(js,0,.354,.226,.14,.105,.125)}else{for(let o=-3;o<=3;o++)e(o%2?a:s,o*.079,.309-Ph(o)*.022,-.05,.108,.2-Ph(o)*.012,.2,[.12,0,-.46],14);e(We,0,.173,0,.373,.079,.375),e(3369983,0,.177,0,.376,.036,.378)}return n()}function xg(r){let{profile:t,tube:e,finish:i}=En(r,Ih);t(6301976,[[-.59,.001,.001,.49,.158],[-.55,.068,.065,.395,.086],[-.452,.125,.106,.34,.014],[-.3,.17,.155,.302,-.034],[-.17,.195,.18,.269,-.035],[-.04,.18,.193,.218,-.024],[.082,.146,.17,.159],[.133,.106,.099,.122],[.14,0,0,.118]]);for(let s=-3;s<=3;s++){let a=s*.36;e(s%2?7746340:5317398,[[.064*me(a),.11,.14+.068*oi(a)],[.18*me(a)-.032,-.06,.22+.19*oi(a)],[.165*me(a)-.039,-.28,.299+.153*oi(a)],[.116*me(a)+.018,-.457,.34+.101*oi(a)],[.145,-.574,.49]],.014)}let n=i();return n.position.set(0,.393,.238),n}function yg(r,t){let{oval:e,tube:i,profile:n,finish:s}=En(r);if(n(t?yp:2377412,[[.008,.148,.129],[.047,.217,.179],[.163,.187,.152],[.312,.23,.16],[.398,.247,.157],[.456,.17,.113],[.458,0]]),n(t?14035242:Qn,[[-.006,.186,.15],[.022,.211,.169],[.07,.217,.181]]),e(nn,0,.501,0,.095,.131,.104),t){e(15018802,0,.353,.128,.222,.161,.106,[-.27,0,0]),e(16736337,0,.437,.07,.263,.09,.201),i(16744818,[[-.19,.429,.156],[0,.454,.266],[.19,.429,.156]],.017);for(let o of[-1,1])i(We,[[.045*o,.425,-.119],[.067*o,.266,-.161],[.086*o,.22,-.162]],.008)}else for(let o of[-1,1])i(We,[[.044*o,.3,-.161],[.182*o,.399,-.109],[.222*o,.405,-.017]],.025);return s()}function Mg(r,t){let{tube:e,oval:i,finish:n}=En(r,Ih),s=t?js:16756263;e(Qn,[[0,-.17,0],[0,.05,0],[0,.218,0]],.035),e(We,[[0,-.146,0],[0,0,0],[0,.143,0]],.038);for(let o=0;o<7;o++)e(13554144,[[-.03,-.129+o*.04,-.024],[0,-.119+o*.04,-.038],[.03,-.109+o*.04,-.024]],.003);i(s,0,-.157,0,.047,.02,.047);for(let o of[-1,1])e(Qn,[[0,.166,0],[.059*o,.302,0],[.185*o,.455,0]],.023);let a=(o,c=0)=>[.218*Math.sin(o),.604+.279*Math.cos(o),c];e(Qn,Array.from({length:32},(o,c)=>a(_p*c/32)),.024,8,!0),e(s,Array.from({length:25},(o,c)=>a(-2.1+4.2*c/24)),.026,8);for(let o=-6;o<=6;o++){let c=o/7,l=Math.sqrt(1-c*c),h=c*.218,u=.604+.279*c;e(14678271,[[h,.604-.279*l,0],[h,.604+.279*l,0]],.0029,3),e(14678271,[[-.218*l,u,0],[.218*l,u,0]],.0029,3)}return n()}function el(r,t,e){let{oval:i,profile:n,finish:s}=En(r);return t==="sleeve"?(i(e?yp:2377412,0,.39,0,.108,.602,.105),n(e?15217460:We,[[.74,.092],[.82,.099],[.95,.089],[1,.078]]),e&&n(16738643,[[.74,.094],[.791,.099]])):t==="arm"?(i(nn,0,.43,0,.074,.69,.074),n(e?js:We,[[.636,.064],[.685,.077],[.878,.074],[.89,.06]])):t==="leg"?(i(nn,0,.416,0,.109,.78,.114),e||n(Qn,[[-.21,.112],[0,.132],[.75,.135],[.78,.111]])):(i(nn,0,.414,0,.083,.702,.086),n(We,[[.401,.081],[.433,.094],[.575,.086],[1,.074]]),n(e?js:Qn,[[.484,.094],[.55,.091]])),s()}function bg(r,t){let{oval:e,tube:i,finish:n}=En(r),s=t?899006:2316508;e(2306138,0,-.085,-.066,.119,.043,.214),e(We,0,-.061,-.064,.124,.069,.22),e(s,0,-.014,-.059,.12,.102,.202),e(We,0,-.018,-.187,.109,.066,.09);for(let a=0;a<3;a++)i(We,[[-.073,.041,-.07-a*.037],[0,.081-a*.012,-.07-a*.037],[.073,.041,-.07-a*.037]],.01);return e(We,0,.006,.118,.062,.026,.023),n()}function il(r,t,e){let i=e.clone().sub(t);r.scale.y=i.length(),r.position.copy(t),r.quaternion.setFromUnitVectors(xp,i.normalize())}function vp(r,t,e,i){let n=t.clone().sub(r),s=Math.sqrt(Math.max(3e-4,i*i-n.lengthSq()*.25));return n.normalize(),e.addScaledVector(n,-e.dot(n)).normalize(),r.clone().lerp(t,.5).addScaledVector(e,s)}var qs=class{constructor(t,e){this.root=new Ki,t.add(this.root),this.girl=e,this.torso=yg(this.root,e),this.head=_g(this.root,e),e&&(this.hair=xg(this.head));let i=En(this.root);e?(i.profile(We,[[-.198,.321,.258],[-.182,.319,.252],[-.036,.249,.192],[.044,.181,.141]],96,.059),i.profile(16748947,[[-.18,.32,.255],[-.171,.317,.254]],96,.056)):i.oval(Qn,0,-.049,0,.24,.143,.172),this.pelvis=i.finish(),this.limbs=[-1,1].map(n=>{let s=En(this.root);return s.oval(nn,0,0,0,.077,.093,.082),s.oval(nn,-n*.052,.02,-.046,.043,.059,.04),{s:n,hand:s.finish(),arm:el(this.root,"arm",e),sleeve:el(this.root,"sleeve",e),thigh:el(this.root,"leg",e),calf:el(this.root,"calf",e),shoe:bg(this.root,e)}}),this.racket=Mg(this.root,e)}pose(t,e,i){var Mt;let n=t.side,s=this.girl?i:1;this.root.scale.x=s,this.root.rotation.y=this.girl?0:$n,this.root.position.set(t.x,0,t.z);let a=e.clock,o=lt(Math.hypot(t.dx,t.dz)*.29,0,1),l=e.phase==="point"&&e.winner===n?Math.max(0,me((e.t-.18)*7.3))*lt((1-e.t)*3,0,1):0,h=t.hitAge<.56,u=t.hitAge,d=ct=>(ct=lt(ct,0,1),ct*ct*(3-2*ct)),p=(h&&t.swingSide||t.sideHit)*n*s,f=t.overhead||t.serve&&(h||e.phase==="toss"),g=!f&&t.lob,m=!f&&!g&&t.volley,v=h?0:d(t.drive||0),_=h?0:d(t.wind)*(1-v),x=h?1-d(u/(m?.095:.155)):v,y=h?d(u/(m?.105:.2))*(1-d((u-.265)/.3)):0,b=_*(m?.42:1),T=f?x*.125:x*.042,P=t.dx*n*s,D=e.lab||e.opt.enhanced&&t.side===1,R=t.dive,O=(R==null?void 0:R.extension)||0,G=(R==null?void 0:R.air)||0,N=(R==null?void 0:R.brace)||0,W=((R==null?void 0:R.dir)||1)*s,H=(.815+.018*me(a*5)+.052*o*Ph(me(t.step))-(f?.164:D?.19:.115)*b+T+.23*l)*(1-O)+(.39+.61*G)*O-.13*((R==null?void 0:R.plant)||0),Y=D&&h&&!f&&t.force||0,it=(p*(-b*(f?1.12:D?1.54:1.04)+y*(m?.33:1.17+.53*Y)+x*(p<0?-.84:.17))-P*.038)*(1-O),K=(-.03*P+p*(f?-.19*b+.22*x:.09*y))*(1-O)-W*O*1.31;this.pelvis.position.y=H,this.pelvis.rotation.set(.05,it*.49+p*.21*me($n*v),K*.65),this.torso.position.set(0,H,0),this.torso.rotation.set(-.12-.16*o+(f?.31*b-.23*y:-.14*b)-.4*N,it,K,"YXZ");let vt=zt(0,.44,0).applyQuaternion(this.torso.quaternion).add(this.torso.position);this.head.position.copy(vt).add(zt(.017*P,.302,-.02)),this.head.rotation.set(.045*me(a*3)+.045*_,it*.32-(e.ball?lt((e.ball.x-t.x)*.087,-.52,.52)*n*s:0),K*.55),this.hair&&this.hair.rotation.set(-.12-.29*o+.14*me(a*5)-.69*y,-.57+.15*me(a*4)+it*.76,P*.11+.18*oi(a*4));for(let{s:ct,hand:Rt,arm:st,sleeve:ot,thigh:at,calf:Et,shoe:Dt}of this.limbs){let w=t.step+(ct<0?$n:0),S=Math.max(0,oi(w))*o,B=zt(ct*.121,H,0),L=ct===p,M=L?.22:-.22,A=zt(ct*(.315+(f?-.125:.14)*b+.055*x)+.225*me(w)*o*Math.sign(P),.13+.213*S+.235*l+(L?.17*y:0)+(f?.108*x:0),M*(b+x)*(f?1.6:1)+(L?f?.38:-.29:-.1)*y+.18*me(w)*o);O&&A.lerp(zt(-W*(ct===W?.58:.81),.14+G*(ct===W?.44:.77),.16+.32*ct),O);let U=vp(B,A,zt(.39*ct,0,-1),.395);il(at,B,U),il(Et,U,A),Dt.position.copy(A),Dt.rotation.set(-S*.76,-ct*.34+it*.28,-.12*P*o);let I=zt(.209*ct,.371,0).applyQuaternion(this.torso.quaternion).add(this.torso.position),j=zt(ct*(.234+.098*o),H+.164+.055*me(w)*o,-.47+.17*o*me(w)),k=lt(h?t.hitHeight:((Mt=e.intercept)==null?void 0:Mt.y)||1,.65,D?1.72:1.45),V=f?zt(.38,1.77,-.27):zt(p*(m?.46:.55),k+(g?-.095:0),m?-.51:-.38),tt=f?zt(.54,1.38,.23):zt(p*.52,H+(m?.46:.28),m?-.24:.22);D&&t.live&&(tt.x=lt(t.live.x*s*.55,-.68,.72),tt.y=lt(1.22+t.live.y*.48,.63,1.65),tt.z=lt(-t.live.z*.44,-.54,.28));let dt=f?zt(-.36,H+.1,-.39):m?zt(.25*p,H+.48,-.56):g?zt(.05*p,1.55,-.51):zt(-p*.31,H+.65,-.41);if(D&&!f){let At=t.load||0;tt.x=lt(tt.x*1.25+p*At*.16,-.86,.86),tt.z+=.18+.19*At,tt.y+=.09+.16*At,dt.x-=p*(.13+.27*Y),dt.y+=.13+.24*Y}let et=me($n*v),ft=me($n*lt(u/.2,0,1))*(h?1:0),mt=zt(.26,H+.18,-.45).lerp(tt,_).lerp(V,x);if(mt.y-=et*(f?.04:m?.02:.17),mt.z+=et*(f?.27:.11),h&&mt.copy(V).lerp(dt,d(u/(m?.105:.2))).lerp(zt(.26,H+.18,-.45),d((u-.265)/.3)),mt.z-=(m?.052:.21)*ft,mt.z-=.31*Y*ft,D&&(mt.y+=.13*ft),ct===1){j.copy(mt);let At=zt(.54,.77,-.32),Kt=f?zt(.36,.89,.34):m?zt(.63*p,.71,-.15):zt(.72*p,.53,.68);D&&!f&&Kt.set(.91*p,.72,.94);let $t=f?zt(.28,.93,-.28):zt(.94*p,g?.16:.03,-.14),pt=f?zt(-.78,-.46,.32):m?zt(.56*p,.56,-.6):g?zt(-.38*p,.95,-.08):zt(-.58*p,.65,.54);if(Y&&!g&&pt.set(-p*(.65+.3*Y),.76,.58+.28*Y),At.lerp(Kt,_).lerp($t,x),f){let yt=zt(.12,-.91,.54);At.lerp(yt,Math.sin($n*Math.pow(v,.68))),mt.x+=.12*et,j.copy(mt)}else At.z+=.57*et,At.y-=et*(m?0:.58);if(h&&At.copy($t).lerp(pt,d(u/(m?.105:.2))).lerp(zt(.54,.77,-.32),d((u-.265)/.3)),At.z-=ft*.89,O){let yt=lt((R.age+.04)*5,0,1);j.lerp(zt(W*(.94-.28*yt),H+.18+.26*yt,-.36),O),At.lerp(zt(W,.33+.38*yt,-.23-.35*yt),O)}if(D&&t.contact&&u<.145){let yt=t.contact,Ht=zt((yt.x-t.x)*s,yt.y,yt.z-t.z),Se=At.clone().normalize(),_t=Ht.addScaledVector(Se,t.rim?-.806:-.604);_t.z+=(.034+.065*(t.force||0))*me($n*u/.145),j.lerp(_t,1-d(u/.145))}this.racket.position.copy(j),this.racket.quaternion.setFromUnitVectors(xp,At.normalize()),this.racket.rotateY((g?.38:.12)*p*(_+x)-.4*y)}else p<0&&!f?j.lerp(mt.clone().add(zt(-.135,.028,-.015)),lt(_+x+y*1.8,0,1)):(f&&!h?j.copy(Ll(t.wind)):j.lerp(zt(-.18,H+.48,-.57),_),j.lerp(zt(-.26,H+.21,-.31),x),j.lerp(zt(-.45,H+.32,.17),y));O&&ct!==1&&j.lerp(zt(W*.28,H-.23-.05*N,.38-.86*N),O),Rt.position.copy(j);let wt=vp(I,j,zt(.46*ct,-1,.68),.307);il(ot,I,wt),il(st,wt,j)}}};function Mp(r){let t={base:1718353,trim:11169091,shine:16768153,seat:8737846,leaves:2323791,bloom:16341863,pot:5588025},e={},i={},n=[[1454920,8606776,16773064,11037246,1071424,16072285,8934715],[1118765,3417446,6356991,4661396,4598105,16669389,1644595],[7813164,13536321,16760910,9910054,10316565,16758290,9189415]],s=new Mi,a=new Rr(1,0),o=$r(244);for(let h of Object.keys(t))e[h]=h==="shine"?new Ni:new He({shininess:21}),i[h]=[];let c=(h,u,d,p,f,g,m,v=0)=>{let _=new Ee;_.position.set(u,d,p),_.scale.set(f,g,m),_.rotation.z=v,_.updateMatrix(),i[h].push(_.matrix)};for(let h of[-1,1]){let u=h*8.75;c("base",u,.105,0,.26,.21,32),c("trim",u,1.03,0,.15,.089,32),c("shine",u-h*.08,1.03,0,.018,.027,32),c("shine",u-h*.133,.16,0,.015,.044,32);for(let d=0;d<16;d++){let p=2*d-15;c("base",u,.56,p,.12,1.13,.12),c("trim",u,1.125,p,.16,.09,.16),c("base",u,.49,p,.039,.04,2.1)}for(let d of[-11,-4,4,11]){let p=h*7.98;for(let f=0;f<4;f++)c("seat",p+h*(f*.129-.2),.48,d,.12,.082,2.7);for(let f=0;f<3;f++)c("seat",p+h*.283,.67+f*.126,d,.08,.11,2.7);for(let f of[-.93,.93])c("base",p+h*.24,.46,d+f,.089,.91,.092),c("base",p-h*.17,.217,d+f,.089,.434,.092),c("base",p,.396,d+f,.63,.068,.092)}for(let d of[-14,-7.6,0,7.6,14]){let p=h*8;c("pot",p,.263,d,.89,.526,1.93),c("trim",p,.522,d,.966,.12,1.995);for(let f=0;f<76;f++){let g=.17+o()*.23;c(f%4===0?"bloom":"leaves",p+.75*(o()-.5),.54+o()*.27+(f%4===0?.18:0),d+(o()-.5)*1.78,.069+o()*.113,f%4===0?.11:g,.175,o()*1.6-.8)}c("base",u,1.25,d,.302,.43,.302),c("shine",u,1.51,d,.255,.34,.255),c("trim",u,1.735,d,.428,.11,.428)}}for(let h of Object.keys(i)){let u=new ys(h==="leaves"||h==="bloom"?a:s,e[h],i[h].length);i[h].forEach((d,p)=>u.setMatrixAt(p,d)),u.receiveShadow=!0,u.castShadow=h!=="bloom"&&h!=="leaves",r.add(u)}let l=new He({color:7574458,transparent:!0,opacity:.27,side:Ce,depthWrite:!1});for(let h of[-1,1]){let u=new se(new ai(32,.846),l);u.position.set(h*8.75,.619,0),u.rotation.y=Math.PI/2,r.add(u)}return{set(h){Object.keys(e).forEach((u,d)=>e[u].color.setHex(n[h][d]))},pulse(h,u){e.shine.color.setHex(n[h][2]).lerp(new Bt(16449394),u)}}}var Zs=(...r)=>new C(...r),Gr=Math.PI,Xe=2*Gr,tr=r=>{if(globalThis.rallyFiles&&globalThis.rallyFiles[r])return globalThis.rallyFiles[r];var t;return((t=globalThis.rallyFiles)===null||t===void 0?void 0:t[r])||"assets/"+r},{sin:Ys,cos:Sg,pow:Tg}=Math,je=[{name:"\u96EA\u5CF0\u6668\u5149",en:"ALPINE GLOW",tag:"\u745E\u58EB\u963F\u5C14\u5351\u65AF",time:"06:20",zone:"\u6668\u66E6",ground:"#2186b4",paint:"#1752a5",line:"#f7ffff",sky:16775149,fill:11783149,sun:16768429,rim:16760199,metal:1452872,light:6810879,spark:"#bafaff"},{name:"\u9713\u8679\u9CB8\u6E7E",en:"NEON BAY",tag:"\u672A\u6765\u4E1C\u4EAC",time:"21:45",zone:"\u591C\u5E55",ground:"#203c64",paint:"#313674",line:"#e8fcff",sky:14409471,fill:9532652,sun:9235199,rim:16733881,metal:1581118,light:6942207,spark:"#46f5ff"},{name:"\u91D1\u9619\u79CB\u5EAD",en:"GOLDEN COURT",tag:"\u4E1C\u65B9\u7687\u57CE",time:"17:10",zone:"\u66AE\u8272",ground:"#397364",paint:"#377d65",line:"#fff9e8",sky:16772565,fill:14074285,sun:16768156,rim:16758869,metal:5646121,light:16763745,spark:"#ffce5e"}];function Lh(r,t,e){let i=document.createElement("canvas");i.width=r,i.height=t;let n=i.getContext("2d");e(n,r,t);let s=new Ms(i);return s.colorSpace=Be,s.anisotropy=4,s}function bp(r){let t=je[r],e=$r(1024);return Lh(1536,2048,(i,n,s)=>{i.translate(n/2,s/2),i.scale(64,64),i.fillStyle=t.ground,i.fillRect(-12,-16,24,32),i.fillStyle=t.paint,i.fillRect(-5.485,-11.885,5.485*2,11.885*2),i.strokeStyle=t.line,i.lineWidth=.064,i.strokeRect(-5.485,-11.885,5.485*2,2*11.885),i.strokeRect(-4.115,-11.885,4.115*2,2*11.885),i.strokeRect(-4.115,-6.4,4.115*2,2*6.4),i.beginPath(),i.moveTo(0,-6.4),i.lineTo(0,6.4);for(let l of[-1,1])i.moveTo(0,11.885*l),i.lineTo(0,(11.885-.15)*l);i.stroke(),i.fillStyle="#ffffff8a",i.textAlign="center",i.font="italic 900 0.44px Arial",i.save(),i.scale(.01,.01),i.font="italic 900 53px Arial",i.fillText("R A L L Y    T R I P",0,-1328),i.restore();for(let l of[-1,1])i.save(),i.translate(l*7.25,-3),i.rotate(-Gr/2),i.scale(.01,.01),i.font="italic 900 66px Arial",i.fillStyle="#ffffff73",i.fillText(t.en,0,0),i.restore();let o=i.createLinearGradient(-7,7,6,-8);if(o.addColorStop(0,"rgba(3,8,47,.22)"),o.addColorStop(.54,"rgba(255,255,255,.03)"),o.addColorStop(1,["#ffe5be35","#00d9ff2d","#ffeea44a"][r]),i.fillStyle=o,i.fillRect(-12,-16,24,32),r!==1)for(let l=0;l<18;l++){let h=l%2?1:-1,u=h*(6.9+e()*3.9),d=e()*33-16;for(let p=0;p<68;p++){let f=u+(e()-.5)*3.8,g=d+(e()-.5)*3.6,m=i.createRadialGradient(f,g,0,f,g,.12+e()*.54);m.addColorStop(0,"rgba(8,24,46,.15)"),m.addColorStop(1,"rgba(15,28,50,0)"),i.fillStyle=m,i.fillRect(f-.72,g-.72,1.44,1.44)}}else for(let l=0;l<55;l++){let h=(e()*6+5.55)*(l%2?1:-1),u=e()*30-15,d=i.createLinearGradient(h,u-3,h,u+3);d.addColorStop(0,"#00000000"),d.addColorStop(.5,l%3?"#009fff45":"#ec3ffa58"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(h,u-3,.04+e()*.29,6)}for(let l of[-1,1]){i.save(),i.scale(l,1),i.fillStyle=["#a67550","#132550","#d6ae84"][r],i.fillRect(8.74,-16,4,32);for(let h=0;h<32;h+=r===0?.29:1.22){let u=h-16;i.fillStyle="rgba(255,248,225,"+e()*.13+")",i.fillRect(8.74,u,4,r===0?.286:1.2),i.fillStyle="rgba(5,10,25,.38)",i.fillRect(8.74,u,4,.02)}i.fillStyle="#081d4c36",i.fillRect(8.73,-16,.21,32),i.restore()}let c=i.getImageData(0,0,n,s);for(let l=0;l<c.data.length;l+=4){let h=(e()-.5)*16;c.data[l]+=h,c.data[l+1]+=h,c.data[l+2]+=h}i.putImageData(c,0,0)})}function wg(){let r=Lh(128,128,t=>{t.fillStyle="#091326ef";for(let e=0;e<128;e+=16)t.fillRect(e,0,2,128),t.fillRect(0,e,128,2)});return r.wrapS=r.wrapT=yr,r.repeat.set(27,2.06),r}function Eg(r){let t=new ai(12.8,1,48,1),e=t.attributes.position;for(let c=0;c<e.count;c++){let l=e.getY(c)>0;e.setY(c,l?.914+.156*(e.getX(c)/6.4)**2:.015)}let i=new se(t,new Ni({map:wg(),side:Ce,transparent:!0,depthWrite:!1}));r.add(i);let n=new se(new Tn(new Sn([Zs(-6.4,1.07,0),Zs(0,.914,0),Zs(6.4,1.07,0)]),48,.029,6),new He({color:16777215}));n.castShadow=!0,r.add(n);let s=new se(new Mi(.042,.929,.033),n.material);s.position.y=.46,r.add(s);let a=new He({color:1582907}),o=new He({color:5306330});for(let c of[-1,1])for(let[l,h,u,d]of[[.063,1.136,.568,a],[.073,.045,1.132,o],[.095,.085,.045,a],[.064,.04,.926,o]]){let p=new se(new kn(l,l,h,14),d);p.position.set(c*6.4,u,0),p.castShadow=!0,r.add(p)}return{posts:a,cap:o}}var Cn=(r,t,e,i,n,s,a=2)=>{r.beginPath(),r.ellipse(t,e,i,n,0,0,Xe),r.lineWidth=a,r.strokeStyle=s,r.stroke()},al=class{constructor(t,e,i,n=!1){this.canvas=t,this.fx=e,this.ctx=e.getContext("2d"),this.sky=i,this.cam=new Ue(36,16/9,.1,90),this.trail=[],this.flares=[],this.pulses=[],this.kick=0,this.zoom=0;let s=$r(412);if(this.motes=Array.from({length:54},()=>({x:s(),y:s(),speed:.025+s()*.074,r:s()*3+1,a:s()*Xe})),n){this.lite=!0,this.actors=[0,1].map(a=>{let o=new Image;o.onerror=()=>{o.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u5458\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF08athlete"+a+".webp\uFF09\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u5458\u4EE3\u66FF\u3002")};let c=tr("athlete"+a+".webp");return o.src=c.startsWith("assets/")?c+"?v=140":c,o}),this.plate=new Image,this.plate.onload=()=>this.paintPlate(),this.plate.onerror=()=>{this.plate.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u573A\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u573A\u4EE3\u66FF\u3002"),this.paintPlate()},this.canvas2d=t.getContext("2d"),this.resize();return}{let a=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),o=a==null?void 0:a.getExtension("WEBGL_debug_renderer_info");this.software=!!o&&/SwiftShader|llvmpipe|software/i.test(a.getParameter(o.UNMASKED_RENDERER_WEBGL)),this.renderer=new Qo({canvas:t,context:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});let c=this.renderer;c.setClearColor(0,0),c.shadowMap.enabled=!0,c.shadowMap.type=Ro,this.scene=new _s,this.hemi=new Fs(16774900,9676510,2.05),this.sun=new Hn(16771788,2.18),this.sun.position.set(8,11,-7),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:65}),this.sun.position.multiplyScalar(2);let l=this.software?512:1536;this.sun.shadow.mapSize.set(l,l),this.sun.shadow.bias=-32e-5,this.sun.shadow.normalBias=.021,this.back=new Hn(16760979,1.75),this.back.position.set(-3,2,-5);let h=new Hn(16775670,.96);h.position.set(-3,6,4),this.scene.add(this.hemi,this.sun,this.back,h),this.p=new qs(this.scene,!0),this.cpu=new qs(this.scene,!1),this.net=Eg(this.scene),this.maps=[],this.surround=Mp(this.scene);let u=new ai(120,32,100,1),d=u.attributes.uv;for(let f=0;f<d.count;f++){let g=u.attributes.position.getX(f),m=Math.abs(g);d.setX(f,.5+Math.sign(g)*(m<=9.6?m:9.6+(m-9.6)*.045)/24)}this.floor=new se(u,new He({specular:197381,shininess:8})),this.floor.rotation.x=-Gr/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);let p=Lh(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#020a21a8"),g.addColorStop(1,"#09102b00"),f.fillStyle=g,f.fillRect(0,0,128,128)});this.feet=[0,1].map(()=>{let f=new se(new ai(1.8,1.15),new Ni({map:p,transparent:!0,depthWrite:!1}));return f.rotation.x=-Gr/2,this.scene.add(f),f}),this.setCourt(0),this.resize()}}setCourt(t){var e,i;let n=this.theme=je[t];if(this.index=t,this.sky.src=tr("sky"+t+".png"),this.lite){this.plate.src=tr("court"+t+".webp"),this.clear();return}(i=(e=this.maps)[t])!==null&&i!==void 0||(e[t]=bp(t)),this.floor.material.map=this.maps[t],this.floor.material.needsUpdate=!0,this.floor.material.map.wrapS=br,this.net.posts.color.setHex(n.metal),this.net.cap.color.setHex(n.light),this.surround.set(t),this.floor.material.color.setHex(t===1?12105439:14411002),this.hemi.color.setHex(n.sky),this.hemi.groundColor.setHex(n.fill),this.sun.color.setHex(n.sun),this.back.color.setHex(n.rim),this.back.intensity=t===1?2.35:1.18,this.hemi.intensity=t===2?1.85:2.06,this.clear()}clear(){this.pulses=[],this.flares=[],this.trail=[],this.zoom=0,this.kick=0}cancelTransition(){this.wipe&&(this.wipe.old.hidden=!0),this.wipe=null}warm(){if(!this.warmed){this.warmed=[];for(let n=0;n<3;n++){var t,e,i;for(let s of["sky"+n+".png",...this.lite?["court"+n+".webp"]:[]]){let a=new Image;a.src=tr(s),this.warmed.push(a),a.decode&&a.decode().catch(()=>{})}this.lite||(i=(t=this.maps)[e=n])!==null&&i!==void 0||(t[e]=bp(n))}}}transition(t,e,i){var n,s,a,o;if(this.cancelTransition(),i.still){this.setCourt(t);return}let c=document.getElementById("portal"),l=c.getContext("2d"),h=(n=(s=e.ball)===null||s===void 0?void 0:s.x)!==null&&n!==void 0?n:0,u=(a=(o=e.ball)===null||o===void 0?void 0:o.z)!==null&&a!==void 0?a:-9,[d,p]=this.project(h,.01,u);c.width=this.w,c.height=this.h,this.sky.naturalWidth&&l.drawImage(this.sky,0,0,this.w,this.sky.clientHeight),this.lite||this.renderer.render(this.scene,this.cam),l.drawImage(this.canvas,0,0,this.w,this.h),c.hidden=!1,this.wipe={old:c,c:l,originX:d,originY:p,age:0},this.setCourt(t)}paintTransition(t){if(!this.wipe||t<=0)return;let{old:e,c:i,originX:n,originY:s}=this.wipe;this.wipe.age+=t;let a=lt(this.wipe.age/.53,0,1),o=Math.hypot(this.w,this.h)*Math.pow(a,1.48);if(a===1){this.cancelTransition();return}i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(n,s,o,0,Xe),i.fill(),i.restore(),i.save(),i.shadowBlur=24,i.shadowColor=this.theme.spark,i.globalAlpha=.83*(1-a),Cn(i,n,s,o,o,this.theme.spark,12),Cn(i,n,s,o*.99,o*.99,"white",3),i.restore()}resize(t=(e=>(e=this.quality)!==null&&e!==void 0?e:1)()){this.quality=t,this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let e=Math.min(window.devicePixelRatio||1,1.65,(this.software?1080:1860)/this.w)*t;this.lite||(this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1));let i=Math.min(window.devicePixelRatio||1,2,2130/Math.max(this.w,this.h)),n=Math.round(this.w*i),s=Math.round(this.h*i);this.fx.width!==n&&(this.fx.width=n),this.fx.height!==s&&(this.fx.height=s),this.ctx.setTransform(i,0,0,i,0,0),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.lite&&(this.canvas.width=this.fx.width,this.canvas.height=this.fx.height,this.cam.aspect=lt(this.w/this.h,1.69,2.4),this.cam.position.set(0,4.41,21.24),this.cam.rotation.x=-.207,this.cam.fov=36,this.labView==="high"&&this.labCamera(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.paintPlate())}paintPlate(){if(this.labView==="high")return this.paintFallbackCourt();if(!this.plate.complete||!this.plate.naturalWidth){this.canvas2d&&this.w&&this.paintFallbackCourt();return}let t=this.plate,e=t.naturalWidth*this.cam.aspect/2.4;this.canvas2d.clearRect(0,0,this.canvas.width,this.canvas.height),this.canvas2d.drawImage(t,(t.naturalWidth-e)/2,0,e,t.naturalHeight,0,0,this.canvas.width,this.canvas.height),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}paintFallbackCourt(){let t=this.canvas2d,e=this.canvas.width,i=this.canvas.height;t.clearRect(0,0,e,i);let n=this.project(0,0,-16)[1]/this.h*i,s=t.createLinearGradient(0,n,0,i);s.addColorStop(0,"#1d4e89"),s.addColorStop(1,"#0d2c5c"),t.fillStyle=s,t.fillRect(0,n,e,i-n);let a=e/this.w,o=i/this.h,c=(l,h,u,d)=>{let p=this.project(l,0,h),f=this.project(u,0,d);t.beginPath(),t.moveTo(p[0]*a,p[1]*o),t.lineTo(f[0]*a,f[1]*o),t.stroke()};if(t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=Math.max(2,i*.004),c(-5.5,-11,5.5,-11),c(-5.5,11,5.5,11),c(-5.5,-11,-5.5,11),c(5.5,-11,5.5,11),c(-4.1,-6.4,4.1,-6.4),c(-4.1,6.4,4.1,6.4),c(0,-6.4,0,6.4),c(-6.2,0,6.2,0),this.labView==="high"){c(0,-6.4,0,6.4);let l=this.project(-6.2,1,0),h=this.project(6.2,0,0);t.fillStyle="#051e3a99",t.fillRect(l[0]*a,l[1]*o,(h[0]-l[0])*a,(h[1]-l[1])*o),t.fillStyle="white",t.fillRect(l[0]*a,l[1]*o,(h[0]-l[0])*a,3*o)}this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}drawSilhouette(t,e,i,n,s,a,o){let c=s*1.9,l=n*1.1;t.save(),t.translate(e,i),t.fillStyle="rgba(4,22,55,.45)",t.beginPath(),t.ellipse(0,0,n*.62,s*.155,0,0,Xe),t.fill(),t.scale(o,1),t.fillStyle=a===1?"#ff5d73":"#39c2ff",t.strokeStyle=a===1?"#ff5d73":"#39c2ff",t.lineCap="round",t.beginPath(),t.arc(0,-c*.92,c*.11,0,Xe),t.fill(),t.lineWidth=c*.13,t.beginPath(),t.moveTo(0,-c*.8),t.lineTo(0,-c*.42),t.stroke(),t.lineWidth=c*.09,t.beginPath(),t.moveTo(0,-c*.42),t.lineTo(-l*.34,0),t.moveTo(0,-c*.42),t.lineTo(l*.34,0),t.moveTo(0,-c*.72),t.lineTo(-l*.42,-c*.48),t.moveTo(0,-c*.72),t.lineTo(l*.5,-c*.58),t.stroke(),t.lineWidth=Math.max(2,c*.025),t.strokeStyle="#eaffb0",t.beginPath(),t.ellipse(l*.72,-c*.66,l*.3,c*.17,-.6,0,Xe),t.stroke(),t.restore()}drawActors(t){let e=this.ctx;for(let i of t.lab?[t.p]:[t.cpu,t.p]){if(i.dive&&i.dive.extension>.02){let _=i.dive,x=_.extension,y=(G,N,W=0)=>this.project(i.x+G*_.dir,N,i.z+W),b=y(0,.8+x*(.61*_.air-.41)),T=y(.43*x,1.21+x*(.61*_.air-.71)),P=y(.73*x,1.58+x*(.61*_.air-.93)),D=i.contact&&i.hitAge<.12?this.project(i.contact.x,i.contact.y,i.contact.z):y(1.14+.48*x,1.13+.16*x,-.46),R=Math.abs(y(1,0)[0]-y(0,0)[0]);e.save(),e.lineCap="round";let O=(G,N,W,z)=>{e.strokeStyle=z,e.lineWidth=R*W,e.beginPath(),e.moveTo(...G),e.lineTo(...N),e.stroke()};O(y(-.31,0),y(.31,0),.14,"#09193455");for(let G of[-1,1]){let N=y(G*.22-x*.78,.11+_.air*(.66+G*.16),G*.28);O(b,N,.125,"#ffcb91"),O(N,[N[0]+R*.09,N[1]],.14,"#e7fffb")}O(b,T,.38,"#ff4937"),O(T,y(.19,.22+.61*_.air),.1,"#ffcb91"),O(T,D,.047,"#52fff1"),O(T,[T[0]*.48+D[0]*.52,T[1]*.48+D[1]*.52],.11,"#ffcb91"),e.strokeStyle="#70ffe0",e.beginPath(),e.ellipse(...D,R*.24,R*.16,0,0,Xe),e.stroke(),O(P,[P[0]+1,P[1]],.52,"#6b2b20"),e.restore();continue}let n=i.side,s=this.actors[n===1?0:1],a=n===1?t.opt.hand:1;if(s.failed||!s.complete||!s.naturalWidth){let[_,x]=this.project(i.x,0,i.z),[y]=this.project(i.x+1,0,i.z);this.drawSilhouette(e,_,x,y-_,(x-this.project(i.x,2,i.z)[1])/1.91,n,a);continue}let[o,c]=this.project(i.x,0,i.z),[l]=this.project(i.x+1,0,i.z),h=l-o,u=(c-this.project(i.x,2,i.z)[1])/1.91,d=t.phase==="point"&&t.winner===n&&t.t>.18&&t.t<.66,p=Math.floor(t.clock*7)%8;if(d)p=92+Math.floor((t.t-.18)/.06);else if(i.hitAge<.555||i.wind>.08||i.serve&&t.phase==="toss"){let _=i.hitAge<.555,x=(_&&i.swingSide||i.sideHit)*n*a,y=i.overhead||i.serve&&(t.phase==="toss"||_),b=y?72:i.lob?100:i.volley?140:32,T=_?7+Math.min(12,Math.floor(i.hitAge/.043)):i.drive>0?3+Math.min(4,Math.round(i.drive*4)):y?Math.round(i.wind*3):lt(Math.ceil(i.wind*4)-1,0,3);p=b+(!y&&x<0?20:0)+T}else Math.hypot(i.dx,i.dz)>.45&&(p=8+(i.dx*a>0?12:0)+Math.floor(i.step*6/Gr)%12);let f=s.naturalWidth/12,g=s.naturalHeight/15,m=p%12*f,v=Math.floor(p/12)*g;if(e.save(),e.translate(o,c),e.fillStyle="#04163760",e.beginPath(),e.ellipse(0,0,h*.62,u*.155,0,0,Xe),e.fill(),e.save(),e.transform(a*.67,-.035,.55,-.32,0,0),e.globalAlpha=.18,e.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),e.restore(),i.contact&&i.hitAge<.19){let[_,x]=this.project(i.contact.x,i.contact.y,i.contact.z),y=i.serve||i.overhead,b=y?.55*n*a:(i.volley&&!i.lob?1.06:1.15)*i.swingSide,T=y?2.33:1.04,P=y?.44:i.volley&&!i.lob?.6:.47,D=n===1?.35:.16,R=1-i.hitAge/.19,O=(T+n*P*D)/Math.hypot(1,D);e.translate(lt(_-o-h*b,-h*.35,h*.35)*R,lt(x-c+u*O,-u*.32,u*.32)*R)}e.scale(a,1),e.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),e.restore()}}project(t,e,i){{let n=Zs(t,e,i).project(this.cam);return[(1+n.x)*this.w*.5,(1-n.y)*this.h*.5]}}event(t,e,i){if(t==="setup"){this.clear();return}if(t==="hit"){this.trail=[],this.kick=e.side===1?e.q*(e.sweet?.106:.062):0,this.pulses.push({age:0,position:e.position,hit:!0,sweet:e.sweet,strength:e.side===1?e.q:.45});let n=e.side<0?"#94e8ff":e.q>.73?"#e4ff3f":"#fff";this.burst(e.position,n,e.side===1?Math.round(6+21*e.q):7)}else t==="bounce"?this.pulses.push({age:0,position:{x:e.x,y:.02,z:e.z},good:e.good}):t==="point"&&e.winner===1&&this.burst(i.ball,this.theme.spark,34)}burst(t,e,i){for(let n=0;n<i;n++){let s=Math.random()*Xe,a=.13+Math.random()*.38;this.flares.push({position:t,age:0,color:e,dx:a*Sg(s),dy:a*Ys(s),life:.17+Math.random()*.36})}}setLabView(t){this.labView=t,this.trail=[],this.lite&&this.resize()}labCamera(t=0){let e=this.w/this.h,i=Math.max(0,1.56/e-1)*9,n=this.cam;n.aspect=e,n.position.set(0,10.8+i*.42,25.65+i-t),n.rotation.x=-.463,n.fov=34.5+Math.max(0,1.22-e)*17,n.updateProjectionMatrix(),n.updateMatrixWorld()}render(t,e,i){let{w:n,h:s,cam:a,ctx:o}=this;if(o.clearRect(0,0,n,s),this.lite){o.save();try{this.drawActors(t)}catch(u){o.restore(),this.fx.width=this.fx.width;let d=this.fx.width/n;o.setTransform(d,0,0,d,0,0);for(let p of this.actors)p.failed=!0;this.drawActors(t),console.warn("Player image unavailable",u)}o.restore()}else{let u=n/s,d=i.still?0:this.kick;this.kick*=Math.exp(-e*14);let p=u<1.72?(1.72/u-1)*8:0,f=i.still?0:Tg(1-lt(t.clock/1.45,0,1),3);if(a.position.set(0,4.41+p*.36+f*.75,21.24+p+f*2.6-d),a.rotation.x=-.207-f*.046,a.fov=36+Math.max(0,1.25-u)*18,(t.lab||t.opt.enhanced)&&this.labView==="high")this.labCamera(d);else if(t.lab&&i.high!==!1){let m=Math.max(0,1.62/u-1)*8;a.position.set(0,7.15+m*.32,23.65+m-d),a.rotation.x=-.357,a.fov=34.8+Math.max(0,1.22-u)*17}a.updateProjectionMatrix(),a.updateMatrixWorld();let g=this.project(0,0,-16)[1];if(this.sky.style.height=g+1+"px",this.p.pose(t.p,t,t.opt.hand),this.cpu.root.visible=this.feet[1].visible=!t.lab,t.lab||this.cpu.pose(t.cpu,t,1),this.feet[0].position.set(t.p.x,.008,t.p.z),this.feet[1].position.set(t.cpu.x,.008,t.cpu.z),this.surround.pulse(this.index,t.phase==="point"&&t.winner===1?Math.max(0,Ys(t.t*5)):0),this.renderer.render(this.scene,a),!this.blankChecked&&(this.blankFrames=(this.blankFrames||0)+1,this.blankFrames>=30)){this.blankChecked=!0;try{let m=this.renderer.getContext(),v=new Uint8Array(4),_=0;for(let x=1;x<=4;x++)m.readPixels(Math.floor(m.drawingBufferWidth*x/5),Math.floor(m.drawingBufferHeight*.25),1,1,m.RGBA,m.UNSIGNED_BYTE,v),v[3]>8&&_++;!_&&window.__rallyGraphicsBlank&&window.__rallyGraphicsBlank()}catch(m){}}}let c=s/780,l=this.project(0,0,-16)[1],h=t.phase==="point"&&t.winner===1;if(!i.still){let u=t.clock;for(let d of this.motes){let p=(d.x+.028*Ys(u+d.a)+.055*u*d.speed)%1,f=(d.y+u*d.speed)%1;!h&&p>.165&&p<.835&&f>.26||(o.save(),o.translate(p*n,f*s),o.rotate(d.a+u*2),o.globalAlpha=(.3+.23*Ys(d.a+u*2))*(h?1:.76),o.fillStyle=this.theme.spark,o.beginPath(),o.ellipse(0,0,d.r*c*(this.index===2?2.2:1),d.r*c*.65,0,0,Xe),o.fill(),o.restore())}if(h){let d=t.t/1.72,p=o.createLinearGradient(0,0,0,l),f=parseInt(this.theme.spark.slice(1),16),g="rgba("+(f>>16)+","+(f>>8&255)+","+(f&255)+",";p.addColorStop(0,g+".416)"),p.addColorStop(1,g+"0)"),o.globalAlpha=Math.max(0,Ys(Gr*d)),o.fillStyle=p,o.fillRect(0,0,n,l),o.globalAlpha=1}}if(t.target!=null&&!["point","end"].includes(t.phase)){let u=t.target*Wi.x;this.mark(u,Wi.z,Wi.rx,Wi.rz,"#deff4c",.42)}if(i.guide&&t.incoming&&t.f&&t.t<t.f.time&&this.mark(t.f.x,t.f.z,.28+.34*(1-t.t/t.f.time),.42,"#fbff91",.22),(t.lab||t.opt.enhanced)&&!this.lite&&!i.still&&t.p.contact&&t.p.hitAge<.36){let u=this.p.racket.localToWorld(Zs(0,.604,0)),[d,p]=this.project(u.x,u.y,u.z),f=this.sweep||(this.sweep=[]);for((!f.length||f[f.length-1].t!==t.clock)&&f.push({x:d,y:p,t:t.clock});f.length&&t.clock-f[0].t>.095;)f.shift();o.save(),o.lineCap="round";for(let g=1;g<f.length;g++){let m=g/f.length;o.globalAlpha=m*.54*(1-t.p.hitAge/.36),o.strokeStyle=t.p.force>.73?"#fff599":"#9cfaff",o.lineWidth=(4+9*(t.p.force||0))*c*m,o.beginPath(),o.moveTo(f[g-1].x,f[g-1].y),o.lineTo(f[g].x,f[g].y),o.stroke()}o.restore()}else this.sweep=null;if(t.ball&&!["point","end","fault"].includes(t.phase)&&this.drawBall(t,e,i),i.still?(this.cancelTransition(),this.pulses.length=0,this.flares.length=0):this.paintTransition(e),!i.still){this.pulses=this.pulses.filter(u=>(u.age+=e)<.36);for(let u of this.pulses){let{x:d,y:p,z:f}=u.position,g=u.age/.36;o.globalAlpha=1-g;let[m,v]=this.project(d,p,f),_=(u.hit?(6+39*g)*(.58+.82*u.strength):5+47*g)*c*18/(a.position.z-f);if(u.sweet&&g<.55){let x=Math.sqrt(g/.55);Cn(o,m,v,_*1.32,_*1.32,"#fff",c*4*(1-x)),o.save(),o.translate(m,v),o.lineWidth=2*c,o.strokeStyle="#edff85",o.beginPath();for(let y=0;y<8;y++)o.rotate(Math.PI/4),o.moveTo(_*1.5,0),o.lineTo(_*(1.5+(y%2?.6:1.15)*(1-x)),0);o.stroke(),o.restore()}Cn(o,m,v,_,_*(u.hit?1:.36),u.hit?u.strength>.8?"#e4ff3f":"#ffffdb":u.good?"#c8ff64":"#ff7861",2.1*c)}this.flares=this.flares.filter(u=>(u.age+=e)<u.life);for(let u of this.flares){let{x:d,y:p,z:f}=u.position,[g,m]=this.project(d,p,f),v=u.age/u.life,_=s*u.age*13/(a.position.z-f);o.globalAlpha=1-v,o.strokeStyle=u.color,o.lineWidth=2.6*c,o.beginPath(),o.moveTo(g+u.dx*_,m+u.dy*_+v*v*18),o.lineTo(g+u.dx*_*.76,m+u.dy*_*.76+v*v*18),o.stroke()}o.globalAlpha=1}}mark(t,e,i,n,s,a){let[o,c]=this.project(t,0,e),l=this.ctx,h=this.project(t+i,0,e)[0]-o,u=this.project(t,0,e+n)[1]-c;l.globalAlpha=a,l.fillStyle=s,l.beginPath(),l.ellipse(o,c,h,u,0,0,Xe),l.fill(),l.globalAlpha=1,Cn(l,o,c,h,u,s,1.6),Cn(l,o,c,h*.48,u*.48,"#ffffff90",1)}drawBall(t,e,i){let{x:n,y:s,z:a}=t.ball,[o,c]=this.project(n,s,a),[l,h]=this.project(n,.02,a),u=this.ctx,d=this.h/780,p=t.lab||t.opt.enhanced,f=lt(this.project(n+(p?.155:.105),s,a)[0]-o,(p?8.6:6)*d,(p?17:15)*d),g=p?[["#efff38","#ff6b26","#00d5e5"],["#5effce","#167cff","#ffec31"],["#ff5484","#ffd527","#703dff"],["#40e7ff","#a442ff","#eaff37"]][((t.count||1)+3)%4]:null;u.fillStyle="rgba(3,9,33,"+lt(.55-s*.09,.24,.5)+")",u.beginPath(),u.ellipse(l,h,f*1.13,f*.41,0,0,Xe),u.fill();let m=p&&t.f?t.t-t.f.time:1;if(p&&!i.still&&m>=0&&m<.26){let[x,y]=this.project(t.f.x,.025,t.f.z),b=m/.26,T=f*(1+Math.sqrt(b)*3.9);Cn(u,x,y,T,T*.5,"rgba(255,248,147,"+(1-b)+")",d*(3-2*b))}let v=p?t.incoming?.105:.155:.107;if(this.trail=this.trail.filter(x=>t.clock-x.t<v),p&&!i.still){let x=!t.incoming&&t.p.force>.73,y=t.incoming?g[0]:x?"#ffad39":"#47eaff";u.save(),u.lineCap="round",u.lineJoin="round";let b=this.trail.concat({x:o,y:c,t:t.clock});for(let T=0;T<2;T++)for(let P=1;P<b.length;P++){let D=b[P-1],R=b[P],O=1-(t.clock-D.t)/v;u.strokeStyle=T?"#ffffde":y,u.globalAlpha=O*(T?.92:.66),u.lineWidth=Math.max(.5,f*O*(T?.47:x?2.2:1.5)),u.beginPath(),u.moveTo(D.x,D.y),u.lineTo(R.x,R.y),u.stroke()}u.restore()}else if(!i.still)for(let x of this.trail){let y=lt(1-(t.clock-x.t)/.107,0,1);u.lineWidth=f*1.25*y,u.strokeStyle="rgba(239,255,94,"+.16*y+")",u.beginPath(),u.moveTo(x.x,x.y),u.lineTo(o,c),u.stroke()}if(e>0&&(!this.trail.length||this.trail[this.trail.length-1].t!==t.clock)&&this.trail.push({t:t.clock,x:o,y:c}),u.save(),u.translate(o,c),p&&!i.still&&m>=0&&m<.145){let x=1-.31*Math.exp(-m*48)+.21*Math.sin(Math.PI*m/.145);u.scale(1/x,x)}u.shadowColor=g?g[0]:"#ebff55",u.shadowBlur=f*1.36;let _=u.createRadialGradient(-f*.34,-f*.4,0,0,0,f);if(_.addColorStop(0,"#ffffbf"),_.addColorStop(.5,"#f2ff15"),_.addColorStop(1,"#bad60a"),u.fillStyle=_,u.beginPath(),u.arc(0,0,f,0,Xe),u.fill(),u.shadowBlur=0,g){u.save(),u.clip(),u.rotate(i.still?0:t.clock*(t.incoming?7:10)),u.fillStyle=g[0],u.fillRect(-f,-f,2*f,2*f);for(let y=1;y<=2;y++)u.rotate(Math.PI),u.beginPath(),u.moveTo(-f,-f),u.lineTo(f,-f),u.lineTo(f,-.53*f),u.bezierCurveTo(.57*f,.17*f,-.49*f,.14*f,-f,-.54*f),u.closePath(),u.fillStyle=g[y],u.fill(),u.strokeStyle="#fff",u.lineWidth=.115*f,u.stroke();u.restore();let x=u.createRadialGradient(-.32*f,-.45*f,0,0,0,f);x.addColorStop(0,"#ffffffaf"),x.addColorStop(.48,"#ffffff00"),x.addColorStop(1,"#0d104665"),u.beginPath(),u.arc(0,0,f,0,Xe),u.fillStyle=x,u.fill(),u.strokeStyle="#fffef1",u.lineWidth=Math.max(1,f*.11),u.stroke()}else u.lineWidth=1,u.strokeStyle="#47420a94",u.stroke(),u.rotate(t.clock*8),u.strokeStyle="#ffffed",u.lineWidth=f*.124,u.beginPath(),u.moveTo(-.87*f,.4*f),u.bezierCurveTo(.2*f,1.1*f,-.2*f,-1.1*f,.87*f,-.4*f),u.stroke();if(u.restore(),i.guide&&t.left<.69&&!t.missed&&!(t.phase==="toss"&&t.server===-1)){let x=t.left-(t.sweetSpot||.065),y=lt(Math.abs(x)/.64,0,1),b=t.timing&&Math.abs(x)<(t.lab||t.opt.enhanced?.059:.058),T=f+(8+y*36)*d;Cn(u,o,c,T,T,t.timing?b?"#fff":x<0?"#ff9866":"#e6ff36":"#ffffffbd",(b?4.5:3)*d)}}};var ol=r=>{var t;return r&&Number.isFinite(r.x+r.y)&&((t=r.visibility)!==null&&t!==void 0?t:1)>.44&&r.x>0&&r.x<1&&r.y>0&&r.y<1},ll=class{constructor(){this.reset()}reset(t=-1e3){this.point=null,this.target=null,this.committed=null,this.ready=t+450,this.time=-1/0,this.since=0}move(t,e){let i=lt(.5+t.x/t.width*.69,.024,.976),n=lt(.5-t.y/t.width*.63,.024,.976);if(e-this.time>260||!this.point)this.point={x:i,y:n},this.target=null,this.since=e;else{let s=this.point,a=Math.hypot(i-s.x,n-s.y),o=1-Math.exp(-(e-this.time)/(a>.08?42:98));s.x+=(i-s.x)*o,s.y+=(n-s.y)*o}return this.time=e,this.point}dwell(t,e){if(this.target!==t&&(this.target=t,this.since=e),this.committed!==t&&(this.committed=null),!t||this.committed||e<this.ready)return 0;let i=lt((e-Math.max(this.since,this.ready))/1050,0,1);return i===1&&(this.committed=t),i}};function Dh(r,t=1,e=4/3){if(!r||!ol(r[11])||!ol(r[12]))return null;let i=t===1?16:15,n=r[i],s=r[i-2],a=r[11],o=r[12];if(!ol(n))return null;let c=(a.x+o.x)/2,l=(a.y+o.y)/2,h=Math.hypot(o.x-a.x,(o.y-a.y)/e);return h<.048||h>.7?null:{width:h,cx:c,cy:l,x:c-n.x,y:(l-n.y)/e,z:((a.z||0)+(o.z||0))/2-(n.z||0),elbow:ol(s)?c-s.x:0,px:1-n.x,py:n.y,raise:(l-n.y)/e/h}}function Uh(r,t){let e=r[0],i=r[r.length-1],n=i.x-e.x,s=i.y-e.y,a=s>=t&&s>Math.abs(n)*2.25,o=Math.hypot(n,s),c=0;if(!a&&Math.abs(n)>=t)for(let h of r){let u=(h.x-e.x)/n;u>.12&&u<.88&&(c=Math.max(c,Math.abs(h.y-e.y-u*s)*Math.abs(n)/o))}let l=c>Math.max(t*.28,o*.16);return{lift:a,cross:l,dir:a&&Math.abs(n)<s*.55?0:Math.sign(n)}}function Sp(r,t,e,i,n,s=!1){return r.pending={gesture:t,path:e,min:i,frame:s,until:n+210},Nh(r,null,n),t}function Nh(r,t,e){let i=r.pending;if(!i||e>i.until){r.pending=null;return}let{path:n,min:s,frame:a,gesture:o}=i;t&&n.push(t);let c=n[0],l=n[n.length-1],h=a?.1:s/.46,u=0,d=0,p=0,f=0,g=0,m=0;for(let b=1;b<n.length;b++){let T=n[b],P=n[b-1];u=Math.max(u,Math.abs(T.x-c.x)),d=Math.max(d,T.y-c.y),p+=Math.max(0,P.y-T.y),T.y-P.y>.09*h&&m++;let D=O=>Math.hypot(T.x-O.x,T.y-O.y,a?0:(T.z-O.z)*.45);f=Math.max(f,D(c));let R=b-1;for(;R>0&&T.t-n[R].t<65;)R--;g=Math.max(g,D(n[R])*1e3/Math.max(a?45:60,T.t-n[R].t))}let v=lt(f/h/(a?3.15:2.05),0,1),_=lt(g/h/(a?22:12),0,1);o.power=lt(.09+.49*v+.42*_,.16,1);let x=l.y-c.y,y=l.x-c.x;o.range=f,a&&Math.abs(y)>.065&&Math.abs(y)>Math.abs(x)*.52&&(o.side=-Math.sign(y)),o.lift=m>=2&&l.t-c.t>=80&&x>h*(a?1.45:.92)&&u<x*.36&&p<x*.16&&d-x<x*.1,o.cross=!o.lift&&Math.abs(y)>Math.max(s*1.6,Math.abs(x)*1.2)&&Uh(n,s).cross,o.dir=o.lift?0:Math.abs(y)>Math.max((a?.18:.25)*h,Math.abs(x)*.42)?Math.sign(y):0}var cl=class{constructor(){this.scale=0,this.gain=1,this.reset()}reset(){this.queue=[],this.pending=null,this.idle=!0,this.overhead=!1,this.last=-1e5,this.previous=null,this.slowAt=0}rearm(){this.idle=!0,this.pending=null,this.queue=this.previous?[this.previous]:[]}read(t,e,i=!1){if(!t){this.queue=[],this.pending=null,this.previous=null;return}(!this.previous||e-this.previous.t>340)&&(this.queue=[],this.pending=null,this.previous=null,this.scale=t.width),this.scale=.95*this.scale+.05*lt(t.width,this.scale*.73,this.scale*1.22);let n=this.scale,s=this.previous,a={t:e,x:t.x/n,y:t.y/n,z:t.z/n,e:t.elbow/n};if(s){if(e<=s.t)return;let y=lt((e-s.t)/54,.45,.93);for(let b of["x","y","z","e"])a[b]=s[b]+y*(a[b]-s[b])}for(this.previous=a,this.queue.push(a);this.queue.length>2&&e-this.queue[0].t>205;)this.queue.shift();if(!s)return;let o=Math.hypot(a.x-s.x,a.y-s.y)*1e3/Math.max(e-s.t,20);if(!this.idle){Nh(this,a,e),o>1.85&&(this.slowAt=e),e-this.last>450&&e-this.slowAt>85&&(this.idle=!0,this.queue=[a]);return}let c=this.queue[0],l=(e-c.t)/1e3;if(l<.055||a.y<-1.42||a.y>1.75)return;let h=a.x-c.x,u=a.y-c.y,d=a.z-c.z,p=a.e-c.e,f=(i?.3:.46)/this.gain,g=Math.abs(h)>f&&Math.abs(h)/l>(i?1.84:2.42),m=d>.34&&u>f*.58&&u/l>1.36,v=u>f*1.25&&u/l>2.75,_=this.overhead&&c.y>.38&&-u>f&&-u/l>2.2;if(!(g||m||v||_)||Math.abs(h)>(l>.14&&Math.abs(p)>.24?3.65:2.65)||Math.abs(u)>2.55||Math.abs(p)<.025&&Math.abs(h)<f*1.42&&!m&&!v&&!_)return;this.idle=!1,this.last=this.slowAt=e;let x=Math.abs(h)>Math.max(.27,Math.abs(u)*.59)?Math.sign(h):0;return Sp(this,{dir:x,side:Math.abs(c.x)>.31?Math.sign(c.x):-x},this.queue.slice(),f,e)}},Js=class{constructor(t=96,e=72){this.w=t,this.h=e,this.prev=new Uint8Array(t*e),this.curr=new Uint8Array(t*e),this.changes=new Int8Array(t*e),this.candidate=null,this.time=-1/0,this.last=-1/0,this.first=null,this.activity=0}takeFallback(t){let e=this.candidate;if(!(!e||t-e.time<(this.path&&this.path.length>1?165:88))&&(this.candidate=null,!(t-e.time>360||t-this.last<420)))return this.first=null,this.last=t,e.gesture}rearm(){this.candidate=null,this.last=-1/0,this.first=null,this.pending=null}read(t,e,i=!1){let{prev:n,curr:s,w:a,h:o}=this,c=0,l=0,h=0,u=0;for(let W=0;W<s.length;W++){let z=W*4;s[W]=t[z]+t[z+1]*2+t[z+2]>>2,u+=s[W]-n[W]}u/=s.length;let d=this.changes,p=Math.max(11,Math.abs(u)*.55);for(let W=0;W<s.length;W++){let z=s[W]-n[W],H=z-u;d[W]=Math.abs(z)<p?0:H>p?1:H<-p?-1:0}let f=0,g=0,m=0,v=0,_=0;for(let W=2;W<o*.94;W++)for(let z=2;z<a-2;z++){let H=W*a+z,Y=d[H];if(!Y)continue;let it=(d[H-1]===Y)+(d[H+1]===Y)+(d[H-a]===Y)+(d[H+a]===Y);if(it<2)continue;let K=it+(d[H-a-1]===Y)+(d[H-a+1]===Y)+(d[H+a-1]===Y)+(d[H+a+1]===Y);K<5||(K===8&&_++,Y>0&&(f++,g+=z,m+=W),c++,l+=z,h+=W,v+=Math.abs(s[H]-n[H]-u))}let x=e-this.time;_<2&&v<c*28&&(c=0);let y=i?10:14;(c>=y||x>=155)&&(this.curr=n,this.prev=s,this.time=e);let b=c/(a*o);if(this.activity=Math.min(1,b/.055),x>460||b>.39){this.candidate=null,this.pending=null,this.first=null,this.activity=0;return}let T=c-f;if(f>=7&&T>=7&&Math.min(f,T)>=c*.14&&b<.24&&e-this.last>=420&&v/c>=13){let W=((l-g)/T-g/f)/a,z=((h-m)/T-m/f)/o,H=Math.hypot(W,z);H>.054&&H<.83&&(!this.candidate||e-this.candidate.time>360)&&(this.candidate={time:e,gesture:{dir:0,side:0,range:H,power:lt(.34+H*.9+Math.min(.2,b*5),.38,.89),singlePair:!0}})}if(c<y){this.first&&e-this.first.t>130&&(this.first=null);return}let P=1-l/(c*a),D=h/(c*o),R={x:P,y:-D,t:e};if(Nh(this,R,e),!this.first||e-this.first.t>450){this.path=[R],this.first={x:P,y:D,t:e};return}this.path.push(R);let O=P-this.first.x,G=D-this.first.y;if(e-this.first.t<32||e-this.last<420||Math.hypot(O,G)<.019&&b<(i?.01:.016))return;let N=this.first.x-.5;return this.first=null,this.last=e,this.candidate=null,Sp(this,{side:Math.abs(N)>.085?Math.sign(N):-Math.sign(O)},this.path.slice(),.055,e,!0)}};function Ag(r){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)return navigator.mediaDevices.getUserMedia(r);let t=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia;if(t)return new Promise((i,n)=>t.call(navigator,r,i,n));let e=new Error("mediaDevices \u4E0D\u5B58\u5728");return e.name="NotSupportedError",Promise.reject(e)}function Cg(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia)}var hl=class{constructor(t,e,i){this.video=t,this.onFrame=e,this.onError=i,this.reader=new cl,this.hand=1,this.id=0,this.active=!1}stop(){var t,e;this.id++,this.opening=!1,clearTimeout(this.hint),clearTimeout(this.playCheck),this.cancelWait&&this.cancelWait(),this.cancelWait=null,this.reader.reset(),this.active=!1,this.busy=!1,(t=this.stream)===null||t===void 0||t.getTracks().forEach(i=>i.stop()),this.stream=null,this.video.srcObject=null,(e=this.worker)===null||e===void 0||e.terminate(),this.worker=null,this.simple=!1,this.flow=null,this.surface=null,this.lastPixels=null,this.blocked=!1,clearTimeout(this.loop),clearTimeout(this.timeout),clearTimeout(this.frameWatch)}suspend(t){var e;this.reader.reset(),(e=this.stream)===null||e===void 0||e.getVideoTracks().forEach(i=>{i.enabled=!t}),t||(this.lastPixels=null,this.blockedAt=null,this.frameAt=performance.now(),this.stream&&this.video.paused&&this.playVideo())}useSimple(){var t,e;if(!((t=this.stream)!==null&&t!==void 0&&t.active)||this.video.readyState<2)return!1;this.id++,clearTimeout(this.timeout),clearTimeout(this.loop),(e=this.worker)===null||e===void 0||e.terminate(),this.worker=null,this.busy=!1,this.flow=new Js,this.lastPixels=null,this.blocked=!1,this.blockedAt=null,this.readFailures=0;let i=document.createElement("canvas");i.width=this.flow.w,i.height=this.flow.h,this.surface=i.getContext("2d",{willReadFrequently:!0}),this.opening=!1,this.cancelWait&&this.cancelWait(),this.cancelWait=null,clearTimeout(this.playCheck),this.requestedSimple=this.simple=this.active=!0,this.previousFrame=-1,this.latency=0;let n=this.id;this.stream.getVideoTracks()[0].onended=()=>{n===this.id&&this.onError("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")};let s=this.id;return clearTimeout(this.frameWatch),this.frameWatch=setTimeout(()=>{s===this.id&&this.simple&&(this.stop(),this.onError("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762\uFF08\u9996\u5E27\u8D85\u65F6\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"))},1e4),this.capture(this.id),!0}playVideo(){let t=this.video;t.muted=!0,t.playsInline=!0;let e=t.play();e&&e.catch&&e.catch(()=>{})}async start(t=!1,e=!1){this.stop(),this.requestedSimple=t,this.requestedBasic=e,this.opening=!0;let i=this.id,n=o=>{i===this.id&&this.onStatus&&this.onStatus(o)},s=o=>{i===this.id&&(this.stop(),this.onError(o))};if(window.isSecureContext===!1)return s("\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7684 HTTPS \u7F51\u5740\uFF0C\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u7533\u8BF7\u6444\u50CF\u5934\u3002");let a=document.permissionsPolicy||document.featurePolicy;if(a&&a.allowsFeature&&!a.allowsFeature("camera"))return s("\u5F53\u524D\u9875\u9762\u7981\u6B62\u8C03\u7528\u6444\u50CF\u5934\u3002\u8BF7\u5728 Chrome \u72EC\u7ACB\u6807\u7B7E\u9875\u6253\u5F00\u6E38\u620F\u3002");if(!Cg())return s("\u6B64\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7F51\u5740\u3002");try{n("\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934 \xB7 \u8BF7\u5728\u5F39\u7A97\u4E2D\u5141\u8BB8");let o=async d=>{let f=await Ag({audio:!1,video:d});return i!==this.id?(f.getTracks().forEach(g=>g.stop()),null):f},c=()=>{i!==this.id||this.stream||(n("\u4ECD\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u54CD\u5E94 \xB7 \u672A\u5F39\u7A97\u53EF\u8BD5\u9ED8\u8BA4\u955C\u5934"),this.onPrompt&&this.onPrompt("pending"),navigator.permissions&&navigator.permissions.query&&navigator.permissions.query({name:"camera"}).then(d=>{if(!(i!==this.id||this.stream)){if(d.state==="denied")return s("\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u5E94\u7528\u6743\u9650\u548C\u6D4F\u89C8\u5668\u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u76F8\u673A\u3002");d.state==="granted"&&n("\u7F51\u7AD9\u6743\u9650\u5DF2\u5141\u8BB8 \xB7 \u7B49\u5F85\u7CFB\u7EDF\u6253\u5F00\u955C\u5934")}}).catch(()=>{}))};this.hint=setTimeout(c,4500);let l;try{l=await o(e?!0:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}})}catch(d){if(i!==this.id)return;if(!e&&["OverconstrainedError","ConstraintNotSatisfiedError","NotFoundError","TypeError","NotReadableError","AbortError"].includes(d.name))n("\u524D\u7F6E\u955C\u5934\u6CA1\u6709\u5C31\u7EEA \xB7 \u6B63\u5728\u5C1D\u8BD5\u9ED8\u8BA4\u955C\u5934"),l=await o(!0);else throw d}if(!l)return;if(i===this.id&&clearTimeout(this.hint),i!==this.id){l.getTracks().forEach(d=>d.stop());return}this.stream=l,this.onPrompt&&this.onPrompt("stream"),n("\u5DF2\u62FF\u5230\u6444\u50CF\u5934\uFF0C\u6B63\u5728\u6253\u5F00\u753B\u9762\u2026");try{this.video.srcObject=l}catch(d){}if(this.video.srcObject!==l)try{this.video.src=URL.createObjectURL(l)}catch(d){}if(document.hidden&&this.suspend(!0),l.getVideoTracks()[0].onended=()=>s("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"),this.playVideo(),await new Promise((d,p)=>{this.cancelWait=d;let f=0,g=()=>{if(i!==this.id)return d();if(!document.hidden){if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return d();if(f+=150,f===3e3&&this.onPrompt&&this.onPrompt("play"),f>=15e3)return p(new Error("\u955C\u5934\u5DF2\u6388\u6743\uFF0C\u4F46\u6CA1\u6709\u9001\u6765\u753B\u9762\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u76F8\u673A\u7684\u5E94\u7528\uFF0C\u518D\u8BD5\u9ED8\u8BA4\u955C\u5934\u3002"))}this.playCheck=setTimeout(g,150)};g()}),i!==this.id)return;if(this.cancelWait=null,this.opening=!1,t||typeof createImageBitmap!="function")return this.useSimple()?void 0:s("\u6444\u50CF\u5934\u753B\u9762\u672A\u5C31\u7EEA\uFF0C\u514D\u6821\u51C6\u6A21\u5F0F\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002");n("\u6B63\u5728\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026"),this.timeout=setTimeout(()=>s("\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u8D85\u65F6\uFF08worker \u672A\u5C31\u7EEA\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),15e3);let h=globalThis.rallyVision?globalThis.rallyVision():void 0,u=this.worker=new Worker(h&&h.worker||"src/pose-worker.js");u.onerror=d=>s("\u52A8\u4F5C\u8BC6\u522B\u542F\u52A8\u5931\u8D25"+(d&&d.message?"\uFF08"+d.message+"\uFF09":"")+"\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),u.onmessage=({data:d})=>{if(i!==this.id)return;if(d.error){console.error(d.error),s("\u59FF\u6001\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF08"+String(d.error).slice(0,120)+"\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002");return}if(d.ready){clearTimeout(this.timeout),this.active=!0,this.latency=0,this.fps=0,this.frameAt=performance.now(),this.previousFrame=-1,this.capture(i);return}if(this.busy=!1,document.hidden)return;let p=performance.now();this.latency=this.latency*.8+(p-d.stamp)*.2,this.fps=.85*this.fps+.15*(1e3/Math.max(p-this.frameAt,16)),this.frameAt=p;let f=this.video.videoWidth/this.video.videoHeight,g=Dh(d.lm,this.hand,f),m=Dh(d.lm,-this.hand,f),v=this.reader.read(g,d.stamp,this.compact);this.onFrame({lm:d.lm,a:g,other:m,swing:v,stamp:d.stamp,now:p})},u.postMessage({init:!0,assets:h})}catch(o){let c={NotAllowedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",PermissionDeniedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",DevicesNotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotReadableError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",TrackStartError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotSupportedError:"\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"}[o.name];s(c||"\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\uFF1A"+(o.step?o.step+"\u8D85\u65F6":o.message||"\u672A\u77E5\u9519\u8BEF")+"\uFF08"+(o.name||"Error")+"\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002")}}async capture(t){if(t!==this.id)return;this.loop=setTimeout(()=>this.capture(t),16);let e=this.video;if(document.hidden||this.busy||e.readyState<2||this.previousFrame===e.currentTime)return;this.previousFrame=e.currentTime,this.busy=!0;let i=performance.now();try{if(this.simple){let{w:s,h:a}=this.flow;this.surface.drawImage(e,0,0,s,a);let o=this.surface.getImageData(0,0,s,a).data;this.readFailures=0;let c=this.stream.getVideoTracks()[0],l=0,h=!this.lastPixels;for(let f=0;f<o.length;f+=4)o[f]+o[f+1]+o[f+2]>54&&l++,!h&&(o[f]!==this.lastPixels[f]||o[f+1]!==this.lastPixels[f+1]||o[f+2]!==this.lastPixels[f+2])&&(h=!0);h&&(this.changedAt=i),this.lastPixels=o;let u=l<s*a*.01,d=i-this.changedAt>6e3;if(c.muted||!c.enabled||u||d){this.busy=!1,this.blocked=!0,this.blockedAt==null&&(this.blockedAt=i),i-this.blockedAt>1100&&this.onError((d?"\u6444\u50CF\u5934\u753B\u9762\u5DF2\u51BB\u7ED3\u3002":"\u6444\u50CF\u5934\u5173\u95ED\u6216\u753B\u9762\u8FC7\u6697\u3002")+"\u8BF7\u6253\u5F00\u6444\u50CF\u5934\u5F00\u5173\u3001\u79FB\u5F00\u906E\u6321\uFF0C\u518D\u91CD\u8BD5\u8FDE\u63A5\u3002");return}this.blocked&&(this.flow=new Js(s,a)),this.blocked=!1,this.blockedAt=null;let p=this.flow.read(o,i,this.compact);clearTimeout(this.frameWatch),this.busy=!1,this.onFrame({simple:!0,swing:p,activity:this.flow.activity,now:i});return}let n=await createImageBitmap(e);if(t!==this.id){n.close();return}if(document.hidden){n.close(),this.busy=!1;return}this.worker.postMessage({frame:n,stamp:i},[n])}catch(n){t===this.id&&(this.busy=!1,this.simple&&++this.readFailures>=5&&this.onError("\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\u753B\u9762\uFF0C\u8BF7\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173\u540E\u91CD\u8BD5\u3002"))}}};var ul=class{constructor(){this.enabled=!0,this.court=0}unlock(){if(!(!this.enabled||!window.AudioContext)){if(!this.ctx){let t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.master=t.createGain();e.gain.value=.58;let i=t.createDynamicsCompressor();e.connect(i),i.connect(t.destination);let s=(this.noise=t.createBuffer(1,t.sampleRate*1.5,t.sampleRate)).getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}mute(t){this.enabled=!t,this.master&&this.master.gain.setTargetAtTime(t?0:.58,this.ctx.currentTime,.022)}tick(t,e,i,n,s=0,a=0,o=!1,c=.003){if(!this.ctx||!this.enabled)return;let l=this.ctx,h=l.currentTime+s,u=l.createStereoPanner(),d=l.createGain();u.pan.value=Math.max(-.8,Math.min(.8,a*.14)),d.connect(u),u.connect(this.master),d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+c),d.gain.exponentialRampToValueAtTime(1e-4,h+i);let p=o?l.createBufferSource():l.createOscillator(),f=p.frequency;if(o){p.buffer=this.noise;let g=l.createBiquadFilter();g.type="bandpass",g.Q.value=.75,p.connect(g),g.connect(d),f=g.frequency}else p.connect(d);f.setValueAtTime(t,h),f.exponentialRampToValueAtTime(e,h+i),p.start(h),p.stop(h+i+.01)}play(t,e={}){if(!(!this.enabled||!this.ctx)){if(t==="swing"&&this.tick(680,2300,.105,.13,0,e.side,!0),t==="net"&&(this.tick(950,157,.19,.43,0,0,!0),this.tick(126,64,.14,.14)),t==="feed"&&this.tick(217,92,.081,.18),t==="launch"&&this.tick(450,1700,.159,.095,0,e.side,!0),t==="land"&&(this.tick(135,63,.103,.22,0,e.x),this.tick(1680,275,.22,.13,0,e.x,!0)),t==="hit"&&e.rim){this.tick(3460,520,.052,.49,0,e.position.x,!0),this.tick(944,461,.065,.23,0,e.position.x);return}if(t==="hit"){if(e.stroke!=null){let s=e.position.x,a=e.q;this.tick(3600+1800*a,1050,.028,.28+.65*a,0,s,!0,65e-5),this.tick(265+112*a,119,.099,.31+.48*a,.001,s,!1,.0014),this.tick(1390,470,.065,.14+.36*a,.003,s,!0,.001),this.tick(174,83,.132,.6*a*a,.004,s),a>.68&&(this.tick(1970,290,.082,.42*a,.004,s,!0,.001),this.tick(3530,650,.12,.085*a,.063,-s,!0,.002)),e.sweet&&(this.tick(875,574,.068,.19+.11*a,.001,s,!1,.001),this.tick(5980,2420,.018,.39,.002,s,!0,6e-4));return}let i=e.position.x,n=(e.side===1?1:.6)*(.24+.88*e.q);if(this.tick(195+e.q*212,81,.143,.7*n,0,i),this.tick(1220+1050*e.q,343,.085,.73*n,0,i,!0),this.tick(658,310,.076,.18*n,.005,i),e.side===1&&(this.tick(246+58*e.q,138,.098,.39*n,0,i),this.tick(2900,740,.027,.53*n,0,i,!0)),e.sweet&&(this.tick(4620,1670,.034,.42*n,0,i,!0),this.tick(786,568,.122,.22*n,.004,i),this.tick(148,73,.138,.32*n,.011,i)),e.side===1&&e.q>.5){let s=(e.q-.5)*2;this.tick(172,68,.16,.64*s,0,i),this.tick(3380,950,.042,.54*s,.002,i,!0),this.tick(920,146,.115,.44*s,.008,i,!0),this.tick(109,58,.19,.37*s,.014,i)}this.court!==1&&this.tick(1050,120,.32,.113*n,this.court===0?.127:.071,-i,!0)}t==="bounce"&&(this.tick(412,117,.131,.29,0,e.x),this.tick(1290,510,.06,.23,0,e.x,!0)),t==="early"&&this.tick(564,2730,.155,.12,0,0,!0),t==="armed"&&this.tick(430,1850,.105,.11,0,0,!0),t==="toss"&&this.tick(218,652,.16,.09),t==="click"&&this.tick(920,530,.078,.16),t==="swap"&&(this.tick(469,2300,.23,.16,0,0,!0),this.tick(681,421,.123,.18,.04)),(t==="fault"||t==="point"&&e.winner===-1)&&this.tick(191,71,.36,.25),t==="point"&&e.winner===1&&(this.tick(540,1610,.41,.21),this.tick(1700,530,.96,.22,0,0,!0),this.court===1&&this.tick(197,414,1.28,.17,.096),this.court===2&&this.tick(1898,1878,.9,.095,.13))}}};async function Tp(r,t){let e=document.createElement("canvas");e.width=1600,e.height=1e3;let i=e.getContext("2d"),n=(v,_,x,y,b="white",T="800",P=!1)=>{i.fillStyle=b,i.font=(P?"italic ":"")+T+" "+y+'px "Segoe UI","Microsoft YaHei",sans-serif',i.fillText(v,_,x)},s=[...r].sort((v,_)=>_.stats.best-v.stats.best)[0],a=s.court,o=je[a],c=document.querySelectorAll("#covers img")[a];c.decode&&await c.decode().catch(()=>{}),i.fillStyle="#091833",i.fillRect(0,0,1600,1e3),c.naturalWidth&&i.drawImage(c,0,0,1600,900);let l=i.createLinearGradient(0,0,1100,0);l.addColorStop(0,"rgba(4,19,45,.93)"),l.addColorStop(1,"rgba(3,21,57,0)"),i.fillStyle=l,i.fillRect(0,0,1600,900),l=i.createLinearGradient(0,420,0,850),l.addColorStop(0,"rgba(6,21,50,0)"),l.addColorStop(1,"#091833"),i.fillStyle=l,i.fillRect(0,420,1600,480);let h="#dcff40",u="#c5dbef";n("RALLY TRIP    /    \u6325\u62CD\u53BB\u65C5\u884C",80,96,34,h,"900",!0),n(t==="warp"?"\u4E00\u7403\u7A7F\u8D8A":t==="tour"?"\u73AF\u7403\u8D5B\u7EAA\u5FF5":o.name,72,275,106,"white","900",!0),n(t==="tour"?r.map(v=>je[v.court].name).join("   /   "):o.en+"    \xB7    "+o.tag,80,349,32);let d=v=>r.reduce((_,x)=>_+x.stats[v],0),p=Math.round(d("hits")*100/Math.max(1,d("tries"))),f=t==="warp"?s.stats.points+"":t==="practice"?s.stats.legalReturns+" / 10":t==="tour"?r.filter(v=>v.won).length+" / "+r.length:s.scores.join(" : ");n(f,75,590,142,h,"900",!0),n(t==="warp"?"\u603B\u5206 \xB7 "+s.stats.streak+" \u8FDE\u51FB \xB7 \u7A7F\u8D8A "+s.stats.portals+" \u6B21":t==="practice"?"\u56DE\u5230\u754C\u5185":t==="tour"?"\u83B7\u80DC\u7AD9\u6570":"\u6700\u7EC8\u6BD4\u5206",84,655,34),(t==="quick"||t==="tour")&&r.filter(v=>v.won).reverse().forEach((v,_)=>{i.save(),i.translate(1440-_*151,609+_%2*21),i.rotate(.24-_*.21),i.shadowBlur=20,i.shadowColor="rgba(0,0,0,.6)",i.shadowOffsetY=10,i.drawImage(Nl(v.court),-94,-94,188,188),i.restore()});let g=[t==="practice"?["\u76EE\u6807\u547D\u4E2D",s.stats.targets+" / 6"]:["\u6700\u957F\u76F8\u6301",s.stats.best+" \u62CD"],[t==="practice"?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387",p+"%"],["\u5B8C\u7F8E\u51FB\u7403",d("perfect")+" \u6B21"],["\u6700\u5FEB\u51FA\u7403",Math.max(...r.map(v=>v.stats.fast))+" km/h"]];i.fillStyle="rgba(255,255,255,.33)",i.fillRect(80,740,1440,2),g.forEach(([v,_],x)=>{n(v,84+x*376,816,30,u),n(_,78+x*376,891,58)}),n("TENNIS   /   TRAVEL LOG                                         "+new Date().toLocaleDateString("zh-CN"),80,959,23,u);let m=document.createElement("a");m.download="\u6325\u62CD\u53BB\u65C5\u884C-"+o.name+".png",m.href=e.toDataURL("image/png"),m.click()}function Rg(r){let{clock:t,t:e,phase:i,rally:n,winner:s,hitter:a,missed:o}=r;return{clock:t,t:e,phase:i,rally:n,winner:s,hitter:a,missed:o,server:r.server,portals:r.stats.portals,ball:r.ball?Qt({},r.ball):null,count:r.count,p:Ie(Qt({},r.p),{live:null,dive:r.p.dive?Qt({},r.p.dive):null}),cpu:Qt({},r.cpu),opt:{enhanced:r.opt.enhanced,hand:r.opt.hand},left:99,target:null,incoming:!1}}var dl=class{constructor(){this.reset()}reset(){this.best=null,this.rating=-1,this.pending=[],this.nextTick=0,this.speed=.65,this.paused=!1,this.position=0,this.frames=null}sample(t,e=!1){if(!(!e&&t.clock<this.nextTick))for(this.nextTick=t.clock+1/70,this.pending.push(Rg(t));this.pending[0].clock<t.clock-8.8;)this.pending.shift()}event(t,e){if(t==="setup"||t==="fault"){this.pending=[],this.nextTick=0;return}if((t==="hit"||t==="bounce")&&this.sample(e,!0),t==="point"&&e.rally>0&&this.pending.length>1){this.sample(e,!0);let i=e.rally+(e.winner===1?8:0)+(e.reason==="\u5236\u80DC\u5206"?3:0);i>=this.rating&&(this.rating=i,this.best=this.pending.slice())}}play(){var t;return(t=this.best)!==null&&t!==void 0&&t.length?(this.frames=this.best,this.start=this.frames[0].clock,this.duration=this.frames[this.frames.length-1].clock-this.start+.75,this.position=0,this.paused=!1,this.speed=.65,!0):!1}seek(t){this.position=this.duration*lt(t,0,1)}advance(t){this.paused||(this.position+=t*this.speed),this.position>=this.duration&&(this.position=this.duration,this.paused=!0);let e=this.start+this.position,i=0,n=this.frames.length-1;for(;i<n;){let h=i+n+1>>1;this.frames[h].clock<=e?i=h:n=h-1}let s=this.frames[i],a=this.frames[i+1];if(!a)return Ie(Qt({},s),{t:e-s.clock,clock:e});if(s.phase!==a.phase||s.hitter!==a.hitter)return s;let o=lt((e-s.clock)/Math.max(1e-4,a.clock-s.clock),0,1),c=(h,u)=>h+(u-h)*o,l=(h,u)=>{if(!h||!u)return null;let d=Qt({},h);for(let p of["x","y","z","dx","dz","wind","step","hitAge","drive"])Number.isFinite(u[p])&&Number.isFinite(h[p])&&(d[p]=c(h[p],u[p]));return d};return Ie(Qt({},s),{clock:e,t:c(s.t,a.t),p:l(s.p,a.p),cpu:l(s.cpu,a.cpu),ball:l(s.ball,a.ball)})}};var Pg={book:"M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",gear:"M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",full:"M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5",moon:"M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z",go:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",check:"M5 12l5 5L20 7",play:"M6 4v16l14-8Z",pause:"M6 5h3v14H6zM15 5h3v14h-3z",close:"M6 6l12 12m0-12L6 18",camera:"M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3",key:"M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8",rotate:"M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z",download:"M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5",retry:"M4 10a8 8 0 1 1 1 7M4 4v6h6",home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"},Ks=r=>'<svg viewBox="0 0 24 24" fill="'+(["pause","play"].includes(r)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(r==="check"?3:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Pg[r]+'"/></svg>',er=r=>"<i>"+Ks(r)+"</i>",$=r=>document.getElementById(r),ee=(r,t,e="secondary",i="")=>'<button class="'+e+'" data-act="'+r+'">'+(i?er(i):"")+t+"</button>";function qt(r,t){let e=$(r);e.textContent!==String(t)&&(e.textContent=t)}function li(r,t){let e=$(r);e.dataset.html!==t&&(e.innerHTML=t,e.dataset.html=t)}function Fh(r,t){try{var e;return(e=JSON.parse(localStorage.getItem("rt."+r)))!==null&&e!==void 0?e:t}catch(i){return t}}function Oh(r,t){try{localStorage.setItem("rt."+r,JSON.stringify(t))}catch(e){}}var wp;function qe(r){$("toast").hidden=!1,qt("toast",r),clearTimeout(wp),wp=setTimeout(()=>$("toast").hidden=!0,2600)}function pl(r,t,e="calview",i={}){let n=$(e);if(!n)return;let s=n.clientWidth,a=n.clientHeight;(n.width!==s*2||n.height!==a*2)&&(n.width=s*2,n.height=a*2);let o=n.getContext("2d"),c=n.width,l=n.height;o.clearRect(0,0,c,l),o.strokeStyle="#ffffff24",o.lineWidth=2;for(let g=-6;e==="calview"&&g<=6;g++)o.beginPath(),o.moveTo(c/2+l*g*.18,0),o.lineTo(c/2+l*g*.18,l),o.stroke(),o.beginPath(),o.moveTo(0,l/2+g*.18*l),o.lineTo(c,l/2+g*.18*l),o.stroke();let h=[[.5,.24],[.4,.44],[.6,.44],[.27,.53],[.72,.53],[.25,.28],[.76,.28],[.425,.89],[.575,.89]],u=[0,11,12,13,14,15,16,23,24].map((g,m)=>{var v;let _=r==null?void 0:r[g];if(!_&&r)return null;let x=_?1-_.x:h[m][0],y=_?_.y:h[m][1];return[c/2+(x-.5)*Math.min(c,l*1.45),l*y,(v=_==null?void 0:_.visibility)!==null&&v!==void 0?v:1]}),d=i.step,p=i.now||performance.now();if(e==="calview"&&(d===1||d===2)){let g=d===1?-1:1;o.save(),o.translate(c/2,l*.5),o.scale(g,1);let m=-c*.3,v=c*.315;if(o.strokeStyle="#dfff6277",o.lineWidth=l*.014,o.lineCap="round",o.setLineDash([l*.026,l*.033]),o.beginPath(),o.moveTo(m,0),o.quadraticCurveTo(0,-l*.23,v,0),o.stroke(),o.setLineDash([]),o.strokeStyle="#e2ff54",o.lineWidth=l*.019,o.beginPath(),o.moveTo(v-l*.059,-l*.071),o.lineTo(v,0),o.lineTo(v-l*.092,l*.037),o.stroke(),!i.still){let _=Math.min(1,p%1570/1170);o.fillStyle="#deff40",o.shadowBlur=13,o.shadowColor="#e5ff65",o.beginPath(),o.arc((1-_)*m+_*v,-.46*l*_*(1-_),.025*l,0,2*Math.PI),o.fill()}o.restore()}let f=u[t===1?6:5];if(r&&f&&f[2]>=.44){let[g,m]=f;if(!i.still){let v=n.trail=(n.trail||[]).filter(_=>p-_.t<240);v.push({x:g,y:m,t:p}),o.save(),o.strokeStyle="#deff54",o.lineCap="round";for(let _=1;_<v.length;_++){let x=v[_-1],y=v[_],b=1-(p-x.t)/240;o.globalAlpha=b*.82,o.lineWidth=l*(.015+.05*b),o.beginPath(),o.moveTo(x.x,x.y),o.lineTo(y.x,y.y),o.stroke()}o.restore()}d===0&&i.hold>0&&(o.lineWidth=l*.017,o.strokeStyle="#e6ff39",o.beginPath(),o.arc(g,m,l*.076,-Math.PI/2,2*Math.PI*i.hold-Math.PI/2),o.stroke())}else n.trail=[];o.lineWidth=.026*l,o.lineCap="round";for(let[g,m]of[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])!u[g]||!u[m]||(o.strokeStyle=r?Math.min(u[g][2],u[m][2])<.44?"#ff955ca8":"#d7f9ff":"#aaccef77",o.beginPath(),o.moveTo(...u[g].slice(0,2)),o.lineTo(...u[m].slice(0,2)),o.stroke());for(let g=0;g<u.length;g++){if(!u[g])continue;let[m,v,_]=u[g];o.fillStyle=r?_<.44?"#ff9267":g===(t===1?6:5)?"#dcff40":"#52dfed":"#bdd4faba",o.beginPath(),o.arc(m,v,l*(g===0?.076:g===5||g===6?.047:.025),0,Math.PI*2),o.fill()}}var Tt=Qt({hand:1,hard:!1,guide:!0,slow:!1,compact:!1,lite:!1,still:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0},Fh("options",{}));function Ig(){try{let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"});if(!r)return!0;let t=r.getExtension("WEBGL_debug_renderer_info"),e=t&&/SwiftShader|llvmpipe|software|basic render/i.test(r.getParameter(t.UNMASKED_RENDERER_WEBGL)),i=r.getExtension("WEBGL_lose_context");return i&&i.loseContext(),!!e}catch(r){return!0}}var ki=!1,Ep=!1;function Hh(){return Ep||(Ep=!0,ki=Ig()),ki}var fl=Fh("passport",{}),Re=fl&&typeof fl=="object"&&!Array.isArray(fl)?fl:{};for(let r of["0","1","2"]){if(!(r in Re))continue;let t=Re[r];if(!t||typeof t!="object"||Array.isArray(t)){delete Re[r];continue}for(let e of["plays","wins","best"])Number.isFinite(t[e])||(t[e]=0)}Number.isFinite(Re.warpBest)||(Re.warpBest=0);Tt.hand=Tt.hand===-1?-1:1;var on=new ul,yl={quick:"\u5FEB\u901F\u8D5B",practice:"\u7EC3\u4E60\u573A",tour:"\u73AF\u7403\u8D5B",warp:"\u4E00\u7403\u7A7F\u8D8A"},ae=0,ye="quick",Pt="",Nt="home",Gt="",J,St,wi=[],ia=0,nr=0,Vr=0,ei=0,ci=0,ir=!1,rr=!1,zh="",ln=!1,ke=0,Ye=0,sn=null,Gi=!1,kh=new ll,$s=0,ml=0,Fe=null,Pp=new pa,ut=new hl($("camera"),Og,jh);window.__rallyAssetError=r=>qe(r);window.__rallyGraphicsBlank=()=>{if(ki||Nt!=="play")return;ki=!0;let r=St?St.index:ae;bl(),xl(r),qe("3D\u753B\u9762\u672A\u6E32\u67D3\uFF0C\u5DF2\u5207\u6362\u7B80\u6613\u6A21\u5F0F")};ut.onStatus=r=>{let t=$("calinfo");t&&(t.textContent=r)};ut.onPrompt=r=>{let t=$("cameraHelp");t&&(t.hidden=r==="stream",t.hidden||(t.innerHTML=r==="play"?Oe(ee("playVideo","\u70B9\u51FB\u5F00\u542F\u6444\u50CF\u5934\u753B\u9762","primary","camera")):"<p>\u6CA1\u6709\u5F39\u7A97\uFF1F\u8BF7\u68C0\u67E5\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\u3001\u7CFB\u7EDF\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u5730\u5740\u680F\u91CC\u672C\u7AD9\u7684\u6444\u50CF\u5934\u6743\u9650\u3002\u8FD4\u56DE\u540E\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002</p>"+Oe(ee("basicCamera","\u8BD5\u7528\u9ED8\u8BA4\u955C\u5934","primary","camera"))))};var na=()=>matchMedia("(pointer:coarse)").matches?"touch":"keys",ra=()=>na()==="touch"?"\u6539\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6539\u7528\u6309\u952E",re=new dl,Qs=!1,rn=0,vl=[],Ap=0;ut.hand=Tt.hand;ut.compact=Tt.compact;on.mute(!Tt.sound);var jr=()=>je[ae].name,Lg=()=>ye==="warp"?"12 \u7403\u6311\u6218 \xB7 \u6BCF\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A\u4E00\u6B21\uFF0C\u5B8C\u7F8E\u51FB\u7403\u989D\u5916\u52A0 80 \u5206":ye==="quick"?"\u5148\u5F97 5 \u5206\u83B7\u80DC \xB7 \u9010\u5206\u8F6E\u6362\u53D1\u7403":ye==="tour"?"\u73AF\u6E38\u4E09\u5EA7\u7403\u573A \xB7 \u6BCF\u7AD9\u5148\u5F97 2 \u5206\u83B7\u80DC":"\u5341\u7403\u7EC3\u4E60 \xB7 \u5148\u63A5\u56DB\u7403\uFF0C\u518D\u7784\u51C6\u516D\u6B21",Dg=()=>Pt==="motion"?"\u4F53\u611F":Pt==="touch"?"\u89E6\u63A7":"\u6309\u952E",Oe=(...r)=>'<div class="footer">'+r.join("")+"</div>",ui=(r,t)=>'<div class="kicker">'+r+'</div><h2 id="panelTitle">'+t+"</h2>",Ug='<button class="close" data-act="back" aria-label="\u5173\u95ED">'+er("close")+"</button>",Hr=(r,t,e,i,n=!1)=>'<button class="option '+(n?"best":"")+'" data-act="'+r+'">'+er(t)+"<div><strong>"+e+"</strong><small>"+i+"</small></div>"+er("right")+"</button>",ta=r=>Array.from(document.querySelectorAll(r));ta("[data-icon]").forEach(r=>r.innerHTML=Ks(r.dataset.icon));$("venues").innerHTML=je.map((r,t)=>'<button data-court="'+t+'" class="venue"><img alt="" src="'+tr("sky"+t+".png")+'">'+er("check")+"<b>"+r.name+"</b></button>").join("");function an(r,t=!0){ae=(r+3)%3;let e=je[ae];on.court=ae,t&&on.play("swap"),ta("#covers img").forEach((i,n)=>i.classList.toggle("selected",n===ae)),ta(".venue").forEach((i,n)=>{i.classList.toggle("selected",n===ae),i.setAttribute("aria-pressed",n===ae)}),qt("courtNo","0"+(ae+1)),qt("courtEn",e.en),qt("courtName",e.name),qt("place",e.tag),qt("time",e.time+"  "+e.zone),$("sun").innerHTML=Ks(ae===1?"moon":"sun"),$("heroText").classList.remove("arrive"),$("heroText").offsetWidth,$("heroText").classList.add("arrive")}function Wh(r){ye=r,ta("[data-mode]").forEach(t=>{t.classList.toggle("selected",t.dataset.mode===r),t.setAttribute("aria-pressed",t.dataset.mode===r)}),$("start").querySelector("strong").textContent=r==="warp"?"\u5F00\u542F\u7A7F\u8D8A":r==="tour"?"\u51FA\u53D1\u73AF\u6E38":r==="practice"?"\u5F00\u59CB\u7EC3\u4E60":"\u5F00\u59CB\u6BD4\u8D5B"}function ea(){Oh("options",Tt),ut.hand=Tt.hand,ut.compact=Tt.compact,on.mute(!Tt.sound),document.querySelector('[data-icon="sound"]').innerHTML=Ks(Tt.sound?"sound":"mute"),$("game").classList.toggle("still",Tt.still)}an(0,!1);Wh("quick");ea();window.__rallyReady&&window.__rallyReady();function di(r,t,e=!1,i=!0){var n;Yr(),$("mirror")&&($("mirror").srcObject=null);let s=$("dialog");Gt=r,$("veil").hidden=!1,$("home").inert=!0,$("stage").inert=!0,s.innerHTML=(i?Ug:"")+t,s.classList.toggle("wide",e),s.setAttribute("aria-labelledby","panelTitle"),s.scrollTop=0,(n=s.querySelector(".primary,.option"))===null||n===void 0||n.focus({preventScroll:!0})}function qr(){Yr(),$("mirror")&&($("mirror").srcObject=null),Gt="",$("veil").hidden=!0,$("dialog").innerHTML="",$("home").inert=!1,$("stage").inert=!1,$("cursor").hidden=!0}function _l(){Hh();let r=matchMedia("(pointer:coarse)").matches;di("input",ui(yl[ye]+"   /   "+je[ae].en,"\u9009\u62E9\u64CD\u4F5C\u65B9\u5F0F")+"<p>"+jr()+"\u3000\xB7\u3000"+Lg()+"</p>"+Hr("simple","camera","\u514D\u6821\u51C6\u5F00\u6253","\u6444\u50CF\u5934\u611F\u5E94\u52A8\u4F5C \xB7 \u7EFF\u5708\u4EAE\u65F6\u6325\u624B\uFF0C\u4E0D\u7528\u4E3E\u624B\u6216\u8BD5\u6325",!0)+Hr("motion","camera","\u7CBE\u51C6\u4F53\u611F","\u8BC6\u522B\u4EBA\u4F53\u9AA8\u67B6 \xB7 \u652F\u6301\u5DE6\u53F3\u624B\u548C\u9694\u7A7A\u64CD\u4F5C",!1)+Hr("direct","key",r?"\u89E6\u5C4F\u6E38\u73A9":"\u952E\u76D8 / \u9F20\u6807",r?"\u8F7B\u89E6\u629B\u7403\uFF0C\u70B9\u51FB\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u9009\u62E9\u51FB\u7403\u65B9\u5411":"\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u51FB\u5411\u5DE6\u3001\u4E2D\u3001\u53F3")+'<div class="line"><span>\u60EF\u7528\u624B</span>'+Cp("hand","\u5DE6\u624B","\u53F3\u624B")+"</div>"+(ye==="warp"?'<div class="line">\u4E2A\u4EBA\u6700\u9AD8\u5206 <strong>'+Number(Re.warpBest||0)+"</strong></div>":ye==="practice"?"":'<div class="line"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+Cp("hard","\u8F7B\u677E","\u7ADE\u6280")+"</div>")+'<button class="link" data-act="help">\u67E5\u770B\u73A9\u6CD5 '+er("right")+"</button>")}function Cp(r,t,e){let i=r==="hand"?Tt.hand===1:Tt[r];return'<div class="pick"><button data-opt="'+r+'" data-value="0" class="'+(i?"":"selected")+'">'+t+'</button><button data-opt="'+r+'" data-value="1" class="'+(i?"selected":"")+'">'+e+"</button></div>"}function Ip(){Hh();let r=(t,e,i)=>'<div class="line"><div>'+e+"<small>"+i+'</small></div><button class="toggle '+(Tt[t]?"on":"")+'" aria-label="'+e+'" aria-pressed="'+Tt[t]+'" data-opt="'+t+'"></button></div>';di("settings",ui("SETTINGS","\u504F\u597D\u8BBE\u7F6E")+r("sound","\u6E38\u620F\u97F3\u6548","\u51FB\u7403\u3001\u843D\u5730\u4E0E\u5F97\u5206\u53CD\u9988")+r("guide","\u8F85\u52A9\u63D0\u793A","\u663E\u793A\u843D\u70B9\u3001\u65F6\u673A\u5708\u548C\u8282\u594F\u6761")+r("slow","\u6162\u901F\u6765\u7403","\u964D\u4F4E\u98DE\u884C\u901F\u5EA6\uFF0C\u7559\u51FA\u66F4\u591A\u53CD\u5E94\u65F6\u95F4")+r("compact","\u5C0F\u5E45\u6325\u62CD","\u63D0\u9AD8\u77ED\u8DDD\u79BB\u6325\u62CD\u7684\u7075\u654F\u5EA6")+r("still","\u51CF\u5C11\u52A8\u6001\u6548\u679C","\u5173\u95ED\u955C\u5934\u63A8\u8FDB\u3001\u73AF\u5883\u7C92\u5B50\u548C\u51FB\u7403\u95EA\u5149")+(Nt==="home"&&!ki?r("lite","\u6D41\u7545\u4F18\u5148","\u4F7F\u7528\u9884\u6E32\u67D3\u52A8\u4F5C\uFF0C\u7ED9\u4F53\u611F\u8BC6\u522B\u7559\u51FA\u66F4\u591A\u6027\u80FD"):"")+Oe(ee("back","\u5B8C\u6210","primary","check")))}function Ng(){zh=Gt,di("help",ui("HOW TO PLAY","\u7B2C\u4E00\u62CD\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB")+'<div class="guide"><i>1</i><div><b>\u539F\u5730\u7AD9\u597D\uFF0C\u89D2\u8272\u81EA\u52A8\u8FFD\u7403</b><p>\u6B63\u5BF9\u955C\u5934\uFF0C\u7559\u8DB3\u6325\u81C2\u7A7A\u95F4\u3002\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u76F4\u63A5\u611F\u5E94\u753B\u9762\u91CC\u7684\u8FD0\u52A8\uFF0C\u8BF7\u56FA\u5B9A\u955C\u5934\u3001\u907F\u5F00\u8D70\u52A8\u7684\u4EBA\u3002\u300C\u7CBE\u51C6\u4F53\u611F\u300D\u4E3E\u60EF\u7528\u624B\uFF0C\u5411\u5DE6\u3001\u5411\u53F3\u5404\u8BD5\u6325\u4E00\u6B21\u3002</p></div><i>2</i><div><b>\u770B\u7403\u4E0A\u7684\u5706\u5708\uFF0C\u53D8\u7EFF\u65F6\u6325\u62CD</b><p>\u4F53\u611F\u6A21\u5F0F\u81EA\u52A8\u629B\u7403\u3002\u7528\u60EF\u7528\u624B\u4ECE\u4E00\u4FA7\u5411\u53E6\u4E00\u4FA7\u6325\u8FC7\u8EAB\u524D\uFF0C\u53F3\u624B\u6301\u62CD\u65F6\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u662F\u6B63\u624B\uFF0C\u4ECE\u5DE6\u5F80\u53F3\u662F\u53CD\u624B\u3002\u5DE6\u624B\u6301\u62CD\u65F6\u76F8\u53CD\u3002\u53D1\u7403\u7B49\u629B\u7403\u540E\u518D\u6325\u3002\u5FEB\u6325\u6253\u6DF1\uFF0C\u8F7B\u6321\u653E\u77ED\u3002\u659C\u5411\u4E0A\u6325\u6253\u6B63\u5E38\u56DE\u7403\uFF0C\u6301\u7EED\u7AD6\u76F4\u4E0A\u6311\u6253\u9AD8\u7403\uFF0C\u6A2A\u5411\u753B\u5F27\u6253\u5BF9\u89D2\uFF0C\u89E6\u5C4F\u4E5F\u80FD\u4E0A\u5212\u3001\u753B\u5F27\u3002\u767D\u5708\u65F6\u51FB\u7403\u6700\u4F73\uFF0C\u6A59\u5708\u504F\u665A\u3002\u952E\u76D8\u6309\u4F4F Shift \u51FB\u7403\u653E\u77ED\uFF0C\u2191 \u6311\u9AD8\u3002</p></div><i>3</i><div><b>\u63A7\u5236\u7EBF\u8DEF\uFF0C\u8C03\u52A8\u5BF9\u624B</b><p>\u952E\u76D8\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u76F4\u63A5\u56DE\u7403\u3002\u9F20\u6807\u6216\u89E6\u5C4F\u53EF\u70B9\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u3002\u63D0\u524D\u592A\u591A\u4F1A\u51FA\u754C\uFF0C\u9519\u8FC7\u4E24\u6B21\u53D1\u7403\u4E22\u4E00\u5206\u3002</p></div><i>4</i><div><b>\u56DB\u79CD\u73A9\u6CD5</b><p>\u5FEB\u901F\u8D5B\u62A2 5 \u5206\u3002\u73AF\u7403\u8D5B\u6BCF\u7AD9\u62A2 2 \u5206\uFF0C\u4E09\u7AD9\u8D62\u4E24\u7AD9\u593A\u51A0\u3002\u7EC3\u4E60\u573A\u540E\u516D\u7403\u7784\u51C6\u53D1\u5149\u5706\u3002\u4E00\u7403\u7A7F\u8D8A\u5171 12 \u7403\uFF0C\u6BCF\u8FDE\u56DE 2 \u7403\u6362\u666F\u3002\u6309 Esc \u6216\u53F3\u4E0A\u89D2\u6309\u94AE\u6682\u505C\uFF0C\u7CBE\u51C6\u4F53\u611F\u8FD8\u53EF\u53CC\u624B\u4E3E\u8FC7\u80A9\u4E00\u79D2\u6682\u505C\u3002</p></div></div>'+Oe(ee("back","\u77E5\u9053\u4E86","primary","check")))}function Fg(){let r=je.map((e,i)=>{let n=Re[i];return'<div class="stamp '+(n?n.wins?"done":"":"dim")+'"><div class="stampView"><img class="stampSky" src="'+tr("sky"+i+".png")+'" alt="">'+(n!=null&&n.wins?Fl(i):"")+"</div><b>"+e.name+"</b><small>"+(n?(n.wins?"\u5DF2\u96C6\u7AE0 \xB7 "+n.wins+" \u80DC":"\u5DF2\u5230\u8BBF")+(n.best?"<br>\u6700\u957F "+n.best+" \u62CD":""):"\u5C1A\u672A\u5230\u8BBF")+"</small></div>"}).join(""),t=je.filter((e,i)=>{var n;return(n=Re[i])===null||n===void 0?void 0:n.wins}).length;di("passport",ui("RALLY TRIP   /   PASSPORT","\u65C5\u884C\u62A4\u7167")+"<p>\u6536\u96C6\u8FDB\u5EA6 "+t+" / 3\u3000\xB7\u3000"+(t===3?"\u4E09\u5EA7\u7403\u573A\u7684\u7EAA\u5FF5\u7AE0\u90FD\u6536\u9F50\u4E86\uFF01":"\u8D62\u4E0B\u5FEB\u901F\u8D5B\u6216\u73AF\u7403\u8D5B\u4E2D\u7684\u4E00\u7AD9\uFF0C\u6536\u96C6\u5BF9\u5E94\u5370\u7AE0\u3002")+'</p><div class="stamps">'+r+'</div><p class="logNote">\u4E00\u7403\u7A7F\u8D8A\u6700\u9AD8\u5206\u3000<b>'+Number(Re.warpBest||0)+"</b>\u3000 \xB7\u3000\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>"+Oe(ee("back","\u8FD4\u56DE"),ee("goTour","\u53C2\u52A0\u73AF\u7403\u8D5B","primary","go")),!0)}function Ml(r){let t=$("hands"),e=r?"\u5173\u95ED\u4F53\u611F":"\u4F53\u611F\u9009\u573A";t.classList.toggle("active",r),t.querySelector("b").innerText=e,t.title=r?"\u5173\u95ED\u6444\u50CF\u5934":"\u7528\u6444\u50CF\u5934\u9694\u7A7A\u9009\u573A",t.setAttribute("aria-label",e),t.setAttribute("aria-pressed",r),$("motionHint").hidden=!r}function zi(r=!1){$("hud").hidden=!1,$("replayHud").hidden=!0,re.reset(),Qs=!1,qr(),Nt="home",ln=!1,rr=!1,$("portal").hidden=!0,Gi=!1,$("tracker").trail=[],$("tracker").getContext("2d").clearRect(0,0,$("tracker").width,$("tracker").height),r&&ut.active?(Pt="motion",ci=performance.now(),ut.reader.reset()):(ut.stop(),Pt=""),Ml(Pt==="motion"),$("home").hidden=!1,$("stage").hidden=!0,$("rotate").hidden=!0,J=null,wi=[],an(ae,!1),$("start").focus({preventScroll:!0})}function Xh(){if(Gt==="lost"){zi();return}if(Gt==="help"){zh==="input"?_l():zh==="pause"?hi():qr();return}if(Gt==="settings"&&Nt==="play"){hi();return}if(Gt==="pause"){Xr();return}if(Gt==="cal"||Gt==="cameraError"){if(ut.stop(),Gi){zi();return}ln?hi():_l();return}if(Gt==="finish"||Gt==="error"){zi();return}qr()}function jh(r){if(ut.stop(),rr=!1,ln=Nt==="play",Nt==="home"&&Pt==="motion"&&(Pt="",Ml(!1),Gi=!0),(J==null?void 0:J.phase)==="end"||Nt==="clip"){Pt=na(),Yr(),Gt==="finish"&&sa(),qe(Pt==="touch"?"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u6309\u952E\u6E38\u73A9");return}let t=ut.requestedSimple,e=t?ee("basicCamera","\u9ED8\u8BA4\u955C\u5934\u91CD\u8BD5","primary","camera"):ee("motion","\u91CD\u65B0\u8FDE\u63A5\u6444\u50CF\u5934","secondary","camera"),i=t?ee("simple","\u91CD\u8BD5\u524D\u7F6E\u955C\u5934","secondary","retry"):ee("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera");di("cameraError",ui("CAMERA",r.includes("\u6743\u9650")?"\u9700\u8981\u76F8\u673A\u6743\u9650":"\u6444\u50CF\u5934\u672A\u8FDE\u63A5")+'<p id="deviceError"></p>'+Oe(e,i)+Oe(Gi?ee("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):ee("direct",ra(),"secondary","key"))),qt("deviceError",r.includes("\u6743\u9650")?"\u8BF7\u6253\u5F00\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\uFF0C\u5E76\u5728\u7CFB\u7EDF\u9690\u79C1\u8BBE\u7F6E\u548C\u6D4F\u89C8\u5668\u5730\u5740\u680F\u7684\u7F51\u7AD9\u6743\u9650\u4E2D\u5141\u8BB8\u4F7F\u7528\u6444\u50CF\u5934\u3002":r)}function gl(r=!1){Gi=r,ln=Nt==="play",ke=0,Ye=0,ir=!1,ci=performance.now(),vl=[],ut.reader.gain=1,di("cal",ui("MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B"),"\u7A7A\u624B\u8BD5\u6325")+'<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">\u663E\u793A\u53D6\u666F</button></div><h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p id="calhint">\u8BA9\u80A9\u8180\u548C\u624B\u8155\u5165\u955C\u3002\u770B\u4E0D\u5230\u52A8\u4F5C\u65F6\u53EF\u76F4\u63A5\u514D\u6821\u51C6\u5F00\u6253\u3002</p>'+Oe(ee("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera"))+Oe(r?ee("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):ee("direct",ra(),"secondary","key"),ee("switchHand","\u5207\u6362\u60EF\u7528\u624B","secondary","retry"))+'<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">\u4EC5\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u5F55\u5236\u3001\u4E0D\u4E0A\u4F20</p>'),pl(null,Tt.hand),ut.hand=Tt.hand,ut.start()}function Gh(r=!1){ln=Nt==="play",Gi=!1,di("cal",ui("MOTION","\u514D\u6821\u51C6\u5F00\u6253")+'<h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p>\u5141\u8BB8\u6444\u50CF\u5934\u540E\u76F4\u63A5\u5F00\u59CB\u3002\u4FDD\u6301\u955C\u5934\u7A33\u5B9A\uFF0C\u7EFF\u5708\u4EAE\u65F6\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B\u3002\u4EC5\u672C\u673A\u5904\u7406\u3002</p><div id="cameraHelp" hidden></div>'+Oe(ee("direct",ra(),"secondary","key"))),(r||!ut.useSimple())&&ut.start(!0,r)}function Og({lm:r,a:t,other:e,swing:i,now:n,stamp:s=n,simple:a,activity:o}){if(a){if(ci=n,Gt==="cal"||Gt==="lost"){Pt="motion",ln||J&&Nt==="play"?(J.opt.motion=!0,Xr(!0)):Wr();return}if(Nt!=="play"||Gt||!J||!$("rotate").hidden)return;let f=$("live"),g=Math.max(Math.sqrt(o),(f.level||0)*Math.exp(-(n-(f.last||0))/240));if(f.last=n,f.level=g,f.style.setProperty("--motion",Math.round(g*100)+"%"),!$("tracker").hidden&&ut.surface){let m=$("tracker"),v=m.getContext("2d");v.setTransform(-1,0,0,1,m.width,0),v.drawImage(ut.surface.canvas,0,0,m.width,m.height),v.setTransform(1,0,0,1,0,0)}Vh(i,ut.flow);return}if(Gt==="cal"){var c,l;let f=ke===0&&((c=e==null?void 0:e.raise)!==null&&c!==void 0?c:-2)>((l=t==null?void 0:t.raise)!==null&&l!==void 0?l:-2)?-Tt.hand:Tt.hand;if(pl(r,f,"calview",{step:ke,now:n,still:Tt.still,hold:Ye?Math.min(1,(n-Ye)/480):0}),ta(".cal-steps b").forEach((m,v)=>m.classList.toggle("done",v<ke)),qt("latency","\u672C\u673A\u8BC6\u522B\u3000\xB7\u3000"+Math.round(ut.fps)+" \u5E27/\u79D2\u3000\xB7\u3000\u5904\u7406 "+Math.round(ut.latency)+" ms"),ke===3)return;if(!t&&!(ke===0&&(e==null?void 0:e.raise)>.18)){ke===0&&(Ye=0),qt("calinfo",r?"\u8BF7\u8BA9\u60EF\u7528\u624B\u548C\u53CC\u80A9\u5B8C\u6574\u5165\u955C":"\u8BF7\u7AD9\u5230\u53D6\u666F\u6846\u4E2D\u592E"),qt("calhint","\u53EF\u70B9\u300C\u663E\u793A\u53D6\u666F\u300D\u68C0\u67E5\u7AD9\u4F4D\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u3002");return}if(ke===0){var h,u;if(qt("calinfo","\u60EF\u7528\u624B\u4E3E\u5230\u80A9\u8180\u4E0A\u65B9\uFF0C\u4FDD\u6301\u534A\u79D2"),((h=t==null?void 0:t.raise)!==null&&h!==void 0?h:-2)>.18||((u=e==null?void 0:e.raise)!==null&&u!==void 0?u:-2)>.18){if(Ye||(Ye=n),n-Ye>480){var d,p;((d=e==null?void 0:e.raise)!==null&&d!==void 0?d:-2)>((p=t==null?void 0:t.raise)!==null&&p!==void 0?p:-2)&&(Tt.hand*=-1),ea(),ke=1,ut.reader.reset(),Ye=n,$("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B")}}else Ye=0;return}let g=ke===1?-1:1;if(qt("calinfo",ke===1?"01 / 02\u3000\u5411\u5DE6\u6325\u62CD \u2190":"02 / 02\u3000\u5411\u53F3\u6325\u62CD \u2192"),qt("calhint",Ye&&n-Ye>6100?"\u8BD5\u7740\u52A0\u5FEB\u624B\u8155\u79FB\u52A8\uFF0C\u6CBF\u7BAD\u5934\u6325\u8FC7\u80F8\u524D\u3002":"\u7528"+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B")+"\u6CBF\u7BAD\u5934\u6325\u8FC7\u8EAB\u524D\uFF0C\u6325\u5B8C\u7A0D\u505C\u3002"),i&&i.dir===g&&n-Ye>180&&(vl.push(i.range),ke++,Ye=n,on.play("hit",{position:{x:0},side:1,q:.83}),ke===3)){ut.reader.gain=lt(.67/Math.min(...vl),.97,1.34),qt("calinfo","\u8BD5\u6325\u6210\u529F\uFF01"),qt("calhint",Gi?"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u6307\u5411\u7403\u573A\u6216\u6309\u94AE\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4\u3002":"\u7EFF\u5708\u4EAE\u8D77\u5C31\u6325\u62CD\u3002\u53CC\u624B\u4E3E\u8FC7\u80A9\u5E76\u4FDD\u6301\u4E00\u79D2\u53EF\u6682\u505C\u3002");let m=ut.id;setTimeout(()=>{Gt!=="cal"||ke!==3||m!==ut.id||(Pt="motion",ci=performance.now(),Gi?zi(!0):ln?(J.opt.motion=!0,J.opt.hand=Tt.hand,Xr(!0)):Wr())},1270)}return}if(Pt==="motion"){if(t?ci=n:n-ci>260&&!$("cursor").hidden&&Yr(),Gt){Gt==="lost"?t?(ir||(ir=n),n-ir>840&&(ir=!1,Xr(!0))):ir=!1:t&&["finish","pause","settings","help","passport"].includes(Gt)&&Bh(t,n);return}if(Nt==="home"){t&&Bh(t,n);return}if(Nt==="play"&&n-Ap>40)if(pl(r,Tt.hand,"tracker",{now:n,still:Tt.still}),Ap=n,(t==null?void 0:t.raise)>.42&&(e==null?void 0:e.raise)>.42&&ei<=0){if(rn||(rn=n),n-rn>1e3){rn=0,hi();return}}else rn=0;if(Nt==="clip"&&t&&Bh(t,n),Nt==="play"&&t&&!rn){if(J.high&&!J.queued&&!J.missed&&t.width>0){let f={x:t.x/t.width,y:t.y/t.width,z:t.z/t.width,stamp:s},g=J.p.live||Qt({},f),m=(s-g.stamp)/1e3,v=Math.hypot(f.x-g.x,f.y-g.y)/m,_=m>0&&m<.2?lt(.44+v*.105,.44,.96):1;for(let x of["x","y","z"])g[x]+=_*(f[x]-g[x]);g.stamp=s,J.p.live=g,J.left<=J.inputLimit&&(i=Pp.read(f,J.sideWanted,i)||i)}Vh(i,ut.reader)}}}var Lp=0;function Vh(r,t){if(!r||!J||J.queued||!$("rotate").hidden)return;if(ei>0||J.missed||J.left>J.inputLimit||!(J.incoming||J.phase==="toss"&&J.server===1)){t.rearm();return}let e=J.swing(r.dir,r.power,r);ut.simple&&e==="armed"&&(Lp=performance.now()+500)}function Yr(){sn==null||sn.classList.remove("aimed"),sn=null,kh.reset(performance.now()),$("cursor").hidden=!0}function Bh(r,t){var e;if(document.hidden)return;let i=kh.move(r,t),n=i.x*innerWidth,s=i.y*innerHeight,a=$("cursor");a.hidden=!1,a.style.left=n+"px",a.style.top=s+"px";let o=(e=document.elementFromPoint(n,s))===null||e===void 0?void 0:e.closest("button");sn!==o&&(sn==null||sn.classList.remove("aimed"),sn=o,o==null||o.classList.add("aimed"));let c=kh.dwell(o,t);a.style.setProperty("--f",c*100+"%"),c===1&&o.click()}function bl(){var r,t,e;let i=St,n=$("gl");St=null,i==null||i.cancelTransition(),n.removeEventListener("webglcontextlost",Dp),n.replaceWith(n.cloneNode()),i==null||(r=i.renderer)===null||r===void 0||r.dispose(),i!=null&&(t=i.renderer)!==null&&t!==void 0&&t.getContext().isContextLost()||i==null||(e=i.renderer)===null||e===void 0||e.forceContextLoss()}function xl(r){St&&!!St.lite!==(ki||Tt.lite)&&bl(),St||(St=new al($("gl"),$("fx"),$("sky"),ki||Tt.lite),St.lite||$("gl").addEventListener("webglcontextlost",Dp)),St.lite||St.setLabView("high"),St.cancelTransition(),$("portal").hidden=!0,St.setCourt(r),St.resize(),ye==="warp"&&St.warm()}function Dp(r){if(r.currentTarget!==$("gl")||!St||St.lite)return;r.preventDefault();let t=St.index;ki=!0,bl(),Nt!=="home"&&(xl(t),Nt==="clip"?(re.paused=!0,St.render(re.advance(0),0,Ie(Qt({},Tt),{guide:!1}))):J&&(!Gt&&["setup","toss","flight"].includes(J.phase)&&(ei=Math.max(2,ei)),St.render(J,0,Tt)),nr=performance.now(),qe("\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F\uFF0C\u6BD4\u8D5B\u8FDB\u5EA6\u5DF2\u4FDD\u7559"))}function Wr(r=!1){Hh(),qr(),Nt="play",ln=!1,rr=!1,Ml(!1),Gi=!1,re.reset(),rn=0,Qs=!1,$("tracker").hidden=Pt!=="motion"||ut.simple,r||(wi=[],ia=ae),$("home").hidden=!0,$("stage").hidden=!1;try{try{xl(ae)}catch(t){if(ki||Tt.lite)throw t;ki=!0,bl(),xl(ae),qe("\u5DF2\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F")}$("warpTag").hidden=!0}catch(t){console.error(t),ut.stop(),di("error",ui("GRAPHICS","\u65E0\u6CD5\u5EFA\u7ACB 3D \u753B\u9762")+"<p>\u8BF7\u5728 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u662F\u5426\u5F00\u542F\u3002</p>"+Oe(ee("back","\u8FD4\u56DE\u9009\u573A","primary")));return}J=new fa({practice:ye==="practice",warp:ye==="warp",hard:Tt.hard&&!["practice","warp"].includes(ye),to:ye==="tour"?2:5,hand:Tt.hand,slow:Tt.slow,simple:Pt==="motion"&&ut.simple,motion:Pt==="motion"},zg),ei=Pt==="motion"?3:1.65,nr=performance.now(),ci=nr,Vr=0,$("grade").textContent="",$("grade").dataset.html="",li("callout",""),$("live").hidden=Pt!=="motion",$("touchzones").hidden=Pt!=="touch",ut.reader.reset(),aa(),Zh(),St.render(J,0,Tt)}function hi(){Nt!=="play"||!J||J.phase==="end"||(rr=!1,di("pause",ui("PAUSED   /   "+jr(),"\u6BD4\u8D5B\u6682\u505C")+"<p>"+yl[ye]+"\u3000\xB7\u3000"+Dg()+"\u3000\xB7\u3000"+(J.warp?J.stats.points+" \u5206":J.practice?"\u7B2C "+(J.index+1)+" \u7403":J.scores.join(" : "))+"</p>"+Hr("resume","play","\u7EE7\u7EED\u6BD4\u8D5B","\u5012\u6570\u7ED3\u675F\u540E\u6062\u590D\u5F53\u524D\u753B\u9762",!0)+Hr("settings","gear","\u8C03\u6574\u8F85\u52A9","\u97F3\u6548\u3001\u6162\u901F\u7403\u3001\u63D0\u793A\u548C\u7075\u654F\u5EA6")+Hr("change",Pt==="motion"?"key":"camera",Pt==="motion"?ra():"\u5207\u6362\u5230\u4F53\u611F","\u4FDD\u7559\u5DF2\u6709\u6BD4\u5206\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206")+Oe(ee("home","\u9000\u51FA\u6BD4\u8D5B","secondary","home"),ee("help","\u73A9\u6CD5\u8BF4\u660E","secondary","help")),!1,!1))}function Xr(r=!1){if(Pt==="motion"&&!ut.active){ut.requestedSimple?Gh(ut.requestedBasic):gl();return}qr(),J.opt.simple=Pt==="motion"&&ut.simple,ut.simple&&ut.flow&&ut.flow.rearm(),r&&J.replay(),J.phase!=="end"&&(ei=["point","fault"].includes(J.phase)?0:3,rr=!1,ln=!1,ci=nr=performance.now(),ut.reader.reset(),$("live").hidden=Pt!=="motion",$("touchzones").hidden=Pt!=="touch",$("tracker").hidden=Pt!=="motion"||ut.simple,Qs=!1,rn=0,aa(),Zh(),St.render(J,0,Tt))}function Bg(){if(ut.simple){jh("\u6444\u50CF\u5934\u753B\u9762\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u5F53\u524D\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u8FDE\u955C\u5934\u6216\u5207\u6362\u5230\u89E6\u5C4F\u7EE7\u7EED\u3002");return}rr=!0,ir=!1,di("lost",ui("TRACKING PAUSED","\u6682\u65F6\u770B\u4E0D\u5230\u6325\u62CD\u624B")+"<p>\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BA9\u80A9\u3001\u8098\u548C\u60EF\u7528\u624B\u91CD\u65B0\u5165\u955C\uFF0C\u7AD9\u7A33\u540E\u81EA\u52A8\u5012\u6570\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206\u3002</p>"+Oe(ee("simple","\u514D\u6821\u51C6\u7EE7\u7EED","primary","camera"))+Oe(ee("direct",ra(),"secondary","key"),ee("motion","\u91CD\u65B0\u6821\u51C6","primary","camera"))+ee("home","\u8FD4\u56DE\u9009\u573A","link"),!1,!1)}function Rp(){ut.stop(),Pt=na(),Nt==="play"&&J?(J.opt.motion=!1,Xr(!0)):Wr()}function zg(r,t){if(re.event(r,J),r==="setup"){St==null||St.clear(),Vr=0;return}if(Pt==="motion"&&(r==="toss"||r==="hit")&&(ut.reader.overhead=r==="toss"?J.server===1:t.side===-1&&J.p.overhead,(r==="toss"||t.side===-1)&&(Pp.reset(),ut.reader.rearm(),ut.flow&&ut.flow.rearm())),on.play(r,t),St.event(r,t,J),r==="end"){kg();return}if(r==="warp"&&(t.swap&&(an(ae+1),St.transition(ae,J,Tt)),li("grade","<strong>+"+t.award+"</strong><small>"+(t.swap?"\u7A7F\u8D8A \xB7 "+jr():"\u518D\u56DE\u4E00\u7403\u7A7F\u8D8A")+"</small>"),Vr=J.clock+1.07),r==="reach"&&(li("grade","<strong>\u5DEE\u4E00\u6B65</strong><small>\u6765\u7403\u8D85\u51FA\u63A5\u7403\u8303\u56F4</small>"),Vr=J.clock+.7),r==="grade"||r==="early"){let e=r==="early"?"\u518D\u7B49\u4E00\u4E0B":{perfect:"\u5B8C\u7F8E\u51FB\u7403",good:"\u597D\u7403",soon:"\u6325\u65E9\u4E86",late:"\u6325\u665A\u4E86"}[t.result],i=r==="early"?"\u7B49\u7403\u9760\u8FD1\u518D\u6325":(t.dir<0?"\u5DE6\u8DEF":t.dir>0?"\u53F3\u8DEF":"\u4E2D\u8DEF")+"\u3000"+J.speed+" km/h",n=r==="early"?"":t.stroke+" \xB7 "+e,s=r==="early"?"":'<span class="pace"><i style="width:'+Math.round(t.power*100)+'%"></i></span><small>'+(Math.abs(t.offset)<25?"\u6B63\u4E2D\u751C\u533A":(t.offset>0?"\u65E9 ":"\u665A ")+Math.abs(t.offset)+" ms")+"\u3000\u529B\u5EA6 "+Math.round(t.power*100)+"%</small>";li("grade","<strong>"+(n||e)+"</strong><small>"+i+"</small>"+s),Vr=J.clock+.89}if(r==="fault"&&li("callout",(J.assisted&&t.reason==="\u9519\u8FC7\u629B\u7403"?"\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u6B21\u53EF\u70B9\u7403\u573A":t.reason)+"<small>"+(t.letBall?"\u672C\u6B21\u53D1\u7403\u91CD\u6765":"\u8FD8\u6709\u4E00\u6B21\u53D1\u7403\u673A\u4F1A")+"</small>"),r==="point"){let e=t.winner===1,i=J.warp?e?"\u6311\u6218\u5B8C\u6210":"\u8FDE\u51FB\u4E2D\u65AD":J.practice?t.reason:e?"\u6211\u65B9\u5F97\u5206":"\u5BF9\u624B\u5F97\u5206",n=J.warp?J.stats.points+" \u5206 \xB7 "+J.stats.tries+" / 12":J.practice?J.index+1+" / 10":t.reason+"\u3000\xB7\u3000"+J.scores.join(" : ");t.reason==="\u672A\u63A5\u5230\u7403"&&!J.duel&&(n=J.failures>=2?"\u7403\u843D\u5730\u65F6\u5F00\u59CB\u5F15\u62CD":"\u7B49\u5706\u5708\u53D8\u7EFF\u518D\u6325\u62CD"),li("callout",(e?"<strong>"+i+"</strong>":i)+"<small>"+n+"</small>")}}function kg(){var r,t;let e=J.stats,i={court:ae,stats:Qt({},e),scores:[...J.scores],won:J.scores[0]>J.scores[1]};wi.push(i);let n=(t=Re[r=ae])!==null&&t!==void 0?t:Re[r]={wins:0,best:0,plays:0};if(n.plays++,n.best=Math.max(n.best,e.best),!J.practice&&!J.warp&&i.won&&n.wins++,J.warp){i.record=e.points>(Re.warpBest||0),Re.warpBest=Math.max(e.points,Re.warpBest||0);for(let a=0;a<=Math.min(2,e.portals);a++){var s;let o=(ia+a)%3;(s=Re[o])!==null&&s!==void 0||(Re[o]={wins:0,best:0,plays:0})}}Oh("passport",Re),sa()}function Gg(){let r={ok:"\u6210\u529F",wide:"\u504F\u79BB\u76EE\u6807",out:"\u51FA\u754C\u6216\u4E0B\u7F51",miss:"\u672A\u63A5\u5230"};return'<ol class="drills" aria-label="\u524D\u56DB\u7403\u81EA\u7531\u56DE\u7403\uFF0C\u540E\u516D\u7403\u76EE\u6807\u533A\u7ED3\u679C">'+J.drills.map((e,i)=>{let n=e.target==null?"\u81EA\u7531":["\u5DE6\u8DEF","\u4E2D\u8DEF","\u53F3\u8DEF"][1+e.target],s=e.success?"\u2713":e.outcome==="wide"?"\u504F":e.outcome==="out"?"\u51FA":"\xD7";return'<li class="'+e.outcome+'" aria-label="\u7B2C '+(i+1)+" \u7403\uFF0C"+n+"\uFF0C"+r[e.outcome]+'"><small>'+(i<4?i+1:["\u5DE6","\u4E2D","\u53F3"][1+e.target])+"</small><b>"+s+"</b></li>"}).join("")+'</ol><p class="tip">'+mu(J.drills,Pt==="motion")+"</p>"}function sa(){let r=wi[wi.length-1],t=r.stats,e=ye==="tour",i=e&&wi.length<3,n=wi.filter(g=>g.won).length,s=i?[r]:wi,a=g=>s.reduce((m,v)=>m+v.stats[g],0),o=g=>Math.max(...s.map(m=>m.stats[g])),c=Math.round(a("hits")*100/Math.max(1,a("tries"))),l=J.practice?"\u5341\u7403\u7EC3\u4E60\u5B8C\u6210":r.won?"\u6BD4\u8D5B\u80DC\u5229\uFF01":"\u60DC\u8D25\uFF0C\u518D\u6765\u4E00\u5C40",h=J.practice?t.legalReturns+" / 10":r.scores.join(" : "),u=J.practice?"\u56DE\u5230\u754C\u5185\u3000\xB7\u3000\u5B8C\u7F8E\u51FB\u7403 "+t.perfect+" \u6B21":r.won?"\u5DF2\u6536\u96C6\u300C"+jr()+"\u300D\u5370\u7AE0":"\u5C1D\u8BD5\u628A\u7403\u6253\u5411\u5BF9\u624B\u7684\u53E6\u4E00\u4FA7";e&&!i&&(l=n>=2?"\u73AF\u7403\u51A0\u519B\uFF01":"\u73AF\u7403\u8D5B\u5B8C\u6210",h=n+" : "+(3-n),u=wi.map(g=>je[g.court].name+" "+g.scores.join("\u2013")).join("\u3000")),J.warp&&(l=r.record?"\u7A7F\u8D8A\u65B0\u7EAA\u5F55\uFF01":"\u7A7F\u8D8A\u6311\u6218\u5B8C\u6210",h=t.points+" \u5206",u="\u56DE\u7403\u6210\u529F "+t.legalReturns+" / 12\u3000\xB7\u3000\u7A7F\u8D8A "+t.portals+" \u6B21");let d=(g,m)=>"<div><b>"+g+"</b><span>"+m+"</span></div>",p=!J.warp&&!J.practice?s.filter(g=>g.won):[],f=p.length?'<div class="trophies">'+p.map(g=>Fl(g.court)).join("")+"</div>":"";di("finish",ui(yl[ye]+"   /   "+jr(),l)+f+'<div class="result"><span>'+h+"</span><p>"+u+'</p></div><div class="stats">'+d(J.warp?t.streak:J.practice?t.targets+"/6":o("best"),J.warp?"\u6700\u9AD8\u8FDE\u51FB":J.practice?"\u76EE\u6807\u547D\u4E2D":"\u6700\u957F\u76F8\u6301")+d(c+"%",J.practice?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387")+d(o("fast"),"\u6700\u5FEB km/h")+"</div>"+(J.practice?Gg():"<p>\u5B8C\u7F8E\u51FB\u7403 "+a("perfect")+" \u6B21"+(i?"\u3000\xB7\u3000\u4E0B\u4E00\u7AD9 "+je[(ae+1)%3].name:"")+"</p>")+Oe(Pt==="motion"&&!ut.simple?ee("lobby","\u4F53\u611F\u9009\u573A","secondary","camera"):ee("home","\u6362\u7403\u573A","secondary","home"),ee(i?"continue":"replay",i?"\u524D\u5F80\u4E0B\u4E00\u7AD9":"\u518D\u6765\u4E00\u5C40","primary",i?"go":"retry"))+'<div class="links">'+(re.best?ee("watch","\u7CBE\u5F69\u56DE\u653E","link","play"):"")+(Pt==="motion"?ee("home","\u5173\u95ED\u4F53\u611F","link","close"):"")+ee("card","\u4FDD\u5B58\u65C5\u884C\u660E\u4FE1\u7247","link","download")+"</div>"+(Pt==="motion"&&!ut.simple?'<p class="ghost">\u79FB\u52A8\u60EF\u7528\u624B\u9009\u62E9\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4</p>':""),!1,!1)}function Vg(){re.play()&&(qr(),Nt="clip",$("hud").hidden=!0,$("replayHud").hidden=!1,St.clear(),aa(),qh(),qt("speedBtn","0.65\xD7"))}function qh(){if(St.cancelTransition(),St.clear(),ye!=="warp")return;let r=(ia+re.advance(0).portals)%3;St.index!==r&&St.setCourt(r)}function Yh(){St.index!==ae&&St.setCourt(ae),St.cancelTransition(),Nt="play",$("hud").hidden=!1,$("replayHud").hidden=!0,$("rotate").hidden=!0,St.clear(),sa()}function Up(){if(re.position>=re.duration){re.seek(0),qh(),re.paused=!1;return}re.paused=!re.paused}$("scrub").addEventListener("input",r=>{re.seek(+r.target.value/1e3),qh()});function Zh(){let r=J,t=r.practice,e=Pt==="motion",i=Pt==="touch";if(qt("boardLabel",t?"\u7EC3\u4E60\u573A \xB7 "+Math.min(10,r.index+1)+"/10":(ye==="tour"?"\u7B2C "+(wi.length+1)+" \u7AD9":"\u5FEB\u901F\u8D5B")+" \xB7 \u62A2 "+r.opt.to+" \u5206"),qt("name1",t?"\u754C\u5185":"\u6211\u65B9"),qt("name2",t?"\u76EE\u6807":"\u5BF9\u624B"),qt("score1",t?r.stats.legalReturns:r.scores[0]),qt("score2",t?r.stats.targets:r.scores[1]),$("serve1").hidden=t||r.server!==1,$("serve2").hidden=t||r.server!==-1,qt("statusTop",jr()),qt("statusBot",t?r.target==null?"\u81EA\u7531\u56DE\u7403":["\u7784\u51C6\u5DE6\u4FA7","\u7784\u51C6\u4E2D\u8DEF","\u7784\u51C6\u53F3\u4FA7"][r.target+1]:r.scores.every(l=>l===r.opt.to-1)?"\u51B3\u80DC\u5206":r.rally>0?"\u76F8\u6301 "+r.rally+" \u62CD":r.server===1?r.fault?"\u4E8C\u53D1":"\u6211\u65B9\u53D1\u7403":"\u5BF9\u624B\u53D1\u7403"),e){let l=performance.now()-ci>430;$("live").classList.toggle("flow",!!ut.simple),$("live").classList.toggle("warn",l),qt("live",l?"\u8BF7\u4FDD\u6301\u5165\u955C":ut.simple?performance.now()<Lp?"\u25CF \u52A8\u4F5C\u611F\u5E94 \xB7 \u5DF2\u8BC6\u522B":"\u25CF  \u52A8\u4F5C\u611F\u5E94":rn?"\u4FDD\u6301\u4E3E\u624B\u6682\u505C":"\u25CF  \u4F53\u611F\u5728\u7EBF")}if(r.warp){let l=r.stats;qt("boardLabel","\u4E00\u7403\u7A7F\u8D8A \xB7 "+Math.min(l.tries+(r.hitter===1&&r.phase==="flight"&&r.t<r.f.time||r.phase==="point"?0:1),12)+"/12"),qt("name1","\u5F97\u5206"),qt("name2","\u7A7F\u8D8A"),qt("score1",l.points),qt("score2",l.portals),$("serve1").hidden=$("serve2").hidden=!0,qt("statusBot",l.tries>=11?"\u6700\u540E\u51B2\u523A":l.combo%2?"\u518D\u56DE 1 \u7403\u7A7F\u8D8A":"\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A"),$("warpTag").hidden=!l.combo,l.combo&&li("warpTag","\xD7 "+l.combo+"<b>COMBO</b>")}r.clock>=Vr&&li("grade",""),["point","fault"].includes(r.phase)||li("callout","");let n="",s=!1,a=r.phase==="toss"&&r.server===1;if(ei>0&&!["point","fault"].includes(r.phase))li("callout","<strong>"+Math.ceil(ei)+"</strong><small>"+(e?ut.simple?"\u7EFF\u5708\u4EAE\u65F6\u6325\u62CD\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A":"\u7A7A\u624B\u6325\u62CD\u3000\xB7\u3000\u81EA\u52A8\u8DD1\u4F4D":i?"\u70B9\u51FB\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u51FB\u7403":"\u2190\u3000\u7A7A\u683C\u3000\u2192\u3000\u63A7\u5236\u7EBF\u8DEF")+"</small>");else if(r.phase==="point"||r.phase==="fault"){let l=Math.max(1,Math.ceil((r.practice?1.12:1.72)-r.t));n=(r.phase==="fault"?"\u91CD\u65B0\u53D1\u7403":"\u81EA\u52A8\u7EE7\u7EED")+" \xB7 "+l+" \u79D2"+(i?"\u3000\u8F7B\u89E6\u8DF3\u8FC7":"")}else if(r.ready)n=e?"\u51C6\u5907\u81EA\u52A8\u629B\u7403":i?"\u8F6E\u5230\u4F60\u53D1\u7403 \xB7 \u8F7B\u89E6\u5C4F\u5E55\u629B\u7403":"\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u629B\u7403",i&&r.t>1.2&&li("callout","<strong>\u8F6E\u5230\u4F60\u53D1\u7403</strong><small>\u8F7B\u89E6\u7403\u573A\u4EFB\u610F\u4F4D\u7F6E\u629B\u7403</small>");else if((r.incoming||a)&&!r.missed){var o,c;r.queued?n=a?"\u5DF2\u63A5\u6536 \xB7 \u53D1\u7403":r.p.sideHit===r.opt.hand?"\u6B63\u624B \xB7 \u8FCE\u7403":"\u53CD\u624B \xB7 \u8FCE\u7403":r.left<-r.grace?n="\u9519\u8FC7\u51FB\u7403\u70B9":r.timing?(s=!0,n=e?"\u6325\u62CD\uFF01":i?"\u51FB\u7403\uFF01":"\u51FB\u7403\uFF01\u3000\u2190\u3000\u7A7A\u683C\u3000\u2192"):a?n=r.t<.36?r.opt.hand===1?"\u5DE6\u624B\u629B\u7403":"\u53F3\u624B\u629B\u7403":r.opt.hand===1?"\u53F3\u624B\u51C6\u5907\u6263\u51FB":"\u5DE6\u624B\u51C6\u5907\u6263\u51FB":r.left<.89&&Tt.guide&&(n=(o=r.f)!==null&&o!==void 0&&o.volley?r.intercept.y>1.68?"\u9AD8\u7403 \xB7 \u51C6\u5907\u6263\u6740":"\u7F51\u524D \xB7 \u51C6\u5907\u622A\u51FB":(c=r.f)!==null&&c!==void 0&&c.drop?"\u77ED\u7403 \xB7 \u5411\u524D\u8FFD":r.p.sideHit===r.opt.hand?"\u6B63\u624B\u51C6\u5907":"\u53CD\u624B\u51C6\u5907")}if(e&&ut.simple&&r.missed&&(a||r.incoming)&&(n="\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u4E00\u7403\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A"),qt("instruction",n),$("instruction").classList.toggle("hot",s),$("meter").hidden=!(Tt.guide&&ei<=0&&(r.incoming||a)&&!r.missed&&!r.queued&&r.left<.93),!$("meter").hidden){let l=p=>100*lt((.93-p)/1.15,0,1)+"%",h=$("meter").firstElementChild;h.style.left=l(r.window),h.style.width=(r.window+r.grace)/1.15*100+"%";let u=100*(r.window-r.sweetSpot)/(r.window+r.grace),d=100*.058/(r.window+r.grace);h.style.background=`linear-gradient(90deg,#ade342 ${u-d}%,white ${u-d}% ${u+d}%,#ade342 ${u+d}%)`,$("meter").lastElementChild.style.left=l(r.left)}}function aa(){Fe=null;let r=innerHeight>innerWidth;$("rotate").hidden=!((Nt==="play"||Nt==="clip")&&!Gt&&r),Nt!=="home"&&St&&(St.resize(),Nt==="play"&&Gt&&J&&St.render(J,0,Tt))}function Np(r){requestAnimationFrame(Np);try{Hg(r)}catch(t){if(console.error(t),Nt==="clip"){Yh(),qe("\u56DE\u653E\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u8FD4\u56DE\u6210\u7EE9\u9875");return}if(Nt==="play"&&J&&St&&!Gt){if(J.phase==="end"){di("finish",ui(yl[ye],"\u6BD4\u8D5B\u7ED3\u675F")+"<p>"+J.scores.join(" : ")+"</p>"+Oe(ee("home","\u6362\u7403\u573A","secondary","home"),ee("replay","\u518D\u6765\u4E00\u5C40","primary","retry")),!1,!1);return}Tt.still?(hi(),qe("\u753B\u9762\u4E2D\u65AD\uFF0C\u7EE7\u7EED\u6BD4\u8D5B\u53EF\u6062\u590D")):(Tt.still=!0,St.clear(),qe("\u5DF2\u5173\u95ED\u7279\u6548\uFF0C\u6BD4\u8D5B\u7EE7\u7EED"))}}}function Hg(r){let t=lt((r-nr)/1e3,0,.1);if(nr=r,Pt==="motion"&&ut.active&&Gt!=="cal"){let e=r-ci;Nt==="home"&&qt("motionHint",e>700?"\u8BF7\u4FDD\u6301\u5165\u955C\uFF0C\u79BB\u5F00 30 \u79D2\u5C06\u5173\u95ED\u6444\u50CF\u5934":"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u505C\u7559\u4E00\u79D2\u9009\u62E9"),e>3e4&&(Nt==="home"||Nt==="clip"||Gt)&&(ut.stop(),Pt=na(),Ml(!1),Yr(),Nt==="play"&&J&&(J.opt.motion=!1,Gt==="finish"?sa():hi()),qe("\u957F\u65F6\u95F4\u672A\u5165\u955C\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"))}if(Nt==="clip"&&$("rotate").hidden){let e=re.advance(t),i=(ia+e.portals)%3;ye==="warp"&&i!==St.index&&St.transition(i,e,Tt),St.render(e,re.paused?0:t*re.speed,Ie(Qt({},Tt),{guide:!1})),$("scrub").value=Math.round(1e3*re.position/re.duration),qt("clipBtn",re.paused?re.position>=re.duration?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C")}if(Nt==="play"&&St&&J&&!Gt&&$("rotate").hidden){if(Pt==="motion"&&!rr&&r-ci>(ut.simple?3e3:1450)&&J.phase!=="point"){Bg();return}if(Pt==="motion"&&ut.simple&&ut.blocked){qt("live","\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173");return}if(Qs=Pt==="motion"&&r-ci>480&&["toss","flight"].includes(J.phase),Qs){qt("live",ut.simple?"\u7B49\u5F85\u6444\u50CF\u5934\u753B\u9762":"\u8BF7\u4FDD\u6301\u5165\u955C");return}if(ei>0)ei-=t;else{if(Pt==="motion"&&J.ready&&J.t>.84&&J.toss(),Pt==="motion"&&ut.simple&&ut.flow){let e=ut.flow.takeFallback(performance.now());e&&Vh(e,ut.flow)}J.opt.lag=Pt==="motion"?ut.latency:0,J.update(t),(J.phase==="flight"||J.phase==="toss")&&re.sample(J)}J.phase!=="end"&&(Zh(),St.render(J,t,Tt),t>.044?($s++,ml=0):($s=Math.max(0,$s-1),ml++),!St.lite&&$s>19&&St.quality>.61&&(St.resize(St.quality-.2),$s=0),!St.lite&&ml>360&&St.quality<.99&&(St.resize(Math.min(1,St.quality+.2)),ml=0))}}requestAnimationFrame(Np);function Jh(r){var t,e,i;switch(r){case"viewCamera":ut.simple&&($("tracker").hidden=!$("tracker").hidden,$("tracker").hidden&&$("tracker").getContext("2d").clearRect(0,0,260,170));break;case"start":Pt==="motion"&&ut.active?Wr():_l();break;case"hands":Pt==="motion"?zi():gl(!0);break;case"lobby":zi(!0);break;case"home":zi();break;case"prev":an(ae-1);break;case"next":an(ae+1);break;case"sound":Tt.sound=!Tt.sound,ea(),on.unlock(),qe(Tt.sound?"\u97F3\u6548\u5DF2\u5F00\u542F":"\u97F3\u6548\u5DF2\u5173\u95ED");break;case"full":(t=document.fullscreenElement?document.exitFullscreen():(e=(i=document.documentElement).requestFullscreen)===null||e===void 0?void 0:e.call(i))===null||t===void 0||t.catch(()=>qe("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break;case"settings":Ip();break;case"help":Ng();break;case"back":Xh();break;case"passport":Fg();break;case"goTour":Wh("tour"),Jh("start");break;case"switchHand":Tt.hand*=-1,ea(),ke=0,Ye=0,vl=[],ut.reader.reset(),qt("calhint","\u624B\u8155\u3001\u80A9\u8180\u548C\u624B\u8098\u8BF7\u4FDD\u6301\u5728\u753B\u9762\u4E2D\u3002"),$("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Tt.hand===1?"\u53F3\u624B":"\u5DE6\u624B");break;case"motion":gl(Gt==="cameraError"&&Gi);break;case"basicCamera":Gh(!0);break;case"playVideo":ut.playVideo();break;case"simple":Gh();break;case"preview":{let n=$("mirror");if(!n||!ut.stream){qe("\u8BF7\u5148\u5141\u8BB8\u6444\u50CF\u5934\u8BBF\u95EE");break}n.hidden=!n.hidden,n.srcObject=n.hidden?null:ut.stream,document.querySelector(".previewBtn").textContent=n.hidden?"\u663E\u793A\u53D6\u666F":"\u9690\u85CF\u53D6\u666F";break}case"direct":Rp();break;case"change":Pt==="motion"?Rp():gl();break;case"pause":hi();break;case"resume":Xr();break;case"continue":an(ae+1),Wr(!0);break;case"replay":an(ia),Wr();break;case"watch":Vg();break;case"exitClip":Yh();break;case"toggleClip":Up();break;case"speed":re.speed=re.speed===.65?1:re.speed===1?.35:.65,qt("speedBtn",re.speed+"\xD7");break;case"card":Tp(wi,ye).catch(()=>qe("\u672A\u80FD\u751F\u6210\u660E\u4FE1\u7247\uFF0C\u8BF7\u91CD\u8BD5"));break}}document.addEventListener("click",r=>{let t=r.target.closest("button");if(!t||t.disabled)return;on.unlock(),on.play("click");let e=t.dataset;if(e.court!=null&&an(+e.court),e.mode&&Wh(e.mode),e.act&&Jh(e.act),e.opt){let i=e.opt;Tt[i]=e.value!=null?i==="hand"?+e.value?1:-1:!!+e.value:!Tt[i],J&&(J.opt.slow=Tt.slow),ea(),Gt==="input"?_l():Ip()}});function Fp(r,t=1,e=!1,i=!1){if(!(!J||Nt!=="play"||Gt||!$("rotate").hidden)){if(ei>0){ei=0;return}if(["point","fault"].includes(J.phase)){J.t>.43&&J.advance();return}J.swing(r,t,{lift:e,cross:i})}}window.addEventListener("keydown",r=>{if(r.repeat||r.altKey||r.ctrlKey||r.metaKey)return;let t=r.code;if(Nt==="clip"){t==="Escape"&&Yh(),t==="Space"&&(r.preventDefault(),Up());return}if(t==="Escape"){Gt?Xh():Nt==="play"?hi():Pt==="motion"&&zi();return}if(Gt)return;if(Nt==="home"){(t==="ArrowLeft"||t==="ArrowRight")&&(r.preventDefault(),an(ae+(t==="ArrowLeft"?-1:1))),t==="Enter"&&document.activeElement===document.body&&Jh("start");return}let e={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:0,ArrowUp:0,KeyS:0}[t];e!=null&&(r.preventDefault(),Fp(e,r.shiftKey?.26:1,t==="ArrowUp")),t==="KeyP"&&hi()});$("stage").addEventListener("pointerdown",r=>{var t;Gt||r.isPrimary===!1||r.target.closest("[data-act]")||(Fe={path:[{x:r.clientX,y:-r.clientY}],started:performance.now(),x:r.clientX,y:r.clientY,dir:(t=r.target.closest("button"))===null||t===void 0?void 0:t.dataset.dir})});function Kh(r){Fe&&r.isPrimary!==!1&&Fe.path.push({x:r.clientX,y:-r.clientY})}$("stage").addEventListener("pointermove",Kh);$("stage").addEventListener("pointerup",r=>{if(Kh(r),!Fe||r.isPrimary===!1)return;if(Gt||Nt!=="play"||!$("rotate").hidden){Fe=null;return}let t=r.clientX,e=t-Fe.x,{lift:i,cross:n,dir:s}=Uh(Fe.path,Math.max(32,innerHeight*.055)),a=i||n?s:Math.abs(e)>30?Math.sign(e):Fe.dir!=null?Number(Fe.dir):t<innerWidth*.38?-1:t>innerWidth*.62?1:0,o=Math.hypot(e,r.clientY-Fe.y)/innerHeight,c=Math.max(65,performance.now()-Fe.started),l=o<.045?1:.12+.45*lt(o/.34,0,1)+.43*lt(o*600/c,0,1);Fe=null,Fp(a,l,i,n)});$("stage").addEventListener("pointercancel",()=>Fe=null);if(!window.PointerEvent){let r=t=>({isPrimary:!0,clientX:t.clientX,clientY:t.clientY});$("stage").addEventListener("touchstart",t=>{t.changedTouches[0]&&t.target.dispatchEvent(Object.assign(new Event("pointerdown",{bubbles:!0}),r(t.changedTouches[0])))},{passive:!0}),$("stage").addEventListener("touchmove",t=>{t.changedTouches[0]&&Kh(t.changedTouches[0])},{passive:!0}),$("stage").addEventListener("touchend",t=>{t.changedTouches[0]&&t.target.dispatchEvent(Object.assign(new Event("pointerup",{bubbles:!0}),r(t.changedTouches[0])))},{passive:!0}),$("stage").addEventListener("touchcancel",()=>Fe=null)}document.addEventListener("visibilitychange",()=>{if(ut.suspend(document.hidden),!!document.hidden){if(Yr(),Gt==="cal"){if(ut.opening)return;Xh();return}Nt==="play"&&!Gt&&hi(),Nt==="clip"&&(re.paused=!0),Nt==="home"&&Pt==="motion"&&zi()}});window.addEventListener("pagehide",()=>{Fe=null,Nt==="play"&&!Gt&&hi(),ut.stop()});window.addEventListener("pageshow",r=>{r.persisted&&(nr=performance.now(),Gt==="cal"&&!ut.active?jh("\u5DF2\u79BB\u5F00\u6444\u50CF\u5934\u9875\u9762\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"):Pt==="motion"&&!ut.active&&(Nt==="home"?zi():J&&J.phase==="end"?(Pt=na(),Gt==="finish"&&sa()):(!Gt||Gt==="lost")&&hi()),aa())});window.addEventListener("resize",aa);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
