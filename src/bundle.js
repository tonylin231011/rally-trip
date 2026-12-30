(()=>{var Up=Object.defineProperty,Np=Object.defineProperties;var Op=Object.getOwnPropertyDescriptors;var nu=Object.getOwnPropertySymbols;var Fp=Object.prototype.hasOwnProperty,Bp=Object.prototype.propertyIsEnumerable;var ru=(r,e,t)=>e in r?Up(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,ut=(r,e)=>{for(var t in e||(e={}))Fp.call(e,t)&&ru(r,t,e[t]);if(nu)for(var t of nu(e))Bp.call(e,t)&&ru(r,t,e[t]);return r},Ai=(r,e)=>Np(r,Op(e));var ye=(r,e,t)=>Math.max(e,Math.min(r,t)),Al=(r,e,t)=>r+ye(e-r,-t,t),Xi={x:2.94,z:-9.15,rx:1.16,rz:2.12};function zp(r,e,t){return((r-Xi.x*t)/Xi.rx)**2+((e-Xi.z)/Xi.rz)**2<=1}function su(r,e,t=0){return Math.abs(r)>4.115+.03||Math.abs(e)>(t?6.4:11.885)+.03?!1:!t||Math.sign(t)*r<=.03}function ou(r){return .914+.156*(r/6.4)**2}function kp(r,e,t,i,n=!1){let a=(e-r.x)/i,o=(t-r.z)/i,c=(.065-r.y)/i+.5*11.6*i,l=-r.z/o,h=r.x+a*l,u=r.y+c*l-.5*11.6*l*l-.065-ou(h),d=ye((11.6*i-c)*.73,4.48,5.5),p=ye((11.885-.32-Math.abs(t))/(Math.abs(o)*.76),.17,.49);return{from:r,x:e,z:t,time:i,serve:n,vx:a,vy:c,vz:o,g:11.6,tn:l,clearance:u,bounceV:d,contact:i+p,second:i+2*d/11.6}}function In(r,e){if(e<r.time)return{x:r.from.x+r.vx*e,z:r.from.z+r.vz*e,y:r.from.y+r.vy*e-r.g*e*e/2};let t=e-r.time;return{x:r.x+r.vx*t*.76,z:r.z+r.vz*t*.76,y:Math.max(.065,.065+r.bounceV*t-r.g*t*t/2)}}function Jr(r=1){return()=>(r=1664525*r+1013904223>>>0,r/4294967296)}function au(r){return{side:r,x:0,z:r*12,dx:0,dz:0,step:0,sideHit:r,hitAge:10,wind:0,hitHeight:1,serve:!1}}var la=class{constructor(e={},t=()=>{},i=Math.random){this.opt=ut({practice:!1,hard:!1,slow:!1,hand:1,motion:!1},e),this.emit=t,this.rand=i,this.p=au(1),this.cpu=au(-1),this.scores=[0,0],this.stats={best:0,tries:0,hits:0,perfect:0,targets:0,fast:0},this.stats=Ai(ut({},this.stats),{combo:0,streak:0,portals:0,points:0,legalReturns:0}),this.clock=0,this.index=0,this.fault=0,this.failures=0,this.rally=0,this.drills=[],this.restart()}get side(){return this.index%2?-1:1}get practice(){return this.opt.practice}get warp(){return this.opt.warp}get server(){return this.practice||this.warp?-1:this.side}get boxSide(){return(Math.floor(this.index/2)%2?-1:1)*this.server}get ready(){return this.phase==="setup"&&this.server===1}get incoming(){return this.phase==="flight"&&this.hitter===-1}get left(){return this.phase==="toss"?.99-this.t:this.incoming?this.f.contact-this.t:99}get window(){return this.opt.motion?.275:this.opt.hard?.16:.215}get grace(){return this.opt.motion?.115:.09}get duel(){return!this.practice&&!this.warp}get target(){return this.practice&&this.index>=4?[-1,1,0,1,-1,0][this.index-4]:null}get timing(){return this.left<=this.window&&this.left>=-this.grace}enter(e){this.phase=e,this.t=0}restart(){this.checkpoint=ut({},this.stats),this.attempt=null,this.enter("setup"),this.ball=null,this.f=null,this.queued=null,this.missed=!1,this.rally=0,this.lock=0,this.pressure=0;for(let e of[this.p,this.cpu]){let t=e.side===this.server;e.x=this.practice||this.warp?0:t?this.boxSide*1.1:-this.boxSide*1.25,e.net=!1,e.overhead=e.lob=e.volley=!1,e.shot="",e.z=e.side*12.15,e.dx=e.dz=e.wind=e.drive=0,e.hitAge=10,e.swingRate=1,e.serve=!1,e.sideHit=e.side===1?this.opt.hand:-1}this.emit("setup")}replay(){if(this.phase!=="end"){if(this.phase==="point"||this.phase==="fault"){this.advance();return}this.checkpoint&&(this.stats=ut({},this.checkpoint)),this.restart()}}toss(){this.enter("toss");let e=this.server===1?this.p:this.cpu;this.tossX=e.x+e.sideHit*.66,this.ball={x:this.tossX,z:e.z-e.side*.42,y:1.04},e.serve=!0,this.emit("toss")}swing(e=0,t=.75,i={}){if(e=ye(e,-1,1),t=ye(t,0,1),this.ready)return this.toss(),"toss";if(this.queued||this.missed||this.lock>0||!(this.incoming||this.phase==="toss"&&this.server===1))return;let n=this.left;if(n>this.window+.19)return this.lock=.24,this.p.hitAge=0,this.p.serve=!1,this.emit("early"),"early";if(n<-this.grace)return;let s=i.side||this.p.sideHit,a=this.incoming?ye((n-.08)*.5,0,.095):0;return this.queued={dir:e,power:t,at:n,side:s,gesture:i,lead:a},this.incoming&&(this.p.sideHit=s),this.p.wind=1,n<=0?this.humanHit():this.emit("armed"),"armed"}humanHit(){let{power:e,at:t,side:i,gesture:n}=this.queued,{lift:s,cross:a}=n,o=Number.isFinite(n.power)?ye(n.power,0,1):e,c=n.dir==null?this.queued.dir:ye(n.dir,-1,1);this.queued=null;let l=this.phase==="toss",h=!l&&this.f.volley;if(!l&&this.duel&&(Math.abs(this.ball.x-this.p.x)>2.03||Math.abs(this.ball.z-this.p.z)>2.32)){this.missed=!0,this.stats.tries++,this.p.hitAge=0,this.p.swingSide=i,this.emit("reach");return}let u=!l&&!!s,d=!l&&!u&&!!a,p=h&&!u&&!d&&this.ball.y>1.68,f=t-.065,g=ye(1-Math.abs(f)/(f>0?this.window+.05:this.grace+.07),0,1),m=Math.abs(f)<.058,v=(.12+.88*o)*(.67+.33*g);this.stats.tries++,this.stats.hits++,m&&this.stats.perfect++;let _,x,y,T=(this.rand()-.5)*(.12+(1-g)*.42),E=i===this.opt.hand?"\u6B63\u624B":"\u53CD\u624B",P=this.duel&&!l&&!p&&!u&&!d&&o<.3,U=l?"\u53D1\u7403":p?"\u9AD8\u538B\u6263\u6740":E+(u?"\u6311\u9AD8":d?"\u659C\u7EBF":P?"\u653E\u77ED":h?"\u622A\u51FB":o>.76?"\u5F3A\u653B":"");if(l)_=-this.boxSide*2+c*1.15+T,x=-(4.65+v*1.28),y=1.14-.36*v,g<.13&&(x=-6.85);else{let z=-i*ye(f*5,-1,1);_=c*(2.55+.95*g)+T+z*(this.duel?1.46:.68),x=-(6.35+v*4.13+f*3.3),u?(_=c*2.65+T,x=-9-1.85*v,y=1.89+.36*o):d?(_=(Math.abs(this.ball.x)>.65?-Math.sign(this.ball.x):c||-i)*(3.05+.47*g)+T,x=-7.25-2.25*v,y=Math.hypot(_-this.ball.x,x-this.ball.z)/(13+11*v)):P?(x=-3.2-2*o,y=1.26):(h&&(x=-(4.7+v*3.15)),p&&(x=-5.6,_=c*3.25+T),y=Math.hypot(_-this.ball.x,x-this.ball.z)/(p?19+v*14:h?10+v*15:9.6+v*18.6)),g<.09&&f>0&&(c?_=Math.sign(c)*4.54:x=-12.38)}let I=m?"perfect":f>.095?"soon":f<-.075?"late":"good";this.practice&&(this.attempt={dir:c,result:I}),this.perfect=m,this.p.overhead=!!p,this.p.net=this.duel&&!l&&!u&&!P&&(h||this.p.z<8.6||v>.72&&Math.abs(_)>2.25),this.p.shot=U,this.strike(1,_,x,y,l,v,{drop:P,lob:u,smash:p,volley:h,clean:g>.18}),this.emit("grade",{result:I,dir:d?Math.sign(_):c,stroke:U,power:o,offset:Math.round(f*1e3)})}botHit(e=!1){let t=this.rand,i=this.opt.hard,n,s,a,o={};if(this.warp){let c=this.stats.tries;n=[-1.4,1.88,-2.57,1.7,2.15,-2.69,1.94,-2.44,-.5,2.44,-2.74,2.82][c],s=8.42+Math.sin(c*2.1)*.87,a=1.36-Math.min(.31,.031*this.stats.combo)}else if(this.practice)n=(this.index%2?1:-1)*(this.index<4?1.72:2.44),s=8.45,a=this.failures>=2?1.72:1.39,this.checkpoint=ut({},this.stats),e=!1;else if(e)n=-this.boxSide*(1.2+t()*1.48),s=5.35+t()*.48,a=i?.88:1.02;else{let c=ye(Math.abs(this.cpu.x)/5+Math.abs(this.cpu.dx)*.06,0,1),l=i&&Math.abs(this.p.x)>.85?-Math.sign(this.p.x):t()>.5?1:-1;n=l*(.46+t()*2.4+(i?.48:0)),s=9.6-2.15*c+.36*t(),a=(i?1.03:1.23)+.16*c+.06*t();let h=this.f.volley,u=h&&this.ball.y>1.68,d=this.p.net&&!u&&t()<.32,p=!d&&!h&&!this.p.net&&this.rally>=3&&t()<.26;if(d){let f=c>.44||t()<.35;s=f?7.8:10.35,a=f?1.42:2.06}else p?(s=3.6+t(),a=1.28):h?(s=4.4+t()*2.3,n=l*(2.75+t()*.81),a=u?.46:.69):this.p.net&&(n=l*(3.23+t()*.7),a=1.04);this.cpu.net=!d&&(h||this.cpu.z>-8.8||p||this.rally>=3&&c<.62&&t()<.53),this.cpu.shot=u?"\u9AD8\u538B\u6263\u6740":d?"\u6311\u9AD8\u7403":p?"\u653E\u77ED":h?"\u622A\u51FB":"\u5E95\u7EBF\u8FDB\u653B",o={volley:h,smash:u,lob:d,drop:p,clean:!0}}this.strike(-1,n,s,a,e,.6,o)}strike(e,t,i,n,s,a,o={}){let c=e===1?this.p:this.cpu,l=e===1?this.cpu:this.p;this.hitter=e,c.lob=!!o.lob,c.volley=!!o.volley,c.overhead=!!o.smash,l.overhead=l.lob=l.volley=!1,c.hitAge=0,c.swingRate=.74+.56*a,c.serve=s,c.hitHeight=this.ball.y,c.swingSide=c.sideHit;let h=this.ball.z/(this.ball.z-i);if(o.clean&&!s&&h>0&&h<1){let f=ou(this.ball.x+(t-this.ball.x)*h)+.065+(o.drop?.14:.085);n=Math.max(n,Math.sqrt(Math.max(0,f-this.ball.y*(1-h)-.065*h)/(5.8*h*(1-h))))}this.f=kp(ut({},this.ball),t,i,n,s);let u=this.f;if(u.drop=!!o.drop,u.lob=!!o.lob,o.drop&&(u.bounceV=3.1,u.second=n+6.2/u.g,u.contact=n+.29),this.duel&&!s&&l.net){let f=ye(Math.abs(l.z)-1.25,2.65,6.8),g=(l.side*f-u.from.z)/u.vz;if(o.lob&&In(u,g).y>2.62){let m=(l.side*(f+1.9)-u.from.z)/u.vz;m<n-.12&&In(u,m).y<=2.62&&(g=m)}g>u.tn&&g<n-.05&&In(u,g).y<2.62?(u.contact=g,u.volley=l.volley=!0,l.overhead=In(u,g).y>1.68):o.lob&&(l.net=!1)}this.enter("flight"),this.missed=!1,this.queued=null,this.lock=0;let d=this.f;this.intercept=In(d,d.contact);let p=this.intercept.x;l.sideHit=Math.abs(p-l.x)<.48?e===1?-1:this.opt.hand:Math.sign(p-l.x),this.runTo={x:ye(p-l.sideHit*1.12,-4.6,4.6),z:this.intercept.z+l.side*.43},this.reaction=e===1?(this.opt.hard?.15:.29)+.12*this.rand():.1,this.rally++,this.stats.best=Math.max(this.stats.best,this.rally),this.speed=Math.round(3.6*Math.hypot(d.vx,d.vz)),e===1&&(this.stats.fast=Math.max(this.stats.fast,this.speed)),this.emit("hit",{side:e,q:a,serve:s,speed:this.speed,position:ut({},this.ball)})}faulted(e,t=!1){if(!t&&this.fault){this.finish(-this.server,"\u53CC\u8BEF");return}t||this.fault++,this.enter("fault"),this.emit("fault",{reason:e,letBall:t})}scoreWarp(){let e=this.stats;e.legalReturns++,e.combo++,e.streak=Math.max(e.streak,e.combo);let t=100+Math.min(5,e.combo-1)*20+(this.perfect?80:0);e.points+=t;let i=e.combo%2===0&&e.tries<12;i&&e.portals++,this.emit("warp",{award:t,swap:i,combo:e.combo}),this.checkpoint=ut({},e)}finish(e,t){if(this.warp&&e!==1&&(this.stats.combo=0),this.practice){var i,n,s;let a=e===1,o=a&&(this.target==null||zp(this.f.x,this.f.z,this.target));a&&this.stats.legalReturns++,this.target!=null&&o&&this.stats.targets++,this.drills.push({target:this.target,dir:(i=(n=this.attempt)===null||n===void 0?void 0:n.dir)!==null&&i!==void 0?i:null,timing:((s=this.attempt)===null||s===void 0?void 0:s.result)||"miss",landed:a,success:o,outcome:o?"ok":a?"wide":this.attempt?"out":"miss"}),this.failures=a?0:this.failures+1,a&&(t=this.target==null?"\u56DE\u7403\u6210\u529F":o?"\u547D\u4E2D\u76EE\u6807":"\u504F\u79BB\u76EE\u6807"),e=o?1:-1}this.scores[e===1?0:1]++,this.winner=e,this.reason=t,this.enter("point"),this.emit("point",{winner:e,reason:t})}advance(){if(this.phase==="point"){if(this.index++,this.fault=0,this.warp?this.stats.tries>=12:this.practice?this.index>=10:Math.max(...this.scores)>=(this.opt.to||5)){this.enter("end"),this.emit("end");return}}else if(this.phase!=="fault")return;this.restart()}move(e,t){e.hitAge+=t*(e.swingRate||1);let i=this.phase==="flight"&&e.side!==this.hitter,n=i&&this.t>this.reaction,s=e.x,a=e.z;n?(s=this.runTo.x,a=this.runTo.z):!i&&this.phase==="flight"&&this.t>.16&&(s=e.net?this.f.x*.36:0,a=e.side*(e.net?3.45:12.06));let o=e.side===1||this.warp?7.3:this.opt.hard?3.94:3.47,c=e.net&&!i?e.side===1?6.9:5.45:i?o:e.side===1?o*.6:this.opt.hard?1.19:.88;e.dx=Al(e.dx,ye((s-e.x)*9,-c,c),t*32),e.dz=Al(e.dz,ye((a-e.z)*8,-c,c),t*28),e.x+=e.dx*t,e.z+=e.dz*t,e.step+=t*Math.hypot(e.dx,e.dz)*4.9;let l=i?ye((this.t-this.f.contact+.61)*2.5,0,1):this.phase==="toss"&&e.side===this.server?ye(this.t*1.55,0,1):0;e.wind=Al(e.wind,this.missed?0:l,t*6);let h=i||this.phase==="toss"&&e.side===this.server,u=i?this.f.contact-this.t:.99-this.t;i&&e.side===1&&this.queued&&(e.lob=!!this.queued.gesture.lift,e.overhead=!!this.f.volley&&!e.lob&&!this.queued.gesture.cross&&In(this.f,this.f.contact).y>1.68);let d=e.side===1&&this.queued?this.queued.gesture.power:void 0,p=(i?.205:.245)/(Number.isFinite(d)?.8+.38*d:1),f=e.side===-1||this.queued,g=e.side===1&&this.queued?this.queued.lead:0;e.drive=h&&!this.missed?ye(1-(u-g)/p,0,f?1:.55):0}step(e){var t;if(this.phase==="end")return;this.opt.slow&&this.phase==="flight"&&(e*=.79),this.opt.motion&&this.left<.35&&this.left>-this.grace&&!this.missed&&!this.queued&&(e*=1-ye(((this.opt.lag||0)-65)/260,0,.48)),this.incoming&&!this.missed&&this.left<.14&&this.left>-this.grace&&(e*=this.opt.hard?.94:.84);let i=this.t;if(this.clock+=e,this.t+=e,this.lock-=e,this.move(this.p,e),this.move(this.cpu,e),this.phase==="point"||this.phase==="fault"){this.t>(this.practice?1.12:1.72)&&this.advance();return}if(this.phase==="setup"){(this.practice||this.warp)&&this.t>.94?(this.ball={x:-1.12,z:-11.7,y:1.08},this.botHit()):this.server===-1&&!this.practice&&!this.warp&&this.t>.83&&this.toss();return}if(this.phase==="toss"){let s=this.t>.99&&!this.missed?.99+.25*(this.t-.99):this.t;this.ball.y=Math.max(.065,1.04+5.82*s-4.65*s*s),this.t>=.99&&(this.server===-1?this.botHit(!0):this.queued?this.humanHit():this.t>.99+this.grace&&!this.missed?(this.missed=!0,this.p.wind=0):this.t>1.43&&(this.stats.tries++,this.faulted("\u9519\u8FC7\u629B\u7403")));return}let n=this.f;if(this.ball=In(n,this.t),i<n.tn&&this.t>=n.tn&&n.clearance<0){n.serve&&n.clearance>-.11&&su(n.x,n.z,n.from.x)?this.faulted("\u64E6\u7F51\u91CD\u53D1",!0):n.serve?this.faulted("\u53D1\u7403\u4E0B\u7F51"):this.finish(-this.hitter,"\u4E0B\u7F51");return}if(i<n.time&&this.t>=n.time){let s=su(n.x,n.z,n.serve?this.boxSide:0);if(this.emit("bounce",{x:n.x,z:n.z,good:s}),!s){n.serve?this.faulted("\u53D1\u7403\u51FA\u754C"):this.finish(-this.hitter,"\u51FA\u754C");return}if(this.warp&&this.hitter===1&&(this.scoreWarp(),this.stats.tries>=12)){this.finish(1,"\u7A7F\u8D8A\u5B8C\u6210");return}if(this.practice&&this.hitter===1){this.finish(1,"");return}}if(!this.missed&&this.t>=n.contact-(((t=this.queued)===null||t===void 0?void 0:t.lead)||0))if(this.hitter===1){let s=Math.abs(this.runTo.x-this.cpu.x);if(this.warp||s<(this.opt.hard?.82:.68)&&Math.abs(this.runTo.z-this.cpu.z)<1.52){this.botHit();return}this.missed=!0}else if(this.queued){this.humanHit();return}else this.t>n.contact+this.grace&&(this.missed=!0,this.stats.tries++);if(this.t>=n.second){let s=this.hitter===1?this.p:this.cpu,a=n.drop?"\u77ED\u7403\u5F97\u5206":n.lob?"\u6311\u9AD8\u8FC7\u9876":s.shot.includes("\u6263\u6740")?"\u6263\u6740\u5F97\u5206":s.shot.includes("\u622A\u51FB")?"\u622A\u51FB\u5F97\u5206":n.volley?"\u7A7F\u8D8A\u5F97\u5206":n.serve?"ACE":this.hitter===1?"\u5236\u80DC\u5206":"\u672A\u63A5\u5230\u7403";this.finish(this.hitter,a)}}update(e){for(;e>1e-8;){let t=Math.min(e,.008333333333333333);this.step(t),e-=t}}};function lu(r,e=!1){let t=i=>r.filter(n=>n.outcome===i).length;return t("miss")>=3?"\u5148\u7EC3\u8282\u594F\uFF0C\u7403\u843D\u5730\u65F6\u5C31\u5F00\u59CB\u5F15\u62CD\uFF0C\u7EFF\u5708\u4EAE\u8D77\u518D\u6325\u3002":t("out")>=2?"\u6709\u51E0\u62CD\u51FA\u4E86\u754C\uFF0C\u8BD5\u7740\u7B49\u5706\u5708\u518D\u6536\u7D27\u4E00\u70B9\u3002":r.some(i=>i.target===0&&i.outcome==="wide")?e?"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u624B\u8155\u5411\u524D\u4E0A\u65B9\u8F7B\u63D0\uFF0C\u5C11\u5F80\u4E24\u4FA7\u5E26\u3002":"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u753B\u9762\u4E2D\u592E\u3002":t("wide")?e?"\u8BD5\u7740\u6CBF\u76EE\u6807\u65B9\u5411\u6325\u8FC7\u8EAB\u524D\uFF0C\u5411\u5DE6\u6325\u6253\u5DE6\u8DEF\uFF0C\u5411\u53F3\u6325\u6253\u53F3\u8DEF\u3002":"\u5148\u770B\u8FDC\u573A\u76EE\u6807\uFF0C\u7B49\u7EFF\u5708\u4EAE\u8D77\u518D\u9009\u5BF9\u5E94\u65B9\u5411\u3002":t("miss")||t("out")?"\u6700\u540E\u516D\u7403\u76EF\u4F4F\u76EE\u6807\u5708\uFF0C\u6325\u5B8C\u7A0D\u505C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD\u3002":"\u5341\u7403\u5168\u90E8\u56DE\u5230\u754C\u5185\uFF0C\u516D\u4E2A\u76EE\u6807\u5168\u4E2D\uFF01\u53EF\u4EE5\u8BD5\u8BD5\u4E00\u7403\u7A7F\u8D8A\u4E86\u3002"}var Gp=["#b2ecff","#79fcf6","#ffe197"],Vp=["#0b3970","#343075","#8b3521"],Rl=["ALPINE GLOW","NEON BAY","GOLDEN COURT"],Hp=[["M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z","M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12","M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23"],["M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z","M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1","M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35"],["M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28","M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25","M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28"]],Cl=[];function Pl(r){if(Cl[r])return Cl[r];let e=document.createElement("canvas");e.width=e.height=360;let t=e.getContext("2d"),i=Vp[r],n=Gp[r];t.scale(2,2),t.translate(90,90);let s=(o,c,l,h=1)=>{t.beginPath(),t.arc(0,0,o,0,2*Math.PI),c&&(t.fillStyle=c,t.fill()),l&&(t.strokeStyle=l,t.lineWidth=h,t.stroke())};s(87,n,i,2),s(81,null,i,4),s(57,null,i,2.5),t.strokeStyle=i,t.fillStyle=i,t.lineJoin="round",t.lineCap="round",t.save(),t.beginPath(),t.arc(0,0,53,0,2*Math.PI),t.clip();try{Hp[r].forEach((o,c)=>{t.lineWidth=c===0?4.7:3.7,t.stroke(new Path2D(o))})}catch(o){t.font="bold 40px sans-serif",t.textAlign="center",t.fillText("0"+(r+1),0,14)}t.restore(),t.font='900 15px "Bahnschrift", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle";function a(o,c){for(let h=0;h<o.length;h++)t.save(),t.rotate(c*(h-(o.length-1)*.5)*.182),t.fillText(o[h],0,-c*68),t.restore()}a(Rl[r],1),a("RALLY  /  0"+(r+1),-1);for(let o of[-1,1]){t.save(),t.translate(o*68,0),t.beginPath(),t.moveTo(0,-8);for(let[c,l]of[[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])t.lineTo(c,l);t.closePath(),t.fill(),t.restore()}return Cl[r]=e,e}function Il(r){try{return'<img class="badge" alt="'+Rl[r]+' \u7EAA\u5FF5\u7AE0" src="'+Pl(r).toDataURL("image/png")+'">'}catch(e){return'<span class="badge">'+Rl[r]+" \u2713</span>"}}var Ou=0,gc=1,Fu=2;var vc=1,So=2,Oi=3,Rr=0,Qt=1,At=2,Tn=0,Os=1,_c=2,xc=3,yc=4,Bu=5,Pr=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,Xu=202,ju=203,qu=204,Yu=205,Zu=206,Ju=207,Ku=208,$u=209,Qu=210,ed=211,td=212,id=213,nd=214,To=0,wo=1,Eo=2,Fs=3,Ao=4,Co=5,Ro=6,Po=7,rd=0,sd=1,ad=2,nn=0,od=1,ld=2,cd=3,hd=4,ud=5,dd=6,pd=7;var Mc=300,Ir=301,Hn=302,Io=303,Lo=304,Bs=306,_r=1e3,xr=1001,yr=1002,Li=1003,fd=1004;var zs=1005;var Di=1006,Do=1007;var Wn=1008;var Fi=1009,bc=1010,Sc=1011,Lr=1012,Uo=1013,Xn=1014,bi=1015,Dr=1016,No=1017,Oo=1018,Ur=1020,Tc=35902,wc=35899,md=1021,gd=1022,Si=1023,ks=1026,Gs=1027,Fo=1028,Bo=1029,vd=1030,Ec=1031;var Ac=1033,zo=33776,ko=33777,Go=33778,Vo=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Oc=37809,Fc=37810,Bc=37811,zc=37812,kc=37813,Gc=37814,Vc=37815,Hc=37816,Wc=37817,Xc=37818,jc=37819,qc=37820,Yc=37821,Zc=36492,Jc=36494,Kc=36495,$c=36283,Qc=36284,eh=36285,th=36286;var os=2300,Oa=2301,Ua=2302,ac=2400,oc=2401,lc=2402;var _d=3201;var xd=0,yd=1,jn="",Ft="srgb",Fn="srgb-linear",ls="linear",it="srgb";var On=7680;var Md=512,bd=513,Sd=514,ih=515,Td=516,wd=517,Ed=518,Ad=519,cc=35044;var nh="300 es",en=2e3,cs=2001;var tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Na=Math.PI/180,Fa=180/Math.PI;function Nr(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&r]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function He(r,e,t){return Math.max(e,Math.min(t,r))}function Wp(r,e){return(r%e+e)%e}function Ll(r,e,t){return(1-t)*r+t*e}function Kr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==f){let m=1-o,v=c*d+l*p+h*f+u*g,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let T=Math.sqrt(x),E=Math.atan2(T,v*_);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let y=o*_;if(c=c*m+d*y,l=l*m+p*y,h=h*m+f*y,u=u*m+g*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+c*p-l*d,e[t+1]=c*f+h*d+l*u-o*p,e[t+2]=l*f+h*p+o*d-c*u,e[t+3]=h*f-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),p=c(n/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new C,cu=new xi,Be=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],v=n[6],_=n[1],x=n[4],y=n[7],T=n[2],E=n[5],P=n[8];return s[0]=a*g+o*_+c*T,s[3]=a*m+o*x+c*E,s[6]=a*v+o*y+c*P,s[1]=l*g+h*_+u*T,s[4]=l*m+h*x+u*E,s[7]=l*v+h*y+u*P,s[2]=d*g+p*_+f*T,s[5]=d*m+p*x+f*E,s[8]=d*v+p*y+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*c)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Be;function rh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cd(){let r=hs("canvas");return r.style.display="block",r}var hu={};function Mr(r){r in hu||(hu[r]=!0,console.warn(r))}function Rd(r,e,t){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var uu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let r={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===it&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?ls:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Fn]:{primaries:e,whitePoint:i,transfer:ls,toXYZ:uu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:it,toXYZ:uu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),r}var Ke=Xp();function Qi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function vr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var sr,Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=hs("canvas")),sr.width=e.width,sr.height=e.height;let n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=hs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Qi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Qi(t[i]/255)):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Nl(n[a].image)):s.push(Nl(n[a]))}else s=Nl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nl(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Ba.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Ol=new C,Bt=class r extends tn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Nr(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=Mc,Bt.DEFAULT_ANISOTROPY=1;var ot=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],g=c[2],m=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,T=(v+1)/2,E=(h+d)/4,P=(u+g)/4,U=(f+m)/4;return x>y&&x>T?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=E/i,s=P/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=E/n,s=U/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=P/s,n=U/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new Bt(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends za{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},us=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ha.subVectors(this.max,$r),ar.subVectors(e.a,$r),or.subVectors(e.b,$r),lr.subVectors(e.c,$r),un.subVectors(or,ar),dn.subVectors(lr,or),Ln.subVectors(ar,lr);let t=[0,-un.z,un.y,0,-dn.z,dn.y,0,-Ln.z,Ln.y,un.z,0,-un.x,dn.z,0,-dn.x,Ln.z,0,-Ln.x,-un.y,un.x,0,-dn.y,dn.x,0,-Ln.y,Ln.x,0];return!!Fl(t,ar,or,lr,ha)&&(t=[1,0,0,0,1,0,0,0,1],!!Fl(t,ar,or,lr,ha)&&(ua.crossVectors(un,dn),t=[ua.x,ua.y,ua.z],Fl(t,ar,or,lr,ha)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new C,new C,new C,new C,new C,new C,new C,new C],gi=new C,ca=new ii,ar=new C,or=new C,lr=new C,un=new C,dn=new C,Ln=new C,$r=new C,ha=new C,ua=new C,Dn=new C;function Fl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Dn.fromArray(r,s);let o=n.x*Math.abs(Dn.x)+n.y*Math.abs(Dn.y)+n.z*Math.abs(Dn.z),c=e.dot(Dn),l=t.dot(Dn),h=i.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Yp=new ii,Qr=new C,Bl=new C,ni=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Qr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Bl)),this.expandByPoint(Qr.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new C,zl=new C,da=new C,pn=new C,kl=new C,pa=new C,Gl=new C,Bn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){zl.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pn.copy(this.origin).sub(zl);let s=.5*e.distanceTo(t),a=-this.direction.dot(da),o=pn.dot(this.direction),c=-pn.dot(da),l=pn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(zl).addScaledVector(da,d),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),n=qi.dot(qi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,n,s){kl.subVectors(t,e),pa.subVectors(i,e),Gl.crossVectors(kl,pa);let a,o=this.direction.dot(Gl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}pn.subVectors(this.origin,e);let c=a*this.direction.dot(pa.crossVectors(pn,pa));if(c<0)return null;let l=a*this.direction.dot(kl.cross(pn));if(l<0||c+l>o)return null;let h=-a*pn.dot(Gl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class r{constructor(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m)}set(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+f*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=f*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zp,e,Jp)}lookAt(e,t,i){let n=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),fn.crossVectors(i,Yt),fn.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),fn.crossVectors(i,Yt)),fn.normalize(),fa.crossVectors(Yt,fn),n[0]=fn.x,n[4]=fa.x,n[8]=Yt.x,n[1]=fn.y,n[5]=fa.y,n[9]=Yt.y,n[2]=fn.z,n[6]=fa.z,n[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],_=i[3],x=i[7],y=i[11],T=i[15],E=n[0],P=n[4],U=n[8],I=n[12],z=n[1],V=n[5],F=n[9],X=n[13],G=n[2],Y=n[6],Z=n[10],se=n[14],K=n[3],de=n[7],ve=n[11],me=n[15];return s[0]=a*E+o*z+c*G+l*K,s[4]=a*P+o*V+c*Y+l*de,s[8]=a*U+o*F+c*Z+l*ve,s[12]=a*I+o*X+c*se+l*me,s[1]=h*E+u*z+d*G+p*K,s[5]=h*P+u*V+d*Y+p*de,s[9]=h*U+u*F+d*Z+p*ve,s[13]=h*I+u*X+d*se+p*me,s[2]=f*E+g*z+m*G+v*K,s[6]=f*P+g*V+m*Y+v*de,s[10]=f*U+g*F+m*Z+v*ve,s[14]=f*I+g*X+m*se+v*me,s[3]=_*E+x*z+y*G+T*K,s[7]=_*P+x*V+y*Y+T*de,s[11]=_*U+x*F+y*Z+T*ve,s[15]=_*I+x*X+y*se+T*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-n*a*p+n*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*h-i*l*h)+e[15]*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],_=u*m*l-g*d*l+g*c*p-o*m*p-u*c*v+o*d*v,x=f*d*l-h*m*l-f*c*p+a*m*p+h*c*v-a*d*v,y=h*g*l-f*u*l+f*o*p-a*g*p-h*o*v+a*u*v,T=f*u*c-h*g*c-f*o*d+a*g*d+h*o*m-a*u*m,E=t*_+i*x+n*y+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=_*P,e[1]=(g*d*s-u*m*s-g*n*p+i*m*p+u*n*v-i*d*v)*P,e[2]=(o*m*s-g*c*s+g*n*l-i*m*l-o*n*v+i*c*v)*P,e[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*p-i*c*p)*P,e[4]=x*P,e[5]=(h*m*s-f*d*s+f*n*p-t*m*p-h*n*v+t*d*v)*P,e[6]=(f*c*s-a*m*s-f*n*l+t*m*l+a*n*v-t*c*v)*P,e[7]=(a*d*s-h*c*s+h*n*l-t*d*l-a*n*p+t*c*p)*P,e[8]=y*P,e[9]=(f*u*s-h*g*s-f*i*p+t*g*p+h*i*v-t*u*v)*P,e[10]=(a*g*s-f*o*s+f*i*l-t*g*l-a*i*v+t*o*v)*P,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*p-t*o*p)*P,e[12]=T*P,e[13]=(h*g*n-f*u*n+f*i*d-t*g*d-h*i*m+t*u*m)*P,e[14]=(f*o*n-a*g*n-f*i*c+t*g*c+a*i*m-t*o*m)*P,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,_=c*l,x=c*h,y=c*u,T=i.x,E=i.y,P=i.z;return n[0]=(1-(g+v))*T,n[1]=(p+y)*T,n[2]=(f-x)*T,n[3]=0,n[4]=(p-y)*E,n[5]=(1-(d+v))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(f+x)*P,n[9]=(m-_)*P,n[10]=(1-(d+g))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=cr.set(n[0],n[1],n[2]).length(),a=cr.set(n[4],n[5],n[6]).length(),o=cr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],vi.copy(this);let c=1/s,l=1/a,h=1/o;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,g;if(c)f=s/(a-s),g=a*s/(a-s);else if(o===en)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,g;if(c)f=1/(a-s),g=a/(a-s);else if(o===en)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new C,vi=new Ne,Zp=new C(0,0,0),Jp=new C(1,1,1),fn=new C,fa=new C,Yt=new C,pu=new Ne,fu=new xi,Kt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Kp=0,mu=new C,hr=new xi,Yi=new Ne,ma=new C,es=new C,$p=new C,Qp=new xi,gu=new C(1,0,0),vu=new C(0,1,0),_u=new C(0,0,1),xu={type:"added"},ef={type:"removed"},ur={type:"childadded",child:null},Vl={type:"childremoved",child:null},wt=class r extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new Kt,i=new xi,n=new C(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Be}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(es,ma,this.up):Yi.lookAt(ma,es,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(Yi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ai(ut({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>ut({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};wt.DEFAULT_UP=new C(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new C,Zi=new C,Hl=new C,Ji=new C,dr=new C,pr=new C,yu=new C,Wl=new C,Xl=new C,jl=new C,ql=new ot,Yl=new ot,Zl=new ot,Ki=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),_i.subVectors(e,t),n.cross(_i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){_i.subVectors(n,t),Zi.subVectors(i,t),Hl.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Zi),c=_i.dot(Hl),l=Zi.dot(Zi),h=Zi.dot(Hl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ji)!==null&&Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(a,Ji.y),c.addScaledVector(o,Ji.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,i),Zl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ql,s.x),a.addScaledVector(Yl,s.y),a.addScaledVector(Zl,s.z),a}static isFrontFacing(e,t,i,n){return _i.subVectors(i,t),Zi.subVectors(e,t),_i.cross(Zi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),.5*_i.cross(Zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;dr.subVectors(n,i),pr.subVectors(s,i),Wl.subVectors(e,i);let c=dr.dot(Wl),l=pr.dot(Wl);if(c<=0&&l<=0)return t.copy(i);Xl.subVectors(e,n);let h=dr.dot(Xl),u=pr.dot(Xl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(dr,a);jl.subVectors(e,s);let p=dr.dot(jl),f=pr.dot(jl);if(f>=0&&p<=f)return t.copy(s);let g=p*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(pr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return yu.subVectors(s,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(yu,o);let v=1/(m+g+d);return a=g*v,o=d*v,t.copy(i).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Jl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ke.workingColorSpace){if(e=Wp(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Jl(a,s,e+1/3),this.g=Jl(a,s,e),this.b=Jl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,n),this}setStyle(e,t=Ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ke.workingToColorSpace(Lt.copy(this),e),65536*Math.round(He(255*Lt.r,0,255))+256*Math.round(He(255*Lt.g,0,255))+Math.round(He(255*Lt.b,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,n=Lt.g,s=Lt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Ft){Ke.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,n=Lt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(ga);let i=Ll(mn.h,ga.h,t),n=Ll(mn.s,ga.s,t),s=Ll(mn.l,ga.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Oe;Oe.NAMES=Pd;var tf=0,xn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ug=nf();function nf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var xt=new C,va=new re,rf=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cc,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var ps=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fs=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ae=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},sf=0,ti=new Ne,Kl=new wt,fr=new C,Zt=new ii,ts=new ii,Tt=new C,lt=class r extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?fs:ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Zt.min,ts.min),Zt.expandByPoint(Tt),Tt.addVectors(Zt.max,ts.max),Zt.expandByPoint(Tt)):(Zt.expandByPoint(ts.min),Zt.expandByPoint(ts.max))}Zt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tt.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),Tt.add(fr)),n=Math.max(n,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<i.count;U++)o[U]=new C,c[U]=new C;let l=new C,h=new C,u=new C,d=new re,p=new re,f=new re,g=new C,m=new C;function v(U,I,z){l.fromBufferAttribute(i,U),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,z),d.fromBufferAttribute(s,U),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,z),h.sub(l),u.sub(l),p.sub(d),f.sub(d);let V=1/(p.x*f.y-f.x*p.y);isFinite(V)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(V),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(V),o[U].add(g),o[I].add(g),o[z].add(g),c[U].add(m),c[I].add(m),c[z].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,I=_.length;U<I;++U){let z=_[U],V=z.start;for(let F=V,X=V+z.count;F<X;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new C,y=new C,T=new C,E=new C;function P(U){T.fromBufferAttribute(n,U),E.copy(T);let I=o[U];x.copy(I),x.sub(T.multiplyScalar(T.dot(I))).normalize(),y.crossVectors(E,I);let z=y.dot(c[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,z)}for(let U=0,I=_.length;U<I;++U){let z=_[U],V=z.start;for(let F=V,X=V+z.count;F<X;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let g=0,m=c.length;g<m;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let v=0;v<h;v++)d[f++]=l[p++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mu=new Ne,Un=new Bn,_a=new ni,bu=new C,xa=new C,ya=new C,Ma=new C,$l=new C,ba=new C,Su=new C,Sa=new C,rt=class extends wt{constructor(e=new lt,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){ba.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&($l.fromBufferAttribute(u,e),a?ba.addScaledVector($l,h):ba.addScaledVector($l.sub(t),h))}t.add(ba)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),Un.copy(e.ray).recast(e.near),_a.containsPoint(Un.origin)===!1&&(Un.intersectSphere(_a,bu)===null||Un.origin.distanceToSquared(bu)>(e.far-e.near)**2))return;Mu.copy(s).invert(),Un.copy(e.ray).applyMatrix4(Mu),i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Un)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Ta(this,v,e,i,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Ta(this,a,e,i,l,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=Ta(this,v,e,i,l,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);f<g;f+=3)n=Ta(this,a,e,i,l,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Ta(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,xa),r.getVertexPosition(c,ya),r.getVertexPosition(l,Ma);let h=(function(u,d,p,f,g,m,v,_){let x;if(x=d.side===1?f.intersectTriangle(v,m,g,!0,_):f.intersectTriangle(g,m,v,d.side===0,_),x===null)return null;Sa.copy(_),Sa.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Sa);return y<p.near||y>p.far?null:{distance:y,point:Sa.clone(),object:u}})(r,e,t,i,xa,ya,Ma,Su);if(h){let u=new C;Ki.getBarycoord(Su,xa,ya,Ma,u),n&&(h.uv=Ki.getInterpolatedAttribute(n,o,c,l,u,new re)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,o,c,l,u,new re)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Ki.getNormal(xa,ya,Ma,d.normal),h.face=d,h.barycoord=u}return h}var yi=class r extends lt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function f(g,m,v,_,x,y,T,E,P,U,I){let z=y/P,V=T/U,F=y/2,X=T/2,G=E/2,Y=P+1,Z=U+1,se=0,K=0,de=new C;for(let ve=0;ve<Z;ve++){let me=ve*V-X;for(let we=0;we<Y;we++){let ie=we*z-F;de[g]=ie*_,de[m]=me*x,de[v]=G,l.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[v]=E>0?1:-1,h.push(de.x,de.y,de.z),u.push(we/P),u.push(1-ve/U),se+=1}}for(let ve=0;ve<U;ve++)for(let me=0;me<P;me++){let we=d+me+Y*ve,ie=d+me+Y*(ve+1),oe=d+(me+1)+Y*(ve+1),ae=d+(me+1)+Y*ve;c.push(we,ie,ae),c.push(ie,oe,ae),K+=6}o.addGroup(p,K,I),p+=K,d+=se}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ut(r){let e={};for(let t=0;t<r.length;t++){let i=qn(r[t]);for(let n in i)e[n]=i[n]}return e}function sh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Id={clone:qn,merge:Ut},Mi=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new C,Tu=new re,wu=new re,Dt=class extends Sr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Fa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Na*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Fa*Math.atan(Math.tan(.5*Na*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,wu),t.subVectors(wu,Tu)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Na*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,Ga=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(mr,1,e,t);n.layers=this.layers,this.add(n);let s=new Dt(mr,1,e,t);s.layers=this.layers,this.add(s);let a=new Dt(mr,1,e,t);a.layers=this.layers,this.add(a);let o=new Dt(mr,1,e,t);o.layers=this.layers,this.add(o);let c=new Dt(mr,1,e,t);c.layers=this.layers,this.add(c);let l=new Dt(mr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ms=class extends Bt{constructor(e=[],t=301,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ms(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yi(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new rt(n,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Di),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},$i=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var gs=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ng=new C;var Og=new C,Fg=new C,Bg=new C,zg=new re,kg=new re,Gg=new Ne,Vg=new C,Hg=new C,Wg=new C,Xg=new re,jg=new re,qg=new re;var Yg=new C,Zg=new C;var Jg=new C,Kg=new ot,$g=new ot,Qg=new C,e0=new Ne,t0=new C,i0=new ni,n0=new Ne,r0=new Bn;var Ha=class extends Bt{constructor(e=null,t=1,i=1,n,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s0=new Ne,a0=new Ne;var vs=class extends Gt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ne,Eu=new Ne,wa=[],Au=new ii,of=new Ne,is=new rt,ns=new ni,_s=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,of)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),Au.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),ns.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(i),e.ray.intersectsSphere(ns)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,gr),Eu.multiplyMatrices(i,gr),is.matrixWorld=Eu,is.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let c=wa[a];c.instanceId=s,c.object=this,t.push(c)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(n*this.count),n,this.count,Fo,bi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new C,lf=new C,cf=new Be,Pi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ql.subVectors(i,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cf.getNormalMatrix(e),n=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new ni,hf=new re(.5,.5),Ea=new C,yn=class{constructor(e=new Pi,t=new Pi,i=new Pi,n=new Pi,s=new Pi,a=new Pi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],g=s[9],m=s[10],v=s[11],_=s[12],x=s[13],y=s[14],T=s[15];if(n[0].setComponents(l-a,p-h,v-f,T-_).normalize(),n[1].setComponents(l+a,p+h,v+f,T+_).normalize(),n[2].setComponents(l+o,p+u,v+g,T+x).normalize(),n[3].setComponents(l-o,p-u,v-g,T-x).normalize(),i)n[4].setComponents(c,d,m,y).normalize(),n[5].setComponents(l-c,p-d,v-m,T-y).normalize();else if(n[4].setComponents(l-c,p-d,v-m,T-y).normalize(),t===en)n[5].setComponents(l+c,p+d,v+m,T+y).normalize();else{if(t!==cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){Nn.center.set(0,0,0);let t=hf.distanceTo(e.center);return Nn.radius=.7071067811865476+t,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ea.x=n.normal.x>0?e.max.x:e.min.x,Ea.y=n.normal.y>0?e.max.y:e.min.y,Ea.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Ne,Ri=new yn,Wa=class r{constructor(){this.coordinateSystem=en}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.containsPoint(e))return!0}return!1}clone(){return new r}};var hc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},o0=new Ne,l0=new Oe(1,1,1),c0=new yn,h0=new Wa,u0=new ii,d0=new ni,p0=new C,f0=new C,m0=new C,g0=new hc,v0=new rt;var _0=new C,x0=new C,y0=new Ne,M0=new Bn,b0=new ni,S0=new C,T0=new C;var w0=new C,E0=new C;var A0=new Ne,C0=new Bn,R0=new ni,P0=new C;var xs=class extends Bt{constructor(e,t,i,n,s,a,o,c,l){super(e,t,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends Bt{constructor(e,t,i=1014,n,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==ks&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ms=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xa=class r extends lt{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*i+s,g=n+1,m=new C,v=new C;for(let _=0;_<=f;_++){let x=0,y=0,T=0,E=0;if(_<=i){let I=_/i,z=I*Math.PI/2;y=-h-e*Math.cos(z),T=e*Math.sin(z),E=-e*Math.cos(z),x=I*u}else if(_<=i+s){let I=(_-i)/s;y=I*t-h,T=e,E=0,x=u+I*d}else{let I=(_-i-s)/i,z=I*Math.PI/2;y=h+e*Math.sin(z),T=e*Math.cos(z),E=e*Math.sin(z),x=u+d+I*u}let P=Math.max(0,Math.min(1,x/p)),U=0;_===0?U=.5/n:_===f&&(U=-.5/n);for(let I=0;I<=n;I++){let z=I/n,V=z*Math.PI*2,F=Math.sin(V),X=Math.cos(V);v.x=-T*X,v.y=y,v.z=T*F,o.push(v.x,v.y,v.z),m.set(-T*X,E,T*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(z+U,P)}if(_>0){let I=(_-1)*g;for(let z=0;z<n;z++){let V=I+z,F=I+z+1,X=_*g+z,G=_*g+z+1;a.push(V,F,X),a.push(F,G,X)}}}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ja=class r extends lt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,h=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zn=class r extends lt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,v=0;function _(x){let y=f,T=new re,E=new C,P=0,U=x===!0?e:t,I=x===!0?1:-1;for(let V=1;V<=n;V++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let z=f;for(let V=0;V<=n;V++){let F=V/n*c+o,X=Math.cos(F),G=Math.sin(F);E.x=U*G,E.y=m*I,E.z=U*X,u.push(E.x,E.y,E.z),d.push(0,I,0),T.x=.5*X+.5,T.y=.5*G*I+.5,p.push(T.x,T.y),f++}for(let V=0;V<n;V++){let F=y+V,X=z+V;x===!0?h.push(X,X+1,F):h.push(X+1,X,F),P+=3}l.addGroup(v,P,x===!0?1:2),v+=P}(function(){let x=new C,y=new C,T=0,E=(t-e)/i;for(let P=0;P<=s;P++){let U=[],I=P/s,z=I*(t-e)+e;for(let V=0;V<=n;V++){let F=V/n,X=F*c+o,G=Math.sin(X),Y=Math.cos(X);y.x=z*G,y.y=-I*i+m,y.z=z*Y,u.push(y.x,y.y,y.z),x.set(G,E,Y).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-I),U.push(f++)}g.push(U)}for(let P=0;P<n;P++)for(let U=0;U<s;U++){let I=g[U][P],z=g[U+1][P],V=g[U+1][P+1],F=g[U][P+1];(e>0||U!==0)&&(h.push(I,z,F),T+=3),(t>0||U!==s-1)&&(h.push(z,V,F),T+=3)}l.addGroup(v,T,0),v+=T})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class r extends zn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mn=class r extends lt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,f,g,m){let v=m+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let y=p.clone().lerp(g,x/v),T=f.clone().lerp(g,x/v),E=v-x;for(let P=0;P<=E;P++)_[x][P]=P===0&&x===v?y:y.clone().lerp(T,P/E)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let T=Math.floor(y/2);y%2==0?(c(_[x][T+1]),c(_[x+1][T]),c(_[x][T])):(c(_[x][T+1]),c(_[x+1][T+1]),c(_[x+1][T]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,f){let g=3*p;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new C,g=new C,m=new C;for(let v=0;v<t.length;v+=3)l(t[v+0],f),l(t[v+1],g),l(t[v+2],m),o(f,g,m,p)})(n),(function(p){let f=new C;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(i),(function(){let p=new C;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new C,g=new C,m=new C,v=new C,_=new re,x=new re,y=new re;for(let T=0,E=0;T<s.length;T+=9,E+=6){f.set(s[T+0],s[T+1],s[T+2]),g.set(s[T+3],s[T+4],s[T+5]),m.set(s[T+6],s[T+7],s[T+8]),_.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=u(v);h(_,E+0,f,P),h(x,E+2,g,P),h(y,E+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],_=Math.max(g,m,v),x=Math.min(g,m,v);_>.9&&x<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ya=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Aa=new C,Ca=new C,ec=new C,Ra=new Ki,Za=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Na*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:v}=Ra;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Ra.getNormal(ec),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],T=u[x],E=Ra[h[_]],P=Ra[h[x]],U=`${y}_${T}`,I=`${T}_${y}`;I in d&&d[I]?(ec.dot(d[I].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(P.x,P.y,P.z)),d[I]=null):U in d||(d[U]={index0:l[_],index1:l[x],normal:ec.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Aa.fromBufferAttribute(o,g),Ca.fromBufferAttribute(o,m),p.push(Aa.x,Aa.y,Aa.z),p.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new Ae(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$t=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new re:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],s=[],a=[],o=new C,c=new Ne;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(He(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(He(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends $t{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends wr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Pa=new C,tc=new ah,ic=new ah,nc=new ah,bn=class extends $t{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(Pa.subVectors(n[0],n[1]).add(n[0]),o=Pa);let u=n[l%s],d=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(Pa.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),tc.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,f,g,m),ic.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,f,g,m),nc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),ic.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),nc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(tc.calc(h),ic.calc(h),nc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function ss(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function as(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var bs=class extends $t{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(as(e,n.x,s.x,a.x,o.x),as(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends $t{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(as(e,n.x,s.x,a.x,o.x),as(e,n.y,s.y,a.y,o.y),as(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ss=class extends $t{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends $t{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends $t{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ss(e,n.x,s.x,a.x),ss(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends $t{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ss(e,n.x,s.x,a.x),ss(e,n.y,s.y,a.y),ss(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends $t{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Cu(o,c.x,l.x,h.x,u.x),Cu(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:bn,CubicBezierCurve:bs,CubicBezierCurve3:Ka,EllipseCurve:wr,LineCurve:Ss,LineCurve3:$a,QuadraticBezierCurve:Ts,QuadraticBezierCurve3:ws,SplineCurve:Es}),eo=class extends $t{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Qa[n.type]().fromJSON(n))}return this}},As=class extends eo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ss(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Ts(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new bs(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Es(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,s,a,o,c),this}absellipse(e,t,i,n,s,a,o,c){let l=new wr(e,t,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cs=class extends As{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new As().fromJSON(n))}return this}};function uf(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Ru(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=(function(h,u,d,p){let f=[];for(let g=0,m=u.length;g<m;g++){let v=Ru(h,u[g]*p,g<m-1?u[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),f.push(xf(v))}f.sort(gf);for(let g=0;g<f.length;g++)d=vf(f[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=r[d],f=r[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Rs(s,a,t,o,c,l,0),a}function Ru(r,e,t,i,n){let s;if(n===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=Pu(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Pu(a/i|0,r[a],r[a+1],s);return s&&Er(s,s.next)&&(Is(s),s=s.next),s}function kn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Er(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(Is(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Rs(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=uc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let _=null;for(f=0;v;){f++;let x=v,y=0;for(let E=0;E<g&&(y++,x=x.nextZ,x);E++);let T=g;for(;y>0||T>0&&x;)y!==0&&(T===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,y--):(m=x,x=x.nextZ,T--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;v=x}_.nextZ=null,g*=2}while(f>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?pf(r,i,n,s):df(r))e.push(c.i,r.i,l.i),Is(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Rs(r=ff(kn(r),e),e,t,i,n,s,2):a===2&&mf(r,e,t,i,n,s):Rs(kn(r),e,t,i,n,s,1);break}}}function df(r){let e=r.prev,t=r,i=r.next;if(ft(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),p=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&rs(n,o,s,c,a,l,f.x,f.y)&&ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function pf(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ft(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),g=Math.max(o,c,l),m=Math.max(h,u,d),v=uc(p,f,e,t,i),_=uc(g,m,e,t,i),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&rs(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&rs(o,h,c,u,l,d,y.x,y.y)&&ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&rs(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&rs(o,h,c,u,l,d,y.x,y.y)&&ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ff(r,e){let t=r;do{let i=t.prev,n=t.next.next;!Er(i,n)&&Dd(i,t,t.next,n)&&Ps(i,n)&&Ps(n,i)&&(e.push(i.i,t.i,n.i),Is(t),Is(t.next),t=r=n),t=t.next}while(t!==r);return kn(t)}function mf(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yf(a,o)){let c=Ud(a,o);return a=kn(a,a.next),c=kn(c,c.next),Rs(a,e,t,i,n,s,0),void Rs(c,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function gf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function vf(r,e){let t=(function(n,s){let a=s,o=n.x,c=n.y,l,h=-1/0;if(Er(n,a))return a;do{if(Er(n,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Ld(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Ps(a,n)&&(g<f||g===f&&(a.x>l.x||a.x===l.x&&_f(l,a)))&&(l=a,f=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let i=Ud(t,r);return kn(i,i.next),kn(t,t.next)}function _f(r,e){return ft(r.prev,r,e.prev)<0&&ft(e.next,r,r.next)<0}function uc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function xf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ld(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function rs(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Ld(r,e,t,i,n,s,a,o)}function yf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Dd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Ps(r,e)&&Ps(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ft(r.prev,r,e.prev)||ft(r,e.prev,e))||Er(r,e)&&ft(r.prev,r,r.next)>0&&ft(e.prev,e,e.next)>0)}function ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Er(r,e){return r.x===e.x&&r.y===e.y}function Dd(r,e,t,i){let n=La(ft(r,e,t)),s=La(ft(r,e,i)),a=La(ft(t,i,r)),o=La(ft(t,i,e));return n!==s&&a!==o||!(n!==0||!Ia(r,t,e))||!(s!==0||!Ia(r,i,e))||!(a!==0||!Ia(t,r,i))||!(o!==0||!Ia(t,e,i))}function Ia(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function La(r){return r>0?1:r<0?-1:0}function Ps(r,e){return ft(r.prev,r,r.next)<0?ft(r,e,r.next)>=0&&ft(r,r.prev,e)>=0:ft(r,e,r.prev)<0||ft(r,r.next,e)<0}function Ud(r,e){let t=dc(r.i,r.x,r.y),i=dc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Pu(r,e,t,i){let n=dc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Is(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function dc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var pc=class{static triangulate(e,t,i=2){return uf(e,t,i)}},Ii=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Iu(e),Lu(i,e);let a=e.length;t.forEach(Iu);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Lu(i,t[c]);let o=pc.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Iu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Lu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var to=class r extends lt{constructor(e=new Cs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Mf,x,y,T,E,P,U=!1;v&&(x=v.getSpacedPoints(h),U=!0,d=!1,y=v.computeFrenetFrames(h,!1),T=new C,E=new C,P=new C),d||(m=0,p=0,f=0,g=0);let I=o.extractPoints(l),z=I.shape,V=I.holes;if(!Ii.isClockWise(z)){z=z.reverse();for(let L=0,M=V.length;L<M;L++){let A=V[L];Ii.isClockWise(A)&&(V[L]=A.reverse())}}function F(L){let M=10000000000000001e-36,A=L[0];for(let D=1;D<=L.length;D++){let R=D%L.length,j=L[R],B=j.x-A.x,k=j.y-A.y,ee=B*B+k*k,ce=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(A.x),Math.abs(A.y));ee<=M*ce*ce?(L.splice(R,1),D--):A=j}}F(z),V.forEach(F);let X=V.length,G=z;for(let L=0;L<X;L++){let M=V[L];z=z.concat(M)}function Y(L,M,A){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(M,A)}let Z=z.length;function se(L,M,A){let D,R,j,B=L.x-M.x,k=L.y-M.y,ee=A.x-L.x,ce=A.y-L.y,ne=B*B+k*k,pe=B*ce-k*ee;if(Math.abs(pe)>Number.EPSILON){let _e=Math.sqrt(ne),Ee=Math.sqrt(ee*ee+ce*ce),qe=M.x-k/_e,Qe=M.y+B/_e,et=((A.x-ce/Ee-qe)*ce-(A.y+ee/Ee-Qe)*ee)/(B*ce-k*ee);D=qe+B*et-L.x,R=Qe+k*et-L.y;let he=D*D+R*R;if(he<=2)return new re(D,R);j=Math.sqrt(he/2)}else{let _e=!1;B>Number.EPSILON?ee>Number.EPSILON&&(_e=!0):B<-Number.EPSILON?ee<-Number.EPSILON&&(_e=!0):Math.sign(k)===Math.sign(ce)&&(_e=!0),_e?(D=-k,R=B,j=Math.sqrt(ne)):(D=B,R=k,j=Math.sqrt(ne/2))}return new re(D/j,R/j)}let K=[];for(let L=0,M=G.length,A=M-1,D=L+1;L<M;L++,A++,D++)A===M&&(A=0),D===M&&(D=0),K[L]=se(G[L],G[A],G[D]);let de=[],ve,me,we=K.concat();for(let L=0,M=X;L<M;L++){let A=V[L];ve=[];for(let D=0,R=A.length,j=R-1,B=D+1;D<R;D++,j++,B++)j===R&&(j=0),B===R&&(B=0),ve[D]=se(A[D],A[j],A[B]);de.push(ve),we=we.concat(ve)}if(m===0)me=Ii.triangulateShape(G,V);else{let L=[],M=[];for(let A=0;A<m;A++){let D=A/m,R=p*Math.cos(D*Math.PI/2),j=f*Math.sin(D*Math.PI/2)+g;for(let B=0,k=G.length;B<k;B++){let ee=Y(G[B],K[B],j);Se(ee.x,ee.y,-R),D===0&&L.push(ee)}for(let B=0,k=X;B<k;B++){let ee=V[B];ve=de[B];let ce=[];for(let ne=0,pe=ee.length;ne<pe;ne++){let _e=Y(ee[ne],ve[ne],j);Se(_e.x,_e.y,-R),D===0&&ce.push(_e)}D===0&&M.push(ce)}}me=Ii.triangulateShape(L,M)}let ie=me.length,oe=f+g;for(let L=0;L<Z;L++){let M=d?Y(z[L],we[L],oe):z[L];U?(E.copy(y.normals[0]).multiplyScalar(M.x),T.copy(y.binormals[0]).multiplyScalar(M.y),P.copy(x[0]).add(E).add(T),Se(P.x,P.y,P.z)):Se(M.x,M.y,0)}for(let L=1;L<=h;L++)for(let M=0;M<Z;M++){let A=d?Y(z[M],we[M],oe):z[M];U?(E.copy(y.normals[L]).multiplyScalar(A.x),T.copy(y.binormals[L]).multiplyScalar(A.y),P.copy(x[L]).add(E).add(T),Se(P.x,P.y,P.z)):Se(A.x,A.y,u/h*L)}for(let L=m-1;L>=0;L--){let M=L/m,A=p*Math.cos(M*Math.PI/2),D=f*Math.sin(M*Math.PI/2)+g;for(let R=0,j=G.length;R<j;R++){let B=Y(G[R],K[R],D);Se(B.x,B.y,u+A)}for(let R=0,j=V.length;R<j;R++){let B=V[R];ve=de[R];for(let k=0,ee=B.length;k<ee;k++){let ce=Y(B[k],ve[k],D);U?Se(ce.x,ce.y+x[h-1].y,x[h-1].x+A):Se(ce.x,ce.y,u+A)}}}function ae(L,M){let A=L.length;for(;--A>=0;){let D=A,R=A-1;R<0&&(R=L.length-1);for(let j=0,B=h+2*m;j<B;j++){let k=Z*j,ee=Z*(j+1);S(M+D+k,M+R+k,M+R+ee,M+D+ee)}}}function Se(L,M,A){c.push(L),c.push(M),c.push(A)}function Ie(L,M,A){b(L),b(M),b(A);let D=n.length/3,R=_.generateTopUV(i,n,D-3,D-2,D-1);O(R[0]),O(R[1]),O(R[2])}function S(L,M,A,D){b(L),b(M),b(D),b(M),b(A),b(D);let R=n.length/3,j=_.generateSideWallUV(i,n,R-6,R-3,R-2,R-1);O(j[0]),O(j[1]),O(j[3]),O(j[1]),O(j[2]),O(j[3])}function b(L){n.push(c[3*L+0]),n.push(c[3*L+1]),n.push(c[3*L+2])}function O(L){s.push(L.x),s.push(L.y)}(function(){let L=n.length/3;if(d){let M=0,A=Z*M;for(let D=0;D<ie;D++){let R=me[D];Ie(R[2]+A,R[1]+A,R[0]+A)}M=h+2*m,A=Z*M;for(let D=0;D<ie;D++){let R=me[D];Ie(R[0]+A,R[1]+A,R[2]+A)}}else{for(let M=0;M<ie;M++){let A=me[M];Ie(A[2],A[1],A[0])}for(let M=0;M<ie;M++){let A=me[M];Ie(A[0]+Z*h,A[1]+Z*h,A[2]+Z*h)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,M=0;ae(G,M),M+=G.length;for(let A=0,D=V.length;A<D;A++){let R=V[A];ae(R,M),M+=R.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new Ae(n,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Qa[n.type]().fromJSON(n)),new r(i,e.options)}},Mf={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new re(s,a),new re(o,c),new re(l,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-u),new re(d,1-f),new re(g,1-v)]:[new re(o,1-c),new re(h,1-u),new re(p,1-f),new re(m,1-v)]}},Ar=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},io=class r extends lt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=He(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new re,p=new C,f=new C,g=new C,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=t;_++){let x=i+_*h*n,y=Math.sin(x),T=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*T,a.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);let P=c[3*E+0]*y,U=c[3*E+1],I=c[3*E+0]*T;l.push(P,U,I)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,T=y,E=y+e.length,P=y+e.length+1,U=y+1;s.push(T,E,U),s.push(P,U,E)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},no=class r extends Mn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ri=class r extends lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let _=v*d-a;for(let x=0;x<l;x++){let y=x*u-s;f.push(y,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let x=_+l*v,y=_+l*(v+1),T=_+1+l*(v+1),E=_+1+l*v;p.push(x,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ro=class r extends lt{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new C,f=new re;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let v=0;v<i;v++){let _=v+m,x=_,y=_+i+1,T=_+i+2,E=_+1;o.push(x,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},so=class r extends lt{constructor(e=new Cs([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let _=f[m];Ii.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=Ii.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let _=f[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],x=_[0]+u,y=_[1]+u,T=_[2]+u;i.push(x,y,T),c+=3}}this.setIndex(i),this.setAttribute("position",new Ae(n,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Cr=class r extends lt{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let _=[],x=v/i,y=0;v===0&&a===0?y=.5/t:v===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(n+E*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+E*s)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+y,1-x),_.push(l++)}h.push(_)}for(let v=0;v<i;v++)for(let _=0;_<t;_++){let x=h[v][_+1],y=h[v][_],T=h[v+1][_],E=h[v+1][_+1];(v!==0||a>0)&&p.push(x,y,E),(v!==i-1||c<Math.PI)&&p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ao=class r extends Mn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},oo=class r extends lt{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,v=(n+1)*(p-1)+f,_=(n+1)*p+f;a.push(g,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},lo=class r extends lt{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,v=new C;for(let x=0;x<=i;++x){let y=x/i*s*Math.PI*2;_(y,s,a,e,p),_(y+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let T=0;T<=n;++T){let E=T/n*Math.PI*2,P=-t*Math.cos(E),U=t*Math.sin(E);u.x=p.x+(P*v.x+U*g.x),u.y=p.y+(P*v.y+U*g.y),u.z=p.z+(P*v.z+U*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(T/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let T=(n+1)*(x-1)+(y-1),E=(n+1)*x+(y-1),P=(n+1)*x+y,U=(n+1)*(x-1)+y;o.push(T,E,U),o.push(E,P,U)}function _(x,y,T,E,P){let U=Math.cos(x),I=Math.sin(x),z=T/y*x,V=Math.cos(z);P.x=E*(2+V)*.5*U,P.y=E*(2+V)*I*.5,P.z=E*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Sn=class r extends lt{constructor(e=new ws(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new re,h=new C,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],_=a.binormals[m];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,T=Math.sin(y),E=-Math.cos(y);c.x=E*v.x+T*_.x,c.y=E*v.y+T*_.y,c.z=E*v.z+T*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=n;v++)l.x=m/t,l.y=v/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=n;v++){let _=(n+1)*(m-1)+(v-1),x=(n+1)*m+(v-1),y=(n+1)*m+v,T=(n+1)*(m-1)+v;f.push(_,x,T),f.push(x,y,T)}})()})(),this.setIndex(f),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},co=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Du(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Du(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Du(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var I0=Object.freeze({__proto__:null,BoxGeometry:yi,CapsuleGeometry:Xa,CircleGeometry:ja,ConeGeometry:qa,CylinderGeometry:zn,DodecahedronGeometry:Ya,EdgesGeometry:Za,ExtrudeGeometry:to,IcosahedronGeometry:Ar,LatheGeometry:io,OctahedronGeometry:no,PlaneGeometry:ri,PolyhedronGeometry:Mn,RingGeometry:ro,ShapeGeometry:so,SphereGeometry:Cr,TetrahedronGeometry:ao,TorusGeometry:oo,TorusKnotGeometry:lo,TubeGeometry:Sn,WireframeGeometry:co});var Vt=class extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ho=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function bf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Gn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends Gn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:s=e,o=2*t-i;break;case lc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,c=2*i-t;break;case lc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let T=0;T!==o;++T)s[T]=v*a[h+T]+_*a[l+T]+x*a[c+T]+y*a[u+T];return s}},fo=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},mo=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&bf(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ua,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.ValueTypeName="",Jt.prototype.TimeBufferType=Float32Array,Jt.prototype.ValueBufferType=Float32Array,Jt.prototype.DefaultInterpolation=Oa;var vn=class extends Jt{constructor(e,t,i){super(e,t,i)}};vn.prototype.ValueTypeName="bool",vn.prototype.ValueBufferType=Array,vn.prototype.DefaultInterpolation=os,vn.prototype.InterpolantFactoryMethodLinear=void 0,vn.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Jt{constructor(e,t,i,n){super(e,t,i,n)}};go.prototype.ValueTypeName="color";var vo=class extends Jt{constructor(e,t,i,n){super(e,t,i,n)}};vo.prototype.ValueTypeName="number";var _o=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)xi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ls=class extends Jt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion",Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends Jt{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="string",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=os,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Jt{constructor(e,t,i,n){super(e,t,i,n)}};xo.prototype.ValueTypeName="vector";var yo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nd=new yo,Mo=class{constructor(e){this.manager=e!==void 0?e:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Us=class extends Ds{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new Ne,Uu=new C,Nu=new C,fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var L0=new Ne,D0=new C,U0=new C;var Ns=class extends Sr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends fc{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vn=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var N0=new Ne,O0=new Ne,F0=new Ne;var bo=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var B0=new C,z0=new xi,k0=new C,G0=new C,V0=new C;var H0=new C,W0=new xi,X0=new C,j0=new C;var oh="\\[\\]\\.:\\/",Sf=new RegExp("["+oh+"]","g"),sc="[^"+oh+"]",Tf="[^"+oh.replace("\\.","")+"]",wf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",sc)+/(WCOD+)?/.source.replace("WCOD",Tf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc)+"$"),Ef=["material","materials","bones","map"],at=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(e){let t=wf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ef.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(r,e,t){let i=t||at.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q0=new Float32Array(1);var Y0=new Ne;var Z0=new re;var J0=new C,K0=new C,$0=new C,Q0=new C,ev=new C,tv=new C,iv=new C;var nv=new C;var rv=new C,sv=new Ne,av=new Ne;var ov=new C,lv=new Oe,cv=new Oe;var hv=new C,uv=new C,dv=new C;var pv=new C,fv=new Sr;var mv=new ii;var gv=new C;function lh(r,e,t,i){let n=(function(s){switch(s){case Fi:case bc:return{byteLength:1,components:1};case Lr:case Sc:case Dr:return{byteLength:2,components:1};case No:case Oo:return{byteLength:2,components:4};case Xn:case Uo:case bi:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return r*e;case Fo:case Bo:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case Si:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sp(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Cf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},le={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Bi={basic:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ut([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ut([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ut([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ut([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ut([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ut([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ut([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ut([le.lights,le.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Bi.physical={uniforms:Ut([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Ho={r:0,b:0,g:0},Yn=new Kt,Rf=new Ne;function Pf(r,e,t,i,n,s,a){let o=new Oe(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(Ho,sh(r)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,_=f(m);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===Bs)?(l===void 0&&(l=new rt(new yi(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:qn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Yn.copy(v.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(Yn)),l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new ri(2,2),new Mi({name:"BackgroundMaterial",uniforms:qn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function If(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let _=[],x=[],y=[];for(let T=0;T<t;T++)_[T]=0,x[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=s.newAttributes,y=s.enabledAttributes,T=s.attributeDivisors;x[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),T[v]!==_&&(r.vertexAttribDivisor(v,_),T[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==v[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function f(v,_,x,y,T,E,P){P===!0?r.vertexAttribIPointer(v,_,x,T,E):r.vertexAttribPointer(v,_,x,y,T,E)}function g(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,x,y,T){let E=!1,P=(function(U,I,z){let V=z.wireframe===!0,F=i[U.id];F===void 0&&(F={},i[U.id]=F);let X=F[I.id];X===void 0&&(X={},F[I.id]=X);let G=X[V];return G===void 0&&(G=l(r.createVertexArray()),X[V]=G),G})(y,x,_);s!==P&&(s=P,o(s.object)),E=(function(U,I,z,V){let F=s.attributes,X=I.attributes,G=0,Y=z.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let se=F[Z],K=X[Z];if(K===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),se===void 0||se.attribute!==K||K&&se.data!==K.data)return!0;G++}return s.attributesNum!==G||s.index!==V})(v,y,x,T),E&&(function(U,I,z,V){let F={},X=I.attributes,G=0,Y=z.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let se=X[Z];se===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));let K={};K.attribute=se,se&&se.data&&(K.data=se.data),F[Z]=K,G++}s.attributes=F,s.attributesNum=G,s.index=V})(v,y,x,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(U,I,z,V){h();let F=V.attributes,X=z.getAttributes(),G=I.defaultAttributeValues;for(let Y in X){let Z=X[Y];if(Z.location>=0){let se=F[Y];if(se===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),se!==void 0){let K=se.normalized,de=se.itemSize,ve=e.get(se);if(ve===void 0)continue;let me=ve.buffer,we=ve.type,ie=ve.bytesPerElement,oe=we===r.INT||we===r.UNSIGNED_INT||se.gpuType===Uo;if(se.isInterleavedBufferAttribute){let ae=se.data,Se=ae.stride,Ie=se.offset;if(ae.isInstancedInterleavedBuffer){for(let S=0;S<Z.locationSize;S++)d(Z.location+S,ae.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let S=0;S<Z.locationSize;S++)u(Z.location+S);r.bindBuffer(r.ARRAY_BUFFER,me);for(let S=0;S<Z.locationSize;S++)f(Z.location+S,de/Z.locationSize,we,K,Se*ie,(Ie+de/Z.locationSize*S)*ie,oe)}else{if(se.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)d(Z.location+ae,se.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<Z.locationSize;ae++)u(Z.location+ae);r.bindBuffer(r.ARRAY_BUFFER,me);for(let ae=0;ae<Z.locationSize;ae++)f(Z.location+ae,de/Z.locationSize,we,K,de*ie,de/Z.locationSize*ae*ie,oe)}}else if(G!==void 0){let K=G[Y];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(Z.location,K);break;case 3:r.vertexAttrib3fv(Z.location,K);break;case 4:r.vertexAttrib4fv(Z.location,K);break;default:r.vertexAttrib1fv(Z.location,K)}}}}p()})(v,_,x,y),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let _=i[v];for(let x in _){let y=_[x];for(let T in y)c(y[T].object),delete y[T];delete _[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let x in _){let y=_[x];for(let T in y)c(y[T].object),delete y[T];delete _[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let x=i[_];if(x[v.id]===void 0)continue;let y=x[v.id];for(let T in y)c(y[T].object),delete y[T];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Lf(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)n(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,i,1)}}}function Df(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===Si||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Fi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==bi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Uf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Pi,o=new Be,c={value:null,needsUpdate:!1};function l(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==f;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,_=4*v,x=m.clippingState||null;c.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function Nf(r){let e=new WeakMap;function t(n,s){return s===Io?n.mapping=Ir:s===Lo&&(n.mapping=Hn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Io||s===Lo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Va(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Od=[.125,.215,.35,.446,.526,.582],Vs=20,ch=new Ns,Fd=new Oe,hh=null,uh=0,dh=0,ph=!1,Jn=(1+Math.sqrt(5))/2,Or=1/Jn,Bd=[new C(-Jn,Or,0),new C(Jn,Or,0),new C(-Or,0,Jn),new C(Or,0,Jn),new C(0,Jn,-Or),new C(0,Jn,Or),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Of=new C,jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Of}=s;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,uh,dh),this._renderer.xr.enabled=ph,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Hn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Dr,format:Si,colorSpace:Fn,depthBuffer:!1},n=zd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Od.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=Od[d-a+4-1]:d===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,v=1+g,_=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,T=3,E=2,P=1,U=new Float32Array(T*y*x),I=new Float32Array(E*y*x),z=new Float32Array(P*y*x);for(let F=0;F<x;F++){let X=F%3*2/3-1,G=F>2?0:-1,Y=[X,G,0,X+2/3,G,0,X+2/3,G+1,0,X,G,0,X+2/3,G+1,0,X,G+1,0];U.set(Y,T*y*F),I.set(_,E*y*F);let Z=[F,F,F,F,F,F];z.set(Z,P*y*F)}let V=new lt;V.setAttribute("position",new Gt(U,T)),V.setAttribute("uv",new Gt(I,E)),V.setAttribute("faceIndex",new Gt(z,P)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Vs),h=new C(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,ch)}_sceneToCubeUV(e,t,i,n,s){let a=new Dt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Fd),l.toneMapping=nn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ni({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),p=new rt(new yi,d),f=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,f=!0):(d.color.copy(Fd),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let _=this._cubeSize;Wo(n,v*_,m>2?_:0,_,_),l.setRenderTarget(n),f&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ir||e.mapping===Hn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Wo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,ch)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bd[(n-s-1)%Bd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new rt(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Vs;g>Vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<Vs;++y){let T=y/f,E=Math.exp(-T*T/2);m.push(E),y===0?v+=E:y<g&&(v+=2*E)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];Wo(t,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,ch)}};function zd(r,e,t){let i=new Ui(r,e,t);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wo(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function kd(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Gd(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function Ff(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Io||s===Lo,o=s===Ir||s===Hn;if(a||o){let c=e.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new jo(r)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new jo(r)),c=a?t.fromEquirectangular(n):t.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),n.addEventListener("dispose",i),c.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Bf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function zf(r,e,t,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let _=g[m+0],x=g[m+1],y=g[m+2];l.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(rh(l)?fs:ps)(l,1);p.version=d;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function kf(r,e,t){let i,n,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(i,c,n,o*s,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(i,c,n,o*s),t.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,n,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function Gf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Vf(r,e,t){let i=new WeakMap,n=new ot;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let U=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*y*4*h),E=new us(T,x,y,h);E.type=bi,E.needsUpdate=!0;let P=4*_;for(let I=0;I<h;I++){let z=g[I],V=m[I],F=v[I],X=x*y*4*I;for(let G=0;G<z.count;G++){let Y=G*P;d===!0&&(n.fromBufferAttribute(z,G),T[X+Y+0]=n.x,T[X+Y+1]=n.y,T[X+Y+2]=n.z,T[X+Y+3]=0),p===!0&&(n.fromBufferAttribute(V,G),T[X+Y+4]=n.x,T[X+Y+5]=n.y,T[X+Y+6]=n.z,T[X+Y+7]=0),f===!0&&(n.fromBufferAttribute(F,G),T[X+Y+8]=n.x,T[X+Y+9]=n.y,T[X+Y+10]=n.z,T[X+Y+11]=F.itemSize===4?n.w:1)}}u={count:h,texture:E,size:new re(x,y)},i.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<c.length;f++)d+=c[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Hf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var ap=new Bt,Vd=new ys(1,1),op=new us,lp=new ka,cp=new ms,Hd=[],Wd=[],Xd=new Float32Array(16),jd=new Float32Array(9),qd=new Float32Array(4);function Br(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Hd[n];if(s===void 0&&(s=new Float32Array(n),Hd[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function bt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Yo(r,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Wf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Xf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),bt(t,e)}}function jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),bt(t,e)}}function qf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),bt(t,e)}}function Yf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;qd.set(i),r.uniformMatrix2fv(this.addr,!1,qd),bt(t,i)}}function Zf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;jd.set(i),r.uniformMatrix3fv(this.addr,!1,jd),bt(t,i)}}function Jf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Xd.set(i),r.uniformMatrix4fv(this.addr,!1,Xd),bt(t,i)}}function Kf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function $f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),bt(t,e)}}function Qf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),bt(t,e)}}function em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),bt(t,e)}}function tm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),bt(t,e)}}function nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),bt(t,e)}}function rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),bt(t,e)}}function sm(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Vd.compareFunction=ih,s=Vd):s=ap,t.setTexture2D(e||s,n)}function am(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||lp,n)}function om(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||cp,n)}function lm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||op,n)}function cm(r,e){r.uniform1fv(this.addr,e)}function hm(r,e){let t=Br(e,this.size,2);r.uniform2fv(this.addr,t)}function um(r,e){let t=Br(e,this.size,3);r.uniform3fv(this.addr,t)}function dm(r,e){let t=Br(e,this.size,4);r.uniform4fv(this.addr,t)}function pm(r,e){let t=Br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function fm(r,e){let t=Br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function mm(r,e){let t=Br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function gm(r,e){r.uniform1iv(this.addr,e)}function vm(r,e){r.uniform2iv(this.addr,e)}function _m(r,e){r.uniform3iv(this.addr,e)}function xm(r,e){r.uniform4iv(this.addr,e)}function ym(r,e){r.uniform1uiv(this.addr,e)}function Mm(r,e){r.uniform2uiv(this.addr,e)}function bm(r,e){r.uniform3uiv(this.addr,e)}function Sm(r,e){r.uniform4uiv(this.addr,e)}function Tm(r,e,t){let i=this.cache,n=e.length,s=Yo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||ap,s[a])}function wm(r,e,t){let i=this.cache,n=e.length,s=Yo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||lp,s[a])}function Em(r,e,t){let i=this.cache,n=e.length,s=Yo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||cp,s[a])}function Am(r,e,t){let i=this.cache,n=e.length,s=Yo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||op,s[a])}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Wf;case 35664:return Xf;case 35665:return jf;case 35666:return qf;case 35674:return Yf;case 35675:return Zf;case 35676:return Jf;case 5124:case 35670:return Kf;case 35667:case 35671:return $f;case 35668:case 35672:return Qf;case 35669:case 35673:return em;case 5125:return tm;case 36294:return im;case 36295:return nm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}})(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return pm;case 35675:return fm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return vm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return Mm;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Am}})(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Yd(r,e){r.seq.push(e),r.map[e.id]=e}function Cm(r,e,t){let i=r.name,n=i.length;for(fh.lastIndex=0;;){let s=fh.exec(i),a=fh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){Yd(t,l===void 0?new mh(o,r,e):new gh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new vh(o),Yd(t,h)),t=h}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Cm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Zd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Rm=0,Jd=new Be;function Kd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Pm(r,e){let t=(function(i){Ke._getMatrix(Jd,Ke.workingColorSpace,i);let n=`mat3( ${Jd.elements.map(s=>s.toFixed(4))} )`;switch(Ke.getTransfer(i)){case ls:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Im(r,e){let t;switch(e){case od:t="Linear";break;case ld:t="Reinhard";break;case cd:t="Cineon";break;case hd:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new C;function Lm(){return Ke.getLuminanceCoefficients(Xo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Xo.x.toFixed(4)}, ${Xo.y.toFixed(4)}, ${Xo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hs(r){return r!==""}function $d(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(r){return r.replace(Dm,Nm)}var Um=new Map;function Nm(r,e){let t=ke[e];if(t===void 0){let i=Um.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return _h(t)}var Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(r){return r.replace(Om,Fm)}function Fm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function tp(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bm(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(V){let F="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===vc?F="SHADOWMAP_TYPE_PCF":V.shadowMapType===So?F="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===Oi&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(V){let F="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case Ir:case Hn:F="ENVMAP_TYPE_CUBE";break;case Bs:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(V){let F="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===Hn&&(F="ENVMAP_MODE_REFRACTION"),F})(t),u=(function(V){let F="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case rd:F="ENVMAP_BLENDING_MULTIPLY";break;case sd:F="ENVMAP_BLENDING_MIX";break;case ad:F="ENVMAP_BLENDING_ADD"}return F})(t),d=(function(V){let F=V.envMapCubeUVHeight;if(F===null)return null;let X=Math.log2(F)-2,G=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:G,maxMip:X}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)})(t),f=(function(V){let F=[];for(let X in V){let G=V[X];G!==!1&&F.push("#define "+X+" "+G)}return F.join(`
`)})(s),g=n.createProgram(),m,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),v.length>0&&(v+=`
`)):(m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),v=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?ke.tonemapping_pars_fragment:"",t.toneMapping!==nn?Im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Pm("linearToOutputTexel",t.outputColorSpace),Lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=_h(a),a=$d(a,t),a=Qd(a,t),o=_h(o),o=$d(o,t),o=Qd(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+a,y=_+v+o,T=Zd(n,n.VERTEX_SHADER,x),E=Zd(n,n.FRAGMENT_SHADER,y);function P(V){if(r.debug.checkShaderErrors){let F=n.getProgramInfoLog(g)||"",X=n.getShaderInfoLog(T)||"",G=n.getShaderInfoLog(E)||"",Y=F.trim(),Z=X.trim(),se=G.trim(),K=!0,de=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,T,E);else{let ve=Kd(n,T,"vertex"),me=Kd(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Y+`
`+ve+`
`+me)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):Z!==""&&se!==""||(de=!1);de&&(V.diagnostics={runnable:K,programLog:Y,vertexShader:{log:Z,prefix:m},fragmentShader:{log:se,prefix:v}})}n.deleteShader(T),n.deleteShader(E),U=new Fr(n,g),I=(function(F,X){let G={},Y=F.getProgramParameter(X,F.ACTIVE_ATTRIBUTES);for(let Z=0;Z<Y;Z++){let se=F.getActiveAttrib(X,Z),K=se.name,de=1;se.type===F.FLOAT_MAT2&&(de=2),se.type===F.FLOAT_MAT3&&(de=3),se.type===F.FLOAT_MAT4&&(de=4),G[K]={type:se.type,location:F.getAttribLocation(X,K),locationSize:de}}return G})(n,g)}let U,I;n.attachShader(g,T),n.attachShader(g,E),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return U===void 0&&P(this),U},this.getAttributes=function(){return I===void 0&&P(this),I};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(g,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var zm=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=zm++,this.code=e,this.usedTimes=0}};function km(r,e,t,i,n,s,a){let o=new ds,c=new xh,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,x,y){let T=x.fog,E=y.geometry,P=m.isMeshStandardMaterial?x.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),I=U&&U.mapping===Bs?U.image.height:null,z=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,F=V!==void 0?V.length:0,X,G,Y,Z,se=0;if(E.morphAttributes.position!==void 0&&(se=1),E.morphAttributes.normal!==void 0&&(se=2),E.morphAttributes.color!==void 0&&(se=3),z){let Pt=Bi[z];X=Pt.vertexShader,G=Pt.fragmentShader}else X=m.vertexShader,G=m.fragmentShader,c.update(m),Y=c.getVertexShaderID(m),Z=c.getFragmentShaderID(m);let K=r.getRenderTarget(),de=r.state.buffers.depth.getReversed(),ve=y.isInstancedMesh===!0,me=y.isBatchedMesh===!0,we=!!m.map,ie=!!m.matcap,oe=!!U,ae=!!m.aoMap,Se=!!m.lightMap,Ie=!!m.bumpMap,S=!!m.normalMap,b=!!m.displacementMap,O=!!m.emissiveMap,L=!!m.metalnessMap,M=!!m.roughnessMap,A=m.anisotropy>0,D=m.clearcoat>0,R=m.dispersion>0,j=m.iridescence>0,B=m.sheen>0,k=m.transmission>0,ee=A&&!!m.anisotropyMap,ce=D&&!!m.clearcoatMap,ne=D&&!!m.clearcoatNormalMap,pe=D&&!!m.clearcoatRoughnessMap,_e=j&&!!m.iridescenceMap,Ee=j&&!!m.iridescenceThicknessMap,qe=B&&!!m.sheenColorMap,Qe=B&&!!m.sheenRoughnessMap,et=!!m.specularMap,he=!!m.specularColorMap,Ce=!!m.specularIntensityMap,Xe=k&&!!m.transmissionMap,Rt=k&&!!m.thicknessMap,ge=!!m.gradientMap,tt=!!m.alphaMap,Ye=m.alphaTest>0,di=!!m.alphaHash,Hi=!!m.extensions,N=nn;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(N=r.toneMapping));let St={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:G,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:Z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:me,batchingColor:me&&y._colorsTexture!==null,instancing:ve,instancingColor:ve&&y.instanceColor!==null,instancingMorph:ve&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Fn,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:ie,envMap:oe,envMapMode:oe&&U.mapping,envMapCubeUVHeight:I,aoMap:ae,lightMap:Se,bumpMap:Ie,normalMap:S,displacementMap:d&&b,emissiveMap:O,normalMapObjectSpace:S&&m.normalMapType===yd,normalMapTangentSpace:S&&m.normalMapType===xd,metalnessMap:L,roughnessMap:M,anisotropy:A,anisotropyMap:ee,clearcoat:D,clearcoatMap:ce,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:R,iridescence:j,iridescenceMap:_e,iridescenceThicknessMap:Ee,sheen:B,sheenColorMap:qe,sheenRoughnessMap:Qe,specularMap:et,specularColorMap:he,specularIntensityMap:Ce,transmission:k,transmissionMap:Xe,thicknessMap:Rt,gradientMap:ge,opaque:m.transparent===!1&&m.blending===Os&&m.alphaToCoverage===!1,alphaMap:tt,alphaTest:Ye,alphaHash:di,combine:m.combine,mapUv:we&&g(m.map.channel),aoMapUv:ae&&g(m.aoMap.channel),lightMapUv:Se&&g(m.lightMap.channel),bumpMapUv:Ie&&g(m.bumpMap.channel),normalMapUv:S&&g(m.normalMap.channel),displacementMapUv:b&&g(m.displacementMap.channel),emissiveMapUv:O&&g(m.emissiveMap.channel),metalnessMapUv:L&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:ee&&g(m.anisotropyMap.channel),clearcoatMapUv:ce&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&g(m.sheenRoughnessMap.channel),specularMapUv:et&&g(m.specularMap.channel),specularColorMapUv:he&&g(m.specularColorMap.channel),specularIntensityMapUv:Ce&&g(m.specularIntensityMap.channel),transmissionMapUv:Xe&&g(m.transmissionMap.channel),thicknessMapUv:Rt&&g(m.thicknessMap.channel),alphaMapUv:tt&&g(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(S||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!E.attributes.uv&&(we||tt),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:y.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:se,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:N,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&Ke.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:O&&m.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===At,flipSided:m.side===Qt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Hi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Hi&&m.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],_;if(v){let x=Bi[v];_=Id.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let x=0,y=h.length;x<y;x++){let T=h[x];if(T.cacheKey===v){_=T,++_.usedTimes;break}}return _===void 0&&(_=new Bm(r,v,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function Gm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Vm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ip(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function np(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Vm),i.length>1&&i.sort(o||ip),n.length>1&&n.sort(o||ip)}}}function Hm(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new np,r.set(e,[n])):t>=i.length?(n=new np,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Wm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Oe};break;case"SpotLight":t={position:new C,direction:new C,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new C,halfWidth:new C,halfHeight:new C}}return r[e.id]=t,t}}}var Xm=0;function jm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function qm(r){let e=new Wm,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);let n=new C,s=new Ne,a=new Ne;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,_=0,x=0,y=0,T=0;o.sort(jm);for(let P=0,U=o.length;P<U;P++){let I=o[P],z=I.color,V=I.intensity,F=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=z.r*V,l+=z.g*V,h+=z.b*V;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],V);T++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=I.shadow.matrix,m++}i.directional[u]=G,u++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(z).multiplyScalar(V),G.distance=F,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[p]=G;let Y=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,Y.updateMatrices(I),I.castShadow&&y++),i.spotLightMatrix[p]=Y.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.spotShadow[p]=Z,i.spotShadowMap[p]=X,_++}p++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(z).multiplyScalar(V),G.halfWidth.set(.5*I.width,0,0),G.halfHeight.set(0,.5*I.height,0),i.rectArea[f]=G,f++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Y=I.shadow,Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=I.shadow.matrix,v++}i.point[d]=G,d++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(V),G.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[g]=G,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let E=i.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===f&&E.hemiLength===g&&E.numDirectionalShadows===m&&E.numPointShadows===v&&E.numSpotShadows===_&&E.numSpotMaps===x&&E.numLightProbes===T||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=f,E.hemiLength=g,E.numDirectionalShadows=m,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=x,E.numLightProbes=T,i.version=Xm++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,f=c.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),l++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function rp(r){let e=new qm(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Ym(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new rp(r),e.set(t,[s])):i>=n.length?(s=new rp(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}function Zm(r,e,t){let i=new yn,n=new re,s=new re,a=new ot,o=new ho({depthPacking:_d}),c=new uo,l={},h=t.maxTextureSize,u={[Rr]:Qt,[Qt]:Rr,[At]:At},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new lt;f.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let v=this.type;function _(E,P){let U=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ui(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(P,null,U,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(P,null,U,p,g,null)}function x(E,P,U,I){let z=null,V=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)z=V;else if(z=U.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=z.uuid,X=P.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let Y=G[X];Y===void 0&&(Y=z.clone(),G[X]=Y,P.addEventListener("dispose",T)),z=Y}return z.visible=P.visible,z.wireframe=P.wireframe,z.side=I===Oi?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],z.alphaMap=P.alphaMap,z.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,U.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=U),z}function y(E,P,U,I,z){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&z===Oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let F=e.update(E),X=E.material;if(Array.isArray(X)){let G=F.groups;for(let Y=0,Z=G.length;Y<Z;Y++){let se=G[Y],K=X[se.materialIndex];if(K&&K.visible){let de=x(E,K,I,z);E.onBeforeShadow(r,E,P,U,F,de,se),r.renderBufferDirect(U,null,F,de,E,se),E.onAfterShadow(r,E,P,U,F,de,se)}}}else if(X.visible){let G=x(E,X,I,z);E.onBeforeShadow(r,E,P,U,F,G,null),r.renderBufferDirect(U,null,F,G,E,null),E.onAfterShadow(r,E,P,U,F,G,null)}}let V=E.children;for(let F=0,X=V.length;F<X;F++)y(V[F],P,U,I,z)}function T(E){E.target.removeEventListener("dispose",T);for(let P in l){let U=l[P],I=E.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}this.render=function(E,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let I=r.getRenderTarget(),z=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Tn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=v!==Oi&&this.type===Oi,G=v===Oi&&this.type!==Oi;for(let Y=0,Z=E.length;Y<Z;Y++){let se=E[Y],K=se.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let de=K.getFrameExtents();if(n.multiply(de),s.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/de.x),n.x=s.x*de.x,K.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/de.y),n.y=s.y*de.y,K.mapSize.y=s.y)),K.map===null||X===!0||G===!0){let me=this.type!==Oi?{minFilter:Li,magFilter:Li}:{};K.map!==null&&K.map.dispose(),K.map=new Ui(n.x,n.y,me),K.map.texture.name=se.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let ve=K.getViewportCount();for(let me=0;me<ve;me++){let we=K.getViewport(me);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),F.viewport(a),K.updateMatrices(se,me),i=K.getFrustum(),y(P,U,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===Oi&&_(K,U),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(I,z,V)}}var Jm={[To]:wo,[Eo]:Ro,[Ao]:Po,[Fs]:Co,[wo]:To,[Ro]:Eo,[Po]:Ao,[Co]:Fs};function Km(r,e){let t=new function(){let M=!1,A=new ot,D=null,R=new ot(0,0,0,0);return{setMask:function(j){D===j||M||(r.colorMask(j,j,j,j),D=j)},setLocked:function(j){M=j},setClear:function(j,B,k,ee,ce){ce===!0&&(j*=ee,B*=ee,k*=ee),A.set(j,B,k,ee),R.equals(A)===!1&&(r.clearColor(j,B,k,ee),R.copy(A))},reset:function(){M=!1,D=null,R.set(-1,0,0,0)}}},i=new function(){let M=!1,A=!1,D=null,R=null,j=null;return{setReversed:function(B){if(A!==B){let k=e.get("EXT_clip_control");B?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),A=B;let ee=j;j=null,this.setClear(ee)}},getReversed:function(){return A},setTest:function(B){B?oe(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(B){D===B||M||(r.depthMask(B),D=B)},setFunc:function(B){if(A&&(B=Jm[B]),R!==B){switch(B){case To:r.depthFunc(r.NEVER);break;case wo:r.depthFunc(r.ALWAYS);break;case Eo:r.depthFunc(r.LESS);break;case Fs:r.depthFunc(r.LEQUAL);break;case Ao:r.depthFunc(r.EQUAL);break;case Co:r.depthFunc(r.GEQUAL);break;case Ro:r.depthFunc(r.GREATER);break;case Po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}R=B}},setLocked:function(B){M=B},setClear:function(B){j!==B&&(A&&(B=1-B),r.clearDepth(B),j=B)},reset:function(){M=!1,D=null,R=null,j=null,A=!1}}},n=new function(){let M=!1,A=null,D=null,R=null,j=null,B=null,k=null,ee=null,ce=null;return{setTest:function(ne){M||(ne?oe(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(ne){A===ne||M||(r.stencilMask(ne),A=ne)},setFunc:function(ne,pe,_e){D===ne&&R===pe&&j===_e||(r.stencilFunc(ne,pe,_e),D=ne,R=pe,j=_e)},setOp:function(ne,pe,_e){B===ne&&k===pe&&ee===_e||(r.stencilOp(ne,pe,_e),B=ne,k=pe,ee=_e)},setLocked:function(ne){M=ne},setClear:function(ne){ce!==ne&&(r.clearStencil(ne),ce=ne)},reset:function(){M=!1,A=null,D=null,R=null,j=null,B=null,k=null,ee=null,ce=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Oe(0,0,0),T=0,E=!1,P=null,U=null,I=null,z=null,V=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=G>=2);let Z=null,se={},K=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),ve=new ot().fromArray(K),me=new ot().fromArray(de);function we(M,A,D,R){let j=new Uint8Array(4),B=r.createTexture();r.bindTexture(M,B),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let k=0;k<D;k++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(A,0,r.RGBA,1,1,R,0,r.RGBA,r.UNSIGNED_BYTE,j):r.texImage2D(A+k,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,j);return B}let ie={};function oe(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ae(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}ie[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(r.DEPTH_TEST),i.setFunc(Fs),b(!1),O(gc),oe(r.CULL_FACE),S(Tn);let Se={[Pr]:r.FUNC_ADD,[zu]:r.FUNC_SUBTRACT,[ku]:r.FUNC_REVERSE_SUBTRACT};Se[Gu]=r.MIN,Se[Vu]=r.MAX;let Ie={[Hu]:r.ZERO,[Wu]:r.ONE,[Xu]:r.SRC_COLOR,[qu]:r.SRC_ALPHA,[Qu]:r.SRC_ALPHA_SATURATE,[Ku]:r.DST_COLOR,[Zu]:r.DST_ALPHA,[ju]:r.ONE_MINUS_SRC_COLOR,[Yu]:r.ONE_MINUS_SRC_ALPHA,[$u]:r.ONE_MINUS_DST_COLOR,[Ju]:r.ONE_MINUS_DST_ALPHA,[ed]:r.CONSTANT_COLOR,[td]:r.ONE_MINUS_CONSTANT_COLOR,[id]:r.CONSTANT_ALPHA,[nd]:r.ONE_MINUS_CONSTANT_ALPHA};function S(M,A,D,R,j,B,k,ee,ce,ne){if(M!==Tn){if(d===!1&&(oe(r.BLEND),d=!0),M===Bu)j=j||A,B=B||D,k=k||R,A===f&&j===v||(r.blendEquationSeparate(Se[A],Se[j]),f=A,v=j),D===g&&R===m&&B===_&&k===x||(r.blendFuncSeparate(Ie[D],Ie[R],Ie[B],Ie[k]),g=D,m=R,_=B,x=k),ee.equals(y)!==!1&&ce===T||(r.blendColor(ee.r,ee.g,ee.b,ce),y.copy(ee),T=ce),p=M,E=!1;else if(M!==p||ne!==E){if(f===Pr&&v===Pr||(r.blendEquation(r.FUNC_ADD),f=Pr,v=Pr),ne)switch(M){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFunc(r.ONE,r.ONE);break;case xc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,_=null,x=null,y.set(0,0,0),T=0,p=M,E=ne}}else d===!0&&(ae(r.BLEND),d=!1)}function b(M){P!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),P=M)}function O(M){M!==Ou?(oe(r.CULL_FACE),M!==U&&(M===gc?r.cullFace(r.BACK):M===Fu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),U=M}function L(M,A,D){M?(oe(r.POLYGON_OFFSET_FILL),z===A&&V===D||(r.polygonOffset(A,D),z=A,V=D)):ae(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:ae,bindFramebuffer:function(M,A){return c[M]!==A&&(r.bindFramebuffer(M,A),c[M]=A,M===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=A),M===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(M,A){let D=h,R=!1;if(M){D=l.get(A),D===void 0&&(D=[],l.set(A,D));let j=M.textures;if(D.length!==j.length||D[0]!==r.COLOR_ATTACHMENT0){for(let B=0,k=j.length;B<k;B++)D[B]=r.COLOR_ATTACHMENT0+B;D.length=j.length,R=!0}}else D[0]!==r.BACK&&(D[0]=r.BACK,R=!0);R&&r.drawBuffers(D)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:S,setMaterial:function(M,A){M.side===At?ae(r.CULL_FACE):oe(r.CULL_FACE);let D=M.side===Qt;A&&(D=!D),b(D),M.blending===Os&&M.transparent===!1?S(Tn):S(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let R=M.stencilWrite;n.setTest(R),R&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),L(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:b,setCullFace:O,setLineWidth:function(M){M!==I&&(X&&r.lineWidth(M),I=M)},setPolygonOffset:L,setScissorTest:function(M){M?oe(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+F-1),Z!==M&&(r.activeTexture(M),Z=M)},bindTexture:function(M,A,D){D===void 0&&(D=Z===null?r.TEXTURE0+F-1:Z);let R=se[D];R===void 0&&(R={type:void 0,texture:void 0},se[D]=R),R.type===M&&R.texture===A||(Z!==D&&(r.activeTexture(D),Z=D),r.bindTexture(M,A||ie[M]),R.type=M,R.texture=A)},unbindTexture:function(){let M=se[Z];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,A){let D=a.get(A);D===void 0&&(D=new WeakMap,a.set(A,D));let R=D.get(M);R===void 0&&(R=r.getUniformBlockIndex(A,M.name),D.set(M,R))},uniformBlockBinding:function(M,A){let D=a.get(A).get(M);s.get(A)!==D&&(r.uniformBlockBinding(A,D,M.__bindingPointIndex),s.set(A,D))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ve.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),ve.copy(M))},viewport:function(M){me.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),me.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Z=null,se={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Oe(0,0,0),T=0,E=!1,P=null,U=null,I=null,z=null,V=null,ve.set(0,0,r.canvas.width,r.canvas.height),me.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function $m(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function f(S,b){return p?new OffscreenCanvas(S,b):hs("canvas")}function g(S,b,O){let L=1,M=Ie(S);if((M.width>O||M.height>O)&&(L=O/Math.max(M.width,M.height)),L<1){if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let A=Math.floor(L*M.width),D=Math.floor(L*M.height);u===void 0&&(u=f(A,D));let R=b?f(A,D):u;return R.width=A,R.height=D,R.getContext("2d").drawImage(S,0,0,A,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+A+"x"+D+")."),R}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),S}return S}function m(S){return S.generateMipmaps}function v(S){r.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?r.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(S,b,O,L,M=!1){if(S!==null){if(r[S]!==void 0)return r[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let A=b;if(b===r.RED&&(O===r.FLOAT&&(A=r.R32F),O===r.HALF_FLOAT&&(A=r.R16F),O===r.UNSIGNED_BYTE&&(A=r.R8)),b===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.R8UI),O===r.UNSIGNED_SHORT&&(A=r.R16UI),O===r.UNSIGNED_INT&&(A=r.R32UI),O===r.BYTE&&(A=r.R8I),O===r.SHORT&&(A=r.R16I),O===r.INT&&(A=r.R32I)),b===r.RG&&(O===r.FLOAT&&(A=r.RG32F),O===r.HALF_FLOAT&&(A=r.RG16F),O===r.UNSIGNED_BYTE&&(A=r.RG8)),b===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RG8UI),O===r.UNSIGNED_SHORT&&(A=r.RG16UI),O===r.UNSIGNED_INT&&(A=r.RG32UI),O===r.BYTE&&(A=r.RG8I),O===r.SHORT&&(A=r.RG16I),O===r.INT&&(A=r.RG32I)),b===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RGB8UI),O===r.UNSIGNED_SHORT&&(A=r.RGB16UI),O===r.UNSIGNED_INT&&(A=r.RGB32UI),O===r.BYTE&&(A=r.RGB8I),O===r.SHORT&&(A=r.RGB16I),O===r.INT&&(A=r.RGB32I)),b===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(A=r.RGBA16UI),O===r.UNSIGNED_INT&&(A=r.RGBA32UI),O===r.BYTE&&(A=r.RGBA8I),O===r.SHORT&&(A=r.RGBA16I),O===r.INT&&(A=r.RGBA32I)),b===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(A=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(A=r.R11F_G11F_B10F)),b===r.RGBA){let D=M?ls:Ke.getTransfer(L);O===r.FLOAT&&(A=r.RGBA32F),O===r.HALF_FLOAT&&(A=r.RGBA16F),O===r.UNSIGNED_BYTE&&(A=D===it?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(A=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(A=r.RGB5_A1)}return A!==r.R16F&&A!==r.R32F&&A!==r.RG16F&&A!==r.RG32F&&A!==r.RGBA16F&&A!==r.RGBA32F||e.get("EXT_color_buffer_float"),A}function y(S,b){let O;return S?b===null||b===Xn||b===Ur?O=r.DEPTH24_STENCIL8:b===bi?O=r.DEPTH32F_STENCIL8:b===Lr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===Ur?O=r.DEPTH_COMPONENT24:b===bi?O=r.DEPTH_COMPONENT32F:b===Lr&&(O=r.DEPTH_COMPONENT16),O}function T(S,b){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Li&&S.minFilter!==Di?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function E(S){let b=S.target;b.removeEventListener("dispose",E),(function(O){let L=i.get(O);if(L.__webglInit===void 0)return;let M=O.source,A=d.get(M);if(A){let D=A[L.__cacheKey];D.usedTimes--,D.usedTimes===0&&U(O),Object.keys(A).length===0&&d.delete(M)}i.remove(O)})(b),b.isVideoTexture&&h.delete(b)}function P(S){let b=S.target;b.removeEventListener("dispose",P),(function(O){let L=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(L.__webglFramebuffer[A]))for(let D=0;D<L.__webglFramebuffer[A].length;D++)r.deleteFramebuffer(L.__webglFramebuffer[A][D]);else r.deleteFramebuffer(L.__webglFramebuffer[A]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[A])}else{if(Array.isArray(L.__webglFramebuffer))for(let A=0;A<L.__webglFramebuffer.length;A++)r.deleteFramebuffer(L.__webglFramebuffer[A]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let A=0;A<L.__webglColorRenderbuffer.length;A++)L.__webglColorRenderbuffer[A]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[A]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let M=O.textures;for(let A=0,D=M.length;A<D;A++){let R=i.get(M[A]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(M[A])}i.remove(O)})(b)}function U(S){let b=i.get(S);r.deleteTexture(b.__webglTexture);let O=S.source;delete d.get(O)[b.__cacheKey],a.memory.textures--}let I=0;function z(S,b){let O=i.get(S);if(S.isVideoTexture&&(function(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&O.__version!==S.version){let L=S.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void se(O,S,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+b)}let V={[_r]:r.REPEAT,[xr]:r.CLAMP_TO_EDGE,[yr]:r.MIRRORED_REPEAT},F={[Li]:r.NEAREST,[fd]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Di]:r.LINEAR,[Do]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},X={[Md]:r.NEVER,[Ad]:r.ALWAYS,[bd]:r.LESS,[ih]:r.LEQUAL,[Sd]:r.EQUAL,[Ed]:r.GEQUAL,[Td]:r.GREATER,[wd]:r.NOTEQUAL};function G(S,b){if(b.type!==bi||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Di&&b.magFilter!==Do&&b.magFilter!==zs&&b.magFilter!==Wn&&b.minFilter!==Di&&b.minFilter!==Do&&b.minFilter!==zs&&b.minFilter!==Wn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(S,r.TEXTURE_WRAP_S,V[b.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,V[b.wrapT]),S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY||r.texParameteri(S,r.TEXTURE_WRAP_R,V[b.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,F[b.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,F[b.minFilter]),b.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Li||b.minFilter!==zs&&b.minFilter!==Wn||b.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Y(S,b){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",E));let L=b.source,M=d.get(L);M===void 0&&(M={},d.set(L,M));let A=(function(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()})(b);if(A!==S.__cacheKey){M[A]===void 0&&(M[A]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),M[A].usedTimes++;let D=M[S.__cacheKey];D!==void 0&&(M[S.__cacheKey].usedTimes--,D.usedTimes===0&&U(b)),S.__cacheKey=A,S.__webglTexture=M[A].texture}return O}function Z(S,b,O){return Math.floor(Math.floor(S/O)/b)}function se(S,b,O){let L=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(L=r.TEXTURE_3D);let M=Y(S,b),A=b.source;t.bindTexture(L,S.__webglTexture,r.TEXTURE0+O);let D=i.get(A);if(A.version!==D.__version||M===!0){t.activeTexture(r.TEXTURE0+O);let R=Ke.getPrimaries(Ke.workingColorSpace),j=b.colorSpace===jn?null:Ke.getPrimaries(b.colorSpace),B=b.colorSpace===jn||R===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let k=g(b.image,!1,n.maxTextureSize);k=Se(b,k);let ee=s.convert(b.format,b.colorSpace),ce=s.convert(b.type),ne,pe=x(b.internalFormat,ee,ce,b.colorSpace,b.isVideoTexture);G(L,b);let _e=b.mipmaps,Ee=b.isVideoTexture!==!0,qe=D.__version===void 0||M===!0,Qe=A.dataReady,et=T(b,k);if(b.isDepthTexture)pe=y(b.format===Gs,b.type),qe&&(Ee?t.texStorage2D(r.TEXTURE_2D,1,pe,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,pe,k.width,k.height,0,ee,ce,null));else if(b.isDataTexture)if(_e.length>0){Ee&&qe&&t.texStorage2D(r.TEXTURE_2D,et,pe,_e[0].width,_e[0].height);for(let he=0,Ce=_e.length;he<Ce;he++)ne=_e[he],Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,ne.width,ne.height,ee,ce,ne.data):t.texImage2D(r.TEXTURE_2D,he,pe,ne.width,ne.height,0,ee,ce,ne.data);b.generateMipmaps=!1}else Ee?(qe&&t.texStorage2D(r.TEXTURE_2D,et,pe,k.width,k.height),Qe&&(function(he,Ce,Xe,Rt){let ge=he.updateRanges;if(ge.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Xe,Rt,Ce.data);else{ge.sort((N,St)=>N.start-St.start);let tt=0;for(let N=1;N<ge.length;N++){let St=ge[tt],Pt=ge[N],dt=St.start+St.count,An=Z(Pt.start,Ce.width,4),Cn=Z(St.start,Ce.width,4);Pt.start<=dt+1&&An===Cn&&Z(Pt.start+Pt.count-1,Ce.width,4)===An?St.count=Math.max(St.count,Pt.start+Pt.count-St.start):(++tt,ge[tt]=Pt)}ge.length=tt+1;let Ye=r.getParameter(r.UNPACK_ROW_LENGTH),di=r.getParameter(r.UNPACK_SKIP_PIXELS),Hi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ce.width);for(let N=0,St=ge.length;N<St;N++){let Pt=ge[N],dt=Math.floor(Pt.start/4),An=Math.ceil(Pt.count/4),Cn=dt%Ce.width,Yr=Math.floor(dt/Ce.width),ra=An;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Cn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Yr),t.texSubImage2D(r.TEXTURE_2D,0,Cn,Yr,ra,1,Xe,Rt,Ce.data)}he.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ye),r.pixelStorei(r.UNPACK_SKIP_PIXELS,di),r.pixelStorei(r.UNPACK_SKIP_ROWS,Hi)}})(b,k,ee,ce)):t.texImage2D(r.TEXTURE_2D,0,pe,k.width,k.height,0,ee,ce,k.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,pe,_e[0].width,_e[0].height,k.depth);for(let he=0,Ce=_e.length;he<Ce;he++)if(ne=_e[he],b.format!==Si)if(ee!==null)if(Ee){if(Qe)if(b.layerUpdates.size>0){let Xe=lh(ne.width,ne.height,b.format,b.type);for(let Rt of b.layerUpdates){let ge=ne.data.subarray(Rt*Xe/ne.data.BYTES_PER_ELEMENT,(Rt+1)*Xe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,Rt,ne.width,ne.height,1,ee,ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,k.depth,ee,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,pe,ne.width,ne.height,k.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Qe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,k.depth,ee,ce,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,he,pe,ne.width,ne.height,k.depth,0,ee,ce,ne.data)}else{Ee&&qe&&t.texStorage2D(r.TEXTURE_2D,et,pe,_e[0].width,_e[0].height);for(let he=0,Ce=_e.length;he<Ce;he++)ne=_e[he],b.format!==Si?ee!==null?Ee?Qe&&t.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,ne.width,ne.height,ee,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,he,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,ne.width,ne.height,ee,ce,ne.data):t.texImage2D(r.TEXTURE_2D,he,pe,ne.width,ne.height,0,ee,ce,ne.data)}else if(b.isDataArrayTexture)if(Ee){if(qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,pe,k.width,k.height,k.depth),Qe)if(b.layerUpdates.size>0){let he=lh(k.width,k.height,b.format,b.type);for(let Ce of b.layerUpdates){let Xe=k.data.subarray(Ce*he/k.data.BYTES_PER_ELEMENT,(Ce+1)*he/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,k.width,k.height,1,ee,ce,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ee,ce,k.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,k.width,k.height,k.depth,0,ee,ce,k.data);else if(b.isData3DTexture)Ee?(qe&&t.texStorage3D(r.TEXTURE_3D,et,pe,k.width,k.height,k.depth),Qe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ee,ce,k.data)):t.texImage3D(r.TEXTURE_3D,0,pe,k.width,k.height,k.depth,0,ee,ce,k.data);else if(b.isFramebufferTexture){if(qe)if(Ee)t.texStorage2D(r.TEXTURE_2D,et,pe,k.width,k.height);else{let he=k.width,Ce=k.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,pe,he,Ce,0,ee,ce,null),he>>=1,Ce>>=1}}else if(_e.length>0){if(Ee&&qe){let he=Ie(_e[0]);t.texStorage2D(r.TEXTURE_2D,et,pe,he.width,he.height)}for(let he=0,Ce=_e.length;he<Ce;he++)ne=_e[he],Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,ee,ce,ne):t.texImage2D(r.TEXTURE_2D,he,pe,ee,ce,ne);b.generateMipmaps=!1}else if(Ee){if(qe){let he=Ie(k);t.texStorage2D(r.TEXTURE_2D,et,pe,he.width,he.height)}Qe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,ce,k)}else t.texImage2D(r.TEXTURE_2D,0,pe,ee,ce,k);m(b)&&v(L),D.__version=A.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function K(S,b,O,L,M,A){let D=s.convert(O.format,O.colorSpace),R=s.convert(O.type),j=x(O.internalFormat,D,R,O.colorSpace),B=i.get(b),k=i.get(O);if(k.__renderTarget=b,!B.__hasExternalTextures){let ee=Math.max(1,b.width>>A),ce=Math.max(1,b.height>>A);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?t.texImage3D(M,A,j,ee,ce,b.depth,0,D,R,null):t.texImage2D(M,A,j,ee,ce,0,D,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,S),ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,M,k.__webglTexture,0,oe(b)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,M,k.__webglTexture,A),t.bindFramebuffer(r.FRAMEBUFFER,null)}function de(S,b,O){if(r.bindRenderbuffer(r.RENDERBUFFER,S),b.depthBuffer){let L=b.depthTexture,M=L&&L.isDepthTexture?L.type:null,A=y(b.stencilBuffer,M),D=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=oe(b);ae(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,A,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,A,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,A,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,S)}else{let L=b.textures;for(let M=0;M<L.length;M++){let A=L[M],D=s.convert(A.format,A.colorSpace),R=s.convert(A.type),j=x(A.internalFormat,D,R,A.colorSpace),B=oe(b);O&&ae(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,B,j,b.width,b.height):ae(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,B,j,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,j,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,S),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(b.depthTexture);O.__renderTarget=b,O.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let L=O.__webglTexture,M=oe(b);if(b.depthTexture.format===ks)ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0);else{if(b.depthTexture.format!==Gs)throw new Error("Unknown depthTexture format");ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0)}}function me(S){let b=i.get(S),O=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let L=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),L){let M=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,L.removeEventListener("dispose",M)};L.addEventListener("dispose",M),b.__depthDisposeCallback=M}b.__boundDepthTexture=L}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let L=S.texture.mipmaps;L&&L.length>0?ve(b.__webglFramebuffer[0],S):ve(b.__webglFramebuffer,S)}else if(O){b.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[L]),b.__webglDepthbuffer[L]===void 0)b.__webglDepthbuffer[L]=r.createRenderbuffer(),de(b.__webglDepthbuffer[L],S,!1);else{let M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=b.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}else{let L=S.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),de(b.__webglDepthbuffer,S,!1);else{let M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let we=[],ie=[];function oe(S){return Math.min(n.maxSamples,S.samples)}function ae(S){let b=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(S,b){let O=S.colorSpace,L=S.format,M=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==Fn&&O!==jn&&(Ke.getTransfer(O)===it?L===Si&&M===Fi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Ie(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=function(){let S=I;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),I+=1,S},this.resetTextureUnits=function(){I=0},this.setTexture2D=z,this.setTexture2DArray=function(S,b){let O=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version?se(O,S,b):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+b)},this.setTexture3D=function(S,b){let O=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version?se(O,S,b):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+b)},this.setTextureCube=function(S,b){let O=i.get(S);S.version>0&&O.__version!==S.version?(function(L,M,A){if(M.image.length!==6)return;let D=Y(L,M),R=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+A);let j=i.get(R);if(R.version!==j.__version||D===!0){t.activeTexture(r.TEXTURE0+A);let B=Ke.getPrimaries(Ke.workingColorSpace),k=M.colorSpace===jn?null:Ke.getPrimaries(M.colorSpace),ee=M.colorSpace===jn||B===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let ge=0;ge<6;ge++)pe[ge]=ce||ne?ne?M.image[ge].image:M.image[ge]:g(M.image[ge],!0,n.maxCubemapSize),pe[ge]=Se(M,pe[ge]);let _e=pe[0],Ee=s.convert(M.format,M.colorSpace),qe=s.convert(M.type),Qe=x(M.internalFormat,Ee,qe,M.colorSpace),et=M.isVideoTexture!==!0,he=j.__version===void 0||D===!0,Ce=R.dataReady,Xe,Rt=T(M,_e);if(G(r.TEXTURE_CUBE_MAP,M),ce){et&&he&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Qe,_e.width,_e.height);for(let ge=0;ge<6;ge++){Xe=pe[ge].mipmaps;for(let tt=0;tt<Xe.length;tt++){let Ye=Xe[tt];M.format!==Si?Ee!==null?et?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,Ye.width,Ye.height,Ee,Ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,Qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}}else{if(Xe=M.mipmaps,et&&he){Xe.length>0&&Rt++;let ge=Ie(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Qe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ne){et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,pe[ge].width,pe[ge].height,Ee,qe,pe[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Qe,pe[ge].width,pe[ge].height,0,Ee,qe,pe[ge].data);for(let tt=0;tt<Xe.length;tt++){let Ye=Xe[tt].image[ge].image;et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}else{et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ee,qe,pe[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Qe,Ee,qe,pe[ge]);for(let tt=0;tt<Xe.length;tt++){let Ye=Xe[tt];et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,0,0,Ee,qe,Ye.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,tt+1,Qe,Ee,qe,Ye.image[ge])}}}m(M)&&v(r.TEXTURE_CUBE_MAP),j.__version=R.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version})(O,S,b):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+b)},this.rebindTextures=function(S,b,O){let L=i.get(S);b!==void 0&&K(L.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&me(S)},this.setupRenderTarget=function(S){let b=S.texture,O=i.get(S),L=i.get(b);S.addEventListener("dispose",P);let M=S.textures,A=S.isWebGLCubeRenderTarget===!0,D=M.length>1;if(D||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=b.version,a.memory.textures++),A){O.__webglFramebuffer=[];for(let R=0;R<6;R++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[R]=[];for(let j=0;j<b.mipmaps.length;j++)O.__webglFramebuffer[R][j]=r.createFramebuffer()}else O.__webglFramebuffer[R]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let R=0;R<b.mipmaps.length;R++)O.__webglFramebuffer[R]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(D)for(let R=0,j=M.length;R<j;R++){let B=i.get(M[R]);B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture(),a.memory.textures++)}if(S.samples>0&&ae(S)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let R=0;R<M.length;R++){let j=M[R];O.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[R]);let B=s.convert(j.format,j.colorSpace),k=s.convert(j.type),ee=x(j.internalFormat,B,k,j.colorSpace,S.isXRRenderTarget===!0),ce=oe(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,ee,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,O.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),de(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(A){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),G(r.TEXTURE_CUBE_MAP,b);for(let R=0;R<6;R++)if(b.mipmaps&&b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)K(O.__webglFramebuffer[R][j],S,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,j);else K(O.__webglFramebuffer[R],S,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(b)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(D){for(let R=0,j=M.length;R<j;R++){let B=M[R],k=i.get(B),ee=r.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ee=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),G(ee,B),K(O.__webglFramebuffer,S,B,r.COLOR_ATTACHMENT0+R,ee,0),m(B)&&v(ee)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(R=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,L.__webglTexture),G(R,b),b.mipmaps&&b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)K(O.__webglFramebuffer[j],S,b,r.COLOR_ATTACHMENT0,R,j);else K(O.__webglFramebuffer,S,b,r.COLOR_ATTACHMENT0,R,0);m(b)&&v(R),t.unbindTexture()}S.depthBuffer&&me(S)},this.updateRenderTargetMipmap=function(S){let b=S.textures;for(let O=0,L=b.length;O<L;O++){let M=b[O];if(m(M)){let A=_(S),D=i.get(M).__webglTexture;t.bindTexture(A,D),v(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ae(S)===!1){let b=S.textures,O=S.width,L=S.height,M=r.COLOR_BUFFER_BIT,A=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=i.get(S),R=b.length>1;if(R)for(let B=0;B<b.length;B++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer);let j=S.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let B=0;B<b.length;B++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[B]);let k=i.get(b[B]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,k,0)}r.blitFramebuffer(0,0,O,L,0,0,O,L,M,r.NEAREST),c===!0&&(we.length=0,ie.length=0,we.push(r.COLOR_ATTACHMENT0+B),S.depthBuffer&&S.resolveDepthBuffer===!1&&(we.push(A),ie.push(A),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ie)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let B=0;B<b.length;B++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,D.__webglColorRenderbuffer[B]);let k=i.get(b[B]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,k,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let b=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ae}function Qm(r,e){return{convert:function(t,i=jn){let n,s=Ke.getTransfer(i);if(t===Fi)return r.UNSIGNED_BYTE;if(t===No)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Oo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===wc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===bc)return r.BYTE;if(t===Sc)return r.SHORT;if(t===Lr)return r.UNSIGNED_SHORT;if(t===Uo)return r.INT;if(t===Xn)return r.UNSIGNED_INT;if(t===bi)return r.FLOAT;if(t===Dr)return r.HALF_FLOAT;if(t===md)return r.ALPHA;if(t===gd)return r.RGB;if(t===Si)return r.RGBA;if(t===ks)return r.DEPTH_COMPONENT;if(t===Gs)return r.DEPTH_STENCIL;if(t===Fo)return r.RED;if(t===Bo)return r.RED_INTEGER;if(t===vd)return r.RG;if(t===Ec)return r.RG_INTEGER;if(t===Ac)return r.RGBA_INTEGER;if(t===zo||t===ko||t===Go||t===Vo)if(s===it){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===zo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ko)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Go)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Vo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===zo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ko)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Go)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Vo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Cc||t===Rc||t===Pc||t===Ic){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Cc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Rc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Pc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ic)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Lc||t===Dc||t===Uc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Lc||t===Dc)return s===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Uc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Nc||t===Oc||t===Fc||t===Bc||t===zc||t===kc||t===Gc||t===Vc||t===Hc||t===Wc||t===Xc||t===jc||t===qc||t===Yc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Nc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Oc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Fc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Bc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===zc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===kc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Gc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Vc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Hc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Wc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Xc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===jc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===qc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Yc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Zc||t===Jc||t===Kc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Zc)return s===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Jc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Kc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===$c||t===Qc||t===eh||t===th){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===$c)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Qc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===eh)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===th)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ur?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ms(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mi({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends tn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding!="undefined",m=new Mh,v={},_=t.getContextAttributes(),x=null,y=null,T=[],E=[],P=new re,U=null,I=new Dt;I.viewport=new ot;let z=new Dt;z.viewport=new ot;let V=[I,z],F=new bo,X=null,G=null;function Y(ie){let oe=E.indexOf(ie.inputSource);if(oe===-1)return;let ae=T[oe];ae!==void 0&&(ae.update(ie.inputSource,ie.frame,l||a),ae.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",se);for(let ie=0;ie<T.length;ie++){let oe=E[ie];oe!==null&&(E[ie]=null,T[ie].disconnect(oe))}X=null,G=null,m.reset();for(let ie in v)delete v[ie];e.setRenderTarget(x),p=null,d=null,u=null,n=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function se(ie){for(let oe=0;oe<ie.removed.length;oe++){let ae=ie.removed[oe],Se=E.indexOf(ae);Se>=0&&(E[Se]=null,T[Se].disconnect(ae))}for(let oe=0;oe<ie.added.length;oe++){let ae=ie.added[oe],Se=E.indexOf(ae);if(Se===-1){for(let S=0;S<T.length;S++){if(S>=E.length){E.push(ae),Se=S;break}if(E[S]===null){E[S]=ae,Se=S;break}}if(Se===-1)break}let Ie=T[Se];Ie&&Ie.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Tr,T[ie]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Tr,T[ie]=oe),oe.getGripSpace()},this.getHand=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Tr,T[ie]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(ie){if(n=ie,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ae=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Gs:ks,ae=_.stencil?Ur:Xn);let Ie={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ie),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ui(d.textureWidth,d.textureHeight,{format:Si,type:Fi,depthTexture:new ys(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ui(p.framebufferWidth,p.framebufferHeight,{format:Si,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),we.setContext(n),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let K=new C,de=new C;function ve(ie,oe){oe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(n===null)return;let oe=ie.near,ae=ie.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),F.near=z.near=I.near=oe,F.far=z.far=I.far=ae,X===F.near&&G===F.far||(n.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,G=F.far),F.layers.mask=6|ie.layers.mask,I.layers.mask=3&F.layers.mask,z.layers.mask=5&F.layers.mask;let Se=ie.parent,Ie=F.cameras;ve(F,Se);for(let S=0;S<Ie.length;S++)ve(Ie[S],Se);Ie.length===2?(function(S,b,O){K.setFromMatrixPosition(b.matrixWorld),de.setFromMatrixPosition(O.matrixWorld);let L=K.distanceTo(de),M=b.projectionMatrix.elements,A=O.projectionMatrix.elements,D=M[14]/(M[10]-1),R=M[14]/(M[10]+1),j=(M[9]+1)/M[5],B=(M[9]-1)/M[5],k=(M[8]-1)/M[0],ee=(A[8]+1)/A[0],ce=D*k,ne=D*ee,pe=L/(-k+ee),_e=pe*-k;if(b.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(_e),S.translateZ(pe),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),M[10]===-1)S.projectionMatrix.copy(b.projectionMatrix),S.projectionMatrixInverse.copy(b.projectionMatrixInverse);else{let Ee=D+pe,qe=R+pe,Qe=ce-_e,et=ne+(L-_e),he=j*R/qe*Ee,Ce=B*R/qe*Ee;S.projectionMatrix.makePerspective(Qe,et,he,Ce,Ee,qe),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(F,I,z):F.projectionMatrix.copy(I.projectionMatrix),(function(S,b,O){O===null?S.matrix.copy(b.matrixWorld):(S.matrix.copy(O.matrixWorld),S.matrix.invert(),S.matrix.multiply(b.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(b.projectionMatrix),S.projectionMatrixInverse.copy(b.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Fa*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(ie,F,Se)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(ie){return v[ie]};let me=null,we=new sp;we.setAnimationLoop(function(ie,oe){if(h=oe.getViewerPose(l||a),f=oe,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Se=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,Se=!0);for(let S=0;S<ae.length;S++){let b=ae[S],O=null;if(p!==null)O=p.getViewport(b);else{let M=u.getViewSubImage(d,b);O=M.viewport,S===0&&(e.setRenderTargetTextures(y,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(y))}let L=V[S];L===void 0&&(L=new Dt,L.layers.enable(S),L.viewport=new ot,V[S]=L),L.matrix.fromArray(b.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(b.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(O.x,O.y,O.width,O.height),S===0&&(F.matrix.copy(L.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Se===!0&&F.cameras.push(L)}let Ie=n.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let S=u.getDepthInformation(ae[0]);S&&S.isValid&&S.texture&&m.init(S,n.renderState)}if(Ie&&Ie.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let S=0;S<ae.length;S++){let b=ae[S].camera;if(b){let O=v[b];O||(O=new Ms,v[b]=O);let L=u.getCameraImage(b);O.sourceTexture=L}}}}for(let ae=0;ae<T.length;ae++){let Se=E[ae],Ie=T[ae];Se!==null&&Ie!==void 0&&Ie.update(Se,oe,l||a)}me&&me(ie,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null}),this.setAnimationLoop=function(ie){me=ie},this.dispose=function(){}}},Zn=new Kt,eg=new Ne;function tg(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Qt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Qt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(n.envMap.value=o,Zn.copy(c),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),n.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(Zn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,sh(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ig(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,x=16;for(let T=0,E=v.length;T<E;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let U=0,I=P.length;U<I;U++){let z=P[U],V=Array.isArray(z.value)?z.value:[z.value];for(let F=0,X=V.length;F<X;F++){let G=l(V[F]),Y=_%x,Z=Y%G.boundary,se=Y+Z;_+=Z,se!==0&&x-se<G.storage&&(_+=x-se),z.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=G.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let v=n[m.id],_=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,T=_.length;y<T;y++){let E=Array.isArray(_[y])?_[y]:[_[y]];for(let P=0,U=E.length;P<U;P++){let I=E[P];if(c(I,y,P,x)===!0){let z=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],F=0;for(let X=0;X<V.length;X++){let G=V[X],Y=l(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,z+F,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var qo=class{constructor(e={}){let{canvas:t=Cd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ft;let E=0,P=0,U=null,I=-1,z=null,V=new ot,F=new ot,X=null,G=new Oe(0),Y=0,Z=t.width,se=t.height,K=1,de=null,ve=null,me=new ot(0,0,Z,se),we=new ot(0,0,Z,se),ie=!1,oe=new yn,ae=!1,Se=!1,Ie=new Ne,S=new C,b=new ot,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function M(){return U===null?K:1}let A,D,R,j,B,k,ee,ce,ne,pe,_e,Ee,qe,Qe,et,he,Ce,Xe,Rt,ge,tt,Ye,di,Hi,N=i;function St(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",An,!1),t.addEventListener("webglcontextrestored",Cn,!1),t.addEventListener("webglcontextcreationerror",Yr,!1),N===null){let H="webgl2";if(N=St(H,w),N===null)throw St(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Pt(){A=new Bf(N),A.init(),Ye=new Qm(N,A),D=new Df(N,A,e,Ye),R=new Km(N,A),D.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),j=new Gf(N),B=new Gm,k=new $m(N,A,R,B,D,Ye,j),ee=new Nf(y),ce=new Ff(y),ne=new Cf(N),di=new If(N,ne),pe=new zf(N,ne,j,di),_e=new Hf(N,pe,ne,j),Rt=new Vf(N,D,k),he=new Uf(B),Ee=new km(y,ee,ce,A,D,di,he),qe=new tg(y,B),Qe=new Hm,et=new Ym(A),Xe=new Pf(y,ee,ce,R,_e,p,c),Ce=new Zm(y,_e,D),Hi=new ig(N,j,D,R),ge=new Lf(N,A,j),tt=new kf(N,A,j),j.programs=Ee.programs,y.capabilities=D,y.extensions=A,y.properties=B,y.renderLists=Qe,y.shadowMap=Ce,y.state=R,y.info=j}Pt();let dt=new bh(y,N);function An(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Cn(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=j.autoReset,H=Ce.enabled,q=Ce.autoUpdate,J=Ce.needsUpdate,W=Ce.type;Pt(),j.autoReset=w,Ce.enabled=H,Ce.autoUpdate=q,Ce.needsUpdate=J,Ce.type=W}function Yr(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ra(w){let H=w.target;H.removeEventListener("dispose",ra),(function(q){(function(J){let W=B.get(J).programs;W!==void 0&&(W.forEach(function(te){Ee.releaseProgram(te)}),J.isShaderMaterial&&Ee.releaseShaderCache(J))})(q),B.remove(q)})(H)}function xl(w,H,q){w.transparent===!0&&w.side===At&&w.forceSinglePass===!1?(w.side=Qt,w.needsUpdate=!0,aa(w,H,q),w.side=Rr,w.needsUpdate=!0,aa(w,H,q),w.side=At):aa(w,H,q)}this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=A.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=A.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(Z,se,!1))},this.getSize=function(w){return w.set(Z,se)},this.setSize=function(w,H,q=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=w,se=H,t.width=Math.floor(w*K),t.height=Math.floor(H*K),q===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H))},this.getDrawingBufferSize=function(w){return w.set(Z*K,se*K).floor()},this.setDrawingBufferSize=function(w,H,q){Z=w,se=H,K=q,t.width=Math.floor(w*q),t.height=Math.floor(H*q),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(me)},this.setViewport=function(w,H,q,J){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,H,q,J),R.viewport(V.copy(me).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,H,q,J){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,H,q,J),R.scissor(F.copy(we).multiplyScalar(K).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){R.setScissorTest(ie=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){ve=w},this.getClearColor=function(w){return w.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,q=!0){let J=0;if(w){let W=!1;if(U!==null){let te=U.texture.format;W=te===Ac||te===Ec||te===Bo}if(W){let te=U.texture.type,ue=te===Fi||te===Xn||te===Lr||te===Ur||te===No||te===Oo,fe=Xe.getClearColor(),xe=Xe.getClearAlpha(),Re=fe.r,Le=fe.g,Pe=fe.b;ue?(f[0]=Re,f[1]=Le,f[2]=Pe,f[3]=xe,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=Re,g[1]=Le,g[2]=Pe,g[3]=xe,N.clearBufferiv(N.COLOR,0,g))}else J|=N.COLOR_BUFFER_BIT}H&&(J|=N.DEPTH_BUFFER_BIT),q&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",An,!1),t.removeEventListener("webglcontextrestored",Cn,!1),t.removeEventListener("webglcontextcreationerror",Yr,!1),Xe.dispose(),Qe.dispose(),et.dispose(),B.dispose(),ee.dispose(),ce.dispose(),_e.dispose(),di.dispose(),Hi.dispose(),Ee.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",jh),dt.removeEventListener("sessionend",qh),Rn.stop()},this.renderBufferDirect=function(w,H,q,J,W,te){H===null&&(H=O);let ue=W.isMesh&&W.matrixWorld.determinant()<0,fe=(function(Ze,pt,Et,Ve,Ue){pt.isScene!==!0&&(pt=O),k.resetTextureUnits();let pi=pt.fog,bl=Ve.isMeshStandardMaterial?pt.environment:null,oa=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fn,cn=(Ve.isMeshStandardMaterial?ce:ee).get(Ve.envMap||bl),wi=Ve.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,nr=!!Et.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Wi=!!Et.morphAttributes.position,Sl=!!Et.morphAttributes.normal,rr=!!Et.morphAttributes.color,Qh=nn;Ve.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(Qh=y.toneMapping));let eu=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Ip=eu!==void 0?eu.length:0,Je=B.get(Ve),Lp=v.state.lights;if(ae===!0&&(Se===!0||Ze!==z)){let ei=Ze===z&&Ve.id===I;he.setState(Ve,Ze,ei)}let fi=!1;Ve.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Lp.state.version||Je.outputColorSpace!==oa||Ue.isBatchedMesh&&Je.batching===!1?fi=!0:Ue.isBatchedMesh||Je.batching!==!0?Ue.isBatchedMesh&&Je.batchingColor===!0&&Ue.colorTexture===null||Ue.isBatchedMesh&&Je.batchingColor===!1&&Ue.colorTexture!==null||Ue.isInstancedMesh&&Je.instancing===!1?fi=!0:Ue.isInstancedMesh||Je.instancing!==!0?Ue.isSkinnedMesh&&Je.skinning===!1?fi=!0:Ue.isSkinnedMesh||Je.skinning!==!0?Ue.isInstancedMesh&&Je.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&Je.instancingColor===!1&&Ue.instanceColor!==null||Ue.isInstancedMesh&&Je.instancingMorph===!0&&Ue.morphTexture===null||Ue.isInstancedMesh&&Je.instancingMorph===!1&&Ue.morphTexture!==null||Je.envMap!==cn||Ve.fog===!0&&Je.fog!==pi?fi=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===he.numPlanes&&Je.numIntersection===he.numIntersection?(Je.vertexAlphas!==wi||Je.vertexTangents!==nr||Je.morphTargets!==Wi||Je.morphNormals!==Sl||Je.morphColors!==rr||Je.toneMapping!==Qh||Je.morphTargetsCount!==Ip)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,Je.__version=Ve.version);let Pn=Je.currentProgram;fi===!0&&(Pn=aa(Ve,pt,Ue));let tu=!1,Zr=!1,Tl=!1,_t=Pn.getUniforms(),hn=Je.uniforms;if(R.useProgram(Pn.program)&&(tu=!0,Zr=!0,Tl=!0),Ve.id!==I&&(I=Ve.id,Zr=!0),tu||z!==Ze){R.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",Ze.projectionMatrix),_t.setValue(N,"viewMatrix",Ze.matrixWorldInverse);let ei=_t.map.cameraPosition;ei!==void 0&&ei.setValue(N,S.setFromMatrixPosition(Ze.matrixWorld)),D.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&_t.setValue(N,"isOrthographic",Ze.isOrthographicCamera===!0),z!==Ze&&(z=Ze,Zr=!0,Tl=!0)}if(Ue.isSkinnedMesh){_t.setOptional(N,Ue,"bindMatrix"),_t.setOptional(N,Ue,"bindMatrixInverse");let ei=Ue.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),_t.setValue(N,"boneTexture",ei.boneTexture,k))}Ue.isBatchedMesh&&(_t.setOptional(N,Ue,"batchingTexture"),_t.setValue(N,"batchingTexture",Ue._matricesTexture,k),_t.setOptional(N,Ue,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",Ue._indirectTexture,k),_t.setOptional(N,Ue,"batchingColorTexture"),Ue._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",Ue._colorsTexture,k));let wl=Et.morphAttributes;wl.position===void 0&&wl.normal===void 0&&wl.color===void 0||Rt.update(Ue,Et,Pn),(Zr||Je.receiveShadow!==Ue.receiveShadow)&&(Je.receiveShadow=Ue.receiveShadow,_t.setValue(N,"receiveShadow",Ue.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(hn.envMap.value=cn,hn.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&pt.environment!==null&&(hn.envMapIntensity.value=pt.environmentIntensity),Zr&&(_t.setValue(N,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&(mi=Tl,(Ei=hn).ambientLightColor.needsUpdate=mi,Ei.lightProbe.needsUpdate=mi,Ei.directionalLights.needsUpdate=mi,Ei.directionalLightShadows.needsUpdate=mi,Ei.pointLights.needsUpdate=mi,Ei.pointLightShadows.needsUpdate=mi,Ei.spotLights.needsUpdate=mi,Ei.spotLightShadows.needsUpdate=mi,Ei.rectAreaLights.needsUpdate=mi,Ei.hemisphereLights.needsUpdate=mi),pi&&Ve.fog===!0&&qe.refreshFogUniforms(hn,pi),qe.refreshMaterialUniforms(hn,Ve,K,se,v.state.transmissionRenderTarget[Ze.id]),Fr.upload(N,Kh(Je),hn,k));var Ei,mi;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Fr.upload(N,Kh(Je),hn,k),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&_t.setValue(N,"center",Ue.center),_t.setValue(N,"modelViewMatrix",Ue.modelViewMatrix),_t.setValue(N,"normalMatrix",Ue.normalMatrix),_t.setValue(N,"modelMatrix",Ue.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let ei=Ve.uniformsGroups;for(let El=0,Dp=ei.length;El<Dp;El++){let iu=ei[El];Hi.update(iu,Pn),Hi.bind(iu,Pn)}}return Pn})(w,H,q,J,W);R.setMaterial(J,ue);let xe=q.index,Re=1;if(J.wireframe===!0){if(xe=pe.getWireframeAttribute(q),xe===void 0)return;Re=2}let Le=q.drawRange,Pe=q.attributes.position,Ge=Le.start*Re,ct=(Le.start+Le.count)*Re;te!==null&&(Ge=Math.max(Ge,te.start*Re),ct=Math.min(ct,(te.start+te.count)*Re)),xe!==null?(Ge=Math.max(Ge,0),ct=Math.min(ct,xe.count)):Pe!=null&&(Ge=Math.max(Ge,0),ct=Math.min(ct,Pe.count));let mt=ct-Ge;if(mt<0||mt===1/0)return;let vt;di.setup(W,J,fe,q,xe);let ht=ge;if(xe!==null&&(vt=ne.get(xe),ht=tt,ht.setIndex(vt)),W.isMesh)J.wireframe===!0?(R.setLineWidth(J.wireframeLinewidth*M()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(W.isLine){let Ze=J.linewidth;Ze===void 0&&(Ze=1),R.setLineWidth(Ze*M()),W.isLineSegments?ht.setMode(N.LINES):W.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else W.isPoints?ht.setMode(N.POINTS):W.isSprite&&ht.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ze=W._multiDrawStarts,pt=W._multiDrawCounts,Et=W._multiDrawCount,Ve=xe?ne.get(xe).bytesPerElement:1,Ue=B.get(J).currentProgram.getUniforms();for(let pi=0;pi<Et;pi++)Ue.setValue(N,"_gl_DrawID",pi),ht.render(Ze[pi]/Ve,pt[pi])}else if(W.isInstancedMesh)ht.renderInstances(Ge,mt,W.count);else if(q.isInstancedBufferGeometry){let Ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,pt=Math.min(q.instanceCount,Ze);ht.renderInstances(Ge,mt,pt)}else ht.render(Ge,mt)},this.compile=function(w,H,q=null){q===null&&(q=w),v=et.get(q),v.init(H),x.push(v),q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();let J=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let te=W.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let fe=te[ue];xl(fe,q,W),J.add(fe)}else xl(te,q,W),J.add(te)}),v=x.pop(),J},this.compileAsync=function(w,H,q=null){let J=this.compile(w,H,q);return new Promise(W=>{function te(){J.forEach(function(ue){B.get(ue).currentProgram.isReady()&&J.delete(ue)}),J.size!==0?setTimeout(te,10):W(w)}A.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let yl=null;function jh(){Rn.stop()}function qh(){Rn.start()}let Rn=new sp;function Ml(w,H,q,J){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||oe.intersectsSprite(w)){J&&b.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let te=_e.update(w),ue=w.material;ue.visible&&m.push(w,te,ue,q,b.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||oe.intersectsObject(w))){let te=_e.update(w),ue=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),b.copy(w.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),b.copy(te.boundingSphere.center)),b.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(ue)){let fe=te.groups;for(let xe=0,Re=fe.length;xe<Re;xe++){let Le=fe[xe],Pe=ue[Le.materialIndex];Pe&&Pe.visible&&m.push(w,te,Pe,q,b.z,Le)}}else ue.visible&&m.push(w,te,ue,q,b.z,null)}}let W=w.children;for(let te=0,ue=W.length;te<ue;te++)Ml(W[te],H,q,J)}function Yh(w,H,q,J){let W=w.opaque,te=w.transmissive,ue=w.transparent;v.setupLightsView(q),ae===!0&&he.setGlobalState(y.clippingPlanes,q),J&&R.viewport(V.copy(J)),W.length>0&&sa(W,H,q),te.length>0&&sa(te,H,q),ue.length>0&&sa(ue,H,q),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Zh(w,H,q,J){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[J.id]===void 0&&(v.state.transmissionRenderTarget[J.id]=new Ui(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Dr:Fi,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let W=v.state.transmissionRenderTarget[J.id],te=J.viewport||V;W.setSize(te.z*y.transmissionResolutionScale,te.w*y.transmissionResolutionScale);let ue=y.getRenderTarget(),fe=y.getActiveCubeFace(),xe=y.getActiveMipmapLevel();y.setRenderTarget(W),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),L&&Xe.render(q);let Re=y.toneMapping;y.toneMapping=nn;let Le=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),ae===!0&&he.setGlobalState(y.clippingPlanes,J),sa(w,q,J),k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W),A.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ge=0,ct=H.length;Ge<ct;Ge++){let mt=H[Ge],vt=mt.object,ht=mt.geometry,Ze=mt.material,pt=mt.group;if(Ze.side===At&&vt.layers.test(J.layers)){let Et=Ze.side;Ze.side=Qt,Ze.needsUpdate=!0,Jh(vt,q,J,ht,Ze,pt),Ze.side=Et,Ze.needsUpdate=!0,Pe=!0}}Pe===!0&&(k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W))}y.setRenderTarget(ue,fe,xe),y.setClearColor(G,Y),Le!==void 0&&(J.viewport=Le),y.toneMapping=Re}function sa(w,H,q){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,te=w.length;W<te;W++){let ue=w[W],fe=ue.object,xe=ue.geometry,Re=ue.group,Le=ue.material;Le.allowOverride===!0&&J!==null&&(Le=J),fe.layers.test(q.layers)&&Jh(fe,H,q,xe,Le,Re)}}function Jh(w,H,q,J,W,te){w.onBeforeRender(y,H,q,J,W,te),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(y,H,q,J,w,te),W.transparent===!0&&W.side===At&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,y.renderBufferDirect(q,H,J,W,w,te),W.side=Rr,W.needsUpdate=!0,y.renderBufferDirect(q,H,J,W,w,te),W.side=At):y.renderBufferDirect(q,H,J,W,w,te),w.onAfterRender(y,H,q,J,W,te)}function aa(w,H,q){H.isScene!==!0&&(H=O);let J=B.get(w),W=v.state.lights,te=v.state.shadowsArray,ue=W.state.version,fe=Ee.getParameters(w,W.state,te,H,q),xe=Ee.getProgramCacheKey(fe),Re=J.programs;J.environment=w.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(w.isMeshStandardMaterial?ce:ee).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",ra),Re=new Map,J.programs=Re);let Le=Re.get(xe);if(Le!==void 0){if(J.currentProgram===Le&&J.lightsStateVersion===ue)return $h(w,fe),Le}else fe.uniforms=Ee.getUniforms(w),w.onBeforeCompile(fe,y),Le=Ee.acquireProgram(fe,xe),Re.set(xe,Le),J.uniforms=fe.uniforms;let Pe=J.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Pe.clippingPlanes=he.uniform),$h(w,fe),J.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(w),J.lightsStateVersion=ue,J.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMap.value=W.state.directionalShadowMap,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotShadowMap.value=W.state.spotShadowMap,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMap.value=W.state.pointShadowMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Le,J.uniformsList=null,Le}function Kh(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function $h(w,H){let q=B.get(w);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}Rn.setAnimationLoop(function(w){yl&&yl(w)}),typeof self!="undefined"&&Rn.setContext(self),this.setAnimationLoop=function(w){yl=w,dt.setAnimationLoop(w),w===null?Rn.stop():Rn.start()},dt.addEventListener("sessionstart",jh),dt.addEventListener("sessionend",qh),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,U),v=et.get(w,x.length),v.init(H),x.push(v),Ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),oe.setFromProjectionMatrix(Ie,en,H.reversedDepth),Se=this.localClippingEnabled,ae=he.init(this.clippingPlanes,Se),m=Qe.get(w,_.length),m.init(),_.push(m),dt.enabled===!0&&dt.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&Ml(te,H,-1/0,y.sortObjects)}Ml(w,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(de,ve),L=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,L&&Xe.addToRenderList(m,w),this.info.render.frame++,ae===!0&&he.beginShadows();let q=v.state.shadowsArray;Ce.render(q,w,H),ae===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(v.setupLights(),H.isArrayCamera){let te=H.cameras;if(W.length>0)for(let ue=0,fe=te.length;ue<fe;ue++)Zh(J,W,w,te[ue]);L&&Xe.render(w);for(let ue=0,fe=te.length;ue<fe;ue++){let xe=te[ue];Yh(m,w,xe,xe.viewport)}}else W.length>0&&Zh(J,W,w,H),L&&Xe.render(w),Yh(m,w,H);U!==null&&P===0&&(k.updateMultisampleRenderTarget(U),k.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,H),di.resetDefaultState(),I=-1,z=null,x.pop(),x.length>0?(v=x[x.length-1],ae===!0&&he.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,H,q){let J=B.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),B.get(w.texture).__webglTexture=H,B.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let q=B.get(w);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let Cp=N.createFramebuffer();this.setRenderTarget=function(w,H=0,q=0){U=w,E=H,P=q;let J=!0,W=null,te=!1,ue=!1;if(w){let fe=B.get(w);if(fe.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(fe.__webglFramebuffer===void 0)k.setupRenderTarget(w);else if(fe.__hasExternalTextures)k.rebindTextures(w,B.get(w.texture).__webglTexture,B.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Le=w.depthTexture;if(fe.__boundDepthTexture!==Le){if(Le!==null&&B.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Re=B.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(W=Array.isArray(Re[H])?Re[H][q]:Re[H],te=!0):W=w.samples>0&&k.useMultisampledRTT(w)===!1?B.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[q]:Re,V.copy(w.viewport),F.copy(w.scissor),X=w.scissorTest}else V.copy(me).multiplyScalar(K).floor(),F.copy(we).multiplyScalar(K).floor(),X=ie;if(q!==0&&(W=Cp),R.bindFramebuffer(N.FRAMEBUFFER,W)&&J&&R.drawBuffers(w,W),R.viewport(V),R.scissor(F),R.setScissorTest(X),te){let fe=B.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,fe.__webglTexture,q)}else if(ue){let fe=H;for(let xe=0;xe<w.textures.length;xe++){let Re=B.get(w.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,Re.__webglTexture,q,fe)}}else if(w!==null&&q!==0){let fe=B.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,q)}I=-1},this.readRenderTargetPixels=function(w,H,q,J,W,te,ue,fe=0){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){R.bindFramebuffer(N.FRAMEBUFFER,xe);try{let Re=w.textures[fe],Le=Re.format,Pe=Re.type;if(!D.textureFormatReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=w.width-J&&q>=0&&q<=w.height-W&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe),N.readPixels(H,q,J,W,Ye.convert(Le),Ye.convert(Pe),te))}finally{let Re=U!==null?B.get(U).__webglFramebuffer:null;R.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,H,q,J,W,te,ue,fe=0){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){if(H>=0&&H<=w.width-J&&q>=0&&q<=w.height-W){R.bindFramebuffer(N.FRAMEBUFFER,xe);let Re=w.textures[fe],Le=Re.format,Pe=Re.type;if(!D.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe),N.readPixels(H,q,J,W,Ye.convert(Le),Ye.convert(Pe),0);let ct=U!==null?B.get(U).__webglFramebuffer:null;R.bindFramebuffer(N.FRAMEBUFFER,ct);let mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Rd(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(Ge),N.deleteSync(mt),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,q=0){let J=Math.pow(2,-q),W=Math.floor(w.image.width*J),te=Math.floor(w.image.height*J),ue=H!==null?H.x:0,fe=H!==null?H.y:0;k.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,ue,fe,W,te),R.unbindTexture()};let Rp=N.createFramebuffer(),Pp=N.createFramebuffer();this.copyTextureToTexture=function(w,H,q=null,J=null,W=0,te=null){let ue,fe,xe,Re,Le,Pe,Ge,ct,mt;te===null&&(W!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=W,W=0):te=0);let vt=w.isCompressedTexture?w.mipmaps[te]:w.image;if(q!==null)ue=q.max.x-q.min.x,fe=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Re=q.min.x,Le=q.min.y,Pe=q.isBox3?q.min.z:0;else{let wi=Math.pow(2,-W);ue=Math.floor(vt.width*wi),fe=Math.floor(vt.height*wi),xe=w.isDataArrayTexture?vt.depth:w.isData3DTexture?Math.floor(vt.depth*wi):1,Re=0,Le=0,Pe=0}J!==null?(Ge=J.x,ct=J.y,mt=J.z):(Ge=0,ct=0,mt=0);let ht=Ye.convert(H.format),Ze=Ye.convert(H.type),pt;H.isData3DTexture?(k.setTexture3D(H,0),pt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(k.setTexture2DArray(H,0),pt=N.TEXTURE_2D_ARRAY):(k.setTexture2D(H,0),pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let Et=N.getParameter(N.UNPACK_ROW_LENGTH),Ve=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ue=N.getParameter(N.UNPACK_SKIP_PIXELS),pi=N.getParameter(N.UNPACK_SKIP_ROWS),bl=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,Le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pe);let oa=w.isDataArrayTexture||w.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let wi=B.get(w),nr=B.get(H),Wi=B.get(wi.__renderTarget),Sl=B.get(nr.__renderTarget);R.bindFramebuffer(N.READ_FRAMEBUFFER,Wi.__webglFramebuffer),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sl.__webglFramebuffer);for(let rr=0;rr<xe;rr++)oa&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(w).__webglTexture,W,Pe+rr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(H).__webglTexture,te,mt+rr)),N.blitFramebuffer(Re,Le,ue,fe,Ge,ct,ue,fe,N.DEPTH_BUFFER_BIT,N.NEAREST);R.bindFramebuffer(N.READ_FRAMEBUFFER,null),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||B.has(w)){let wi=B.get(w),nr=B.get(H);R.bindFramebuffer(N.READ_FRAMEBUFFER,Rp),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pp);for(let Wi=0;Wi<xe;Wi++)oa?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wi.__webglTexture,W,Pe+Wi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wi.__webglTexture,W),cn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nr.__webglTexture,te,mt+Wi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nr.__webglTexture,te),W!==0?N.blitFramebuffer(Re,Le,ue,fe,Ge,ct,ue,fe,N.COLOR_BUFFER_BIT,N.NEAREST):cn?N.copyTexSubImage3D(pt,te,Ge,ct,mt+Wi,Re,Le,ue,fe):N.copyTexSubImage2D(pt,te,Ge,ct,Re,Le,ue,fe);R.bindFramebuffer(N.READ_FRAMEBUFFER,null),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(pt,te,Ge,ct,mt,ue,fe,xe,ht,Ze,vt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(pt,te,Ge,ct,mt,ue,fe,xe,ht,vt.data):N.texSubImage3D(pt,te,Ge,ct,mt,ue,fe,xe,ht,Ze,vt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,te,Ge,ct,ue,fe,ht,Ze,vt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,te,Ge,ct,vt.width,vt.height,ht,vt.data):N.texSubImage2D(N.TEXTURE_2D,te,Ge,ct,ue,fe,ht,Ze,vt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Et),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ve),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ue),N.pixelStorei(N.UNPACK_SKIP_ROWS,pi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bl),te===0&&H.generateMipmaps&&N.generateMipmap(pt),R.unbindTexture()},this.initRenderTarget=function(w){B.get(w).__webglFramebuffer===void 0&&k.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?k.setTextureCube(w,0):w.isData3DTexture?k.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?k.setTexture2DArray(w,0):k.setTexture2D(w,0),R.unbindTexture()},this.resetState=function(){E=0,P=0,U=null,R.reset(),di.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var We=(...r)=>new C(...r),up=Math.PI*2,dp=We(0,1,0),{sin:gt,cos:si,abs:wh,PI:Ws}=Math,ng=new Vt({vertexColors:!0,shininess:17,specular:1381658,side:At}),Eh=new Vt({vertexColors:!0,shininess:40,specular:3420475,side:At});function wn(r,e=ng){let t=[],i=[],n=[],s=[],a=(u,d,p=We(),f=[0,0,0],g=[1,1,1])=>{let m=new Oe(d);u.scale(...g),u.applyMatrix4(new Ne().makeRotationFromEuler(new Kt(...f))),u.translate(p.x,p.y,p.z);let v=t.length/3,{position:_,normal:x}=u.attributes;t.push(..._.array),i.push(...x.array);for(let y=0;y<_.count;y++)n.push(m.r,m.g,m.b);for(let y of u.index.array)s.push(y+v);u.dispose()},o=(u,d,p,f,g,m,v,_=[0,0,0],x=16)=>a(new Cr(1,x,Math.max(7,x*.67|0)),u,We(d,p,f),_,[g,m,v]),c=(u,d,p=28,f=0)=>{let g=[],m=[];d.forEach(([_,x,y=x,T=0,E=0],P)=>{for(let U=0;U<p;U++){let I=up*U/p,z=1+f*si(I*16)*(1-P/d.length);if(g.push(E+x*gt(I)*z,_+f*.035*si(I*16),T+y*si(I)*z),P){let V=(P-1)*p+U,F=(P-1)*p+(U+1)%p;m.push(V,F,V+p,F,F+p,V+p)}}});let v=new lt;v.setAttribute("position",new Ae(g,3)),v.setIndex(m),v.computeVertexNormals(),a(v,u)},l=(u,d,p=.01,f=6,g=!1)=>a(new Sn(new bn(d.map(m=>We(...m)),g),Math.max(8,d.length*3),p,f,g),u);function h(){let u=new lt;for(let[p,f]of[["position",t],["normal",i],["color",n]])u.setAttribute(p,new Ae(f,3));u.setIndex(s);let d=new rt(u,e);return d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}return{oval:o,profile:c,tube:l,finish:h}}var Ht=16776439,rn=16757116,pp=16730431,Kn=1319498,Xs=381381;function rg(r,e){let{oval:t,tube:i,finish:n}=wn(r,Eh),s=e?5514265:2236727,a=e?7878692:3617875;t(rn,0,-.018,-.045,.322,.323,.306,[],32),t(s,0,.066,.036,.359,.346,.338,[],32);for(let o of[-1,1]){t(rn,.306*o,-.046,-.026,.06,.081,.052),t(15170145,.322*o,-.044,-.067,.028,.043,.017),e&&t(Xs,.327*o,-.104,-.056,.019,.019,.018);let c=[0,-o*.32,0];t(Ht,.124*o,-.033,-.322,.081,.096,.023,c),t(4333623,.119*o,-.034,-.337,.056,.077,.024,c),t(1513001,.118*o,-.023,-.354,.043,.063,.017,c),t(Ht,.119*o-.016,-.001,-.371,.018,.022,.011),t(16748670,.196*o,-.131,-.268,.054,.021,.01,[0,-o*.63,0]),i(s,[[o*.05,.077,-.331],[o*.129,.113,-.31],[o*.195,.103,-.274]],.013),i(s,[[o*.049,-.008,-.339],[o*.119,.058,-.336],[o*.211,.018,-.293]],.01),t(s,o*.279,.115,-.121,.07,.17,.109,[.12,0,o*.25])}if(t(rn,0,-.108,-.342,.035,.028,.026),i(9450027,[[-.072,-.175,-.294],[0,-.198,-.291],[.072,-.175,-.294]],.009),e){t(a,-.108,.232,-.206,.244,.113,.145,[0,0,.42],24),t(s,.181,.223,-.174,.177,.103,.132,[0,0,-.57],22);for(let o=-4;o<=4;o++){let c=o*.316;i(o%2?6630428:7616801,[[gt(c)*.285,-.109,.04+si(c)*.28],[gt(c)*.35,.068,.038+si(c)*.331],[gt(c)*.275,.241,.05+si(c)*.28],[gt(c)*.085,.346,.21]],.011)}t(Xs,0,.354,.226,.14,.105,.125)}else{for(let o=-3;o<=3;o++)t(o%2?a:s,o*.079,.309-wh(o)*.022,-.05,.108,.2-wh(o)*.012,.2,[.12,0,-.46],14);t(Ht,0,.173,0,.373,.079,.375),t(3369983,0,.177,0,.376,.036,.378)}return n()}function sg(r){let{profile:e,tube:t,finish:i}=wn(r,Eh);e(6301976,[[-.59,.001,.001,.49,.158],[-.55,.068,.065,.395,.086],[-.452,.125,.106,.34,.014],[-.3,.17,.155,.302,-.034],[-.17,.195,.18,.269,-.035],[-.04,.18,.193,.218,-.024],[.082,.146,.17,.159],[.133,.106,.099,.122],[.14,0,0,.118]]);for(let s=-3;s<=3;s++){let a=s*.36;t(s%2?7746340:5317398,[[.064*gt(a),.11,.14+.068*si(a)],[.18*gt(a)-.032,-.06,.22+.19*si(a)],[.165*gt(a)-.039,-.28,.299+.153*si(a)],[.116*gt(a)+.018,-.457,.34+.101*si(a)],[.145,-.574,.49]],.014)}let n=i();return n.position.set(0,.393,.238),n}function ag(r,e){let{oval:t,tube:i,profile:n,finish:s}=wn(r);if(n(e?pp:2377412,[[.008,.148,.129],[.047,.217,.179],[.163,.187,.152],[.312,.23,.16],[.398,.247,.157],[.456,.17,.113],[.458,0]]),n(e?14035242:Kn,[[-.006,.186,.15],[.022,.211,.169],[.07,.217,.181]]),t(rn,0,.501,0,.095,.131,.104),e){t(15018802,0,.353,.128,.222,.161,.106,[-.27,0,0]),t(16736337,0,.437,.07,.263,.09,.201),i(16744818,[[-.19,.429,.156],[0,.454,.266],[.19,.429,.156]],.017);for(let o of[-1,1])i(Ht,[[.045*o,.425,-.119],[.067*o,.266,-.161],[.086*o,.22,-.162]],.008)}else for(let o of[-1,1])i(Ht,[[.044*o,.3,-.161],[.182*o,.399,-.109],[.222*o,.405,-.017]],.025);return s()}function og(r,e){let{tube:t,oval:i,finish:n}=wn(r,Eh),s=e?Xs:16756263;t(Kn,[[0,-.17,0],[0,.05,0],[0,.218,0]],.035),t(Ht,[[0,-.146,0],[0,0,0],[0,.143,0]],.038);for(let o=0;o<7;o++)t(13554144,[[-.03,-.129+o*.04,-.024],[0,-.119+o*.04,-.038],[.03,-.109+o*.04,-.024]],.003);i(s,0,-.157,0,.047,.02,.047);for(let o of[-1,1])t(Kn,[[0,.166,0],[.059*o,.302,0],[.185*o,.455,0]],.023);let a=(o,c=0)=>[.218*Math.sin(o),.604+.279*Math.cos(o),c];t(Kn,Array.from({length:32},(o,c)=>a(up*c/32)),.024,8,!0),t(s,Array.from({length:25},(o,c)=>a(-2.1+4.2*c/24)),.026,8);for(let o=-6;o<=6;o++){let c=o/7,l=Math.sqrt(1-c*c),h=c*.218,u=.604+.279*c;t(14678271,[[h,.604-.279*l,0],[h,.604+.279*l,0]],.0029,3),t(14678271,[[-.218*l,u,0],[.218*l,u,0]],.0029,3)}return n()}function Zo(r,e,t){let{oval:i,profile:n,finish:s}=wn(r);return e==="sleeve"?(i(t?pp:2377412,0,.39,0,.108,.602,.105),n(t?15217460:Ht,[[.74,.092],[.82,.099],[.95,.089],[1,.078]]),t&&n(16738643,[[.74,.094],[.791,.099]])):e==="arm"?(i(rn,0,.43,0,.074,.69,.074),n(t?Xs:Ht,[[.636,.064],[.685,.077],[.878,.074],[.89,.06]])):e==="leg"?(i(rn,0,.416,0,.109,.78,.114),t||n(Kn,[[-.21,.112],[0,.132],[.75,.135],[.78,.111]])):(i(rn,0,.414,0,.083,.702,.086),n(Ht,[[.401,.081],[.433,.094],[.575,.086],[1,.074]]),n(t?Xs:Kn,[[.484,.094],[.55,.091]])),s()}function lg(r,e){let{oval:t,tube:i,finish:n}=wn(r),s=e?899006:2316508;t(2306138,0,-.085,-.066,.119,.043,.214),t(Ht,0,-.061,-.064,.124,.069,.22),t(s,0,-.014,-.059,.12,.102,.202),t(Ht,0,-.018,-.187,.109,.066,.09);for(let a=0;a<3;a++)i(Ht,[[-.073,.041,-.07-a*.037],[0,.081-a*.012,-.07-a*.037],[.073,.041,-.07-a*.037]],.01);return t(Ht,0,.006,.118,.062,.026,.023),n()}function Jo(r,e,t){let i=t.clone().sub(e);r.scale.y=i.length(),r.position.copy(e),r.quaternion.setFromUnitVectors(dp,i.normalize())}function hp(r,e,t,i){let n=e.clone().sub(r),s=Math.sqrt(Math.max(3e-4,i*i-n.lengthSq()*.25));return n.normalize(),t.addScaledVector(n,-t.dot(n)).normalize(),r.clone().lerp(e,.5).addScaledVector(t,s)}var js=class{constructor(e,t){this.root=new $i,e.add(this.root),this.girl=t,this.torso=ag(this.root,t),this.head=rg(this.root,t),t&&(this.hair=sg(this.head));let i=wn(this.root);t?(i.profile(Ht,[[-.198,.321,.258],[-.182,.319,.252],[-.036,.249,.192],[.044,.181,.141]],96,.059),i.profile(16748947,[[-.18,.32,.255],[-.171,.317,.254]],96,.056)):i.oval(Kn,0,-.049,0,.24,.143,.172),this.pelvis=i.finish(),this.limbs=[-1,1].map(n=>{let s=wn(this.root);return s.oval(rn,0,0,0,.077,.093,.082),s.oval(rn,-n*.052,.02,-.046,.043,.059,.04),{s:n,hand:s.finish(),arm:Zo(this.root,"arm",t),sleeve:Zo(this.root,"sleeve",t),thigh:Zo(this.root,"leg",t),calf:Zo(this.root,"calf",t),shoe:lg(this.root,t)}}),this.racket=og(this.root,t)}pose(e,t,i){var F;let n=e.side,s=this.girl?i:1;this.root.scale.x=s,this.root.rotation.y=this.girl?0:Ws,this.root.position.set(e.x,0,e.z);let a=t.clock,o=ye(Math.hypot(e.dx,e.dz)*.29,0,1),l=t.phase==="point"&&t.winner===n?Math.max(0,gt((t.t-.18)*7.3))*ye((1-t.t)*3,0,1):0,h=e.hitAge<.56,u=e.hitAge,d=X=>(X=ye(X,0,1),X*X*(3-2*X)),p=(h&&e.swingSide||e.sideHit)*n*s,f=e.overhead||e.serve&&(h||t.phase==="toss"),g=!f&&e.lob,m=!f&&!g&&e.volley,v=h?0:d(e.drive||0),_=h?0:d(e.wind)*(1-v),x=h?1-d(u/(m?.095:.155)):v,y=h?d(u/(m?.105:.2))*(1-d((u-.265)/.3)):0,T=_*(m?.42:1),E=f?x*.125:x*.042,P=e.dx*n*s,U=.815+.018*gt(a*5)+.052*o*wh(gt(e.step))-(f?.164:.115)*T+E+.23*l,I=p*(-T*(f?1.12:1.04)+y*(m?.33:1.17)+x*(p<0?-.84:.17))-P*.038,z=-.03*P+p*(f?-.19*T+.22*x:.09*y);this.pelvis.position.y=U,this.pelvis.rotation.set(.05,I*.49+p*.21*gt(Ws*v),z*.65),this.torso.position.set(0,U,0),this.torso.rotation.set(-.12-.16*o+(f?.31*T-.23*y:-.14*T),I,z,"YXZ");let V=We(0,.44,0).applyQuaternion(this.torso.quaternion).add(this.torso.position);this.head.position.copy(V).add(We(.017*P,.302,-.02)),this.head.rotation.set(.045*gt(a*3)+.045*_,I*.32-(t.ball?ye((t.ball.x-e.x)*.087,-.52,.52)*n*s:0),z*.55),this.hair&&this.hair.rotation.set(-.12-.29*o+.14*gt(a*5)-.69*y,-.57+.15*gt(a*4)+I*.76,P*.11+.18*si(a*4));for(let{s:X,hand:G,arm:Y,sleeve:Z,thigh:se,calf:K,shoe:de}of this.limbs){let ve=e.step+(X<0?Ws:0),me=Math.max(0,si(ve))*o,we=We(X*.121,U,0),ie=X===p,oe=ie?.22:-.22,ae=We(X*(.315+(f?-.125:.14)*T+.055*x)+.225*gt(ve)*o*Math.sign(P),.13+.213*me+.235*l+(ie?.17*y:0)+(f?.108*x:0),oe*(T+x)*(f?1.6:1)+(ie?f?.38:-.29:-.1)*y+.18*gt(ve)*o),Se=hp(we,ae,We(.39*X,0,-1),.395);Jo(se,we,Se),Jo(K,Se,ae),de.position.copy(ae),de.rotation.set(-me*.76,-X*.34+I*.28,-.12*P*o);let Ie=We(.209*X,.371,0).applyQuaternion(this.torso.quaternion).add(this.torso.position),S=We(X*(.234+.098*o),U+.164+.055*gt(ve)*o,-.47+.17*o*gt(ve)),b=ye(h?e.hitHeight:((F=t.intercept)==null?void 0:F.y)||1,.65,1.45),O=f?We(.38,1.77,-.27):We(p*(m?.46:.55),b+(g?-.095:0),m?-.51:-.38),L=f?We(.47,1.43,.29):We(p*.52,U+(m?.46:.28),m?-.24:.22),M=f?We(-.36,U+.1,-.39):m?We(.25*p,U+.48,-.56):g?We(.05*p,1.55,-.51):We(-p*.31,U+.65,-.41),A=gt(Ws*v),D=gt(Ws*ye(u/.2,0,1))*(h?1:0),R=We(.26,U+.18,-.45).lerp(L,_).lerp(O,x);if(R.y-=A*(f?.04:m?.02:.17),R.z+=A*(f?.27:.11),h&&R.copy(O).lerp(M,d(u/(m?.105:.2))).lerp(We(.26,U+.18,-.45),d((u-.265)/.3)),R.z-=(m?.052:.21)*D,X===1){S.copy(R);let B=We(.54,.77,-.32),k=f?We(-.18,-.74,.78):m?We(.63*p,.71,-.15):We(.72*p,.53,.68),ee=f?We(.28,.93,-.28):We(.94*p,g?.16:.03,-.14),ce=f?We(-.78,-.46,.32):m?We(.56*p,.56,-.6):g?We(-.38*p,.95,-.08):We(-.58*p,.65,.54);B.lerp(k,_).lerp(ee,x),B.z+=.57*A,B.y-=A*(f?.13:m?0:.58),h&&B.copy(ee).lerp(ce,d(u/(m?.105:.2))).lerp(We(.54,.77,-.32),d((u-.265)/.3)),B.z-=D*.89,this.racket.position.copy(S),this.racket.quaternion.setFromUnitVectors(dp,B.normalize()),this.racket.rotateY((g?.38:.12)*p*(_+x)-.4*y)}else p<0&&!f?S.lerp(R.clone().add(We(-.095,.032,.005)),ye(_+x+y*1.8,0,1)):(S.lerp(f?We(-.46,1.79,-.3):We(-.18,U+.48,-.57),_),S.lerp(We(-.26,U+.21,-.31),x),S.lerp(We(-.45,U+.32,.17),y));G.position.copy(S);let j=hp(Ie,S,We(.46*X,-1,.68),.307);Jo(Z,Ie,j),Jo(Y,j,S)}}};function fp(r){let e={base:1718353,trim:11169091,shine:16768153,seat:8737846,leaves:2323791,bloom:16341863,pot:5588025},t={},i={},n=[[1454920,8606776,16773064,11037246,1071424,16072285,8934715],[1118765,3417446,6356991,4661396,4598105,16669389,1644595],[7813164,13536321,16760910,9910054,10316565,16758290,9189415]],s=new yi,a=new Ar(1,0),o=Jr(244);for(let h of Object.keys(e))t[h]=h==="shine"?new Ni:new Vt({shininess:21}),i[h]=[];let c=(h,u,d,p,f,g,m,v=0)=>{let _=new wt;_.position.set(u,d,p),_.scale.set(f,g,m),_.rotation.z=v,_.updateMatrix(),i[h].push(_.matrix)};for(let h of[-1,1]){let u=h*8.75;c("base",u,.105,0,.26,.21,32),c("trim",u,1.03,0,.15,.089,32),c("shine",u-h*.08,1.03,0,.018,.027,32),c("shine",u-h*.133,.16,0,.015,.044,32);for(let d=0;d<16;d++){let p=2*d-15;c("base",u,.56,p,.12,1.13,.12),c("trim",u,1.125,p,.16,.09,.16),c("base",u,.49,p,.039,.04,2.1)}for(let d of[-11,-4,4,11]){let p=h*7.98;for(let f=0;f<4;f++)c("seat",p+h*(f*.129-.2),.48,d,.12,.082,2.7);for(let f=0;f<3;f++)c("seat",p+h*.283,.67+f*.126,d,.08,.11,2.7);for(let f of[-.93,.93])c("base",p+h*.24,.46,d+f,.089,.91,.092),c("base",p-h*.17,.217,d+f,.089,.434,.092),c("base",p,.396,d+f,.63,.068,.092)}for(let d of[-14,-7.6,0,7.6,14]){let p=h*8;c("pot",p,.263,d,.89,.526,1.93),c("trim",p,.522,d,.966,.12,1.995);for(let f=0;f<76;f++){let g=.17+o()*.23;c(f%4===0?"bloom":"leaves",p+.75*(o()-.5),.54+o()*.27+(f%4===0?.18:0),d+(o()-.5)*1.78,.069+o()*.113,f%4===0?.11:g,.175,o()*1.6-.8)}c("base",u,1.25,d,.302,.43,.302),c("shine",u,1.51,d,.255,.34,.255),c("trim",u,1.735,d,.428,.11,.428)}}for(let h of Object.keys(i)){let u=new _s(h==="leaves"||h==="bloom"?a:s,t[h],i[h].length);i[h].forEach((d,p)=>u.setMatrixAt(p,d)),u.receiveShadow=!0,u.castShadow=h!=="bloom"&&h!=="leaves",r.add(u)}let l=new Vt({color:7574458,transparent:!0,opacity:.27,side:At,depthWrite:!1});for(let h of[-1,1]){let u=new rt(new ri(32,.846),l);u.position.set(h*8.75,.619,0),u.rotation.y=Math.PI/2,r.add(u)}return{set(h){Object.keys(t).forEach((u,d)=>t[u].color.setHex(n[h][d]))},pulse(h,u){t.shine.color.setHex(n[h][2]).lerp(new Oe(16449394),u)}}}var el=(...r)=>new C(...r),kr=Math.PI,ai=2*kr,$n=r=>{if(globalThis.rallyFiles&&globalThis.rallyFiles[r])return globalThis.rallyFiles[r];var e;return((e=globalThis.rallyFiles)===null||e===void 0?void 0:e[r])||"assets/"+r},{sin:qs,cos:cg,pow:hg}=Math,Wt=[{name:"\u96EA\u5CF0\u6668\u5149",en:"ALPINE GLOW",tag:"\u745E\u58EB\u963F\u5C14\u5351\u65AF",time:"06:20",zone:"\u6668\u66E6",ground:"#2186b4",paint:"#1752a5",line:"#f7ffff",sky:16775149,fill:11783149,sun:16768429,rim:16760199,metal:1452872,light:6810879,spark:"#bafaff"},{name:"\u9713\u8679\u9CB8\u6E7E",en:"NEON BAY",tag:"\u672A\u6765\u4E1C\u4EAC",time:"21:45",zone:"\u591C\u5E55",ground:"#203c64",paint:"#313674",line:"#e8fcff",sky:14409471,fill:9532652,sun:9235199,rim:16733881,metal:1581118,light:6942207,spark:"#46f5ff"},{name:"\u91D1\u9619\u79CB\u5EAD",en:"GOLDEN COURT",tag:"\u4E1C\u65B9\u7687\u57CE",time:"17:10",zone:"\u66AE\u8272",ground:"#397364",paint:"#377d65",line:"#fff9e8",sky:16772565,fill:14074285,sun:16768156,rim:16758869,metal:5646121,light:16763745,spark:"#ffce5e"}];function Ah(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");t(n,r,e);let s=new xs(i);return s.colorSpace=Ft,s.anisotropy=4,s}function mp(r){let e=Wt[r],t=Jr(1024);return Ah(1536,2048,(i,n,s)=>{i.translate(n/2,s/2),i.scale(64,64),i.fillStyle=e.ground,i.fillRect(-12,-16,24,32),i.fillStyle=e.paint,i.fillRect(-5.485,-11.885,5.485*2,11.885*2),i.strokeStyle=e.line,i.lineWidth=.064,i.strokeRect(-5.485,-11.885,5.485*2,2*11.885),i.strokeRect(-4.115,-11.885,4.115*2,2*11.885),i.strokeRect(-4.115,-6.4,4.115*2,2*6.4),i.beginPath(),i.moveTo(0,-6.4),i.lineTo(0,6.4);for(let l of[-1,1])i.moveTo(0,11.885*l),i.lineTo(0,(11.885-.15)*l);i.stroke(),i.fillStyle="#ffffff8a",i.textAlign="center",i.font="italic 900 0.44px Arial",i.save(),i.scale(.01,.01),i.font="italic 900 53px Arial",i.fillText("R A L L Y    T R I P",0,-1328),i.restore();for(let l of[-1,1])i.save(),i.translate(l*7.25,-3),i.rotate(-kr/2),i.scale(.01,.01),i.font="italic 900 66px Arial",i.fillStyle="#ffffff73",i.fillText(e.en,0,0),i.restore();let o=i.createLinearGradient(-7,7,6,-8);if(o.addColorStop(0,"rgba(3,8,47,.22)"),o.addColorStop(.54,"rgba(255,255,255,.03)"),o.addColorStop(1,["#ffe5be35","#00d9ff2d","#ffeea44a"][r]),i.fillStyle=o,i.fillRect(-12,-16,24,32),r!==1)for(let l=0;l<18;l++){let h=l%2?1:-1,u=h*(6.9+t()*3.9),d=t()*33-16;for(let p=0;p<68;p++){let f=u+(t()-.5)*3.8,g=d+(t()-.5)*3.6,m=i.createRadialGradient(f,g,0,f,g,.12+t()*.54);m.addColorStop(0,"rgba(8,24,46,.15)"),m.addColorStop(1,"rgba(15,28,50,0)"),i.fillStyle=m,i.fillRect(f-.72,g-.72,1.44,1.44)}}else for(let l=0;l<55;l++){let h=(t()*6+5.55)*(l%2?1:-1),u=t()*30-15,d=i.createLinearGradient(h,u-3,h,u+3);d.addColorStop(0,"#00000000"),d.addColorStop(.5,l%3?"#009fff45":"#ec3ffa58"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(h,u-3,.04+t()*.29,6)}for(let l of[-1,1]){i.save(),i.scale(l,1),i.fillStyle=["#a67550","#132550","#d6ae84"][r],i.fillRect(8.74,-16,4,32);for(let h=0;h<32;h+=r===0?.29:1.22){let u=h-16;i.fillStyle="rgba(255,248,225,"+t()*.13+")",i.fillRect(8.74,u,4,r===0?.286:1.2),i.fillStyle="rgba(5,10,25,.38)",i.fillRect(8.74,u,4,.02)}i.fillStyle="#081d4c36",i.fillRect(8.73,-16,.21,32),i.restore()}let c=i.getImageData(0,0,n,s);for(let l=0;l<c.data.length;l+=4){let h=(t()-.5)*16;c.data[l]+=h,c.data[l+1]+=h,c.data[l+2]+=h}i.putImageData(c,0,0)})}function ug(){let r=Ah(128,128,e=>{e.fillStyle="#091326ef";for(let t=0;t<128;t+=16)e.fillRect(t,0,2,128),e.fillRect(0,t,128,2)});return r.wrapS=r.wrapT=_r,r.repeat.set(27,2.06),r}function dg(r){let e=new ri(12.8,1,48,1),t=e.attributes.position;for(let c=0;c<t.count;c++){let l=t.getY(c)>0;t.setY(c,l?.914+.156*(t.getX(c)/6.4)**2:.015)}let i=new rt(e,new Ni({map:ug(),side:At,transparent:!0,depthWrite:!1}));r.add(i);let n=new rt(new Sn(new bn([el(-6.4,1.07,0),el(0,.914,0),el(6.4,1.07,0)]),48,.029,6),new Vt({color:16777215}));n.castShadow=!0,r.add(n);let s=new rt(new yi(.042,.929,.033),n.material);s.position.y=.46,r.add(s);let a=new Vt({color:1582907}),o=new Vt({color:5306330});for(let c of[-1,1])for(let[l,h,u,d]of[[.063,1.136,.568,a],[.073,.045,1.132,o],[.095,.085,.045,a],[.064,.04,.926,o]]){let p=new rt(new zn(l,l,h,14),d);p.position.set(c*6.4,u,0),p.castShadow=!0,r.add(p)}return{posts:a,cap:o}}var zr=(r,e,t,i,n,s,a=2)=>{r.beginPath(),r.ellipse(e,t,i,n,0,0,ai),r.lineWidth=a,r.strokeStyle=s,r.stroke()},tl=class{constructor(e,t,i,n=!1){this.canvas=e,this.fx=t,this.ctx=t.getContext("2d"),this.sky=i,this.cam=new Dt(36,16/9,.1,90),this.trail=[],this.flares=[],this.pulses=[],this.kick=0,this.zoom=0;let s=Jr(412);if(this.motes=Array.from({length:54},()=>({x:s(),y:s(),speed:.025+s()*.074,r:s()*3+1,a:s()*ai})),n){this.lite=!0,this.actors=[0,1].map(a=>{let o=new Image;o.onerror=()=>{o.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u5458\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF08athlete"+a+".webp\uFF09\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u5458\u4EE3\u66FF\u3002")};let c=$n("athlete"+a+".webp");return o.src=c.startsWith("assets/")?c+"?v=130":c,o}),this.plate=new Image,this.plate.onload=()=>this.paintPlate(),this.plate.onerror=()=>{this.plate.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u573A\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u573A\u4EE3\u66FF\u3002"),this.paintPlate()},this.canvas2d=e.getContext("2d"),this.resize();return}{let a=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),o=a==null?void 0:a.getExtension("WEBGL_debug_renderer_info");this.software=!!o&&/SwiftShader|llvmpipe|software/i.test(a.getParameter(o.UNMASKED_RENDERER_WEBGL)),this.renderer=new qo({canvas:e,context:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});let c=this.renderer;c.setClearColor(0,0),c.shadowMap.enabled=!0,c.shadowMap.type=So,this.scene=new gs,this.hemi=new Us(16774900,9676510,2.05),this.sun=new Vn(16771788,2.18),this.sun.position.set(8,11,-7),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:65}),this.sun.position.multiplyScalar(2);let l=this.software?512:1536;this.sun.shadow.mapSize.set(l,l),this.sun.shadow.bias=-32e-5,this.sun.shadow.normalBias=.021,this.back=new Vn(16760979,1.75),this.back.position.set(-3,2,-5);let h=new Vn(16775670,.96);h.position.set(-3,6,4),this.scene.add(this.hemi,this.sun,this.back,h),this.p=new js(this.scene,!0),this.cpu=new js(this.scene,!1),this.net=dg(this.scene),this.maps=[],this.surround=fp(this.scene);let u=new ri(120,32,100,1),d=u.attributes.uv;for(let f=0;f<d.count;f++){let g=u.attributes.position.getX(f),m=Math.abs(g);d.setX(f,.5+Math.sign(g)*(m<=9.6?m:9.6+(m-9.6)*.045)/24)}this.floor=new rt(u,new Vt({specular:197381,shininess:8})),this.floor.rotation.x=-kr/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);let p=Ah(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#020a21a8"),g.addColorStop(1,"#09102b00"),f.fillStyle=g,f.fillRect(0,0,128,128)});this.feet=[0,1].map(()=>{let f=new rt(new ri(1.8,1.15),new Ni({map:p,transparent:!0,depthWrite:!1}));return f.rotation.x=-kr/2,this.scene.add(f),f}),this.setCourt(0),this.resize()}}setCourt(e){var t,i;let n=this.theme=Wt[e];if(this.index=e,this.sky.src=$n("sky"+e+".png"),this.lite){this.plate.src=$n("court"+e+".webp"),this.clear();return}(i=(t=this.maps)[e])!==null&&i!==void 0||(t[e]=mp(e)),this.floor.material.map=this.maps[e],this.floor.material.needsUpdate=!0,this.floor.material.map.wrapS=yr,this.net.posts.color.setHex(n.metal),this.net.cap.color.setHex(n.light),this.surround.set(e),this.floor.material.color.setHex(e===1?12105439:14411002),this.hemi.color.setHex(n.sky),this.hemi.groundColor.setHex(n.fill),this.sun.color.setHex(n.sun),this.back.color.setHex(n.rim),this.back.intensity=e===1?2.35:1.18,this.hemi.intensity=e===2?1.85:2.06,this.clear()}clear(){this.pulses=[],this.flares=[],this.trail=[],this.zoom=0,this.kick=0}cancelTransition(){this.wipe&&(this.wipe.old.hidden=!0),this.wipe=null}warm(){if(!this.warmed){this.warmed=[];for(let n=0;n<3;n++){var e,t,i;for(let s of["sky"+n+".png",...this.lite?["court"+n+".webp"]:[]]){let a=new Image;a.src=$n(s),this.warmed.push(a),a.decode&&a.decode().catch(()=>{})}this.lite||(i=(e=this.maps)[t=n])!==null&&i!==void 0||(e[t]=mp(n))}}}transition(e,t,i){var n,s,a,o;if(this.cancelTransition(),i.still){this.setCourt(e);return}let c=document.getElementById("portal"),l=c.getContext("2d"),h=(n=(s=t.ball)===null||s===void 0?void 0:s.x)!==null&&n!==void 0?n:0,u=(a=(o=t.ball)===null||o===void 0?void 0:o.z)!==null&&a!==void 0?a:-9,[d,p]=this.project(h,.01,u);c.width=this.w,c.height=this.h,this.sky.naturalWidth&&l.drawImage(this.sky,0,0,this.w,this.sky.clientHeight),this.lite||this.renderer.render(this.scene,this.cam),l.drawImage(this.canvas,0,0,this.w,this.h),c.hidden=!1,this.wipe={old:c,c:l,originX:d,originY:p,age:0},this.setCourt(e)}paintTransition(e){if(!this.wipe||e<=0)return;let{old:t,c:i,originX:n,originY:s}=this.wipe;this.wipe.age+=e;let a=ye(this.wipe.age/.53,0,1),o=Math.hypot(this.w,this.h)*Math.pow(a,1.48);if(a===1){this.cancelTransition();return}i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(n,s,o,0,ai),i.fill(),i.restore(),i.save(),i.shadowBlur=24,i.shadowColor=this.theme.spark,i.globalAlpha=.83*(1-a),zr(i,n,s,o,o,this.theme.spark,12),zr(i,n,s,o*.99,o*.99,"white",3),i.restore()}resize(e=(t=>(t=this.quality)!==null&&t!==void 0?t:1)()){this.quality=e,this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let t=Math.min(window.devicePixelRatio||1,1.65,(this.software?1080:1860)/this.w)*e;this.lite||(this.renderer.setPixelRatio(t),this.renderer.setSize(this.w,this.h,!1));let i=Math.min(window.devicePixelRatio||1,2,2130/Math.max(this.w,this.h)),n=Math.round(this.w*i),s=Math.round(this.h*i);this.fx.width!==n&&(this.fx.width=n),this.fx.height!==s&&(this.fx.height=s),this.ctx.setTransform(i,0,0,i,0,0),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.lite&&(this.canvas.width=this.fx.width,this.canvas.height=this.fx.height,this.cam.aspect=ye(this.w/this.h,1.69,2.4),this.cam.position.set(0,4.41,21.24),this.cam.rotation.x=-.207,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.paintPlate())}paintPlate(){if(!this.plate.complete||!this.plate.naturalWidth){this.canvas2d&&this.w&&this.paintFallbackCourt();return}let e=this.plate,t=e.naturalWidth*this.cam.aspect/2.4;this.canvas2d.clearRect(0,0,this.canvas.width,this.canvas.height),this.canvas2d.drawImage(e,(e.naturalWidth-t)/2,0,t,e.naturalHeight,0,0,this.canvas.width,this.canvas.height),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}paintFallbackCourt(){let e=this.canvas2d,t=this.canvas.width,i=this.canvas.height,n=this.project(0,0,-16)[1]/this.h*i,s=e.createLinearGradient(0,n,0,i);s.addColorStop(0,"#1d4e89"),s.addColorStop(1,"#0d2c5c"),e.fillStyle=s,e.fillRect(0,n,t,i-n);let a=t/this.w,o=i/this.h,c=(l,h,u,d)=>{let p=this.project(l,0,h),f=this.project(u,0,d);e.beginPath(),e.moveTo(p[0]*a,p[1]*o),e.lineTo(f[0]*a,f[1]*o),e.stroke()};e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=Math.max(2,i*.004),c(-5.5,-11,5.5,-11),c(-5.5,11,5.5,11),c(-5.5,-11,-5.5,11),c(5.5,-11,5.5,11),c(-4.1,-6.4,4.1,-6.4),c(-4.1,6.4,4.1,6.4),c(0,-6.4,0,6.4),c(-6.2,0,6.2,0),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}drawSilhouette(e,t,i,n,s,a,o){let c=s*1.9,l=n*1.1;e.save(),e.translate(t,i),e.fillStyle="rgba(4,22,55,.45)",e.beginPath(),e.ellipse(0,0,n*.62,s*.155,0,0,ai),e.fill(),e.scale(o,1),e.fillStyle=a===1?"#ff5d73":"#39c2ff",e.strokeStyle=a===1?"#ff5d73":"#39c2ff",e.lineCap="round",e.beginPath(),e.arc(0,-c*.92,c*.11,0,ai),e.fill(),e.lineWidth=c*.13,e.beginPath(),e.moveTo(0,-c*.8),e.lineTo(0,-c*.42),e.stroke(),e.lineWidth=c*.09,e.beginPath(),e.moveTo(0,-c*.42),e.lineTo(-l*.34,0),e.moveTo(0,-c*.42),e.lineTo(l*.34,0),e.moveTo(0,-c*.72),e.lineTo(-l*.42,-c*.48),e.moveTo(0,-c*.72),e.lineTo(l*.5,-c*.58),e.stroke(),e.lineWidth=Math.max(2,c*.025),e.strokeStyle="#eaffb0",e.beginPath(),e.ellipse(l*.72,-c*.66,l*.3,c*.17,-.6,0,ai),e.stroke(),e.restore()}drawActors(e){let t=this.ctx;for(let i of[e.cpu,e.p]){let n=i.side,s=this.actors[n===1?0:1],a=n===1?e.opt.hand:1;if(s.failed||!s.complete||!s.naturalWidth){let[_,x]=this.project(i.x,0,i.z),[y]=this.project(i.x+1,0,i.z);this.drawSilhouette(t,_,x,y-_,(x-this.project(i.x,2,i.z)[1])/1.91,n,a);continue}let[o,c]=this.project(i.x,0,i.z),[l]=this.project(i.x+1,0,i.z),h=l-o,u=(c-this.project(i.x,2,i.z)[1])/1.91,d=e.phase==="point"&&e.winner===n&&e.t>.18&&e.t<.66,p=Math.floor(e.clock*7)%8;if(d)p=92+Math.floor((e.t-.18)/.06);else if(i.hitAge<.555||i.wind>.08){let _=i.hitAge<.555,x=(_&&i.swingSide||i.sideHit)*n*a,y=i.overhead||i.serve&&(e.phase==="toss"||_),T=y?72:i.lob?100:i.volley?140:32,E=_?7+Math.min(12,Math.floor(i.hitAge/.043)):i.drive>0?3+Math.min(4,Math.round(i.drive*4)):ye(Math.ceil(i.wind*4)-1,0,3);p=T+(!y&&x<0?20:0)+E}else Math.hypot(i.dx,i.dz)>.45&&(p=8+(i.dx*a>0?12:0)+Math.floor(i.step*6/kr)%12);let f=s.naturalWidth/12,g=s.naturalHeight/15,m=p%12*f,v=Math.floor(p/12)*g;t.save(),t.translate(o,c),t.fillStyle="#04163760",t.beginPath(),t.ellipse(0,0,h*.62,u*.155,0,0,ai),t.fill(),t.save(),t.transform(a*.67,-.035,.55,-.32,0,0),t.globalAlpha=.18,t.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),t.restore(),t.scale(a,1),t.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),t.restore()}}project(e,t,i){{let n=el(e,t,i).project(this.cam);return[(1+n.x)*this.w*.5,(1-n.y)*this.h*.5]}}event(e,t,i){if(e==="setup"){this.clear();return}if(e==="hit"){this.trail=[],this.kick=t.side===1?t.q*.072:0,this.pulses.push({age:0,position:t.position,hit:!0,strength:t.side===1?t.q:.45});let n=t.side<0?"#94e8ff":t.q>.73?"#e4ff3f":"#fff";this.burst(t.position,n,t.side===1?Math.round(6+21*t.q):7)}else e==="bounce"?this.pulses.push({age:0,position:{x:t.x,y:.02,z:t.z},good:t.good}):e==="point"&&t.winner===1&&this.burst(i.ball,this.theme.spark,34)}burst(e,t,i){for(let n=0;n<i;n++){let s=Math.random()*ai,a=.13+Math.random()*.38;this.flares.push({position:e,age:0,color:t,dx:a*cg(s),dy:a*qs(s),life:.17+Math.random()*.36})}}render(e,t,i){let{w:n,h:s,cam:a,ctx:o}=this;if(o.clearRect(0,0,n,s),this.lite){o.save();try{this.drawActors(e)}catch(u){o.restore(),this.fx.width=this.fx.width;let d=this.fx.width/n;o.setTransform(d,0,0,d,0,0);for(let p of this.actors)p.failed=!0;this.drawActors(e),console.warn("Player image unavailable",u)}o.restore()}else{let u=n/s,d=i.still?0:this.kick;this.kick*=Math.exp(-t*14);let p=u<1.72?(1.72/u-1)*8:0,f=i.still?0:hg(1-ye(e.clock/1.45,0,1),3);a.position.set(0,4.41+p*.36+f*.75,21.24+p+f*2.6-d),a.rotation.x=-.207-f*.046,a.fov=36+Math.max(0,1.25-u)*18,a.updateProjectionMatrix(),a.updateMatrixWorld();let g=this.project(0,0,-16)[1];if(this.sky.style.height=g+1+"px",this.p.pose(e.p,e,e.opt.hand),this.cpu.pose(e.cpu,e,1),this.feet[0].position.set(e.p.x,.008,e.p.z),this.feet[1].position.set(e.cpu.x,.008,e.cpu.z),this.surround.pulse(this.index,e.phase==="point"&&e.winner===1?Math.max(0,qs(e.t*5)):0),this.renderer.render(this.scene,a),!this.blankChecked&&(this.blankFrames=(this.blankFrames||0)+1,this.blankFrames>=30)){this.blankChecked=!0;try{let m=this.renderer.getContext(),v=new Uint8Array(4),_=0;for(let x=1;x<=4;x++)m.readPixels(Math.floor(m.drawingBufferWidth*x/5),Math.floor(m.drawingBufferHeight*.25),1,1,m.RGBA,m.UNSIGNED_BYTE,v),v[3]>8&&_++;!_&&window.__rallyGraphicsBlank&&window.__rallyGraphicsBlank()}catch(m){}}}let c=s/780,l=this.project(0,0,-16)[1],h=e.phase==="point"&&e.winner===1;if(!i.still){let u=e.clock;for(let d of this.motes){let p=(d.x+.028*qs(u+d.a)+.055*u*d.speed)%1,f=(d.y+u*d.speed)%1;!h&&p>.165&&p<.835&&f>.26||(o.save(),o.translate(p*n,f*s),o.rotate(d.a+u*2),o.globalAlpha=(.3+.23*qs(d.a+u*2))*(h?1:.76),o.fillStyle=this.theme.spark,o.beginPath(),o.ellipse(0,0,d.r*c*(this.index===2?2.2:1),d.r*c*.65,0,0,ai),o.fill(),o.restore())}if(h){let d=e.t/1.72,p=o.createLinearGradient(0,0,0,l),f=parseInt(this.theme.spark.slice(1),16),g="rgba("+(f>>16)+","+(f>>8&255)+","+(f&255)+",";p.addColorStop(0,g+".416)"),p.addColorStop(1,g+"0)"),o.globalAlpha=Math.max(0,qs(kr*d)),o.fillStyle=p,o.fillRect(0,0,n,l),o.globalAlpha=1}}if(e.target!=null&&!["point","end"].includes(e.phase)){let u=e.target*Xi.x;this.mark(u,Xi.z,Xi.rx,Xi.rz,"#deff4c",.42)}if(i.guide&&e.incoming&&e.f&&e.t<e.f.time&&this.mark(e.f.x,e.f.z,.28+.34*(1-e.t/e.f.time),.42,"#fbff91",.22),e.ball&&!["point","end","fault"].includes(e.phase)&&this.drawBall(e,t,i),i.still?(this.cancelTransition(),this.pulses.length=0,this.flares.length=0):this.paintTransition(t),!i.still){this.pulses=this.pulses.filter(u=>(u.age+=t)<.36);for(let u of this.pulses){let{x:d,y:p,z:f}=u.position,g=u.age/.36;o.globalAlpha=1-g;let[m,v]=this.project(d,p,f),_=(u.hit?(6+39*g)*(.58+.82*u.strength):5+47*g)*c*18/(a.position.z-f);zr(o,m,v,_,_*(u.hit?1:.36),u.hit?u.strength>.8?"#e4ff3f":"#ffffdb":u.good?"#c8ff64":"#ff7861",2.1*c)}this.flares=this.flares.filter(u=>(u.age+=t)<u.life);for(let u of this.flares){let{x:d,y:p,z:f}=u.position,[g,m]=this.project(d,p,f),v=u.age/u.life,_=s*u.age*13/(a.position.z-f);o.globalAlpha=1-v,o.strokeStyle=u.color,o.lineWidth=2.6*c,o.beginPath(),o.moveTo(g+u.dx*_,m+u.dy*_+v*v*18),o.lineTo(g+u.dx*_*.76,m+u.dy*_*.76+v*v*18),o.stroke()}o.globalAlpha=1}}mark(e,t,i,n,s,a){let[o,c]=this.project(e,0,t),l=this.ctx,h=this.project(e+i,0,t)[0]-o,u=this.project(e,0,t+n)[1]-c;l.globalAlpha=a,l.fillStyle=s,l.beginPath(),l.ellipse(o,c,h,u,0,0,ai),l.fill(),l.globalAlpha=1,zr(l,o,c,h,u,s,1.6),zr(l,o,c,h*.48,u*.48,"#ffffff90",1)}drawBall(e,t,i){let{x:n,y:s,z:a}=e.ball,[o,c]=this.project(n,s,a),[l,h]=this.project(n,.02,a),u=this.ctx,d=this.h/780,p=ye(this.project(n+.105,s,a)[0]-o,6*d,15*d);if(u.fillStyle="rgba(3,9,33,"+ye(.55-s*.12,.12,.5)+")",u.beginPath(),u.ellipse(l,h,p*1.13,p*.41,0,0,ai),u.fill(),this.trail=this.trail.filter(g=>e.clock-g.t<.107),!i.still)for(let g of this.trail){let m=ye(1-(e.clock-g.t)/.107,0,1);u.lineWidth=p*1.25*m,u.strokeStyle="rgba(239,255,94,"+.16*m+")",u.beginPath(),u.moveTo(g.x,g.y),u.lineTo(o,c),u.stroke()}t>0&&this.trail.push({t:e.clock,x:o,y:c}),u.save(),u.translate(o,c),u.shadowColor="#ebff55",u.shadowBlur=p*1.36;let f=u.createRadialGradient(-p*.34,-p*.4,0,0,0,p);if(f.addColorStop(0,"#ffffbf"),f.addColorStop(.5,"#f2ff15"),f.addColorStop(1,"#bad60a"),u.fillStyle=f,u.beginPath(),u.arc(0,0,p,0,ai),u.fill(),u.shadowBlur=0,u.lineWidth=1,u.strokeStyle="#47420a94",u.stroke(),u.rotate(e.clock*8),u.strokeStyle="#ffffed",u.lineWidth=p*.124,u.beginPath(),u.moveTo(-.87*p,.4*p),u.bezierCurveTo(.2*p,1.1*p,-.2*p,-1.1*p,.87*p,-.4*p),u.stroke(),u.restore(),i.guide&&e.left<.69&&!e.missed&&!(e.phase==="toss"&&e.server===-1)){let g=ye(Math.abs(e.left-.065)/.64,0,1);zr(u,o,c,p+(8+g*36)*d,p+(8+g*36)*d,e.timing?e.left<-.01?"#ff9866":Math.abs(e.left-.065)<.058?"#fff":"#e6ff36":"#ffffffbd",3*d)}}};var il=r=>{var e;return r&&Number.isFinite(r.x+r.y)&&((e=r.visibility)!==null&&e!==void 0?e:1)>.44&&r.x>0&&r.x<1&&r.y>0&&r.y<1},nl=class{constructor(){this.reset()}reset(e=-1e3){this.point=null,this.target=null,this.committed=null,this.ready=e+450,this.time=-1/0,this.since=0}move(e,t){let i=ye(.5+e.x/e.width*.69,.024,.976),n=ye(.5-e.y/e.width*.63,.024,.976);if(t-this.time>260||!this.point)this.point={x:i,y:n},this.target=null,this.since=t;else{let s=this.point,a=Math.hypot(i-s.x,n-s.y),o=1-Math.exp(-(t-this.time)/(a>.08?42:98));s.x+=(i-s.x)*o,s.y+=(n-s.y)*o}return this.time=t,this.point}dwell(e,t){if(this.target!==e&&(this.target=e,this.since=t),this.committed!==e&&(this.committed=null),!e||this.committed||t<this.ready)return 0;let i=ye((t-Math.max(this.since,this.ready))/1050,0,1);return i===1&&(this.committed=e),i}};function Ch(r,e=1,t=4/3){if(!r||!il(r[11])||!il(r[12]))return null;let i=e===1?16:15,n=r[i],s=r[i-2],a=r[11],o=r[12];if(!il(n))return null;let c=(a.x+o.x)/2,l=(a.y+o.y)/2,h=Math.hypot(o.x-a.x,(o.y-a.y)/t);return h<.048||h>.7?null:{width:h,cx:c,cy:l,x:c-n.x,y:(l-n.y)/t,z:((a.z||0)+(o.z||0))/2-(n.z||0),elbow:il(s)?c-s.x:0,px:1-n.x,py:n.y,raise:(l-n.y)/t/h}}function Rh(r,e){let t=r[0],i=r[r.length-1],n=i.x-t.x,s=i.y-t.y,a=s>=e&&s>Math.abs(n)*2.25,o=Math.hypot(n,s),c=0;if(!a&&Math.abs(n)>=e)for(let h of r){let u=(h.x-t.x)/n;u>.12&&u<.88&&(c=Math.max(c,Math.abs(h.y-t.y-u*s)*Math.abs(n)/o))}let l=c>Math.max(e*.28,o*.16);return{lift:a,cross:l,dir:a&&Math.abs(n)<s*.55?0:Math.sign(n)}}function gp(r,e,t,i,n,s=!1){return r.pending={gesture:e,path:t,min:i,frame:s,until:n+210},Ph(r,null,n),e}function Ph(r,e,t){let i=r.pending;if(!i||t>i.until){r.pending=null;return}let{path:n,min:s,frame:a,gesture:o}=i;e&&n.push(e);let c=n[0],l=n[n.length-1],h=a?.1:s/.46,u=0,d=0,p=0,f=0,g=0,m=0;for(let T=1;T<n.length;T++){let E=n[T],P=n[T-1];u=Math.max(u,Math.abs(E.x-c.x)),d=Math.max(d,E.y-c.y),p+=Math.max(0,P.y-E.y),E.y-P.y>.09*h&&m++;let U=z=>Math.hypot(E.x-z.x,E.y-z.y,a?0:(E.z-z.z)*.45);f=Math.max(f,U(c));let I=T-1;for(;I>0&&E.t-n[I].t<65;)I--;g=Math.max(g,U(n[I])*1e3/Math.max(a?45:60,E.t-n[I].t))}let v=ye(f/h/(a?3.15:2.05),0,1),_=ye(g/h/(a?22:12),0,1);o.power=ye(.09+.49*v+.42*_,.16,1),o.range=f;let x=l.y-c.y,y=l.x-c.x;o.lift=m>=2&&l.t-c.t>=80&&x>h*(a?1.45:.92)&&u<x*.36&&p<x*.16&&d-x<x*.1,o.cross=!o.lift&&Math.abs(y)>Math.max(s*1.6,Math.abs(x)*1.2)&&Rh(n,s).cross,o.dir=o.lift?0:Math.abs(y)>Math.max(.25*h,Math.abs(x)*.42)?Math.sign(y):0}var rl=class{constructor(){this.scale=0,this.gain=1,this.reset()}reset(){this.queue=[],this.pending=null,this.idle=!0,this.last=-1e5,this.previous=null,this.slowAt=0}read(e,t,i=!1){if(!e){this.queue=[],this.pending=null,this.previous=null;return}(!this.previous||t-this.previous.t>340)&&(this.queue=[],this.pending=null,this.previous=null,this.scale=e.width),this.scale=.95*this.scale+.05*ye(e.width,this.scale*.73,this.scale*1.22);let n=this.scale,s=this.previous,a={t,x:e.x/n,y:e.y/n,z:e.z/n,e:e.elbow/n};if(s){if(t<=s.t)return;let x=ye((t-s.t)/54,.45,.93);for(let y of["x","y","z","e"])a[y]=s[y]+x*(a[y]-s[y])}for(this.previous=a,this.queue.push(a);this.queue.length>2&&t-this.queue[0].t>205;)this.queue.shift();if(!s)return;let o=Math.hypot(a.x-s.x,a.y-s.y)*1e3/Math.max(t-s.t,20);if(!this.idle){Ph(this,a,t),o>1.85&&(this.slowAt=t),t-this.last>450&&t-this.slowAt>85&&(this.idle=!0,this.queue=[a]);return}let c=this.queue[0],l=(t-c.t)/1e3;if(l<.055||a.y<-1.42||a.y>1.75)return;let h=a.x-c.x,u=a.y-c.y,d=a.z-c.z,p=a.e-c.e,f=(i?.3:.46)/this.gain,g=Math.abs(h)>f&&Math.abs(h)/l>(i?1.84:2.42),m=d>.34&&u>f*.58&&u/l>1.36,v=u>f*1.25&&u/l>2.75;if(!(g||m||v)||Math.abs(h)>(l>.14&&Math.abs(p)>.24?3.65:2.65)||Math.abs(u)>2.55||Math.abs(p)<.025&&Math.abs(h)<f*1.42&&!m&&!v)return;this.idle=!1,this.last=this.slowAt=t;let _=Math.abs(h)>Math.max(.27,Math.abs(u)*.59)?Math.sign(h):0;return gp(this,{dir:_,side:Math.abs(c.x)>.31?Math.sign(c.x):-_},this.queue.slice(),f,t)}},sl=class{constructor(e=96,t=72){this.w=e,this.h=t,this.prev=new Uint8Array(e*t),this.curr=new Uint8Array(e*t),this.time=-1/0,this.last=-1/0,this.first=null,this.activity=0}read(e,t,i=!1){let{prev:n,curr:s,w:a,h:o}=this,c=0,l=0,h=0,u=0;for(let y=0;y<s.length;y++){let T=y*4;s[y]=e[T]+e[T+1]*2+e[T+2]>>2,u+=s[y]-n[y]}u/=s.length;for(let y=3;y<o*.89;y++)for(let T=3;T<a-3;T++){let E=y*a+T,P=s[E]-n[E];Math.abs(P-u)<23||Math.abs(P)<Math.abs(u)*.5||(c++,l+=T,h+=y)}this.curr=n,this.prev=s;let d=t-this.time;this.time=t;let p=c/(a*o);if(this.activity=Math.min(1,p/.055),d>380||p>.39){this.pending=null,this.first=null,this.activity=0;return}if(p<(i?.003:.006)){this.first&&t-this.first.t>130&&(this.first=null);return}let f=1-l/(c*a),g=h/(c*o),m={x:f,y:-g,t};if(Ph(this,m,t),!this.first||t-this.first.t>290){this.path=[m],this.first={x:f,y:g,t};return}this.path.push(m);let v=f-this.first.x,_=g-this.first.y;if(t-this.first.t<38||t-this.last<550||Math.hypot(v,_)<.034&&p<(i?.012:.021))return;let x=this.first.x-.5;return this.first=null,this.last=t,gp(this,{side:Math.abs(x)>.085?Math.sign(x):-Math.sign(v)},this.path.slice(),.055,t,!0)}};function pg(r){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)return navigator.mediaDevices.getUserMedia(r);let e=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia;if(e)return new Promise((i,n)=>e.call(navigator,r,i,n));let t=new Error("mediaDevices \u4E0D\u5B58\u5728");return t.name="NotSupportedError",Promise.reject(t)}function fg(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia)}var al=class{constructor(e,t,i){this.video=e,this.onFrame=t,this.onError=i,this.reader=new rl,this.hand=1,this.id=0,this.active=!1}stop(){var e,t;this.id++,this.opening=!1,clearTimeout(this.hint),clearTimeout(this.playCheck),this.cancelWait&&this.cancelWait(),this.cancelWait=null,this.reader.reset(),this.active=!1,this.busy=!1,(e=this.stream)===null||e===void 0||e.getTracks().forEach(i=>i.stop()),this.stream=null,this.video.srcObject=null,(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.simple=!1,this.flow=null,this.surface=null,clearTimeout(this.loop),clearTimeout(this.timeout),clearTimeout(this.frameWatch)}suspend(e){var t;this.reader.reset(),(t=this.stream)===null||t===void 0||t.getVideoTracks().forEach(i=>{i.enabled=!e}),e||(this.frameAt=performance.now(),this.stream&&this.video.paused&&this.playVideo())}useSimple(){var e,t;if(!((e=this.stream)!==null&&e!==void 0&&e.active)||this.video.readyState<2)return!1;this.id++,clearTimeout(this.timeout),clearTimeout(this.loop),(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.busy=!1,this.flow=new sl;let i=document.createElement("canvas");i.width=this.flow.w,i.height=this.flow.h,this.surface=i.getContext("2d",{willReadFrequently:!0}),this.opening=!1,this.cancelWait&&this.cancelWait(),this.cancelWait=null,clearTimeout(this.playCheck),this.requestedSimple=this.simple=this.active=!0,this.previousFrame=-1,this.latency=0;let n=this.id;this.stream.getVideoTracks()[0].onended=()=>{n===this.id&&this.onError("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")};let s=this.id;return clearTimeout(this.frameWatch),this.frameWatch=setTimeout(()=>{s===this.id&&this.simple&&(this.stop(),this.onError("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762\uFF08\u9996\u5E27\u8D85\u65F6\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"))},1e4),this.capture(this.id),!0}playVideo(){let e=this.video;e.muted=!0,e.playsInline=!0;let t=e.play();t&&t.catch&&t.catch(()=>{})}async start(e=!1,t=!1){this.stop(),this.requestedSimple=e,this.requestedBasic=t,this.opening=!0;let i=this.id,n=o=>{i===this.id&&this.onStatus&&this.onStatus(o)},s=o=>{i===this.id&&(this.stop(),this.onError(o))};if(window.isSecureContext===!1)return s("\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7684 HTTPS \u7F51\u5740\uFF0C\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u7533\u8BF7\u6444\u50CF\u5934\u3002");let a=document.permissionsPolicy||document.featurePolicy;if(a&&a.allowsFeature&&!a.allowsFeature("camera"))return s("\u5F53\u524D\u9875\u9762\u7981\u6B62\u8C03\u7528\u6444\u50CF\u5934\u3002\u8BF7\u5728 Chrome \u72EC\u7ACB\u6807\u7B7E\u9875\u6253\u5F00\u6E38\u620F\u3002");if(!fg())return s("\u6B64\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7F51\u5740\u3002");try{n("\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934 \xB7 \u8BF7\u5728\u5F39\u7A97\u4E2D\u5141\u8BB8");let o=async d=>{let f=await pg({audio:!1,video:d});return i!==this.id?(f.getTracks().forEach(g=>g.stop()),null):f},c=()=>{i!==this.id||this.stream||(n("\u4ECD\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u54CD\u5E94 \xB7 \u672A\u5F39\u7A97\u53EF\u8BD5\u9ED8\u8BA4\u955C\u5934"),this.onPrompt&&this.onPrompt("pending"),navigator.permissions&&navigator.permissions.query&&navigator.permissions.query({name:"camera"}).then(d=>{if(!(i!==this.id||this.stream)){if(d.state==="denied")return s("\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u5E94\u7528\u6743\u9650\u548C\u6D4F\u89C8\u5668\u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u76F8\u673A\u3002");d.state==="granted"&&n("\u7F51\u7AD9\u6743\u9650\u5DF2\u5141\u8BB8 \xB7 \u7B49\u5F85\u7CFB\u7EDF\u6253\u5F00\u955C\u5934")}}).catch(()=>{}))};this.hint=setTimeout(c,4500);let l;try{l=await o(t?!0:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}})}catch(d){if(i!==this.id)return;if(!t&&["OverconstrainedError","ConstraintNotSatisfiedError","NotFoundError","TypeError","NotReadableError","AbortError"].includes(d.name))n("\u524D\u7F6E\u955C\u5934\u6CA1\u6709\u5C31\u7EEA \xB7 \u6B63\u5728\u5C1D\u8BD5\u9ED8\u8BA4\u955C\u5934"),l=await o(!0);else throw d}if(!l)return;if(i===this.id&&clearTimeout(this.hint),i!==this.id){l.getTracks().forEach(d=>d.stop());return}this.stream=l,this.onPrompt&&this.onPrompt("stream"),n("\u5DF2\u62FF\u5230\u6444\u50CF\u5934\uFF0C\u6B63\u5728\u6253\u5F00\u753B\u9762\u2026");try{this.video.srcObject=l}catch(d){}if(this.video.srcObject!==l)try{this.video.src=URL.createObjectURL(l)}catch(d){}if(document.hidden&&this.suspend(!0),l.getVideoTracks()[0].onended=()=>s("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"),this.playVideo(),await new Promise((d,p)=>{this.cancelWait=d;let f=0,g=()=>{if(i!==this.id)return d();if(!document.hidden){if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return d();if(f+=150,f===3e3&&this.onPrompt&&this.onPrompt("play"),f>=15e3)return p(new Error("\u955C\u5934\u5DF2\u6388\u6743\uFF0C\u4F46\u6CA1\u6709\u9001\u6765\u753B\u9762\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u76F8\u673A\u7684\u5E94\u7528\uFF0C\u518D\u8BD5\u9ED8\u8BA4\u955C\u5934\u3002"))}this.playCheck=setTimeout(g,150)};g()}),i!==this.id)return;if(this.cancelWait=null,this.opening=!1,e||typeof createImageBitmap!="function")return this.useSimple()?void 0:s("\u6444\u50CF\u5934\u753B\u9762\u672A\u5C31\u7EEA\uFF0C\u514D\u6821\u51C6\u6A21\u5F0F\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002");n("\u6B63\u5728\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026"),this.timeout=setTimeout(()=>s("\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u8D85\u65F6\uFF08worker \u672A\u5C31\u7EEA\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),15e3);let h=globalThis.rallyVision?globalThis.rallyVision():void 0,u=this.worker=new Worker(h&&h.worker||"src/pose-worker.js");u.onerror=d=>s("\u52A8\u4F5C\u8BC6\u522B\u542F\u52A8\u5931\u8D25"+(d&&d.message?"\uFF08"+d.message+"\uFF09":"")+"\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),u.onmessage=({data:d})=>{if(i!==this.id)return;if(d.error){console.error(d.error),s("\u59FF\u6001\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF08"+String(d.error).slice(0,120)+"\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002");return}if(d.ready){clearTimeout(this.timeout),this.active=!0,this.latency=0,this.fps=0,this.frameAt=performance.now(),this.previousFrame=-1,this.capture(i);return}if(this.busy=!1,document.hidden)return;let p=performance.now();this.latency=this.latency*.8+(p-d.stamp)*.2,this.fps=.85*this.fps+.15*(1e3/Math.max(p-this.frameAt,16)),this.frameAt=p;let f=this.video.videoWidth/this.video.videoHeight,g=Ch(d.lm,this.hand,f),m=Ch(d.lm,-this.hand,f),v=this.reader.read(g,d.stamp,this.compact);this.onFrame({lm:d.lm,a:g,other:m,swing:v,stamp:d.stamp,now:p})},u.postMessage({init:!0,assets:h})}catch(o){let c={NotAllowedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",PermissionDeniedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",DevicesNotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotReadableError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",TrackStartError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotSupportedError:"\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"}[o.name];s(c||"\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\uFF1A"+(o.step?o.step+"\u8D85\u65F6":o.message||"\u672A\u77E5\u9519\u8BEF")+"\uFF08"+(o.name||"Error")+"\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002")}}async capture(e){if(e!==this.id)return;this.loop=setTimeout(()=>this.capture(e),16);let t=this.video;if(document.hidden||this.busy||t.readyState<2||this.previousFrame===t.currentTime)return;this.previousFrame=t.currentTime,this.busy=!0;let i=performance.now();try{if(this.simple){let{w:s,h:a}=this.flow;this.surface.drawImage(t,0,0,s,a);let o=this.flow.read(this.surface.getImageData(0,0,s,a).data,i,this.compact);clearTimeout(this.frameWatch),this.busy=!1,this.onFrame({simple:!0,swing:o,activity:this.flow.activity,now:i});return}let n=await createImageBitmap(t);if(e!==this.id){n.close();return}if(document.hidden){n.close(),this.busy=!1;return}this.worker.postMessage({frame:n,stamp:i},[n])}catch(n){e===this.id&&(this.busy=!1)}}};var ol=class{constructor(){this.enabled=!0,this.court=0}unlock(){if(!(!this.enabled||!window.AudioContext)){if(!this.ctx){let e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=this.master=e.createGain();t.gain.value=.58;let i=e.createDynamicsCompressor();t.connect(i),i.connect(e.destination);let s=(this.noise=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate)).getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}mute(e){this.enabled=!e,this.master&&this.master.gain.setTargetAtTime(e?0:.58,this.ctx.currentTime,.022)}tick(e,t,i,n,s=0,a=0,o=!1){if(!this.ctx||!this.enabled)return;let c=this.ctx,l=c.currentTime+s,h=c.createStereoPanner(),u=c.createGain();h.pan.value=Math.max(-.8,Math.min(.8,a*.14)),u.connect(h),h.connect(this.master),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(n,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+i);let d=o?c.createBufferSource():c.createOscillator(),p=d.frequency;if(o){d.buffer=this.noise;let f=c.createBiquadFilter();f.type="bandpass",f.Q.value=.75,d.connect(f),f.connect(u),p=f.frequency}else d.connect(u);p.setValueAtTime(e,l),p.exponentialRampToValueAtTime(t,l+i),d.start(l),d.stop(l+i+.01)}play(e,t={}){if(!(!this.enabled||!this.ctx)){if(e==="hit"){let i=t.position.x,n=(t.side===1?1:.6)*(.24+.88*t.q);if(this.tick(195+t.q*212,81,.143,.7*n,0,i),this.tick(1220+1050*t.q,343,.085,.73*n,0,i,!0),this.tick(658,310,.076,.18*n,.005,i),t.side===1&&t.q>.5){let s=(t.q-.5)*2;this.tick(172,68,.105,.46*s,0,i),this.tick(3380,950,.042,.34*s,.002,i,!0)}this.court!==1&&this.tick(1050,120,.32,.113*n,this.court===0?.127:.071,-i,!0)}e==="bounce"&&(this.tick(412,117,.131,.29,0,t.x),this.tick(1290,510,.06,.23,0,t.x,!0)),(e==="early"||e==="armed")&&this.tick(564,2730,.155,.12,0,0,!0),e==="toss"&&this.tick(218,652,.16,.09),e==="click"&&this.tick(920,530,.078,.16),e==="swap"&&(this.tick(469,2300,.23,.16,0,0,!0),this.tick(681,421,.123,.18,.04)),(e==="fault"||e==="point"&&t.winner===-1)&&this.tick(191,71,.36,.25),e==="point"&&t.winner===1&&(this.tick(540,1610,.41,.21),this.tick(1700,530,.96,.22,0,0,!0),this.court===1&&this.tick(197,414,1.28,.17,.096),this.court===2&&this.tick(1898,1878,.9,.095,.13))}}};async function vp(r,e){let t=document.createElement("canvas");t.width=1600,t.height=1e3;let i=t.getContext("2d"),n=(v,_,x,y,T="white",E="800",P=!1)=>{i.fillStyle=T,i.font=(P?"italic ":"")+E+" "+y+'px "Segoe UI","Microsoft YaHei",sans-serif',i.fillText(v,_,x)},s=[...r].sort((v,_)=>_.stats.best-v.stats.best)[0],a=s.court,o=Wt[a],c=document.querySelectorAll("#covers img")[a];c.decode&&await c.decode().catch(()=>{}),i.fillStyle="#091833",i.fillRect(0,0,1600,1e3),c.naturalWidth&&i.drawImage(c,0,0,1600,900);let l=i.createLinearGradient(0,0,1100,0);l.addColorStop(0,"rgba(4,19,45,.93)"),l.addColorStop(1,"rgba(3,21,57,0)"),i.fillStyle=l,i.fillRect(0,0,1600,900),l=i.createLinearGradient(0,420,0,850),l.addColorStop(0,"rgba(6,21,50,0)"),l.addColorStop(1,"#091833"),i.fillStyle=l,i.fillRect(0,420,1600,480);let h="#dcff40",u="#c5dbef";n("RALLY TRIP    /    \u6325\u62CD\u53BB\u65C5\u884C",80,96,34,h,"900",!0),n(e==="warp"?"\u4E00\u7403\u7A7F\u8D8A":e==="tour"?"\u73AF\u7403\u8D5B\u7EAA\u5FF5":o.name,72,275,106,"white","900",!0),n(e==="tour"?r.map(v=>Wt[v.court].name).join("   /   "):o.en+"    \xB7    "+o.tag,80,349,32);let d=v=>r.reduce((_,x)=>_+x.stats[v],0),p=Math.round(d("hits")*100/Math.max(1,d("tries"))),f=e==="warp"?s.stats.points+"":e==="practice"?s.stats.legalReturns+" / 10":e==="tour"?r.filter(v=>v.won).length+" / "+r.length:s.scores.join(" : ");n(f,75,590,142,h,"900",!0),n(e==="warp"?"\u603B\u5206 \xB7 "+s.stats.streak+" \u8FDE\u51FB \xB7 \u7A7F\u8D8A "+s.stats.portals+" \u6B21":e==="practice"?"\u56DE\u5230\u754C\u5185":e==="tour"?"\u83B7\u80DC\u7AD9\u6570":"\u6700\u7EC8\u6BD4\u5206",84,655,34),(e==="quick"||e==="tour")&&r.filter(v=>v.won).reverse().forEach((v,_)=>{i.save(),i.translate(1440-_*151,609+_%2*21),i.rotate(.24-_*.21),i.shadowBlur=20,i.shadowColor="rgba(0,0,0,.6)",i.shadowOffsetY=10,i.drawImage(Pl(v.court),-94,-94,188,188),i.restore()});let g=[e==="practice"?["\u76EE\u6807\u547D\u4E2D",s.stats.targets+" / 6"]:["\u6700\u957F\u76F8\u6301",s.stats.best+" \u62CD"],[e==="practice"?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387",p+"%"],["\u5B8C\u7F8E\u51FB\u7403",d("perfect")+" \u6B21"],["\u6700\u5FEB\u51FA\u7403",Math.max(...r.map(v=>v.stats.fast))+" km/h"]];i.fillStyle="rgba(255,255,255,.33)",i.fillRect(80,740,1440,2),g.forEach(([v,_],x)=>{n(v,84+x*376,816,30,u),n(_,78+x*376,891,58)}),n("TENNIS   /   TRAVEL LOG                                         "+new Date().toLocaleDateString("zh-CN"),80,959,23,u);let m=document.createElement("a");m.download="\u6325\u62CD\u53BB\u65C5\u884C-"+o.name+".png",m.href=t.toDataURL("image/png"),m.click()}function mg(r){let{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o}=r;return{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o,server:r.server,portals:r.stats.portals,ball:r.ball?ut({},r.ball):null,p:ut({},r.p),cpu:ut({},r.cpu),opt:{hand:r.opt.hand},left:99,target:null,incoming:!1}}var ll=class{constructor(){this.reset()}reset(){this.best=null,this.rating=-1,this.pending=[],this.nextTick=0,this.speed=.65,this.paused=!1,this.position=0,this.frames=null}sample(e,t=!1){if(!(!t&&e.clock<this.nextTick))for(this.nextTick=e.clock+1/70,this.pending.push(mg(e));this.pending[0].clock<e.clock-8.8;)this.pending.shift()}event(e,t){if(e==="setup"||e==="fault"){this.pending=[],this.nextTick=0;return}if((e==="hit"||e==="bounce")&&this.sample(t,!0),e==="point"&&t.rally>0&&this.pending.length>1){this.sample(t,!0);let i=t.rally+(t.winner===1?8:0)+(t.reason==="\u5236\u80DC\u5206"?3:0);i>=this.rating&&(this.rating=i,this.best=this.pending.slice())}}play(){var e;return(e=this.best)!==null&&e!==void 0&&e.length?(this.frames=this.best,this.start=this.frames[0].clock,this.duration=this.frames[this.frames.length-1].clock-this.start+.75,this.position=0,this.paused=!1,this.speed=.65,!0):!1}seek(e){this.position=this.duration*ye(e,0,1)}advance(e){this.paused||(this.position+=e*this.speed),this.position>=this.duration&&(this.position=this.duration,this.paused=!0);let t=this.start+this.position,i=0,n=this.frames.length-1;for(;i<n;){let h=i+n+1>>1;this.frames[h].clock<=t?i=h:n=h-1}let s=this.frames[i],a=this.frames[i+1];if(!a)return Ai(ut({},s),{t:t-s.clock,clock:t});if(s.phase!==a.phase||s.hitter!==a.hitter)return s;let o=ye((t-s.clock)/Math.max(1e-4,a.clock-s.clock),0,1),c=(h,u)=>h+(u-h)*o,l=(h,u)=>{if(!h||!u)return null;let d=ut({},h);for(let p of["x","y","z","dx","dz","wind","step","hitAge","drive"])Number.isFinite(u[p])&&Number.isFinite(h[p])&&(d[p]=c(h[p],u[p]));return d};return Ai(ut({},s),{clock:t,t:c(s.t,a.t),p:l(s.p,a.p),cpu:l(s.cpu,a.cpu),ball:l(s.ball,a.ball)})}};var gg={book:"M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",gear:"M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",full:"M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5",moon:"M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z",go:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",check:"M5 12l5 5L20 7",play:"M6 4v16l14-8Z",pause:"M6 5h3v14H6zM15 5h3v14h-3z",close:"M6 6l12 12m0-12L6 18",camera:"M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3",key:"M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8",rotate:"M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z",download:"M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5",retry:"M4 10a8 8 0 1 1 1 7M4 4v6h6",home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"},Ys=r=>'<svg viewBox="0 0 24 24" fill="'+(["pause","play"].includes(r)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(r==="check"?3:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+gg[r]+'"/></svg>',Qn=r=>"<i>"+Ys(r)+"</i>",$=r=>document.getElementById(r),$e=(r,e,t="secondary",i="")=>'<button class="'+t+'" data-act="'+r+'">'+(i?Qn(i):"")+e+"</button>";function je(r,e){let t=$(r);t.textContent!==String(e)&&(t.textContent=e)}function oi(r,e){let t=$(r);t.dataset.html!==e&&(t.innerHTML=e,t.dataset.html=e)}function Ih(r,e){try{var t;return(t=JSON.parse(localStorage.getItem("rt."+r)))!==null&&t!==void 0?t:e}catch(i){return e}}function Lh(r,e){try{localStorage.setItem("rt."+r,JSON.stringify(e))}catch(t){}}var _p;function Xt(r){$("toast").hidden=!1,je("toast",r),clearTimeout(_p),_p=setTimeout(()=>$("toast").hidden=!0,2600)}function cl(r,e,t="calview",i={}){let n=$(t);if(!n)return;let s=n.clientWidth,a=n.clientHeight;(n.width!==s*2||n.height!==a*2)&&(n.width=s*2,n.height=a*2);let o=n.getContext("2d"),c=n.width,l=n.height;o.clearRect(0,0,c,l),o.strokeStyle="#ffffff24",o.lineWidth=2;for(let g=-6;t==="calview"&&g<=6;g++)o.beginPath(),o.moveTo(c/2+l*g*.18,0),o.lineTo(c/2+l*g*.18,l),o.stroke(),o.beginPath(),o.moveTo(0,l/2+g*.18*l),o.lineTo(c,l/2+g*.18*l),o.stroke();let h=[[.5,.24],[.4,.44],[.6,.44],[.27,.53],[.72,.53],[.25,.28],[.76,.28],[.425,.89],[.575,.89]],u=[0,11,12,13,14,15,16,23,24].map((g,m)=>{var v;let _=r==null?void 0:r[g];if(!_&&r)return null;let x=_?1-_.x:h[m][0],y=_?_.y:h[m][1];return[c/2+(x-.5)*Math.min(c,l*1.45),l*y,(v=_==null?void 0:_.visibility)!==null&&v!==void 0?v:1]}),d=i.step,p=i.now||performance.now();if(t==="calview"&&(d===1||d===2)){let g=d===1?-1:1;o.save(),o.translate(c/2,l*.5),o.scale(g,1);let m=-c*.3,v=c*.315;if(o.strokeStyle="#dfff6277",o.lineWidth=l*.014,o.lineCap="round",o.setLineDash([l*.026,l*.033]),o.beginPath(),o.moveTo(m,0),o.quadraticCurveTo(0,-l*.23,v,0),o.stroke(),o.setLineDash([]),o.strokeStyle="#e2ff54",o.lineWidth=l*.019,o.beginPath(),o.moveTo(v-l*.059,-l*.071),o.lineTo(v,0),o.lineTo(v-l*.092,l*.037),o.stroke(),!i.still){let _=Math.min(1,p%1570/1170);o.fillStyle="#deff40",o.shadowBlur=13,o.shadowColor="#e5ff65",o.beginPath(),o.arc((1-_)*m+_*v,-.46*l*_*(1-_),.025*l,0,2*Math.PI),o.fill()}o.restore()}let f=u[e===1?6:5];if(r&&f&&f[2]>=.44){let[g,m]=f;if(!i.still){let v=n.trail=(n.trail||[]).filter(_=>p-_.t<240);v.push({x:g,y:m,t:p}),o.save(),o.strokeStyle="#deff54",o.lineCap="round";for(let _=1;_<v.length;_++){let x=v[_-1],y=v[_],T=1-(p-x.t)/240;o.globalAlpha=T*.82,o.lineWidth=l*(.015+.05*T),o.beginPath(),o.moveTo(x.x,x.y),o.lineTo(y.x,y.y),o.stroke()}o.restore()}d===0&&i.hold>0&&(o.lineWidth=l*.017,o.strokeStyle="#e6ff39",o.beginPath(),o.arc(g,m,l*.076,-Math.PI/2,2*Math.PI*i.hold-Math.PI/2),o.stroke())}else n.trail=[];o.lineWidth=.026*l,o.lineCap="round";for(let[g,m]of[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])!u[g]||!u[m]||(o.strokeStyle=r?Math.min(u[g][2],u[m][2])<.44?"#ff955ca8":"#d7f9ff":"#aaccef77",o.beginPath(),o.moveTo(...u[g].slice(0,2)),o.lineTo(...u[m].slice(0,2)),o.stroke());for(let g=0;g<u.length;g++){if(!u[g])continue;let[m,v,_]=u[g];o.fillStyle=r?_<.44?"#ff9267":g===(e===1?6:5)?"#dcff40":"#52dfed":"#bdd4faba",o.beginPath(),o.arc(m,v,l*(g===0?.076:g===5||g===6?.047:.025),0,Math.PI*2),o.fill()}}var Me=ut({hand:1,hard:!1,guide:!0,slow:!1,compact:!1,lite:!1,still:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0},Ih("options",{}));function vg(){try{let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"});if(!r)return!0;let e=r.getExtension("WEBGL_debug_renderer_info"),t=e&&/SwiftShader|llvmpipe|software|basic render/i.test(r.getParameter(e.UNMASKED_RENDERER_WEBGL)),i=r.getExtension("WEBGL_lose_context");return i&&i.loseContext(),!!t}catch(r){return!0}}var ki=!1,xp=!1;function Fh(){return xp||(xp=!0,ki=vg()),ki}var hl=Ih("passport",{}),Ct=hl&&typeof hl=="object"&&!Array.isArray(hl)?hl:{};for(let r of["0","1","2"]){if(!(r in Ct))continue;let e=Ct[r];if(!e||typeof e!="object"||Array.isArray(e)){delete Ct[r];continue}for(let t of["plays","wins","best"])Number.isFinite(e[t])||(e[t]=0)}Number.isFinite(Ct.warpBest)||(Ct.warpBest=0);Me.hand=Me.hand===-1?-1:1;var Gi=new ol,gl={quick:"\u5FEB\u901F\u8D5B",practice:"\u7EC3\u4E60\u573A",tour:"\u73AF\u7403\u8D5B",warp:"\u4E00\u7403\u7A7F\u8D8A"},st=0,yt="quick",Fe="",De="home",ze="",Q,Te,Ti=[],Qs=0,tr=0,Gr=0,qt=0,li=0,er=!1,ir=!1,Uh="",ln=!1,zt=0,jt=0,an=null,Vi=!1,Nh=new nl,Zs=0,ul=0,Nt=null,be=new al($("camera"),Sg,kh);window.__rallyAssetError=r=>Xt(r);window.__rallyGraphicsBlank=()=>{if(ki||De!=="play")return;ki=!0;let r=Te?Te.index:st;_l(),ml(r),Xt("3D\u753B\u9762\u672A\u6E32\u67D3\uFF0C\u5DF2\u5207\u6362\u7B80\u6613\u6A21\u5F0F")};be.onStatus=r=>{let e=$("calinfo");e&&(e.textContent=r)};be.onPrompt=r=>{let e=$("cameraHelp");e&&(e.hidden=r==="stream",e.hidden||(e.innerHTML=r==="play"?Ot($e("playVideo","\u70B9\u51FB\u5F00\u542F\u6444\u50CF\u5934\u753B\u9762","primary","camera")):"<p>\u6CA1\u6709\u5F39\u7A97\uFF1F\u8BF7\u68C0\u67E5\u5B89\u5353\u8BBE\u7F6E\u4E2D\u6D4F\u89C8\u5668\u7684\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u5730\u5740\u680F\u91CC\u672C\u7AD9\u7684\u6444\u50CF\u5934\u6743\u9650\u3002\u8FD4\u56DE\u540E\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002</p>"+Ot($e("basicCamera","\u8BD5\u7528\u9ED8\u8BA4\u955C\u5934","primary","camera"))))};var ea=()=>matchMedia("(pointer:coarse)").matches?"touch":"keys",ta=()=>ea()==="touch"?"\u6539\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6539\u7528\u6309\u952E",nt=new ll,Js=!1,sn=0,pl=[],yp=0;be.hand=Me.hand;be.compact=Me.compact;Gi.mute(!Me.sound);var Xr=()=>Wt[st].name,_g=()=>yt==="warp"?"12 \u7403\u6311\u6218 \xB7 \u6BCF\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A\u4E00\u6B21\uFF0C\u5B8C\u7F8E\u51FB\u7403\u989D\u5916\u52A0 80 \u5206":yt==="quick"?"\u5148\u5F97 5 \u5206\u83B7\u80DC \xB7 \u9010\u5206\u8F6E\u6362\u53D1\u7403":yt==="tour"?"\u73AF\u6E38\u4E09\u5EA7\u7403\u573A \xB7 \u6BCF\u7AD9\u5148\u5F97 2 \u5206\u83B7\u80DC":"\u5341\u7403\u7EC3\u4E60 \xB7 \u5148\u63A5\u56DB\u7403\uFF0C\u518D\u7784\u51C6\u516D\u6B21",xg=()=>Fe==="motion"?"\u4F53\u611F":Fe==="touch"?"\u89E6\u63A7":"\u6309\u952E",Ot=(...r)=>'<div class="footer">'+r.join("")+"</div>",hi=(r,e)=>'<div class="kicker">'+r+'</div><h2 id="panelTitle">'+e+"</h2>",yg='<button class="close" data-act="back" aria-label="\u5173\u95ED">'+Qn("close")+"</button>",Vr=(r,e,t,i,n=!1)=>'<button class="option '+(n?"best":"")+'" data-act="'+r+'">'+Qn(e)+"<div><strong>"+t+"</strong><small>"+i+"</small></div>"+Qn("right")+"</button>",Ks=r=>Array.from(document.querySelectorAll(r));Ks("[data-icon]").forEach(r=>r.innerHTML=Ys(r.dataset.icon));$("venues").innerHTML=Wt.map((r,e)=>'<button data-court="'+e+'" class="venue"><img alt="" src="'+$n("sky"+e+".png")+'">'+Qn("check")+"<b>"+r.name+"</b></button>").join("");function on(r,e=!0){st=(r+3)%3;let t=Wt[st];Gi.court=st,e&&Gi.play("swap"),Ks("#covers img").forEach((i,n)=>i.classList.toggle("selected",n===st)),Ks(".venue").forEach((i,n)=>{i.classList.toggle("selected",n===st),i.setAttribute("aria-pressed",n===st)}),je("courtNo","0"+(st+1)),je("courtEn",t.en),je("courtName",t.name),je("place",t.tag),je("time",t.time+"  "+t.zone),$("sun").innerHTML=Ys(st===1?"moon":"sun"),$("heroText").classList.remove("arrive"),$("heroText").offsetWidth,$("heroText").classList.add("arrive")}function Bh(r){yt=r,Ks("[data-mode]").forEach(e=>{e.classList.toggle("selected",e.dataset.mode===r),e.setAttribute("aria-pressed",e.dataset.mode===r)}),$("start").querySelector("strong").textContent=r==="warp"?"\u5F00\u542F\u7A7F\u8D8A":r==="tour"?"\u51FA\u53D1\u73AF\u6E38":r==="practice"?"\u5F00\u59CB\u7EC3\u4E60":"\u5F00\u59CB\u6BD4\u8D5B"}function $s(){Lh("options",Me),be.hand=Me.hand,be.compact=Me.compact,Gi.mute(!Me.sound),document.querySelector('[data-icon="sound"]').innerHTML=Ys(Me.sound?"sound":"mute"),$("game").classList.toggle("still",Me.still)}on(0,!1);Bh("quick");$s();window.__rallyReady&&window.__rallyReady();function ui(r,e,t=!1,i=!0){var n;qr(),$("mirror")&&($("mirror").srcObject=null);let s=$("dialog");ze=r,$("veil").hidden=!1,$("home").inert=!0,$("stage").inert=!0,s.innerHTML=(i?yg:"")+e,s.classList.toggle("wide",t),s.setAttribute("aria-labelledby","panelTitle"),s.scrollTop=0,(n=s.querySelector(".primary,.option"))===null||n===void 0||n.focus({preventScroll:!0})}function jr(){qr(),$("mirror")&&($("mirror").srcObject=null),ze="",$("veil").hidden=!0,$("dialog").innerHTML="",$("home").inert=!1,$("stage").inert=!1,$("cursor").hidden=!0}function fl(){Fh();let r=matchMedia("(pointer:coarse)").matches;ui("input",hi(gl[yt]+"   /   "+Wt[st].en,"\u9009\u62E9\u64CD\u4F5C\u65B9\u5F0F")+"<p>"+Xr()+"\u3000\xB7\u3000"+_g()+"</p>"+Vr("simple","camera","\u514D\u6821\u51C6\u5F00\u6253","\u6444\u50CF\u5934\u611F\u5E94\u52A8\u4F5C \xB7 \u7EFF\u5708\u4EAE\u65F6\u6325\u624B\uFF0C\u4E0D\u7528\u4E3E\u624B\u6216\u8BD5\u6325",!0)+Vr("motion","camera","\u7CBE\u51C6\u4F53\u611F","\u8BC6\u522B\u4EBA\u4F53\u9AA8\u67B6 \xB7 \u652F\u6301\u5DE6\u53F3\u624B\u548C\u9694\u7A7A\u64CD\u4F5C",!1)+Vr("direct","key",r?"\u89E6\u5C4F\u6E38\u73A9":"\u952E\u76D8 / \u9F20\u6807",r?"\u8F7B\u89E6\u629B\u7403\uFF0C\u70B9\u51FB\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u9009\u62E9\u51FB\u7403\u65B9\u5411":"\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u51FB\u5411\u5DE6\u3001\u4E2D\u3001\u53F3")+'<div class="line"><span>\u60EF\u7528\u624B</span>'+Mp("hand","\u5DE6\u624B","\u53F3\u624B")+"</div>"+(yt==="warp"?'<div class="line">\u4E2A\u4EBA\u6700\u9AD8\u5206 <strong>'+Number(Ct.warpBest||0)+"</strong></div>":yt==="practice"?"":'<div class="line"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+Mp("hard","\u8F7B\u677E","\u7ADE\u6280")+"</div>")+'<button class="link" data-act="help">\u67E5\u770B\u73A9\u6CD5 '+Qn("right")+"</button>")}function Mp(r,e,t){let i=r==="hand"?Me.hand===1:Me[r];return'<div class="pick"><button data-opt="'+r+'" data-value="0" class="'+(i?"":"selected")+'">'+e+'</button><button data-opt="'+r+'" data-value="1" class="'+(i?"selected":"")+'">'+t+"</button></div>"}function Sp(){Fh();let r=(e,t,i)=>'<div class="line"><div>'+t+"<small>"+i+'</small></div><button class="toggle '+(Me[e]?"on":"")+'" aria-label="'+t+'" aria-pressed="'+Me[e]+'" data-opt="'+e+'"></button></div>';ui("settings",hi("SETTINGS","\u504F\u597D\u8BBE\u7F6E")+r("sound","\u6E38\u620F\u97F3\u6548","\u51FB\u7403\u3001\u843D\u5730\u4E0E\u5F97\u5206\u53CD\u9988")+r("guide","\u8F85\u52A9\u63D0\u793A","\u663E\u793A\u843D\u70B9\u3001\u65F6\u673A\u5708\u548C\u8282\u594F\u6761")+r("slow","\u6162\u901F\u6765\u7403","\u964D\u4F4E\u98DE\u884C\u901F\u5EA6\uFF0C\u7559\u51FA\u66F4\u591A\u53CD\u5E94\u65F6\u95F4")+r("compact","\u5C0F\u5E45\u6325\u62CD","\u63D0\u9AD8\u77ED\u8DDD\u79BB\u6325\u62CD\u7684\u7075\u654F\u5EA6")+r("still","\u51CF\u5C11\u52A8\u6001\u6548\u679C","\u5173\u95ED\u955C\u5934\u63A8\u8FDB\u3001\u73AF\u5883\u7C92\u5B50\u548C\u51FB\u7403\u95EA\u5149")+(De==="home"&&!ki?r("lite","\u6D41\u7545\u4F18\u5148","\u4F7F\u7528\u9884\u6E32\u67D3\u52A8\u4F5C\uFF0C\u7ED9\u4F53\u611F\u8BC6\u522B\u7559\u51FA\u66F4\u591A\u6027\u80FD"):"")+Ot($e("back","\u5B8C\u6210","primary","check")))}function Mg(){Uh=ze,ui("help",hi("HOW TO PLAY","\u7B2C\u4E00\u62CD\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB")+'<div class="guide"><i>1</i><div><b>\u539F\u5730\u7AD9\u597D\uFF0C\u89D2\u8272\u81EA\u52A8\u8FFD\u7403</b><p>\u6B63\u5BF9\u955C\u5934\uFF0C\u7559\u8DB3\u6325\u81C2\u7A7A\u95F4\u3002\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u76F4\u63A5\u611F\u5E94\u753B\u9762\u91CC\u7684\u8FD0\u52A8\uFF0C\u8BF7\u56FA\u5B9A\u955C\u5934\u3001\u907F\u5F00\u8D70\u52A8\u7684\u4EBA\u3002\u300C\u7CBE\u51C6\u4F53\u611F\u300D\u4E3E\u60EF\u7528\u624B\uFF0C\u5411\u5DE6\u3001\u5411\u53F3\u5404\u8BD5\u6325\u4E00\u6B21\u3002</p></div><i>2</i><div><b>\u770B\u7403\u4E0A\u7684\u5706\u5708\uFF0C\u53D8\u7EFF\u65F6\u6325\u62CD</b><p>\u4F53\u611F\u6A21\u5F0F\u81EA\u52A8\u629B\u7403\u3002\u7528\u60EF\u7528\u624B\u4ECE\u4E00\u4FA7\u5411\u53E6\u4E00\u4FA7\u6325\u8FC7\u8EAB\u524D\uFF0C\u4ECE\u6301\u62CD\u4FA7\u8D77\u6325\u6253\u6B63\u624B\uFF0C\u4ECE\u53E6\u4E00\u4FA7\u8D77\u6325\u6253\u53CD\u624B\u3002\u5FEB\u6325\u6253\u6DF1\uFF0C\u8F7B\u6321\u653E\u77ED\u3002\u659C\u5411\u4E0A\u6325\u6253\u6B63\u5E38\u56DE\u7403\uFF0C\u6301\u7EED\u7AD6\u76F4\u4E0A\u6311\u6253\u9AD8\u7403\uFF0C\u6A2A\u5411\u753B\u5F27\u6253\u5BF9\u89D2\uFF0C\u89E6\u5C4F\u4E5F\u80FD\u4E0A\u5212\u3001\u753B\u5F27\u3002\u767D\u5708\u65F6\u51FB\u7403\u6700\u4F73\uFF0C\u6A59\u5708\u504F\u665A\u3002\u952E\u76D8\u6309\u4F4F Shift \u51FB\u7403\u653E\u77ED\uFF0C\u2191 \u6311\u9AD8\u3002</p></div><i>3</i><div><b>\u63A7\u5236\u7EBF\u8DEF\uFF0C\u8C03\u52A8\u5BF9\u624B</b><p>\u952E\u76D8\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u76F4\u63A5\u56DE\u7403\u3002\u9F20\u6807\u6216\u89E6\u5C4F\u53EF\u70B9\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u3002\u63D0\u524D\u592A\u591A\u4F1A\u51FA\u754C\uFF0C\u9519\u8FC7\u4E24\u6B21\u53D1\u7403\u4E22\u4E00\u5206\u3002</p></div><i>4</i><div><b>\u56DB\u79CD\u73A9\u6CD5</b><p>\u5FEB\u901F\u8D5B\u62A2 5 \u5206\u3002\u73AF\u7403\u8D5B\u6BCF\u7AD9\u62A2 2 \u5206\uFF0C\u4E09\u7AD9\u8D62\u4E24\u7AD9\u593A\u51A0\u3002\u7EC3\u4E60\u573A\u540E\u516D\u7403\u7784\u51C6\u53D1\u5149\u5706\u3002\u4E00\u7403\u7A7F\u8D8A\u5171 12 \u7403\uFF0C\u6BCF\u8FDE\u56DE 2 \u7403\u6362\u666F\u3002\u6309 Esc \u6216\u53F3\u4E0A\u89D2\u6309\u94AE\u6682\u505C\uFF0C\u7CBE\u51C6\u4F53\u611F\u8FD8\u53EF\u53CC\u624B\u4E3E\u8FC7\u80A9\u4E00\u79D2\u6682\u505C\u3002</p></div></div>'+Ot($e("back","\u77E5\u9053\u4E86","primary","check")))}function bg(){let r=Wt.map((t,i)=>{let n=Ct[i];return'<div class="stamp '+(n?n.wins?"done":"":"dim")+'"><div class="stampView"><img class="stampSky" src="'+$n("sky"+i+".png")+'" alt="">'+(n!=null&&n.wins?Il(i):"")+"</div><b>"+t.name+"</b><small>"+(n?(n.wins?"\u5DF2\u96C6\u7AE0 \xB7 "+n.wins+" \u80DC":"\u5DF2\u5230\u8BBF")+(n.best?"<br>\u6700\u957F "+n.best+" \u62CD":""):"\u5C1A\u672A\u5230\u8BBF")+"</small></div>"}).join(""),e=Wt.filter((t,i)=>{var n;return(n=Ct[i])===null||n===void 0?void 0:n.wins}).length;ui("passport",hi("RALLY TRIP   /   PASSPORT","\u65C5\u884C\u62A4\u7167")+"<p>\u6536\u96C6\u8FDB\u5EA6 "+e+" / 3\u3000\xB7\u3000"+(e===3?"\u4E09\u5EA7\u7403\u573A\u7684\u7EAA\u5FF5\u7AE0\u90FD\u6536\u9F50\u4E86\uFF01":"\u8D62\u4E0B\u5FEB\u901F\u8D5B\u6216\u73AF\u7403\u8D5B\u4E2D\u7684\u4E00\u7AD9\uFF0C\u6536\u96C6\u5BF9\u5E94\u5370\u7AE0\u3002")+'</p><div class="stamps">'+r+'</div><p class="logNote">\u4E00\u7403\u7A7F\u8D8A\u6700\u9AD8\u5206\u3000<b>'+Number(Ct.warpBest||0)+"</b>\u3000 \xB7\u3000\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>"+Ot($e("back","\u8FD4\u56DE"),$e("goTour","\u53C2\u52A0\u73AF\u7403\u8D5B","primary","go")),!0)}function vl(r){let e=$("hands"),t=r?"\u5173\u95ED\u4F53\u611F":"\u4F53\u611F\u9009\u573A";e.classList.toggle("active",r),e.querySelector("b").innerText=t,e.title=r?"\u5173\u95ED\u6444\u50CF\u5934":"\u7528\u6444\u50CF\u5934\u9694\u7A7A\u9009\u573A",e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",r),$("motionHint").hidden=!r}function zi(r=!1){$("hud").hidden=!1,$("replayHud").hidden=!0,nt.reset(),Js=!1,jr(),De="home",ln=!1,ir=!1,$("portal").hidden=!0,Vi=!1,$("tracker").trail=[],$("tracker").getContext("2d").clearRect(0,0,$("tracker").width,$("tracker").height),r&&be.active?(Fe="motion",li=performance.now(),be.reader.reset()):(be.stop(),Fe=""),vl(Fe==="motion"),$("home").hidden=!1,$("stage").hidden=!0,$("rotate").hidden=!0,Q=null,Ti=[],on(st,!1),$("start").focus({preventScroll:!0})}function zh(){if(ze==="lost"){zi();return}if(ze==="help"){Uh==="input"?fl():Uh==="pause"?ci():jr();return}if(ze==="settings"&&De==="play"){ci();return}if(ze==="pause"){Wr();return}if(ze==="cal"||ze==="cameraError"){if(be.stop(),Vi){zi();return}ln?ci():fl();return}if(ze==="finish"||ze==="error"){zi();return}jr()}function kh(r){if(be.stop(),ir=!1,ln=De==="play",De==="home"&&Fe==="motion"&&(Fe="",vl(!1),Vi=!0),(Q==null?void 0:Q.phase)==="end"||De==="clip"){Fe=ea(),qr(),ze==="finish"&&ia(),Xt(Fe==="touch"?"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u6309\u952E\u6E38\u73A9");return}let e=be.requestedSimple,t=e?$e("basicCamera","\u9ED8\u8BA4\u955C\u5934\u91CD\u8BD5","primary","camera"):$e("motion","\u91CD\u65B0\u8FDE\u63A5\u6444\u50CF\u5934","secondary","camera"),i=e?$e("simple","\u91CD\u8BD5\u524D\u7F6E\u955C\u5934","secondary","retry"):$e("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera");ui("cameraError",hi("CAMERA",r.includes("\u6743\u9650")?"\u9700\u8981\u76F8\u673A\u6743\u9650":"\u6444\u50CF\u5934\u672A\u8FDE\u63A5")+'<p id="deviceError"></p>'+Ot(t,i)+Ot(Vi?$e("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):$e("direct",ta(),"secondary","key"))),je("deviceError",r.includes("\u6743\u9650")?"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u300C\u8BBE\u7F6E \u2192 \u5E94\u7528 \u2192 \u5F53\u524D\u6D4F\u89C8\u5668 \u2192 \u6743\u9650\u300D\u5141\u8BB8\u76F8\u673A\uFF0C\u518D\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u7684\u300C\u7F51\u7AD9\u8BBE\u7F6E\u300D\u5141\u8BB8\u6444\u50CF\u5934\u3002":r)}function dl(r=!1){Vi=r,ln=De==="play",zt=0,jt=0,er=!1,li=performance.now(),pl=[],be.reader.gain=1,ui("cal",hi("MOTION   /   "+(Me.hand===1?"\u53F3\u624B":"\u5DE6\u624B"),"\u7A7A\u624B\u8BD5\u6325")+'<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">\u663E\u793A\u53D6\u666F</button></div><h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p id="calhint">\u8BA9\u80A9\u8180\u548C\u624B\u8155\u5165\u955C\u3002\u770B\u4E0D\u5230\u52A8\u4F5C\u65F6\u53EF\u76F4\u63A5\u514D\u6821\u51C6\u5F00\u6253\u3002</p>'+Ot($e("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera"))+Ot(r?$e("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):$e("direct",ta(),"secondary","key"),$e("switchHand","\u5207\u6362\u60EF\u7528\u624B","secondary","retry"))+'<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">\u4EC5\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u5F55\u5236\u3001\u4E0D\u4E0A\u4F20</p>'),cl(null,Me.hand),be.hand=Me.hand,be.start()}function Oh(r=!1){ln=De==="play",Vi=!1,ui("cal",hi("MOTION","\u514D\u6821\u51C6\u5F00\u6253")+'<h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p>\u5141\u8BB8\u6444\u50CF\u5934\u540E\u76F4\u63A5\u5F00\u59CB\u3002\u4FDD\u6301\u955C\u5934\u7A33\u5B9A\uFF0C\u7EFF\u5708\u4EAE\u65F6\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B\u3002\u4EC5\u672C\u673A\u5904\u7406\u3002</p><div id="cameraHelp" hidden></div>'+Ot($e("direct",ta(),"secondary","key"))),(r||!be.useSimple())&&be.start(!0,r)}function Sg({lm:r,a:e,other:t,swing:i,now:n,simple:s,activity:a}){if(s){if(li=n,ze==="cal"||ze==="lost"){Fe="motion",ln||Q&&De==="play"?(Q.opt.motion=!0,Wr(!0)):Hr();return}if(De!=="play"||ze||!Q||!$("rotate").hidden)return;$("live").style.setProperty("--motion",Math.round(a*100)+"%"),i&&qt<=0&&Q.left<=Q.window+.08&&!Q.missed?Q.swing(i.dir,i.power,i):i&&(be.flow.last=-1/0);return}if(ze==="cal"){var o,c;let p=zt===0&&((o=t==null?void 0:t.raise)!==null&&o!==void 0?o:-2)>((c=e==null?void 0:e.raise)!==null&&c!==void 0?c:-2)?-Me.hand:Me.hand;if(cl(r,p,"calview",{step:zt,now:n,still:Me.still,hold:jt?Math.min(1,(n-jt)/480):0}),Ks(".cal-steps b").forEach((g,m)=>g.classList.toggle("done",m<zt)),je("latency","\u672C\u673A\u8BC6\u522B\u3000\xB7\u3000"+Math.round(be.fps)+" \u5E27/\u79D2\u3000\xB7\u3000\u5904\u7406 "+Math.round(be.latency)+" ms"),zt===3)return;if(!e&&!(zt===0&&(t==null?void 0:t.raise)>.18)){zt===0&&(jt=0),je("calinfo",r?"\u8BF7\u8BA9\u60EF\u7528\u624B\u548C\u53CC\u80A9\u5B8C\u6574\u5165\u955C":"\u8BF7\u7AD9\u5230\u53D6\u666F\u6846\u4E2D\u592E"),je("calhint","\u53EF\u70B9\u300C\u663E\u793A\u53D6\u666F\u300D\u68C0\u67E5\u7AD9\u4F4D\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u3002");return}if(zt===0){var l,h;if(je("calinfo","\u60EF\u7528\u624B\u4E3E\u5230\u80A9\u8180\u4E0A\u65B9\uFF0C\u4FDD\u6301\u534A\u79D2"),((l=e==null?void 0:e.raise)!==null&&l!==void 0?l:-2)>.18||((h=t==null?void 0:t.raise)!==null&&h!==void 0?h:-2)>.18){if(jt||(jt=n),n-jt>480){var u,d;((u=t==null?void 0:t.raise)!==null&&u!==void 0?u:-2)>((d=e==null?void 0:e.raise)!==null&&d!==void 0?d:-2)&&(Me.hand*=-1),$s(),zt=1,be.reader.reset(),jt=n,$("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Me.hand===1?"\u53F3\u624B":"\u5DE6\u624B")}}else jt=0;return}let f=zt===1?-1:1;if(je("calinfo",zt===1?"01 / 02\u3000\u5411\u5DE6\u6325\u62CD \u2190":"02 / 02\u3000\u5411\u53F3\u6325\u62CD \u2192"),je("calhint",jt&&n-jt>6100?"\u8BD5\u7740\u52A0\u5FEB\u624B\u8155\u79FB\u52A8\uFF0C\u6CBF\u7BAD\u5934\u6325\u8FC7\u80F8\u524D\u3002":"\u7528"+(Me.hand===1?"\u53F3\u624B":"\u5DE6\u624B")+"\u6CBF\u7BAD\u5934\u6325\u8FC7\u8EAB\u524D\uFF0C\u6325\u5B8C\u7A0D\u505C\u3002"),i&&i.dir===f&&n-jt>180&&(pl.push(i.range),zt++,jt=n,Gi.play("hit",{position:{x:0},side:1,q:.83}),zt===3)){be.reader.gain=ye(.67/Math.min(...pl),.97,1.34),je("calinfo","\u8BD5\u6325\u6210\u529F\uFF01"),je("calhint",Vi?"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u6307\u5411\u7403\u573A\u6216\u6309\u94AE\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4\u3002":"\u7EFF\u5708\u4EAE\u8D77\u5C31\u6325\u62CD\u3002\u53CC\u624B\u4E3E\u8FC7\u80A9\u5E76\u4FDD\u6301\u4E00\u79D2\u53EF\u6682\u505C\u3002");let g=be.id;setTimeout(()=>{ze!=="cal"||zt!==3||g!==be.id||(Fe="motion",li=performance.now(),Vi?zi(!0):ln?(Q.opt.motion=!0,Q.opt.hand=Me.hand,Wr(!0)):Hr())},1270)}return}if(Fe==="motion"){if(e?li=n:n-li>260&&!$("cursor").hidden&&qr(),ze){ze==="lost"?e?(er||(er=n),n-er>840&&(er=!1,Wr(!0))):er=!1:e&&["finish","pause","settings","help","passport"].includes(ze)&&Dh(e,n);return}if(De==="home"){e&&Dh(e,n);return}if(De==="play"&&n-yp>40)if(cl(r,Me.hand,"tracker",{now:n,still:Me.still}),yp=n,(e==null?void 0:e.raise)>.42&&(t==null?void 0:t.raise)>.42&&qt<=0){if(sn||(sn=n),n-sn>1e3){sn=0,ci();return}}else sn=0;De==="clip"&&e&&Dh(e,n),De==="play"&&e&&i&&qt<=0&&!sn&&$("rotate").hidden&&!Q.swing(i.dir,i.power,i)&&Q.phase==="setup"&&Gi.play("early")}}function qr(){an==null||an.classList.remove("aimed"),an=null,Nh.reset(performance.now()),$("cursor").hidden=!0}function Dh(r,e){var t;if(document.hidden)return;let i=Nh.move(r,e),n=i.x*innerWidth,s=i.y*innerHeight,a=$("cursor");a.hidden=!1,a.style.left=n+"px",a.style.top=s+"px";let o=(t=document.elementFromPoint(n,s))===null||t===void 0?void 0:t.closest("button");an!==o&&(an==null||an.classList.remove("aimed"),an=o,o==null||o.classList.add("aimed"));let c=Nh.dwell(o,e);a.style.setProperty("--f",c*100+"%"),c===1&&o.click()}function _l(){var r,e,t;let i=Te,n=$("gl");Te=null,i==null||i.cancelTransition(),n.removeEventListener("webglcontextlost",Tp),n.replaceWith(n.cloneNode()),i==null||(r=i.renderer)===null||r===void 0||r.dispose(),i!=null&&(e=i.renderer)!==null&&e!==void 0&&e.getContext().isContextLost()||i==null||(t=i.renderer)===null||t===void 0||t.forceContextLoss()}function ml(r){Te&&!!Te.lite!==(ki||Me.lite)&&_l(),Te||(Te=new tl($("gl"),$("fx"),$("sky"),ki||Me.lite),Te.lite||$("gl").addEventListener("webglcontextlost",Tp)),Te.cancelTransition(),$("portal").hidden=!0,Te.setCourt(r),Te.resize(),yt==="warp"&&Te.warm()}function Tp(r){if(r.currentTarget!==$("gl")||!Te||Te.lite)return;r.preventDefault();let e=Te.index;ki=!0,_l(),De!=="home"&&(ml(e),De==="clip"?(nt.paused=!0,Te.render(nt.advance(0),0,Ai(ut({},Me),{guide:!1}))):Q&&(!ze&&["setup","toss","flight"].includes(Q.phase)&&(qt=Math.max(2,qt)),Te.render(Q,0,Me)),tr=performance.now(),Xt("\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F\uFF0C\u6BD4\u8D5B\u8FDB\u5EA6\u5DF2\u4FDD\u7559"))}function Hr(r=!1){Fh(),jr(),De="play",ln=!1,ir=!1,vl(!1),Vi=!1,nt.reset(),sn=0,Js=!1,$("tracker").hidden=Fe!=="motion"||be.simple,r||(Ti=[],Qs=st),$("home").hidden=!0,$("stage").hidden=!1;try{try{ml(st)}catch(e){if(ki||Me.lite)throw e;ki=!0,_l(),ml(st),Xt("\u5DF2\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F")}$("warpTag").hidden=!0}catch(e){console.error(e),be.stop(),ui("error",hi("GRAPHICS","\u65E0\u6CD5\u5EFA\u7ACB 3D \u753B\u9762")+"<p>\u8BF7\u5728 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u662F\u5426\u5F00\u542F\u3002</p>"+Ot($e("back","\u8FD4\u56DE\u9009\u573A","primary")));return}Q=new la({practice:yt==="practice",warp:yt==="warp",hard:Me.hard&&!["practice","warp"].includes(yt),to:yt==="tour"?2:5,hand:Me.hand,slow:Me.slow,motion:Fe==="motion"},wg),qt=Fe==="motion"?3:1.65,tr=performance.now(),li=tr,Gr=0,$("grade").textContent="",$("grade").dataset.html="",oi("callout",""),$("live").hidden=Fe!=="motion",$("touchzones").hidden=Fe!=="touch",be.reader.reset(),na(),Hh(),Te.render(Q,0,Me)}function ci(){De!=="play"||!Q||Q.phase==="end"||(ir=!1,ui("pause",hi("PAUSED   /   "+Xr(),"\u6BD4\u8D5B\u6682\u505C")+"<p>"+gl[yt]+"\u3000\xB7\u3000"+xg()+"\u3000\xB7\u3000"+(Q.warp?Q.stats.points+" \u5206":Q.practice?"\u7B2C "+(Q.index+1)+" \u7403":Q.scores.join(" : "))+"</p>"+Vr("resume","play","\u7EE7\u7EED\u6BD4\u8D5B","\u5012\u6570\u7ED3\u675F\u540E\u6062\u590D\u5F53\u524D\u753B\u9762",!0)+Vr("settings","gear","\u8C03\u6574\u8F85\u52A9","\u97F3\u6548\u3001\u6162\u901F\u7403\u3001\u63D0\u793A\u548C\u7075\u654F\u5EA6")+Vr("change",Fe==="motion"?"key":"camera",Fe==="motion"?ta():"\u5207\u6362\u5230\u4F53\u611F","\u4FDD\u7559\u5DF2\u6709\u6BD4\u5206\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206")+Ot($e("home","\u9000\u51FA\u6BD4\u8D5B","secondary","home"),$e("help","\u73A9\u6CD5\u8BF4\u660E","secondary","help")),!1,!1))}function Wr(r=!1){if(Fe==="motion"&&!be.active){be.requestedSimple?Oh(be.requestedBasic):dl();return}jr(),r&&Q.replay(),Q.phase!=="end"&&(qt=["point","fault"].includes(Q.phase)?0:3,ir=!1,ln=!1,li=tr=performance.now(),be.reader.reset(),$("live").hidden=Fe!=="motion",$("touchzones").hidden=Fe!=="touch",$("tracker").hidden=Fe!=="motion"||be.simple,Js=!1,sn=0,na(),Hh(),Te.render(Q,0,Me))}function Tg(){if(be.simple){kh("\u6444\u50CF\u5934\u753B\u9762\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u5F53\u524D\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u8FDE\u955C\u5934\u6216\u5207\u6362\u5230\u89E6\u5C4F\u7EE7\u7EED\u3002");return}ir=!0,er=!1,ui("lost",hi("TRACKING PAUSED","\u6682\u65F6\u770B\u4E0D\u5230\u6325\u62CD\u624B")+"<p>\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BA9\u80A9\u3001\u8098\u548C\u60EF\u7528\u624B\u91CD\u65B0\u5165\u955C\uFF0C\u7AD9\u7A33\u540E\u81EA\u52A8\u5012\u6570\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206\u3002</p>"+Ot($e("simple","\u514D\u6821\u51C6\u7EE7\u7EED","primary","camera"))+Ot($e("direct",ta(),"secondary","key"),$e("motion","\u91CD\u65B0\u6821\u51C6","primary","camera"))+$e("home","\u8FD4\u56DE\u9009\u573A","link"),!1,!1)}function bp(){be.stop(),Fe=ea(),De==="play"&&Q?(Q.opt.motion=!1,Wr(!0)):Hr()}function wg(r,e){if(nt.event(r,Q),r==="setup"){Te==null||Te.clear(),Gr=0;return}if(Gi.play(r,e),Te.event(r,e,Q),r==="end"){Eg();return}if(r==="warp"&&(e.swap&&(on(st+1),Te.transition(st,Q,Me)),oi("grade","<strong>+"+e.award+"</strong><small>"+(e.swap?"\u7A7F\u8D8A \xB7 "+Xr():"\u518D\u56DE\u4E00\u7403\u7A7F\u8D8A")+"</small>"),Gr=Q.clock+1.07),r==="reach"&&(oi("grade","<strong>\u5DEE\u4E00\u6B65</strong><small>\u6765\u7403\u8D85\u51FA\u63A5\u7403\u8303\u56F4</small>"),Gr=Q.clock+.7),r==="grade"||r==="early"){let t=r==="early"?"\u518D\u7B49\u4E00\u4E0B":{perfect:"\u5B8C\u7F8E\u51FB\u7403",good:"\u597D\u7403",soon:"\u6325\u65E9\u4E86",late:"\u6325\u665A\u4E86"}[e.result],i=r==="early"?"\u7B49\u7403\u9760\u8FD1\u518D\u6325":(e.dir<0?"\u5DE6\u8DEF":e.dir>0?"\u53F3\u8DEF":"\u4E2D\u8DEF")+"\u3000"+Q.speed+" km/h",n=r==="early"?"":e.stroke+" \xB7 "+t,s=r==="early"?"":'<span class="pace"><i style="width:'+Math.round(e.power*100)+'%"></i></span><small>'+(Math.abs(e.offset)<25?"\u6B63\u4E2D\u751C\u533A":(e.offset>0?"\u65E9 ":"\u665A ")+Math.abs(e.offset)+" ms")+"\u3000\u529B\u5EA6 "+Math.round(e.power*100)+"%</small>";oi("grade","<strong>"+(n||t)+"</strong><small>"+i+"</small>"+s),Gr=Q.clock+.89}if(r==="fault"&&oi("callout",e.reason+"<small>"+(e.letBall?"\u672C\u6B21\u53D1\u7403\u91CD\u6765":"\u8FD8\u6709\u4E00\u6B21\u53D1\u7403\u673A\u4F1A")+"</small>"),r==="point"){let t=e.winner===1,i=Q.warp?t?"\u6311\u6218\u5B8C\u6210":"\u8FDE\u51FB\u4E2D\u65AD":Q.practice?e.reason:t?"\u6211\u65B9\u5F97\u5206":"\u5BF9\u624B\u5F97\u5206",n=Q.warp?Q.stats.points+" \u5206 \xB7 "+Q.stats.tries+" / 12":Q.practice?Q.index+1+" / 10":e.reason+"\u3000\xB7\u3000"+Q.scores.join(" : ");e.reason==="\u672A\u63A5\u5230\u7403"&&!Q.duel&&(n=Q.failures>=2?"\u7403\u843D\u5730\u65F6\u5F00\u59CB\u5F15\u62CD":"\u7B49\u5706\u5708\u53D8\u7EFF\u518D\u6325\u62CD"),oi("callout",(t?"<strong>"+i+"</strong>":i)+"<small>"+n+"</small>")}}function Eg(){var r,e;let t=Q.stats,i={court:st,stats:ut({},t),scores:[...Q.scores],won:Q.scores[0]>Q.scores[1]};Ti.push(i);let n=(e=Ct[r=st])!==null&&e!==void 0?e:Ct[r]={wins:0,best:0,plays:0};if(n.plays++,n.best=Math.max(n.best,t.best),!Q.practice&&!Q.warp&&i.won&&n.wins++,Q.warp){i.record=t.points>(Ct.warpBest||0),Ct.warpBest=Math.max(t.points,Ct.warpBest||0);for(let a=0;a<=Math.min(2,t.portals);a++){var s;let o=(Qs+a)%3;(s=Ct[o])!==null&&s!==void 0||(Ct[o]={wins:0,best:0,plays:0})}}Lh("passport",Ct),ia()}function Ag(){let r={ok:"\u6210\u529F",wide:"\u504F\u79BB\u76EE\u6807",out:"\u51FA\u754C\u6216\u4E0B\u7F51",miss:"\u672A\u63A5\u5230"};return'<ol class="drills" aria-label="\u524D\u56DB\u7403\u81EA\u7531\u56DE\u7403\uFF0C\u540E\u516D\u7403\u76EE\u6807\u533A\u7ED3\u679C">'+Q.drills.map((t,i)=>{let n=t.target==null?"\u81EA\u7531":["\u5DE6\u8DEF","\u4E2D\u8DEF","\u53F3\u8DEF"][1+t.target],s=t.success?"\u2713":t.outcome==="wide"?"\u504F":t.outcome==="out"?"\u51FA":"\xD7";return'<li class="'+t.outcome+'" aria-label="\u7B2C '+(i+1)+" \u7403\uFF0C"+n+"\uFF0C"+r[t.outcome]+'"><small>'+(i<4?i+1:["\u5DE6","\u4E2D","\u53F3"][1+t.target])+"</small><b>"+s+"</b></li>"}).join("")+'</ol><p class="tip">'+lu(Q.drills,Fe==="motion")+"</p>"}function ia(){let r=Ti[Ti.length-1],e=r.stats,t=yt==="tour",i=t&&Ti.length<3,n=Ti.filter(g=>g.won).length,s=i?[r]:Ti,a=g=>s.reduce((m,v)=>m+v.stats[g],0),o=g=>Math.max(...s.map(m=>m.stats[g])),c=Math.round(a("hits")*100/Math.max(1,a("tries"))),l=Q.practice?"\u5341\u7403\u7EC3\u4E60\u5B8C\u6210":r.won?"\u6BD4\u8D5B\u80DC\u5229\uFF01":"\u60DC\u8D25\uFF0C\u518D\u6765\u4E00\u5C40",h=Q.practice?e.legalReturns+" / 10":r.scores.join(" : "),u=Q.practice?"\u56DE\u5230\u754C\u5185\u3000\xB7\u3000\u5B8C\u7F8E\u51FB\u7403 "+e.perfect+" \u6B21":r.won?"\u5DF2\u6536\u96C6\u300C"+Xr()+"\u300D\u5370\u7AE0":"\u5C1D\u8BD5\u628A\u7403\u6253\u5411\u5BF9\u624B\u7684\u53E6\u4E00\u4FA7";t&&!i&&(l=n>=2?"\u73AF\u7403\u51A0\u519B\uFF01":"\u73AF\u7403\u8D5B\u5B8C\u6210",h=n+" : "+(3-n),u=Ti.map(g=>Wt[g.court].name+" "+g.scores.join("\u2013")).join("\u3000")),Q.warp&&(l=r.record?"\u7A7F\u8D8A\u65B0\u7EAA\u5F55\uFF01":"\u7A7F\u8D8A\u6311\u6218\u5B8C\u6210",h=e.points+" \u5206",u="\u56DE\u7403\u6210\u529F "+e.legalReturns+" / 12\u3000\xB7\u3000\u7A7F\u8D8A "+e.portals+" \u6B21");let d=(g,m)=>"<div><b>"+g+"</b><span>"+m+"</span></div>",p=!Q.warp&&!Q.practice?s.filter(g=>g.won):[],f=p.length?'<div class="trophies">'+p.map(g=>Il(g.court)).join("")+"</div>":"";ui("finish",hi(gl[yt]+"   /   "+Xr(),l)+f+'<div class="result"><span>'+h+"</span><p>"+u+'</p></div><div class="stats">'+d(Q.warp?e.streak:Q.practice?e.targets+"/6":o("best"),Q.warp?"\u6700\u9AD8\u8FDE\u51FB":Q.practice?"\u76EE\u6807\u547D\u4E2D":"\u6700\u957F\u76F8\u6301")+d(c+"%",Q.practice?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387")+d(o("fast"),"\u6700\u5FEB km/h")+"</div>"+(Q.practice?Ag():"<p>\u5B8C\u7F8E\u51FB\u7403 "+a("perfect")+" \u6B21"+(i?"\u3000\xB7\u3000\u4E0B\u4E00\u7AD9 "+Wt[(st+1)%3].name:"")+"</p>")+Ot(Fe==="motion"&&!be.simple?$e("lobby","\u4F53\u611F\u9009\u573A","secondary","camera"):$e("home","\u6362\u7403\u573A","secondary","home"),$e(i?"continue":"replay",i?"\u524D\u5F80\u4E0B\u4E00\u7AD9":"\u518D\u6765\u4E00\u5C40","primary",i?"go":"retry"))+'<div class="links">'+(nt.best?$e("watch","\u7CBE\u5F69\u56DE\u653E","link","play"):"")+(Fe==="motion"?$e("home","\u5173\u95ED\u4F53\u611F","link","close"):"")+$e("card","\u4FDD\u5B58\u65C5\u884C\u660E\u4FE1\u7247","link","download")+"</div>"+(Fe==="motion"&&!be.simple?'<p class="ghost">\u79FB\u52A8\u60EF\u7528\u624B\u9009\u62E9\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4</p>':""),!1,!1)}function Cg(){nt.play()&&(jr(),De="clip",$("hud").hidden=!0,$("replayHud").hidden=!1,Te.clear(),na(),Gh(),je("speedBtn","0.65\xD7"))}function Gh(){if(Te.cancelTransition(),Te.clear(),yt!=="warp")return;let r=(Qs+nt.advance(0).portals)%3;Te.index!==r&&Te.setCourt(r)}function Vh(){Te.index!==st&&Te.setCourt(st),Te.cancelTransition(),De="play",$("hud").hidden=!1,$("replayHud").hidden=!0,$("rotate").hidden=!0,Te.clear(),ia()}function wp(){if(nt.position>=nt.duration){nt.seek(0),Gh(),nt.paused=!1;return}nt.paused=!nt.paused}$("scrub").addEventListener("input",r=>{nt.seek(+r.target.value/1e3),Gh()});function Hh(){let r=Q,e=r.practice,t=Fe==="motion",i=Fe==="touch";if(je("boardLabel",e?"\u7EC3\u4E60\u573A \xB7 "+Math.min(10,r.index+1)+"/10":(yt==="tour"?"\u7B2C "+(Ti.length+1)+" \u7AD9":"\u5FEB\u901F\u8D5B")+" \xB7 \u62A2 "+r.opt.to+" \u5206"),je("name1",e?"\u754C\u5185":"\u6211\u65B9"),je("name2",e?"\u76EE\u6807":"\u5BF9\u624B"),je("score1",e?r.stats.legalReturns:r.scores[0]),je("score2",e?r.stats.targets:r.scores[1]),$("serve1").hidden=e||r.server!==1,$("serve2").hidden=e||r.server!==-1,je("statusTop",Xr()),je("statusBot",e?r.target==null?"\u81EA\u7531\u56DE\u7403":["\u7784\u51C6\u5DE6\u4FA7","\u7784\u51C6\u4E2D\u8DEF","\u7784\u51C6\u53F3\u4FA7"][r.target+1]:r.scores.every(l=>l===r.opt.to-1)?"\u51B3\u80DC\u5206":r.rally>0?"\u76F8\u6301 "+r.rally+" \u62CD":r.server===1?r.fault?"\u4E8C\u53D1":"\u6211\u65B9\u53D1\u7403":"\u5BF9\u624B\u53D1\u7403"),t){let l=performance.now()-li>430;$("live").classList.toggle("flow",!!be.simple),$("live").classList.toggle("warn",l),je("live",l?"\u8BF7\u4FDD\u6301\u5165\u955C":be.simple?"\u25CF  \u52A8\u4F5C\u611F\u5E94":sn?"\u4FDD\u6301\u4E3E\u624B\u6682\u505C":"\u25CF  \u4F53\u611F\u5728\u7EBF")}if(r.warp){let l=r.stats;je("boardLabel","\u4E00\u7403\u7A7F\u8D8A \xB7 "+Math.min(l.tries+(r.hitter===1&&r.phase==="flight"&&r.t<r.f.time||r.phase==="point"?0:1),12)+"/12"),je("name1","\u5F97\u5206"),je("name2","\u7A7F\u8D8A"),je("score1",l.points),je("score2",l.portals),$("serve1").hidden=$("serve2").hidden=!0,je("statusBot",l.tries>=11?"\u6700\u540E\u51B2\u523A":l.combo%2?"\u518D\u56DE 1 \u7403\u7A7F\u8D8A":"\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A"),$("warpTag").hidden=!l.combo,l.combo&&oi("warpTag","\xD7 "+l.combo+"<b>COMBO</b>")}r.clock>=Gr&&oi("grade",""),["point","fault"].includes(r.phase)||oi("callout","");let n="",s=!1,a=r.phase==="toss"&&r.server===1;if(qt>0&&!["point","fault"].includes(r.phase))oi("callout","<strong>"+Math.ceil(qt)+"</strong><small>"+(t?be.simple?"\u7EFF\u5708\u4EAE\u65F6\uFF0C\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B":"\u7A7A\u624B\u6325\u62CD\u3000\xB7\u3000\u81EA\u52A8\u8DD1\u4F4D":i?"\u70B9\u51FB\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u51FB\u7403":"\u2190\u3000\u7A7A\u683C\u3000\u2192\u3000\u63A7\u5236\u7EBF\u8DEF")+"</small>");else if(r.phase==="point"||r.phase==="fault"){let l=Math.max(1,Math.ceil((r.practice?1.12:1.72)-r.t));n=(r.phase==="fault"?"\u91CD\u65B0\u53D1\u7403":"\u81EA\u52A8\u7EE7\u7EED")+" \xB7 "+l+" \u79D2"+(i?"\u3000\u8F7B\u89E6\u8DF3\u8FC7":"")}else if(r.ready)n=t?"\u51C6\u5907\u81EA\u52A8\u629B\u7403":i?"\u8F6E\u5230\u4F60\u53D1\u7403 \xB7 \u8F7B\u89E6\u5C4F\u5E55\u629B\u7403":"\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u629B\u7403",i&&r.t>1.2&&oi("callout","<strong>\u8F6E\u5230\u4F60\u53D1\u7403</strong><small>\u8F7B\u89E6\u7403\u573A\u4EFB\u610F\u4F4D\u7F6E\u629B\u7403</small>");else if((r.incoming||a)&&!r.missed){var o,c;r.queued?n="\u5DF2\u6325\u62CD":r.left<-r.grace?n="\u9519\u8FC7\u51FB\u7403\u70B9":r.timing?(s=!0,n=t?"\u6325\u62CD\uFF01":i?"\u51FB\u7403\uFF01":"\u51FB\u7403\uFF01\u3000\u2190\u3000\u7A7A\u683C\u3000\u2192"):a?n="\u7B49\u7403\u4E0B\u843D":r.left<.89&&Me.guide&&(n=(o=r.f)!==null&&o!==void 0&&o.volley?r.intercept.y>1.68?"\u9AD8\u7403 \xB7 \u51C6\u5907\u6263\u6740":"\u7F51\u524D \xB7 \u51C6\u5907\u622A\u51FB":(c=r.f)!==null&&c!==void 0&&c.drop?"\u77ED\u7403 \xB7 \u5411\u524D\u8FFD":"\u51C6\u5907\u6325\u62CD")}if(je("instruction",n),$("instruction").classList.toggle("hot",s),$("meter").hidden=!(Me.guide&&qt<=0&&(r.incoming||a)&&!r.missed&&!r.queued&&r.left<.93),!$("meter").hidden){let l=u=>100*ye((.93-u)/1.15,0,1)+"%",h=$("meter").firstElementChild;h.style.left=l(r.window),h.style.width=(r.window+r.grace)/1.15*100+"%",$("meter").lastElementChild.style.left=l(r.left)}}function na(){Nt=null;let r=innerHeight>innerWidth;$("rotate").hidden=!((De==="play"||De==="clip")&&!ze&&r),De!=="home"&&Te&&(Te.resize(),De==="play"&&ze&&Q&&Te.render(Q,0,Me))}function Ep(r){requestAnimationFrame(Ep);try{Rg(r)}catch(e){if(console.error(e),De==="clip"){Vh(),Xt("\u56DE\u653E\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u8FD4\u56DE\u6210\u7EE9\u9875");return}if(De==="play"&&Q&&Te&&!ze){if(Q.phase==="end"){ui("finish",hi(gl[yt],"\u6BD4\u8D5B\u7ED3\u675F")+"<p>"+Q.scores.join(" : ")+"</p>"+Ot($e("home","\u6362\u7403\u573A","secondary","home"),$e("replay","\u518D\u6765\u4E00\u5C40","primary","retry")),!1,!1);return}Me.still?(ci(),Xt("\u753B\u9762\u4E2D\u65AD\uFF0C\u7EE7\u7EED\u6BD4\u8D5B\u53EF\u6062\u590D")):(Me.still=!0,Te.clear(),Xt("\u5DF2\u5173\u95ED\u7279\u6548\uFF0C\u6BD4\u8D5B\u7EE7\u7EED"))}}}function Rg(r){let e=ye((r-tr)/1e3,0,.1);if(tr=r,Fe==="motion"&&be.active&&ze!=="cal"){let t=r-li;De==="home"&&je("motionHint",t>700?"\u8BF7\u4FDD\u6301\u5165\u955C\uFF0C\u79BB\u5F00 30 \u79D2\u5C06\u5173\u95ED\u6444\u50CF\u5934":"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u505C\u7559\u4E00\u79D2\u9009\u62E9"),t>3e4&&(De==="home"||De==="clip"||ze)&&(be.stop(),Fe=ea(),vl(!1),qr(),De==="play"&&Q&&(Q.opt.motion=!1,ze==="finish"?ia():ci()),Xt("\u957F\u65F6\u95F4\u672A\u5165\u955C\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"))}if(De==="clip"&&$("rotate").hidden){let t=nt.advance(e),i=(Qs+t.portals)%3;yt==="warp"&&i!==Te.index&&Te.transition(i,t,Me),Te.render(t,nt.paused?0:e*nt.speed,Ai(ut({},Me),{guide:!1})),$("scrub").value=Math.round(1e3*nt.position/nt.duration),je("clipBtn",nt.paused?nt.position>=nt.duration?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C")}if(De==="play"&&Te&&Q&&!ze&&$("rotate").hidden){if(Fe==="motion"&&!ir&&r-li>(be.simple?3e3:1450)&&Q.phase!=="point"){Tg();return}if(Js=Fe==="motion"&&r-li>480&&["toss","flight"].includes(Q.phase),Js){je("live",be.simple?"\u7B49\u5F85\u6444\u50CF\u5934\u753B\u9762":"\u8BF7\u4FDD\u6301\u5165\u955C");return}qt>0?qt-=e:(Fe==="motion"&&Q.ready&&Q.t>.84&&Q.toss(),Q.opt.lag=Fe==="motion"?be.latency:0,Q.update(e),(Q.phase==="flight"||Q.phase==="toss")&&nt.sample(Q)),Q.phase!=="end"&&(Hh(),Te.render(Q,e,Me),e>.044?(Zs++,ul=0):(Zs=Math.max(0,Zs-1),ul++),!Te.lite&&Zs>19&&Te.quality>.61&&(Te.resize(Te.quality-.2),Zs=0),!Te.lite&&ul>360&&Te.quality<.99&&(Te.resize(Math.min(1,Te.quality+.2)),ul=0))}}requestAnimationFrame(Ep);function Wh(r){var e,t,i;switch(r){case"start":Fe==="motion"&&be.active?Hr():fl();break;case"hands":Fe==="motion"?zi():dl(!0);break;case"lobby":zi(!0);break;case"home":zi();break;case"prev":on(st-1);break;case"next":on(st+1);break;case"sound":Me.sound=!Me.sound,$s(),Gi.unlock(),Xt(Me.sound?"\u97F3\u6548\u5DF2\u5F00\u542F":"\u97F3\u6548\u5DF2\u5173\u95ED");break;case"full":(e=document.fullscreenElement?document.exitFullscreen():(t=(i=document.documentElement).requestFullscreen)===null||t===void 0?void 0:t.call(i))===null||e===void 0||e.catch(()=>Xt("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break;case"settings":Sp();break;case"help":Mg();break;case"back":zh();break;case"passport":bg();break;case"goTour":Bh("tour"),Wh("start");break;case"switchHand":Me.hand*=-1,$s(),zt=0,jt=0,pl=[],be.reader.reset(),je("calhint","\u624B\u8155\u3001\u80A9\u8180\u548C\u624B\u8098\u8BF7\u4FDD\u6301\u5728\u753B\u9762\u4E2D\u3002"),$("dialog").querySelector(".kicker").textContent="MOTION   /   "+(Me.hand===1?"\u53F3\u624B":"\u5DE6\u624B");break;case"motion":dl(ze==="cameraError"&&Vi);break;case"basicCamera":Oh(!0);break;case"playVideo":be.playVideo();break;case"simple":Oh();break;case"preview":{let n=$("mirror");if(!n||!be.stream){Xt("\u8BF7\u5148\u5141\u8BB8\u6444\u50CF\u5934\u8BBF\u95EE");break}n.hidden=!n.hidden,n.srcObject=n.hidden?null:be.stream,document.querySelector(".previewBtn").textContent=n.hidden?"\u663E\u793A\u53D6\u666F":"\u9690\u85CF\u53D6\u666F";break}case"direct":bp();break;case"change":Fe==="motion"?bp():dl();break;case"pause":ci();break;case"resume":Wr();break;case"continue":on(st+1),Hr(!0);break;case"replay":on(Qs),Hr();break;case"watch":Cg();break;case"exitClip":Vh();break;case"toggleClip":wp();break;case"speed":nt.speed=nt.speed===.65?1:nt.speed===1?.35:.65,je("speedBtn",nt.speed+"\xD7");break;case"card":vp(Ti,yt).catch(()=>Xt("\u672A\u80FD\u751F\u6210\u660E\u4FE1\u7247\uFF0C\u8BF7\u91CD\u8BD5"));break}}document.addEventListener("click",r=>{let e=r.target.closest("button");if(!e||e.disabled)return;Gi.unlock(),Gi.play("click");let t=e.dataset;if(t.court!=null&&on(+t.court),t.mode&&Bh(t.mode),t.act&&Wh(t.act),t.opt){let i=t.opt;Me[i]=t.value!=null?i==="hand"?+t.value?1:-1:!!+t.value:!Me[i],Q&&(Q.opt.slow=Me.slow),$s(),ze==="input"?fl():Sp()}});function Ap(r,e=1,t=!1,i=!1){if(!(!Q||De!=="play"||ze||!$("rotate").hidden)){if(qt>0){qt=0;return}if(["point","fault"].includes(Q.phase)){Q.t>.43&&Q.advance();return}Q.swing(r,e,{lift:t,cross:i})}}window.addEventListener("keydown",r=>{if(r.repeat||r.altKey||r.ctrlKey||r.metaKey)return;let e=r.code;if(De==="clip"){e==="Escape"&&Vh(),e==="Space"&&(r.preventDefault(),wp());return}if(e==="Escape"){ze?zh():De==="play"?ci():Fe==="motion"&&zi();return}if(ze)return;if(De==="home"){(e==="ArrowLeft"||e==="ArrowRight")&&(r.preventDefault(),on(st+(e==="ArrowLeft"?-1:1))),e==="Enter"&&document.activeElement===document.body&&Wh("start");return}let t={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:0,ArrowUp:0,KeyS:0}[e];t!=null&&(r.preventDefault(),Ap(t,r.shiftKey?.26:1,e==="ArrowUp")),e==="KeyP"&&ci()});$("stage").addEventListener("pointerdown",r=>{var e;ze||r.isPrimary===!1||r.target.closest("[data-act]")||(Nt={path:[{x:r.clientX,y:-r.clientY}],started:performance.now(),x:r.clientX,y:r.clientY,dir:(e=r.target.closest("button"))===null||e===void 0?void 0:e.dataset.dir})});function Xh(r){Nt&&r.isPrimary!==!1&&Nt.path.push({x:r.clientX,y:-r.clientY})}$("stage").addEventListener("pointermove",Xh);$("stage").addEventListener("pointerup",r=>{if(Xh(r),!Nt||r.isPrimary===!1)return;if(ze||De!=="play"||!$("rotate").hidden){Nt=null;return}let e=r.clientX,t=e-Nt.x,{lift:i,cross:n,dir:s}=Rh(Nt.path,Math.max(32,innerHeight*.055)),a=i||n?s:Math.abs(t)>30?Math.sign(t):Nt.dir!=null?Number(Nt.dir):e<innerWidth*.38?-1:e>innerWidth*.62?1:0,o=Math.hypot(t,r.clientY-Nt.y)/innerHeight,c=Math.max(65,performance.now()-Nt.started),l=o<.045?1:.12+.45*ye(o/.34,0,1)+.43*ye(o*600/c,0,1);Nt=null,Ap(a,l,i,n)});$("stage").addEventListener("pointercancel",()=>Nt=null);if(!window.PointerEvent){let r=e=>({isPrimary:!0,clientX:e.clientX,clientY:e.clientY});$("stage").addEventListener("touchstart",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerdown",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),$("stage").addEventListener("touchmove",e=>{e.changedTouches[0]&&Xh(e.changedTouches[0])},{passive:!0}),$("stage").addEventListener("touchend",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerup",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),$("stage").addEventListener("touchcancel",()=>Nt=null)}document.addEventListener("visibilitychange",()=>{if(be.suspend(document.hidden),!!document.hidden){if(qr(),ze==="cal"){if(be.opening)return;zh();return}De==="play"&&!ze&&ci(),De==="clip"&&(nt.paused=!0),De==="home"&&Fe==="motion"&&zi()}});window.addEventListener("pagehide",()=>{Nt=null,De==="play"&&!ze&&ci(),be.stop()});window.addEventListener("pageshow",r=>{r.persisted&&(tr=performance.now(),ze==="cal"&&!be.active?kh("\u5DF2\u79BB\u5F00\u6444\u50CF\u5934\u9875\u9762\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"):Fe==="motion"&&!be.active&&(De==="home"?zi():Q&&Q.phase==="end"?(Fe=ea(),ze==="finish"&&ia()):(!ze||ze==="lost")&&ci()),na())});window.addEventListener("resize",na);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
