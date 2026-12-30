(()=>{var Pp=Object.defineProperty,Ip=Object.defineProperties;var Lp=Object.getOwnPropertyDescriptors;var Qh=Object.getOwnPropertySymbols;var Dp=Object.prototype.hasOwnProperty,Up=Object.prototype.propertyIsEnumerable;var eu=(r,e,t)=>e in r?Pp(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,ut=(r,e)=>{for(var t in e||(e={}))Dp.call(e,t)&&eu(r,t,e[t]);if(Qh)for(var t of Qh(e))Up.call(e,t)&&eu(r,t,e[t]);return r},Ai=(r,e)=>Ip(r,Lp(e));var Ce=(r,e,t)=>Math.max(e,Math.min(r,t)),El=(r,e,t)=>r+Ce(e-r,-t,t),Xi={x:2.94,z:-9.15,rx:1.16,rz:2.12};function Np(r,e,t){return((r-Xi.x*t)/Xi.rx)**2+((e-Xi.z)/Xi.rz)**2<=1}function tu(r,e,t=0){return Math.abs(r)>4.115+.03||Math.abs(e)>(t?6.4:11.885)+.03?!1:!t||Math.sign(t)*r<=.03}function nu(r){return .914+.156*(r/6.4)**2}function Op(r,e,t,i,n=!1){let a=(e-r.x)/i,o=(t-r.z)/i,c=(.065-r.y)/i+.5*11.6*i,l=-r.z/o,h=r.x+a*l,u=r.y+c*l-.5*11.6*l*l-.065-nu(h),d=Ce((11.6*i-c)*.73,4.48,5.5),p=Ce((11.885-.32-Math.abs(t))/(Math.abs(o)*.76),.17,.49);return{from:r,x:e,z:t,time:i,serve:n,vx:a,vy:c,vz:o,g:11.6,tn:l,clearance:u,bounceV:d,contact:i+p,second:i+2*d/11.6}}function rr(r,e){if(e<r.time)return{x:r.from.x+r.vx*e,z:r.from.z+r.vz*e,y:r.from.y+r.vy*e-r.g*e*e/2};let t=e-r.time;return{x:r.x+r.vx*t*.76,z:r.z+r.vz*t*.76,y:Math.max(.065,.065+r.bounceV*t-r.g*t*t/2)}}function Jr(r=1){return()=>(r=1664525*r+1013904223>>>0,r/4294967296)}function iu(r){return{side:r,x:0,z:r*12,dx:0,dz:0,step:0,sideHit:r,hitAge:10,wind:0,hitHeight:1,serve:!1}}var oa=class{constructor(e={},t=()=>{},i=Math.random){this.opt=ut({practice:!1,hard:!1,slow:!1,hand:1,motion:!1},e),this.emit=t,this.rand=i,this.p=iu(1),this.cpu=iu(-1),this.scores=[0,0],this.stats={best:0,tries:0,hits:0,perfect:0,targets:0,fast:0},this.stats=Ai(ut({},this.stats),{combo:0,streak:0,portals:0,points:0,legalReturns:0}),this.clock=0,this.index=0,this.fault=0,this.failures=0,this.rally=0,this.drills=[],this.restart()}get side(){return this.index%2?-1:1}get practice(){return this.opt.practice}get warp(){return this.opt.warp}get server(){return this.practice||this.warp?-1:this.side}get boxSide(){return(Math.floor(this.index/2)%2?-1:1)*this.server}get ready(){return this.phase==="setup"&&this.server===1}get incoming(){return this.phase==="flight"&&this.hitter===-1}get left(){return this.phase==="toss"?.99-this.t:this.incoming?this.f.contact-this.t:99}get window(){return this.opt.motion?.275:this.opt.hard?.16:.215}get grace(){return this.opt.motion?.115:.09}get duel(){return!this.practice&&!this.warp}get target(){return this.practice&&this.index>=4?[-1,1,0,1,-1,0][this.index-4]:null}get timing(){return this.left<=this.window&&this.left>=-this.grace}enter(e){this.phase=e,this.t=0}restart(){this.checkpoint=ut({},this.stats),this.attempt=null,this.enter("setup"),this.ball=null,this.f=null,this.queued=null,this.missed=!1,this.rally=0,this.lock=0,this.pressure=0;for(let e of[this.p,this.cpu]){let t=e.side===this.server;e.x=this.practice||this.warp?0:t?this.boxSide*1.1:-this.boxSide*1.25,e.net=!1,e.overhead=!1,e.shot="",e.z=e.side*12.15,e.dx=e.dz=e.wind=e.drive=0,e.hitAge=10,e.serve=!1,e.sideHit=e.side===1?this.opt.hand:-1}this.emit("setup")}replay(){if(this.phase!=="end"){if(this.phase==="point"||this.phase==="fault"){this.advance();return}this.checkpoint&&(this.stats=ut({},this.checkpoint)),this.restart()}}toss(){this.enter("toss");let e=this.server===1?this.p:this.cpu;this.tossX=e.x+e.sideHit*.66,this.ball={x:this.tossX,z:e.z-e.side*.42,y:1.04},e.serve=!0,this.emit("toss")}swing(e=0,t=.75,i={}){if(e=Ce(e,-1,1),t=Ce(t,0,1),this.ready)return this.toss(),"toss";if(this.queued||this.missed||this.lock>0||!(this.incoming||this.phase==="toss"&&this.server===1))return;let n=this.left;if(n>this.window+.19)return this.lock=.24,this.p.hitAge=0,this.p.serve=!1,this.emit("early"),"early";if(n<-this.grace)return;let s=i.side||this.p.sideHit,a=this.incoming?Ce((n-.08)*.5,0,.095):0;return this.queued={dir:e,power:t,at:n,side:s,lift:i.lift,lead:a},this.incoming&&(this.p.sideHit=s),this.p.wind=1,n<=0?this.humanHit():this.emit("armed"),"armed"}humanHit(){let{dir:e,power:t,at:i,side:n,lift:s}=this.queued;this.queued=null;let a=this.phase==="toss",o=!a&&this.f.volley;if(!a&&this.duel&&(Math.abs(this.ball.x-this.p.x)>2.03||Math.abs(this.ball.z-this.p.z)>2.32)){this.missed=!0,this.stats.tries++,this.p.hitAge=0,this.p.swingSide=n,this.emit("reach");return}let c=o&&this.ball.y>1.68,l=i-.065,h=Ce(1-Math.abs(l)/(l>0?this.window+.05:this.grace+.07),0,1),u=Math.abs(l)<.058,d=(.23+.77*t)*(.49+.51*h);this.stats.tries++,this.stats.hits++,u&&this.stats.perfect++;let p,m,g,f=(this.rand()-.5)*(.12+(1-h)*.42),v=n===this.opt.hand?"\u6B63\u624B":"\u53CD\u624B",_=this.duel&&!a&&!c&&s,x=this.duel&&!a&&!c&&!_&&t<.36,M=a?"\u53D1\u7403":c?"\u9AD8\u538B\u6263\u6740":v+(_?"\u6311\u9AD8":x?"\u653E\u77ED":o?"\u622A\u51FB":t>.76?"\u5F3A\u653B":"");if(a)p=-this.boxSide*2+e*1.15+f,m=-(4.65+d*1.28),g=1.14-.36*d,h<.13&&(m=-6.85);else{let A=-n*Ce(l*5,-1,1);p=e*(2.55+.95*h)+f+A*(this.duel?1.46:.68),m=-(6.35+d*4.13+l*3.3),_?(m=-7.5-3.3*d,g=1.28+.85*t):x?(m=-3.2-2*t,g=1.26):(o&&(m=-(4.7+d*3.15)),c&&(m=-5.6,p=e*3.25+f),g=Math.hypot(p-this.ball.x,m-this.ball.z)/(c?30:o?14+d*10:12.2+d*13.4)),h<.09&&l>0&&(e?p=Math.sign(e)*4.54:m=-12.38)}let T=u?"perfect":l>.095?"soon":l<-.075?"late":"good";this.practice&&(this.attempt={dir:e,result:T}),this.perfect=u,this.p.overhead=!!c,this.p.net=this.duel&&!a&&!_&&!x&&(o||this.p.z<8.6||d>.72&&Math.abs(p)>2.25),this.p.shot=M,this.strike(1,p,m,g,a,d,{drop:x,lob:_,smash:c,volley:o,clean:h>.18}),this.emit("grade",{result:T,dir:e,stroke:M,power:t,offset:Math.round(l*1e3)})}botHit(e=!1){let t=this.rand,i=this.opt.hard,n,s,a,o={};if(this.warp){let c=this.stats.tries;n=[-1.4,1.88,-2.57,1.7,2.15,-2.69,1.94,-2.44,-.5,2.44,-2.74,2.82][c],s=8.42+Math.sin(c*2.1)*.87,a=1.36-Math.min(.31,.031*this.stats.combo)}else if(this.practice)n=(this.index%2?1:-1)*(this.index<4?1.72:2.44),s=8.45,a=this.failures>=2?1.72:1.39,this.checkpoint=ut({},this.stats),e=!1;else if(e)n=-this.boxSide*(1.2+t()*1.48),s=5.35+t()*.48,a=i?.88:1.02;else{let c=Ce(Math.abs(this.cpu.x)/5+Math.abs(this.cpu.dx)*.06,0,1),l=i&&Math.abs(this.p.x)>.85?-Math.sign(this.p.x):t()>.5?1:-1;n=l*(.46+t()*2.4+(i?.48:0)),s=9.6-2.15*c+.36*t(),a=(i?1.03:1.23)+.16*c+.06*t();let h=this.f.volley,u=h&&this.ball.y>1.68,d=this.p.net&&!u&&t()<.32,p=!d&&!h&&!this.p.net&&this.rally>=3&&t()<.26;if(d){let m=c>.44||t()<.35;s=m?7.8:10.35,a=m?1.42:2.06}else p?(s=3.6+t(),a=1.28):h?(s=4.4+t()*2.3,n=l*(2.75+t()*.81),a=u?.46:.69):this.p.net&&(n=l*(3.23+t()*.7),a=1.04);this.cpu.net=!d&&(h||this.cpu.z>-8.8||p||this.rally>=3&&c<.62&&t()<.53),this.cpu.shot=u?"\u9AD8\u538B\u6263\u6740":d?"\u6311\u9AD8\u7403":p?"\u653E\u77ED":h?"\u622A\u51FB":"\u5E95\u7EBF\u8FDB\u653B",o={volley:h,smash:u,lob:d,drop:p,clean:!0}}this.strike(-1,n,s,a,e,.6,o)}strike(e,t,i,n,s,a,o={}){let c=e===1?this.p:this.cpu,l=e===1?this.cpu:this.p;this.hitter=e,l.overhead=!1,c.hitAge=0,c.serve=s,c.hitHeight=this.ball.y,c.swingSide=c.sideHit;let h=this.ball.z/(this.ball.z-i);if(o.clean&&!s&&h>0&&h<1){let m=nu(this.ball.x+(t-this.ball.x)*h)+.065+(o.drop?.14:.085);n=Math.max(n,Math.sqrt(Math.max(0,m-this.ball.y*(1-h)-.065*h)/(5.8*h*(1-h))))}this.f=Op(ut({},this.ball),t,i,n,s);let u=this.f;if(u.drop=!!o.drop,u.lob=!!o.lob,o.drop&&(u.bounceV=3.1,u.second=n+6.2/u.g,u.contact=n+.29),this.duel&&!s&&l.net){let m=Ce(Math.abs(l.z)-1.25,2.65,6.8),g=(l.side*m-u.from.z)/u.vz;if(o.lob&&rr(u,g).y>2.62){let f=(l.side*(m+1.9)-u.from.z)/u.vz;f<n-.12&&rr(u,f).y<=2.62&&(g=f)}g>u.tn&&g<n-.05&&rr(u,g).y<2.62?(u.contact=g,u.volley=!0,l.overhead=rr(u,g).y>1.68):o.lob&&(l.net=!1)}this.enter("flight"),this.missed=!1,this.queued=null,this.lock=0;let d=this.f;this.intercept=rr(d,d.contact);let p=this.intercept.x;l.sideHit=Math.abs(p-l.x)<.48?e===1?-1:this.opt.hand:Math.sign(p-l.x),this.runTo={x:Ce(p-l.sideHit*1.12,-4.6,4.6),z:this.intercept.z+l.side*.43},this.reaction=e===1?(this.opt.hard?.15:.29)+.12*this.rand():.1,this.rally++,this.stats.best=Math.max(this.stats.best,this.rally),this.speed=Math.round(3.6*Math.hypot(d.vx,d.vz)),e===1&&(this.stats.fast=Math.max(this.stats.fast,this.speed)),this.emit("hit",{side:e,q:a,serve:s,speed:this.speed,position:ut({},this.ball)})}faulted(e,t=!1){if(!t&&this.fault){this.finish(-this.server,"\u53CC\u8BEF");return}t||this.fault++,this.enter("fault"),this.emit("fault",{reason:e,letBall:t})}scoreWarp(){let e=this.stats;e.legalReturns++,e.combo++,e.streak=Math.max(e.streak,e.combo);let t=100+Math.min(5,e.combo-1)*20+(this.perfect?80:0);e.points+=t;let i=e.combo%2===0&&e.tries<12;i&&e.portals++,this.emit("warp",{award:t,swap:i,combo:e.combo}),this.checkpoint=ut({},e)}finish(e,t){if(this.warp&&e!==1&&(this.stats.combo=0),this.practice){var i,n,s;let a=e===1,o=a&&(this.target==null||Np(this.f.x,this.f.z,this.target));a&&this.stats.legalReturns++,this.target!=null&&o&&this.stats.targets++,this.drills.push({target:this.target,dir:(i=(n=this.attempt)===null||n===void 0?void 0:n.dir)!==null&&i!==void 0?i:null,timing:((s=this.attempt)===null||s===void 0?void 0:s.result)||"miss",landed:a,success:o,outcome:o?"ok":a?"wide":this.attempt?"out":"miss"}),this.failures=a?0:this.failures+1,a&&(t=this.target==null?"\u56DE\u7403\u6210\u529F":o?"\u547D\u4E2D\u76EE\u6807":"\u504F\u79BB\u76EE\u6807"),e=o?1:-1}this.scores[e===1?0:1]++,this.winner=e,this.reason=t,this.enter("point"),this.emit("point",{winner:e,reason:t})}advance(){if(this.phase==="point"){if(this.index++,this.fault=0,this.warp?this.stats.tries>=12:this.practice?this.index>=10:Math.max(...this.scores)>=(this.opt.to||5)){this.enter("end"),this.emit("end");return}}else if(this.phase!=="fault")return;this.restart()}move(e,t){e.hitAge+=t;let i=this.phase==="flight"&&e.side!==this.hitter,n=i&&this.t>this.reaction,s=e.x,a=e.z;n?(s=this.runTo.x,a=this.runTo.z):!i&&this.phase==="flight"&&this.t>.16&&(s=e.net?this.f.x*.36:0,a=e.side*(e.net?3.45:12.06));let o=e.side===1||this.warp?7.3:this.opt.hard?3.94:3.47,c=e.net&&!i?e.side===1?6.9:5.45:i?o:e.side===1?o*.6:this.opt.hard?1.19:.88;e.dx=El(e.dx,Ce((s-e.x)*9,-c,c),t*32),e.dz=El(e.dz,Ce((a-e.z)*8,-c,c),t*28),e.x+=e.dx*t,e.z+=e.dz*t,e.step+=t*Math.hypot(e.dx,e.dz)*4.9;let l=i?Ce((this.t-this.f.contact+.61)*2.5,0,1):this.phase==="toss"&&e.side===this.server?Ce(this.t*1.55,0,1):0;e.wind=El(e.wind,this.missed?0:l,t*6);let h=i||this.phase==="toss"&&e.side===this.server,u=i?this.f.contact-this.t:.99-this.t,d=e.side===1&&this.queued?Math.max(.11,this.queued.at):.15;e.drive=h&&!this.missed&&(e.side===1&&this.queued||e.side===-1)?Ce(1-u/d,0,1):0}step(e){var t;if(this.phase==="end")return;this.opt.slow&&this.phase==="flight"&&(e*=.79),this.opt.motion&&this.left<.35&&this.left>-this.grace&&!this.missed&&!this.queued&&(e*=1-Ce(((this.opt.lag||0)-65)/260,0,.48)),this.incoming&&!this.missed&&this.left<.14&&this.left>-this.grace&&(e*=this.opt.hard?.94:.84);let i=this.t;if(this.clock+=e,this.t+=e,this.lock-=e,this.move(this.p,e),this.move(this.cpu,e),this.phase==="point"||this.phase==="fault"){this.t>(this.practice?1.12:1.72)&&this.advance();return}if(this.phase==="setup"){(this.practice||this.warp)&&this.t>.94?(this.ball={x:-1.12,z:-11.7,y:1.08},this.botHit()):this.server===-1&&!this.practice&&!this.warp&&this.t>.83&&this.toss();return}if(this.phase==="toss"){let s=this.t>.99&&!this.missed?.99+.25*(this.t-.99):this.t;this.ball.y=Math.max(.065,1.04+5.82*s-4.65*s*s),this.t>=.99&&(this.server===-1?this.botHit(!0):this.queued?this.humanHit():this.t>.99+this.grace&&!this.missed?(this.missed=!0,this.p.wind=0):this.t>1.43&&(this.stats.tries++,this.faulted("\u9519\u8FC7\u629B\u7403")));return}let n=this.f;if(this.ball=rr(n,this.t),i<n.tn&&this.t>=n.tn&&n.clearance<0){n.serve&&n.clearance>-.11&&tu(n.x,n.z,n.from.x)?this.faulted("\u64E6\u7F51\u91CD\u53D1",!0):n.serve?this.faulted("\u53D1\u7403\u4E0B\u7F51"):this.finish(-this.hitter,"\u4E0B\u7F51");return}if(i<n.time&&this.t>=n.time){let s=tu(n.x,n.z,n.serve?this.boxSide:0);if(this.emit("bounce",{x:n.x,z:n.z,good:s}),!s){n.serve?this.faulted("\u53D1\u7403\u51FA\u754C"):this.finish(-this.hitter,"\u51FA\u754C");return}if(this.warp&&this.hitter===1&&(this.scoreWarp(),this.stats.tries>=12)){this.finish(1,"\u7A7F\u8D8A\u5B8C\u6210");return}if(this.practice&&this.hitter===1){this.finish(1,"");return}}if(!this.missed&&this.t>=n.contact-(((t=this.queued)===null||t===void 0?void 0:t.lead)||0))if(this.hitter===1){let s=Math.abs(this.runTo.x-this.cpu.x);if(this.warp||s<(this.opt.hard?.82:.68)&&Math.abs(this.runTo.z-this.cpu.z)<1.52){this.botHit();return}this.missed=!0}else if(this.queued){this.humanHit();return}else this.t>n.contact+this.grace&&(this.missed=!0,this.stats.tries++);if(this.t>=n.second){let s=this.hitter===1?this.p:this.cpu,a=n.drop?"\u77ED\u7403\u5F97\u5206":n.lob?"\u6311\u9AD8\u8FC7\u9876":s.shot.includes("\u6263\u6740")?"\u6263\u6740\u5F97\u5206":s.shot.includes("\u622A\u51FB")?"\u622A\u51FB\u5F97\u5206":n.volley?"\u7A7F\u8D8A\u5F97\u5206":n.serve?"ACE":this.hitter===1?"\u5236\u80DC\u5206":"\u672A\u63A5\u5230\u7403";this.finish(this.hitter,a)}}update(e){for(;e>1e-8;){let t=Math.min(e,.008333333333333333);this.step(t),e-=t}}};function ru(r,e=!1){let t=i=>r.filter(n=>n.outcome===i).length;return t("miss")>=3?"\u5148\u7EC3\u8282\u594F\uFF0C\u7403\u843D\u5730\u65F6\u5C31\u5F00\u59CB\u5F15\u62CD\uFF0C\u7EFF\u5708\u4EAE\u8D77\u518D\u6325\u3002":t("out")>=2?"\u6709\u51E0\u62CD\u51FA\u4E86\u754C\uFF0C\u8BD5\u7740\u7B49\u5706\u5708\u518D\u6536\u7D27\u4E00\u70B9\u3002":r.some(i=>i.target===0&&i.outcome==="wide")?e?"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u624B\u8155\u5411\u524D\u4E0A\u65B9\u8F7B\u63D0\uFF0C\u5C11\u5F80\u4E24\u4FA7\u5E26\u3002":"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u753B\u9762\u4E2D\u592E\u3002":t("wide")?e?"\u8BD5\u7740\u6CBF\u76EE\u6807\u65B9\u5411\u6325\u8FC7\u8EAB\u524D\uFF0C\u5411\u5DE6\u6325\u6253\u5DE6\u8DEF\uFF0C\u5411\u53F3\u6325\u6253\u53F3\u8DEF\u3002":"\u5148\u770B\u8FDC\u573A\u76EE\u6807\uFF0C\u7B49\u7EFF\u5708\u4EAE\u8D77\u518D\u9009\u5BF9\u5E94\u65B9\u5411\u3002":t("miss")||t("out")?"\u6700\u540E\u516D\u7403\u76EF\u4F4F\u76EE\u6807\u5708\uFF0C\u6325\u5B8C\u7A0D\u505C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD\u3002":"\u5341\u7403\u5168\u90E8\u56DE\u5230\u754C\u5185\uFF0C\u516D\u4E2A\u76EE\u6807\u5168\u4E2D\uFF01\u53EF\u4EE5\u8BD5\u8BD5\u4E00\u7403\u7A7F\u8D8A\u4E86\u3002"}var Fp=["#b2ecff","#79fcf6","#ffe197"],Bp=["#0b3970","#343075","#8b3521"],Cl=["ALPINE GLOW","NEON BAY","GOLDEN COURT"],zp=[["M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z","M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12","M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23"],["M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z","M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1","M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35"],["M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28","M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25","M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28"]],Al=[];function Rl(r){if(Al[r])return Al[r];let e=document.createElement("canvas");e.width=e.height=360;let t=e.getContext("2d"),i=Bp[r],n=Fp[r];t.scale(2,2),t.translate(90,90);let s=(o,c,l,h=1)=>{t.beginPath(),t.arc(0,0,o,0,2*Math.PI),c&&(t.fillStyle=c,t.fill()),l&&(t.strokeStyle=l,t.lineWidth=h,t.stroke())};s(87,n,i,2),s(81,null,i,4),s(57,null,i,2.5),t.strokeStyle=i,t.fillStyle=i,t.lineJoin="round",t.lineCap="round",t.save(),t.beginPath(),t.arc(0,0,53,0,2*Math.PI),t.clip();try{zp[r].forEach((o,c)=>{t.lineWidth=c===0?4.7:3.7,t.stroke(new Path2D(o))})}catch(o){t.font="bold 40px sans-serif",t.textAlign="center",t.fillText("0"+(r+1),0,14)}t.restore(),t.font='900 15px "Bahnschrift", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle";function a(o,c){for(let h=0;h<o.length;h++)t.save(),t.rotate(c*(h-(o.length-1)*.5)*.182),t.fillText(o[h],0,-c*68),t.restore()}a(Cl[r],1),a("RALLY  /  0"+(r+1),-1);for(let o of[-1,1]){t.save(),t.translate(o*68,0),t.beginPath(),t.moveTo(0,-8);for(let[c,l]of[[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])t.lineTo(c,l);t.closePath(),t.fill(),t.restore()}return Al[r]=e,e}function Pl(r){try{return'<img class="badge" alt="'+Cl[r]+' \u7EAA\u5FF5\u7AE0" src="'+Rl(r).toDataURL("image/png")+'">'}catch(e){return'<span class="badge">'+Cl[r]+" \u2713</span>"}}var Lu=0,mc=1,Du=2;var gc=1,bo=2,Oi=3,Rr=0,$t=1,At=2,Tn=0,Os=1,vc=2,_c=3,xc=4,Uu=5,Pr=100,Nu=101,Ou=102,Fu=103,Bu=104,zu=200,ku=201,Gu=202,Vu=203,Hu=204,Wu=205,Xu=206,ju=207,qu=208,Yu=209,Zu=210,Ju=211,Ku=212,$u=213,Qu=214,So=0,To=1,wo=2,Fs=3,Eo=4,Ao=5,Co=6,Ro=7,ed=0,td=1,id=2,nn=0,nd=1,rd=2,sd=3,ad=4,od=5,ld=6,cd=7;var yc=300,Ir=301,Vn=302,Po=303,Io=304,Bs=306,_r=1e3,xr=1001,yr=1002,Li=1003,hd=1004;var zs=1005;var Di=1006,Lo=1007;var Hn=1008;var Fi=1009,Mc=1010,bc=1011,Lr=1012,Do=1013,Wn=1014,Mi=1015,Dr=1016,Uo=1017,No=1018,Ur=1020,Sc=35902,Tc=35899,ud=1021,dd=1022,bi=1023,ks=1026,Gs=1027,Oo=1028,Fo=1029,pd=1030,wc=1031;var Ec=1033,Bo=33776,zo=33777,ko=33778,Go=33779,Ac=35840,Cc=35841,Rc=35842,Pc=35843,Ic=36196,Lc=37492,Dc=37496,Uc=37808,Nc=37809,Oc=37810,Fc=37811,Bc=37812,zc=37813,kc=37814,Gc=37815,Vc=37816,Hc=37817,Wc=37818,Xc=37819,jc=37820,qc=37821,Yc=36492,Zc=36494,Jc=36495,Kc=36283,$c=36284,Qc=36285,eh=36286;var os=2300,Na=2301,Da=2302,sc=2400,ac=2401,oc=2402;var fd=3201;var md=0,gd=1,Xn="",Ot="srgb",On="srgb-linear",ls="linear",tt="srgb";var Nn=7680;var vd=512,_d=513,xd=514,th=515,yd=516,Md=517,bd=518,Sd=519,lc=35044;var ih="300 es",en=2e3,cs=2001;var tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,Oa=180/Math.PI;function Nr(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&r]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function He(r,e,t){return Math.max(e,Math.min(t,r))}function kp(r,e){return(r%e+e)%e}function Il(r,e,t){return(1-t)*r+t*e}function Kr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function zt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==m){let f=1-o,v=c*d+l*p+h*m+u*g,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let T=Math.sqrt(x),A=Math.atan2(T,v*_);f=Math.sin(f*A)/T,o=Math.sin(o*A)/T}let M=o*_;if(c=c*f+d*M,l=l*f+p*M,h=h*f+m*M,u=u*f+g*M,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),p=c(n/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new C,su=new _i,Fe=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=n[0],f=n[3],v=n[6],_=n[1],x=n[4],M=n[7],T=n[2],A=n[5],I=n[8];return s[0]=a*g+o*_+c*T,s[3]=a*f+o*x+c*A,s[6]=a*v+o*M+c*I,s[1]=l*g+h*_+u*T,s[4]=l*f+h*x+u*A,s[7]=l*v+h*M+u*I,s[2]=d*g+p*_+m*T,s[5]=d*f+p*x+m*A,s[8]=d*v+p*M+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*c)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Fe;function nh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Td(){let r=hs("canvas");return r.style.display="block",r}var au={};function Mr(r){r in au||(au[r]=!0,console.warn(r))}function wd(r,e,t){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var ou=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let r={enabled:!0,workingColorSpace:On,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===tt&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?ls:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[On]:{primaries:e,whitePoint:i,transfer:ls,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),r}var Je=Gp();function Qi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function vr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var sr,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=hs("canvas")),sr.width=e.width,sr.height=e.height;let n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=hs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Qi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Qi(t[i]/255)):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vp=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ul(n[a].image)):s.push(Ul(n[a]))}else s=Ul(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ul(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hp=0,Nl=new C,Ft=class r extends tn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Nr(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=yc,Ft.DEFAULT_ANISOTROPY=1;var ot=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],g=c[2],f=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,M=(p+1)/2,T=(v+1)/2,A=(h+d)/4,I=(u+g)/4,N=(m+f)/4;return x>M&&x>T?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=A/i,s=I/i):M>T?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=A/n,s=N/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=I/s,n=N/s),this.set(i,n,s,t),this}let _=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new Ft(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Ba{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},us=class extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ca.subVectors(this.max,$r),ar.subVectors(e.a,$r),or.subVectors(e.b,$r),lr.subVectors(e.c,$r),un.subVectors(or,ar),dn.subVectors(lr,or),In.subVectors(ar,lr);let t=[0,-un.z,un.y,0,-dn.z,dn.y,0,-In.z,In.y,un.z,0,-un.x,dn.z,0,-dn.x,In.z,0,-In.x,-un.y,un.x,0,-dn.y,dn.x,0,-In.y,In.x,0];return!!Ol(t,ar,or,lr,ca)&&(t=[1,0,0,0,1,0,0,0,1],!!Ol(t,ar,or,lr,ca)&&(ha.crossVectors(un,dn),t=[ha.x,ha.y,ha.z],Ol(t,ar,or,lr,ca)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(mi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new C,new C,new C,new C,new C,new C,new C,new C],mi=new C,la=new ti,ar=new C,or=new C,lr=new C,un=new C,dn=new C,In=new C,$r=new C,ca=new C,ha=new C,Ln=new C;function Ol(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ln.fromArray(r,s);let o=n.x*Math.abs(Ln.x)+n.y*Math.abs(Ln.y)+n.z*Math.abs(Ln.z),c=e.dot(Ln),l=t.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Wp=new ti,Qr=new C,Fl=new C,ii=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Qr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Fl)),this.expandByPoint(Qr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new C,Bl=new C,ua=new C,pn=new C,zl=new C,da=new C,kl=new C,Fn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Bl.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),pn.copy(this.origin).sub(Bl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ua),o=pn.dot(this.direction),c=-pn.dot(ua),l=pn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Bl).addScaledVector(ua,d),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),n=qi.dot(qi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,n,s){zl.subVectors(t,e),da.subVectors(i,e),kl.crossVectors(zl,da);let a,o=this.direction.dot(kl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}pn.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(pn,da));if(c<0)return null;let l=a*this.direction.dot(zl.cross(pn));if(l<0||c+l>o)return null;let h=-a*pn.dot(kl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class r{constructor(e,t,i,n,s,a,o,c,l,h,u,d,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,u,d,p,m,g,f)}set(e,t,i,n,s,a,o,c,l,h,u,d,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,g=l*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,jp)}lookAt(e,t,i){let n=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),fn.crossVectors(i,qt),fn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),fn.crossVectors(i,qt)),fn.normalize(),pa.crossVectors(qt,fn),n[0]=fn.x,n[4]=pa.x,n[8]=qt.x,n[1]=fn.y,n[5]=pa.y,n[9]=qt.y,n[2]=fn.z,n[6]=pa.z,n[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],_=i[3],x=i[7],M=i[11],T=i[15],A=n[0],I=n[4],N=n[8],D=n[12],G=n[1],V=n[5],O=n[9],Z=n[13],k=n[2],q=n[6],Y=n[10],re=n[14],K=n[3],pe=n[7],_e=n[11],he=n[15];return s[0]=a*A+o*G+c*k+l*K,s[4]=a*I+o*V+c*q+l*pe,s[8]=a*N+o*O+c*Y+l*_e,s[12]=a*D+o*Z+c*re+l*he,s[1]=h*A+u*G+d*k+p*K,s[5]=h*I+u*V+d*q+p*pe,s[9]=h*N+u*O+d*Y+p*_e,s[13]=h*D+u*Z+d*re+p*he,s[2]=m*A+g*G+f*k+v*K,s[6]=m*I+g*V+f*q+v*pe,s[10]=m*N+g*O+f*Y+v*_e,s[14]=m*D+g*Z+f*re+v*he,s[3]=_*A+x*G+M*k+T*K,s[7]=_*I+x*V+M*q+T*pe,s[11]=_*N+x*O+M*Y+T*_e,s[15]=_*D+x*Z+M*re+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-n*a*p+n*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*h-i*l*h)+e[15]*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],_=u*f*l-g*d*l+g*c*p-o*f*p-u*c*v+o*d*v,x=m*d*l-h*f*l-m*c*p+a*f*p+h*c*v-a*d*v,M=h*g*l-m*u*l+m*o*p-a*g*p-h*o*v+a*u*v,T=m*u*c-h*g*c-m*o*d+a*g*d+h*o*f-a*u*f,A=t*_+i*x+n*M+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=_*I,e[1]=(g*d*s-u*f*s-g*n*p+i*f*p+u*n*v-i*d*v)*I,e[2]=(o*f*s-g*c*s+g*n*l-i*f*l-o*n*v+i*c*v)*I,e[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*p-i*c*p)*I,e[4]=x*I,e[5]=(h*f*s-m*d*s+m*n*p-t*f*p-h*n*v+t*d*v)*I,e[6]=(m*c*s-a*f*s-m*n*l+t*f*l+a*n*v-t*c*v)*I,e[7]=(a*d*s-h*c*s+h*n*l-t*d*l-a*n*p+t*c*p)*I,e[8]=M*I,e[9]=(m*u*s-h*g*s-m*i*p+t*g*p+h*i*v-t*u*v)*I,e[10]=(a*g*s-m*o*s+m*i*l-t*g*l-a*i*v+t*o*v)*I,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*p-t*o*p)*I,e[12]=T*I,e[13]=(h*g*n-m*u*n+m*i*d-t*g*d-h*i*f+t*u*f)*I,e[14]=(m*o*n-a*g*n-m*i*c+t*g*c+a*i*f-t*o*f)*I,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,g=a*h,f=a*u,v=o*u,_=c*l,x=c*h,M=c*u,T=i.x,A=i.y,I=i.z;return n[0]=(1-(g+v))*T,n[1]=(p+M)*T,n[2]=(m-x)*T,n[3]=0,n[4]=(p-M)*A,n[5]=(1-(d+v))*A,n[6]=(f+_)*A,n[7]=0,n[8]=(m+x)*I,n[9]=(f-_)*I,n[10]=(1-(d+g))*I,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=cr.set(n[0],n[1],n[2]).length(),a=cr.set(n[4],n[5],n[6]).length(),o=cr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],gi.copy(this);let c=1/s,l=1/a,h=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=l,gi.elements[5]*=l,gi.elements[6]*=l,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),m,g;if(c)m=s/(a-s),g=a*s/(a-s);else if(o===en)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),m,g;if(c)m=1/(a-s),g=a/(a-s);else if(o===en)m=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new C,gi=new Ue,Xp=new C(0,0,0),jp=new C(1,1,1),fn=new C,pa=new C,qt=new C,cu=new Ue,hu=new _i,Jt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hu.setFromEuler(this),this.setFromQuaternion(hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qp=0,uu=new C,hr=new _i,Yi=new Ue,fa=new C,es=new C,Yp=new C,Zp=new _i,du=new C(1,0,0),pu=new C(0,1,0),fu=new C(0,0,1),mu={type:"added"},Jp={type:"removed"},ur={type:"childadded",child:null},Gl={type:"childremoved",child:null},wt=class r extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new Jt,i=new _i,n=new C(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Fe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(pu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(pu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(es,fa,this.up):Yi.lookAt(fa,es,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(Yi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mu),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mu),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ai(ut({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>ut({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};wt.DEFAULT_UP=new C(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new C,Zi=new C,Vl=new C,Ji=new C,dr=new C,pr=new C,gu=new C,Hl=new C,Wl=new C,Xl=new C,jl=new ot,ql=new ot,Yl=new ot,Ki=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),vi.subVectors(e,t),n.cross(vi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){vi.subVectors(n,t),Zi.subVectors(i,t),Vl.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Zi),c=vi.dot(Vl),l=Zi.dot(Zi),h=Zi.dot(Vl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ji)!==null&&Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(a,Ji.y),c.addScaledVector(o,Ji.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return jl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),jl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(jl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Yl,s.z),a}static isFrontFacing(e,t,i,n){return vi.subVectors(i,t),Zi.subVectors(e,t),vi.cross(Zi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),.5*vi.cross(Zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;dr.subVectors(n,i),pr.subVectors(s,i),Hl.subVectors(e,i);let c=dr.dot(Hl),l=pr.dot(Hl);if(c<=0&&l<=0)return t.copy(i);Wl.subVectors(e,n);let h=dr.dot(Wl),u=pr.dot(Wl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(dr,a);Xl.subVectors(e,s);let p=dr.dot(Xl),m=pr.dot(Xl);if(m>=0&&p<=m)return t.copy(s);let g=p*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(pr,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return gu.subVectors(s,n),o=(u-h)/(u-h+(p-m)),t.copy(n).addScaledVector(gu,o);let v=1/(f+g+d);return a=g*v,o=d*v,t.copy(i).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Je.workingColorSpace){if(e=kp(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zl(a,s,e+1/3),this.g=Zl(a,s,e),this.b=Zl(a,s,e-1/3)}return Je.colorSpaceToWorking(this,n),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=Ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Je.workingToColorSpace(Lt.copy(this),e),65536*Math.round(He(255*Lt.r,0,255))+256*Math.round(He(255*Lt.g,0,255))+Math.round(He(255*Lt.b,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,n=Lt.g,s=Lt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Ot){Je.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,n=Lt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(ma);let i=Il(mn.h,ma.h,t),n=Il(mn.s,ma.s,t),s=Il(mn.l,ma.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Ne;Ne.NAMES=Ed;var Kp=0,xn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pg=$p();function $p(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var _t=new C,ga=new ne,Qp=0,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lc,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var ps=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fs=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var we=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ef=0,ei=new Ue,Jl=new wt,fr=new C,Yt=new ti,ts=new ti,Tt=new C,lt=class r extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?fs:ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Yt.min,ts.min),Yt.expandByPoint(Tt),Tt.addVectors(Yt.max,ts.max),Yt.expandByPoint(Tt)):(Yt.expandByPoint(ts.min),Yt.expandByPoint(ts.max))}Yt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tt.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),Tt.add(fr)),n=Math.max(n,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<i.count;N++)o[N]=new C,c[N]=new C;let l=new C,h=new C,u=new C,d=new ne,p=new ne,m=new ne,g=new C,f=new C;function v(N,D,G){l.fromBufferAttribute(i,N),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,G),d.fromBufferAttribute(s,N),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,G),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let V=1/(p.x*m.y-m.x*p.y);isFinite(V)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(V),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(V),o[N].add(g),o[D].add(g),o[G].add(g),c[N].add(f),c[D].add(f),c[G].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let N=0,D=_.length;N<D;++N){let G=_[N],V=G.start;for(let O=V,Z=V+G.count;O<Z;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new C,M=new C,T=new C,A=new C;function I(N){T.fromBufferAttribute(n,N),A.copy(T);let D=o[N];x.copy(D),x.sub(T.multiplyScalar(T.dot(D))).normalize(),M.crossVectors(A,D);let G=M.dot(c[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,G)}for(let N=0,D=_.length;N<D;++N){let G=_[N],V=G.start;for(let O=V,Z=V+G.count;O<Z;O+=3)I(e.getX(O+0)),I(e.getX(O+1)),I(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let g=0,f=c.length;g<f;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let v=0;v<h;v++)d[m++]=l[p++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new Ue,Dn=new Fn,va=new ii,_u=new C,_a=new C,xa=new C,ya=new C,Kl=new C,Ma=new C,xu=new C,ba=new C,rt=class extends wt{constructor(e=new lt,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Ma.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Kl.fromBufferAttribute(u,e),a?Ma.addScaledVector(Kl,h):Ma.addScaledVector(Kl.sub(t),h))}t.add(Ma)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),Dn.copy(e.ray).recast(e.near),va.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(va,_u)===null||Dn.origin.distanceToSquared(_u)>(e.far-e.near)**2))return;vu.copy(s).invert(),Dn.copy(e.ray).applyMatrix4(vu),i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Dn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let _=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<x;_+=3)n=Sa(this,v,e,i,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)n=Sa(this,a,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let _=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));_<x;_+=3)n=Sa(this,v,e,i,l,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);m<g;m+=3)n=Sa(this,a,e,i,l,h,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function Sa(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,_a),r.getVertexPosition(c,xa),r.getVertexPosition(l,ya);let h=(function(u,d,p,m,g,f,v,_){let x;if(x=d.side===1?m.intersectTriangle(v,f,g,!0,_):m.intersectTriangle(g,f,v,d.side===0,_),x===null)return null;ba.copy(_),ba.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(ba);return M<p.near||M>p.far?null:{distance:M,point:ba.clone(),object:u}})(r,e,t,i,_a,xa,ya,xu);if(h){let u=new C;Ki.getBarycoord(xu,_a,xa,ya,u),n&&(h.uv=Ki.getInterpolatedAttribute(n,o,c,l,u,new ne)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,o,c,l,u,new ne)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Ki.getNormal(_a,xa,ya,d.normal),h.face=d,h.barycoord=u}return h}var xi=class r extends lt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(g,f,v,_,x,M,T,A,I,N,D){let G=M/I,V=T/N,O=M/2,Z=T/2,k=A/2,q=I+1,Y=N+1,re=0,K=0,pe=new C;for(let _e=0;_e<Y;_e++){let he=_e*V-Z;for(let Se=0;Se<q;Se++){let se=Se*G-O;pe[g]=se*_,pe[f]=he*x,pe[v]=k,l.push(pe.x,pe.y,pe.z),pe[g]=0,pe[f]=0,pe[v]=A>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(Se/I),u.push(1-_e/N),re+=1}}for(let _e=0;_e<N;_e++)for(let he=0;he<I;he++){let Se=d+he+q*_e,se=d+he+q*(_e+1),oe=d+(he+1)+q*(_e+1),ae=d+(he+1)+q*_e;c.push(Se,se,ae),c.push(se,oe,ae),K+=6}o.addGroup(p,K,D),p+=K,d+=re}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ut(r){let e={};for(let t=0;t<r.length;t++){let i=jn(r[t]);for(let n in i)e[n]=i[n]}return e}function rh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Ad={clone:jn,merge:Ut},yi=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new C,yu=new ne,Mu=new ne,Dt=class extends Sr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Oa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Oa*Math.atan(Math.tan(.5*Ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Mu),t.subVectors(Mu,yu)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ua*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,ka=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(mr,1,e,t);n.layers=this.layers,this.add(n);let s=new Dt(mr,1,e,t);s.layers=this.layers,this.add(s);let a=new Dt(mr,1,e,t);a.layers=this.layers,this.add(a);let o=new Dt(mr,1,e,t);o.layers=this.layers,this.add(o);let c=new Dt(mr,1,e,t);c.layers=this.layers,this.add(c);let l=new Dt(mr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ms=class extends Ft{constructor(e=[],t=301,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ms(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xi(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new rt(n,s),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Di),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},$i=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(l,g);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var gs=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ig=new C;var Lg=new C,Dg=new C,Ug=new C,Ng=new ne,Og=new ne,Fg=new Ue,Bg=new C,zg=new C,kg=new C,Gg=new ne,Vg=new ne,Hg=new ne;var Wg=new C,Xg=new C;var jg=new C,qg=new ot,Yg=new ot,Zg=new C,Jg=new Ue,Kg=new C,$g=new ii,Qg=new Ue,e0=new Fn;var Va=class extends Ft{constructor(e=null,t=1,i=1,n,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},t0=new Ue,i0=new Ue;var vs=class extends kt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ue,bu=new Ue,Ta=[],Su=new ti,nf=new Ue,is=new rt,ns=new ii,_s=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,nf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),Su.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),ns.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(i),e.ray.intersectsSphere(ns)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,gr),bu.multiplyMatrices(i,gr),is.matrixWorld=bu,is.raycast(e,Ta);for(let a=0,o=Ta.length;a<o;a++){let c=Ta[a];c.instanceId=s,c.object=this,t.push(c)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(n*this.count),n,this.count,Oo,Mi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new C,rf=new C,sf=new Fe,Pi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=$l.subVectors(i,t).cross(rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($l),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sf.getNormalMatrix(e),n=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Un=new ii,af=new ne(.5,.5),wa=new C,yn=class{constructor(e=new Pi,t=new Pi,i=new Pi,n=new Pi,s=new Pi,a=new Pi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],g=s[9],f=s[10],v=s[11],_=s[12],x=s[13],M=s[14],T=s[15];if(n[0].setComponents(l-a,p-h,v-m,T-_).normalize(),n[1].setComponents(l+a,p+h,v+m,T+_).normalize(),n[2].setComponents(l+o,p+u,v+g,T+x).normalize(),n[3].setComponents(l-o,p-u,v-g,T-x).normalize(),i)n[4].setComponents(c,d,f,M).normalize(),n[5].setComponents(l-c,p-d,v-f,T-M).normalize();else if(n[4].setComponents(l-c,p-d,v-f,T-M).normalize(),t===en)n[5].setComponents(l+c,p+d,v+f,T+M).normalize();else{if(t!==cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,f,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(e){Un.center.set(0,0,0);let t=af.distanceTo(e.center);return Un.radius=.7071067811865476+t,Un.applyMatrix4(e.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(wa.x=n.normal.x>0?e.max.x:e.min.x,wa.y=n.normal.y>0?e.max.y:e.min.y,wa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Ue,Ri=new yn,Ha=class r{constructor(){this.coordinateSystem=en}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.containsPoint(e))return!0}return!1}clone(){return new r}};var cc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},n0=new Ue,r0=new Ne(1,1,1),s0=new yn,a0=new Ha,o0=new ti,l0=new ii,c0=new C,h0=new C,u0=new C,d0=new cc,p0=new rt;var f0=new C,m0=new C,g0=new Ue,v0=new Fn,_0=new ii,x0=new C,y0=new C;var M0=new C,b0=new C;var S0=new Ue,T0=new Fn,w0=new ii,E0=new C;var xs=class extends Ft{constructor(e,t,i,n,s,a,o,c,l){super(e,t,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends Ft{constructor(e,t,i=1014,n,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==ks&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ms=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wa=class r extends lt{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*i+s,g=n+1,f=new C,v=new C;for(let _=0;_<=m;_++){let x=0,M=0,T=0,A=0;if(_<=i){let D=_/i,G=D*Math.PI/2;M=-h-e*Math.cos(G),T=e*Math.sin(G),A=-e*Math.cos(G),x=D*u}else if(_<=i+s){let D=(_-i)/s;M=D*t-h,T=e,A=0,x=u+D*d}else{let D=(_-i-s)/i,G=D*Math.PI/2;M=h+e*Math.sin(G),T=e*Math.cos(G),A=e*Math.sin(G),x=u+d+D*u}let I=Math.max(0,Math.min(1,x/p)),N=0;_===0?N=.5/n:_===m&&(N=-.5/n);for(let D=0;D<=n;D++){let G=D/n,V=G*Math.PI*2,O=Math.sin(V),Z=Math.cos(V);v.x=-T*Z,v.y=M,v.z=T*O,o.push(v.x,v.y,v.z),f.set(-T*Z,A,T*O),f.normalize(),c.push(f.x,f.y,f.z),l.push(G+N,I)}if(_>0){let D=(_-1)*g;for(let G=0;G<n;G++){let V=D+G,O=D+G+1,Z=_*g+G,k=_*g+G+1;a.push(V,O,Z),a.push(O,k,Z)}}}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xa=class r extends lt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,h=new ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class r extends lt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,g=[],f=i/2,v=0;function _(x){let M=m,T=new ne,A=new C,I=0,N=x===!0?e:t,D=x===!0?1:-1;for(let V=1;V<=n;V++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),m++;let G=m;for(let V=0;V<=n;V++){let O=V/n*c+o,Z=Math.cos(O),k=Math.sin(O);A.x=N*k,A.y=f*D,A.z=N*Z,u.push(A.x,A.y,A.z),d.push(0,D,0),T.x=.5*Z+.5,T.y=.5*k*D+.5,p.push(T.x,T.y),m++}for(let V=0;V<n;V++){let O=M+V,Z=G+V;x===!0?h.push(Z,Z+1,O):h.push(Z+1,Z,O),I+=3}l.addGroup(v,I,x===!0?1:2),v+=I}(function(){let x=new C,M=new C,T=0,A=(t-e)/i;for(let I=0;I<=s;I++){let N=[],D=I/s,G=D*(t-e)+e;for(let V=0;V<=n;V++){let O=V/n,Z=O*c+o,k=Math.sin(Z),q=Math.cos(Z);M.x=G*k,M.y=-D*i+f,M.z=G*q,u.push(M.x,M.y,M.z),x.set(k,A,q).normalize(),d.push(x.x,x.y,x.z),p.push(O,1-D),N.push(m++)}g.push(N)}for(let I=0;I<n;I++)for(let N=0;N<s;N++){let D=g[N][I],G=g[N+1][I],V=g[N+1][I+1],O=g[N][I+1];(e>0||N!==0)&&(h.push(D,G,O),T+=3),(t>0||N!==s-1)&&(h.push(G,V,O),T+=3)}l.addGroup(v,T,0),v+=T})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ja=class r extends Bn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mn=class r extends lt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,m,g,f){let v=f+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let M=p.clone().lerp(g,x/v),T=m.clone().lerp(g,x/v),A=v-x;for(let I=0;I<=A;I++)_[x][I]=I===0&&x===v?M:M.clone().lerp(T,I/A)}for(let x=0;x<v;x++)for(let M=0;M<2*(v-x)-1;M++){let T=Math.floor(M/2);M%2==0?(c(_[x][T+1]),c(_[x+1][T]),c(_[x][T])):(c(_[x][T+1]),c(_[x+1][T+1]),c(_[x+1][T]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let g=3*p;m.x=e[g+0],m.y=e[g+1],m.z=e[g+2]}function h(p,m,g,f){f<0&&p.x===1&&(a[m]=p.x-1),g.x===0&&g.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new C,g=new C,f=new C;for(let v=0;v<t.length;v+=3)l(t[v+0],m),l(t[v+1],g),l(t[v+2],f),o(m,g,f,p)})(n),(function(p){let m=new C;for(let g=0;g<s.length;g+=3)m.x=s[g+0],m.y=s[g+1],m.z=s[g+2],m.normalize().multiplyScalar(p),s[g+0]=m.x,s[g+1]=m.y,s[g+2]=m.z})(i),(function(){let p=new C;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let m=new C,g=new C,f=new C,v=new C,_=new ne,x=new ne,M=new ne;for(let T=0,A=0;T<s.length;T+=9,A+=6){m.set(s[T+0],s[T+1],s[T+2]),g.set(s[T+3],s[T+4],s[T+5]),f.set(s[T+6],s[T+7],s[T+8]),_.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),v.copy(m).add(g).add(f).divideScalar(3);let I=u(v);h(_,A+0,m,I),h(x,A+2,g,I),h(M,A+4,f,I)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],v=a[m+4],_=Math.max(g,f,v),x=Math.min(g,f,v);_>.9&&x<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},qa=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ea=new C,Aa=new C,Ql=new C,Ca=new Ki,Ya=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Ua*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:g,b:f,c:v}=Ca;if(g.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Ca.getNormal(Ql),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,M=u[_],T=u[x],A=Ca[h[_]],I=Ca[h[x]],N=`${M}_${T}`,D=`${T}_${M}`;D in d&&d[D]?(Ql.dot(d[D].normal)<=s&&(p.push(A.x,A.y,A.z),p.push(I.x,I.y,I.z)),d[D]=null):N in d||(d[N]={index0:l[_],index1:l[x],normal:Ql.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];Ea.fromBufferAttribute(o,g),Aa.fromBufferAttribute(o,f),p.push(Ea.x,Ea.y,Ea.z),p.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new ne:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],s=[],a=[],o=new C,c=new Ue;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(He(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(He(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Kt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends wr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Ra=new C,ec=new sh,tc=new sh,ic=new sh,bn=class extends Kt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(Ra.subVectors(n[0],n[1]).add(n[0]),o=Ra);let u=n[l%s],d=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(Ra.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),ec.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,g,f),tc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,g,f),ic.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,g,f)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),tc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),ic.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(ec.calc(h),tc.calc(h),ic.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function ss(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function as(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var bs=class extends Kt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(as(e,n.x,s.x,a.x,o.x),as(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Kt{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(as(e,n.x,s.x,a.x,o.x),as(e,n.y,s.y,a.y,o.y),as(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ss=class extends Kt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Kt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Kt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ss(e,n.x,s.x,a.x),ss(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Kt{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ss(e,n.x,s.x,a.x),ss(e,n.y,s.y,a.y),ss(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Tu(o,c.x,l.x,h.x,u.x),Tu(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:bn,CubicBezierCurve:bs,CubicBezierCurve3:Ja,EllipseCurve:wr,LineCurve:Ss,LineCurve3:Ka,QuadraticBezierCurve:Ts,QuadraticBezierCurve3:ws,SplineCurve:Es}),Qa=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new $a[n.type]().fromJSON(n))}return this}},As=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ss(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Ts(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new bs(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Es(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,s,a,o,c),this}absellipse(e,t,i,n,s,a,o,c){let l=new wr(e,t,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cs=class extends As{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new As().fromJSON(n))}return this}};function of(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=wu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=(function(h,u,d,p){let m=[];for(let g=0,f=u.length;g<f;g++){let v=wu(h,u[g]*p,g<f-1?u[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),m.push(mf(v))}m.sort(df);for(let g=0;g<m.length;g++)d=pf(m[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Rs(s,a,t,o,c,l,0),a}function wu(r,e,t,i,n){let s;if(n===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=Eu(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Eu(a/i|0,r[a],r[a+1],s);return s&&Er(s,s.next)&&(Is(s),s=s.next),s}function zn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Er(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(Is(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Rs(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=hc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,g=1;do{let f,v=p;p=null;let _=null;for(m=0;v;){m++;let x=v,M=0;for(let A=0;A<g&&(M++,x=x.nextZ,x);A++);let T=g;for(;M>0||T>0&&x;)M!==0&&(T===0||!x||v.z<=x.z)?(f=v,v=v.nextZ,M--):(f=x,x=x.nextZ,T--),_?_.nextZ=f:p=f,f.prevZ=_,_=f;v=x}_.nextZ=null,g*=2}while(m>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?cf(r,i,n,s):lf(r))e.push(c.i,r.i,l.i),Is(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Rs(r=hf(zn(r),e),e,t,i,n,s,2):a===2&&uf(r,e,t,i,n,s):Rs(zn(r),e,t,i,n,s,1);break}}}function lf(r){let e=r.prev,t=r,i=r.next;if(ft(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),p=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&rs(n,o,s,c,a,l,m.x,m.y)&&ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cf(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ft(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(h,u,d),g=Math.max(o,c,l),f=Math.max(h,u,d),v=hc(p,m,e,t,i),_=hc(g,f,e,t,i),x=r.prevZ,M=r.nextZ;for(;x&&x.z>=v&&M&&M.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&rs(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&rs(o,h,c,u,l,d,M.x,M.y)&&ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&rs(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&rs(o,h,c,u,l,d,M.x,M.y)&&ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hf(r,e){let t=r;do{let i=t.prev,n=t.next.next;!Er(i,n)&&Rd(i,t,t.next,n)&&Ps(i,n)&&Ps(n,i)&&(e.push(i.i,t.i,n.i),Is(t),Is(t.next),t=r=n),t=t.next}while(t!==r);return zn(t)}function uf(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gf(a,o)){let c=Pd(a,o);return a=zn(a,a.next),c=zn(c,c.next),Rs(a,e,t,i,n,s,0),void Rs(c,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function df(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function pf(r,e){let t=(function(n,s){let a=s,o=n.x,c=n.y,l,h=-1/0;if(Er(n,a))return a;do{if(Er(n,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Cd(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Ps(a,n)&&(g<m||g===m&&(a.x>l.x||a.x===l.x&&ff(l,a)))&&(l=a,m=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let i=Pd(t,r);return zn(i,i.next),zn(t,t.next)}function ff(r,e){return ft(r.prev,r,e.prev)<0&&ft(e.next,r,r.next)<0}function hc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function mf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cd(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function rs(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Cd(r,e,t,i,n,s,a,o)}function gf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Rd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Ps(r,e)&&Ps(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ft(r.prev,r,e.prev)||ft(r,e.prev,e))||Er(r,e)&&ft(r.prev,r,r.next)>0&&ft(e.prev,e,e.next)>0)}function ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Er(r,e){return r.x===e.x&&r.y===e.y}function Rd(r,e,t,i){let n=Ia(ft(r,e,t)),s=Ia(ft(r,e,i)),a=Ia(ft(t,i,r)),o=Ia(ft(t,i,e));return n!==s&&a!==o||!(n!==0||!Pa(r,t,e))||!(s!==0||!Pa(r,i,e))||!(a!==0||!Pa(t,r,i))||!(o!==0||!Pa(t,e,i))}function Pa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ia(r){return r>0?1:r<0?-1:0}function Ps(r,e){return ft(r.prev,r,r.next)<0?ft(r,e,r.next)>=0&&ft(r,r.prev,e)>=0:ft(r,e,r.prev)<0||ft(r,r.next,e)<0}function Pd(r,e){let t=uc(r.i,r.x,r.y),i=uc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Eu(r,e,t,i){let n=uc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Is(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function uc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var dc=class{static triangulate(e,t,i=2){return of(e,t,i)}},Ii=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Au(e),Cu(i,e);let a=e.length;t.forEach(Au);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Cu(i,t[c]);let o=dc.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Au(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Cu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var eo=class r extends lt{constructor(e=new Cs([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:vf,x,M,T,A,I,N=!1;v&&(x=v.getSpacedPoints(h),N=!0,d=!1,M=v.computeFrenetFrames(h,!1),T=new C,A=new C,I=new C),d||(f=0,p=0,m=0,g=0);let D=o.extractPoints(l),G=D.shape,V=D.holes;if(!Ii.isClockWise(G)){G=G.reverse();for(let P=0,y=V.length;P<y;P++){let E=V[P];Ii.isClockWise(E)&&(V[P]=E.reverse())}}function O(P){let y=10000000000000001e-36,E=P[0];for(let U=1;U<=P.length;U++){let R=U%P.length,X=P[R],B=X.x-E.x,z=X.y-E.y,te=B*B+z*z,ce=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(E.x),Math.abs(E.y));te<=y*ce*ce?(P.splice(R,1),U--):E=X}}O(G),V.forEach(O);let Z=V.length,k=G;for(let P=0;P<Z;P++){let y=V[P];G=G.concat(y)}function q(P,y,E){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(y,E)}let Y=G.length;function re(P,y,E){let U,R,X,B=P.x-y.x,z=P.y-y.y,te=E.x-P.x,ce=E.y-P.y,ie=B*B+z*z,fe=B*ce-z*te;if(Math.abs(fe)>Number.EPSILON){let ve=Math.sqrt(ie),Te=Math.sqrt(te*te+ce*ce),je=y.x-z/ve,$e=y.y+B/ve,Qe=((E.x-ce/Te-je)*ce-(E.y+te/Te-$e)*te)/(B*ce-z*te);U=je+B*Qe-P.x,R=$e+z*Qe-P.y;let ue=U*U+R*R;if(ue<=2)return new ne(U,R);X=Math.sqrt(ue/2)}else{let ve=!1;B>Number.EPSILON?te>Number.EPSILON&&(ve=!0):B<-Number.EPSILON?te<-Number.EPSILON&&(ve=!0):Math.sign(z)===Math.sign(ce)&&(ve=!0),ve?(U=-z,R=B,X=Math.sqrt(ie)):(U=B,R=z,X=Math.sqrt(ie/2))}return new ne(U/X,R/X)}let K=[];for(let P=0,y=k.length,E=y-1,U=P+1;P<y;P++,E++,U++)E===y&&(E=0),U===y&&(U=0),K[P]=re(k[P],k[E],k[U]);let pe=[],_e,he,Se=K.concat();for(let P=0,y=Z;P<y;P++){let E=V[P];_e=[];for(let U=0,R=E.length,X=R-1,B=U+1;U<R;U++,X++,B++)X===R&&(X=0),B===R&&(B=0),_e[U]=re(E[U],E[X],E[B]);pe.push(_e),Se=Se.concat(_e)}if(f===0)he=Ii.triangulateShape(k,V);else{let P=[],y=[];for(let E=0;E<f;E++){let U=E/f,R=p*Math.cos(U*Math.PI/2),X=m*Math.sin(U*Math.PI/2)+g;for(let B=0,z=k.length;B<z;B++){let te=q(k[B],K[B],X);Ee(te.x,te.y,-R),U===0&&P.push(te)}for(let B=0,z=Z;B<z;B++){let te=V[B];_e=pe[B];let ce=[];for(let ie=0,fe=te.length;ie<fe;ie++){let ve=q(te[ie],_e[ie],X);Ee(ve.x,ve.y,-R),U===0&&ce.push(ve)}U===0&&y.push(ce)}}he=Ii.triangulateShape(P,y)}let se=he.length,oe=m+g;for(let P=0;P<Y;P++){let y=d?q(G[P],Se[P],oe):G[P];N?(A.copy(M.normals[0]).multiplyScalar(y.x),T.copy(M.binormals[0]).multiplyScalar(y.y),I.copy(x[0]).add(A).add(T),Ee(I.x,I.y,I.z)):Ee(y.x,y.y,0)}for(let P=1;P<=h;P++)for(let y=0;y<Y;y++){let E=d?q(G[y],Se[y],oe):G[y];N?(A.copy(M.normals[P]).multiplyScalar(E.x),T.copy(M.binormals[P]).multiplyScalar(E.y),I.copy(x[P]).add(A).add(T),Ee(I.x,I.y,I.z)):Ee(E.x,E.y,u/h*P)}for(let P=f-1;P>=0;P--){let y=P/f,E=p*Math.cos(y*Math.PI/2),U=m*Math.sin(y*Math.PI/2)+g;for(let R=0,X=k.length;R<X;R++){let B=q(k[R],K[R],U);Ee(B.x,B.y,u+E)}for(let R=0,X=V.length;R<X;R++){let B=V[R];_e=pe[R];for(let z=0,te=B.length;z<te;z++){let ce=q(B[z],_e[z],U);N?Ee(ce.x,ce.y+x[h-1].y,x[h-1].x+E):Ee(ce.x,ce.y,u+E)}}}function ae(P,y){let E=P.length;for(;--E>=0;){let U=E,R=E-1;R<0&&(R=P.length-1);for(let X=0,B=h+2*f;X<B;X++){let z=Y*X,te=Y*(X+1);S(y+U+z,y+R+z,y+R+te,y+U+te)}}}function Ee(P,y,E){c.push(P),c.push(y),c.push(E)}function ze(P,y,E){b(P),b(y),b(E);let U=n.length/3,R=_.generateTopUV(i,n,U-3,U-2,U-1);F(R[0]),F(R[1]),F(R[2])}function S(P,y,E,U){b(P),b(y),b(U),b(y),b(E),b(U);let R=n.length/3,X=_.generateSideWallUV(i,n,R-6,R-3,R-2,R-1);F(X[0]),F(X[1]),F(X[3]),F(X[1]),F(X[2]),F(X[3])}function b(P){n.push(c[3*P+0]),n.push(c[3*P+1]),n.push(c[3*P+2])}function F(P){s.push(P.x),s.push(P.y)}(function(){let P=n.length/3;if(d){let y=0,E=Y*y;for(let U=0;U<se;U++){let R=he[U];ze(R[2]+E,R[1]+E,R[0]+E)}y=h+2*f,E=Y*y;for(let U=0;U<se;U++){let R=he[U];ze(R[0]+E,R[1]+E,R[2]+E)}}else{for(let y=0;y<se;y++){let E=he[y];ze(E[2],E[1],E[0])}for(let y=0;y<se;y++){let E=he[y];ze(E[0]+Y*h,E[1]+Y*h,E[2]+Y*h)}}i.addGroup(P,n.length/3-P,0)})(),(function(){let P=n.length/3,y=0;ae(k,y),y+=k.length;for(let E=0,U=V.length;E<U;E++){let R=V[E];ae(R,y),y+=R.length}i.addGroup(P,n.length/3-P,1)})()}this.setAttribute("position",new we(n,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new $a[n.type]().fromJSON(n)),new r(i,e.options)}},vf={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new ne(s,a),new ne(o,c),new ne(l,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],g=e[3*s],f=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ne(a,1-c),new ne(l,1-u),new ne(d,1-m),new ne(g,1-v)]:[new ne(o,1-c),new ne(h,1-u),new ne(p,1-m),new ne(f,1-v)]}},Ar=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=class r extends lt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=He(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new ne,p=new C,m=new C,g=new C,f=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-f,p.z=0*v,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:f=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(m)}for(let _=0;_<=t;_++){let x=i+_*h*n,M=Math.sin(x),T=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*T,a.push(u.x,u.y,u.z),d.x=_/t,d.y=A/(e.length-1),o.push(d.x,d.y);let I=c[3*A+0]*M,N=c[3*A+1],D=c[3*A+0]*T;l.push(I,N,D)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let M=x+_*e.length,T=M,A=M+e.length,I=M+e.length+1,N=M+1;s.push(T,A,N),s.push(I,N,A)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},io=class r extends Mn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ni=class r extends lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let _=v*d-a;for(let x=0;x<l;x++){let M=x*u-s;m.push(M,-_,0),g.push(0,0,1),f.push(x/o),f.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let x=_+l*v,M=_+l*(v+1),T=_+1+l*(v+1),A=_+1+l*v;p.push(x,M,A),p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},no=class r extends lt{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new C,m=new ne;for(let g=0;g<=n;g++){for(let f=0;f<=i;f++){let v=s+f/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<n;g++){let f=g*(i+1);for(let v=0;v<i;v++){let _=v+f,x=_,M=_+i+1,T=_+i+2,A=_+1;o.push(x,M,A),o.push(M,T,A)}}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ro=class r extends lt{constructor(e=new Cs([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let _=m[f];Ii.isClockWise(_)===!0&&(m[f]=_.reverse())}let g=Ii.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let _=m[f];p=p.concat(_)}for(let f=0,v=p.length;f<v;f++){let _=p[f];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,v=g.length;f<v;f++){let _=g[f],x=_[0]+u,M=_[1]+u,T=_[2]+u;i.push(x,M,T),c+=3}}this.setIndex(i),this.setAttribute("position",new we(n,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Cr=class r extends lt{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let _=[],x=v/i,M=0;v===0&&a===0?M=.5/t:v===i&&c===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let A=T/t;u.x=-e*Math.cos(n+A*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+A*s)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(A+M,1-x),_.push(l++)}h.push(_)}for(let v=0;v<i;v++)for(let _=0;_<t;_++){let x=h[v][_+1],M=h[v][_],T=h[v+1][_],A=h[v+1][_+1];(v!==0||a>0)&&p.push(x,M,A),(v!==i-1||c<Math.PI)&&p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},so=class r extends Mn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ao=class r extends lt{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let g=m/n*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let g=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,v=(n+1)*(p-1)+m,_=(n+1)*p+m;a.push(g,f,_),a.push(f,v,_)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},oo=class r extends lt{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new C,d=new C,p=new C,m=new C,g=new C,f=new C,v=new C;for(let x=0;x<=i;++x){let M=x/i*s*Math.PI*2;_(M,s,a,e,p),_(M+.01,s,a,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.normalize();for(let T=0;T<=n;++T){let A=T/n*Math.PI*2,I=-t*Math.cos(A),N=t*Math.sin(A);u.x=p.x+(I*v.x+N*g.x),u.y=p.y+(I*v.y+N*g.y),u.z=p.z+(I*v.z+N*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(T/n)}}for(let x=1;x<=i;x++)for(let M=1;M<=n;M++){let T=(n+1)*(x-1)+(M-1),A=(n+1)*x+(M-1),I=(n+1)*x+M,N=(n+1)*(x-1)+M;o.push(T,A,N),o.push(A,I,N)}function _(x,M,T,A,I){let N=Math.cos(x),D=Math.sin(x),G=T/M*x,V=Math.cos(G);I.x=A*(2+V)*.5*N,I.y=A*(2+V)*D*.5,I.z=A*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Sn=class r extends lt{constructor(e=new ws(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new ne,h=new C,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,h);let v=a.normals[f],_=a.binormals[f];for(let x=0;x<=n;x++){let M=x/n*Math.PI*2,T=Math.sin(M),A=-Math.cos(M);c.x=A*v.x+T*_.x,c.y=A*v.y+T*_.y,c.z=A*v.z+T*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=n;v++)l.x=f/t,l.y=v/n,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=n;v++){let _=(n+1)*(f-1)+(v-1),x=(n+1)*f+(v-1),M=(n+1)*f+v,T=(n+1)*(f-1)+v;m.push(_,x,T),m.push(x,M,T)}})()})(),this.setIndex(m),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new $a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},lo=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),Ru(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Ru(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ru(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var A0=Object.freeze({__proto__:null,BoxGeometry:xi,CapsuleGeometry:Wa,CircleGeometry:Xa,ConeGeometry:ja,CylinderGeometry:Bn,DodecahedronGeometry:qa,EdgesGeometry:Ya,ExtrudeGeometry:eo,IcosahedronGeometry:Ar,LatheGeometry:to,OctahedronGeometry:io,PlaneGeometry:ni,PolyhedronGeometry:Mn,RingGeometry:no,ShapeGeometry:ro,SphereGeometry:Cr,TetrahedronGeometry:so,TorusGeometry:ao,TorusKnotGeometry:oo,TubeGeometry:Sn,WireframeGeometry:lo});var Gt=class extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var co=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function _f(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var kn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends kn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:s=e,o=2*t-i;break;case oc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,c=2*i-t;break;case oc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,v=-d*f+2*d*g-d*m,_=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*g+.5*m,M=p*f-p*g;for(let T=0;T!==o;++T)s[T]=v*a[h+T]+_*a[l+T]+x*a[c+T]+M*a[u+T];return s}},po=class extends kn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},fo=class extends kn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&_f(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zt.prototype.ValueTypeName="",Zt.prototype.TimeBufferType=Float32Array,Zt.prototype.ValueBufferType=Float32Array,Zt.prototype.DefaultInterpolation=Na;var vn=class extends Zt{constructor(e,t,i){super(e,t,i)}};vn.prototype.ValueTypeName="bool",vn.prototype.ValueBufferType=Array,vn.prototype.DefaultInterpolation=os,vn.prototype.InterpolantFactoryMethodLinear=void 0,vn.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};mo.prototype.ValueTypeName="color";var go=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};go.prototype.ValueTypeName="number";var vo=class extends kn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)_i.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ls=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion",Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends Zt{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="string",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=os,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};_o.prototype.ValueTypeName="vector";var xo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new xo,yo=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Us=class extends Ds{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nc=new Ue,Pu=new C,Iu=new C,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var C0=new Ue,R0=new C,P0=new C;var Ns=class extends Sr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fc=class extends pc{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var I0=new Ue,L0=new Ue,D0=new Ue;var Mo=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var U0=new C,N0=new _i,O0=new C,F0=new C,B0=new C;var z0=new C,k0=new _i,G0=new C,V0=new C;var ah="\\[\\]\\.:\\/",xf=new RegExp("["+ah+"]","g"),rc="[^"+ah+"]",yf="[^"+ah.replace("\\.","")+"]",Mf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",rc)+/(WCOD+)?/.source.replace("WCOD",yf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc)+"$"),bf=["material","materials","bones","map"],at=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Mf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);bf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(r,e,t){let i=t||at.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H0=new Float32Array(1);var W0=new Ue;var X0=new ne;var j0=new C,q0=new C,Y0=new C,Z0=new C,J0=new C,K0=new C,$0=new C;var Q0=new C;var ev=new C,tv=new Ue,iv=new Ue;var nv=new C,rv=new Ne,sv=new Ne;var av=new C,ov=new C,lv=new C;var cv=new C,hv=new Sr;var uv=new ti;var dv=new C;function oh(r,e,t,i){let n=(function(s){switch(s){case Fi:case Mc:return{byteLength:1,components:1};case Lr:case bc:case Dr:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case Wn:case Do:case Mi:return{byteLength:4,components:1};case Sc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return r*e;case Oo:case Fo:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case bi:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tp(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Tf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},le={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Bi={basic:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ut([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ut([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ut([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ut([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ut([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ut([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ut([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ut([le.lights,le.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Bi.physical={uniforms:Ut([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Vo={r:0,b:0,g:0},qn=new Jt,wf=new Ue;function Ef(r,e,t,i,n,s,a){let o=new Ne(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(Vo,rh(r)),i.buffers.color.setClear(Vo.r,Vo.g,Vo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let v=!1,_=m(f);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Bs)?(l===void 0&&(l=new rt(new xi(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:jn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),qn.copy(v.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wf.makeRotationFromEuler(qn)),l.material.toneMapped=Je.getTransfer(_.colorSpace)!==tt,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new ni(2,2),new yi({name:"BackgroundMaterial",uniforms:jn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Af(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let _=[],x=[],M=[];for(let T=0;T<t;T++)_[T]=0,x[T]=0,M[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:M,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=s.newAttributes,M=s.enabledAttributes,T=s.attributeDivisors;x[v]=1,M[v]===0&&(r.enableVertexAttribArray(v),M[v]=1),T[v]!==_&&(r.vertexAttribDivisor(v,_),T[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let x=0,M=_.length;x<M;x++)_[x]!==v[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function m(v,_,x,M,T,A,I){I===!0?r.vertexAttribIPointer(v,_,x,T,A):r.vertexAttribPointer(v,_,x,M,T,A)}function g(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,x,M,T){let A=!1,I=(function(N,D,G){let V=G.wireframe===!0,O=i[N.id];O===void 0&&(O={},i[N.id]=O);let Z=O[D.id];Z===void 0&&(Z={},O[D.id]=Z);let k=Z[V];return k===void 0&&(k=l(r.createVertexArray()),Z[V]=k),k})(M,x,_);s!==I&&(s=I,o(s.object)),A=(function(N,D,G,V){let O=s.attributes,Z=D.attributes,k=0,q=G.getAttributes();for(let Y in q)if(q[Y].location>=0){let re=O[Y],K=Z[Y];if(K===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),re===void 0||re.attribute!==K||K&&re.data!==K.data)return!0;k++}return s.attributesNum!==k||s.index!==V})(v,M,x,T),A&&(function(N,D,G,V){let O={},Z=D.attributes,k=0,q=G.getAttributes();for(let Y in q)if(q[Y].location>=0){let re=Z[Y];re===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(re=N.instanceColor));let K={};K.attribute=re,re&&re.data&&(K.data=re.data),O[Y]=K,k++}s.attributes=O,s.attributesNum=k,s.index=V})(v,M,x,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,(function(N,D,G,V){h();let O=V.attributes,Z=G.getAttributes(),k=D.defaultAttributeValues;for(let q in Z){let Y=Z[q];if(Y.location>=0){let re=O[q];if(re===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),re!==void 0){let K=re.normalized,pe=re.itemSize,_e=e.get(re);if(_e===void 0)continue;let he=_e.buffer,Se=_e.type,se=_e.bytesPerElement,oe=Se===r.INT||Se===r.UNSIGNED_INT||re.gpuType===Do;if(re.isInterleavedBufferAttribute){let ae=re.data,Ee=ae.stride,ze=re.offset;if(ae.isInstancedInterleavedBuffer){for(let S=0;S<Y.locationSize;S++)d(Y.location+S,ae.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let S=0;S<Y.locationSize;S++)u(Y.location+S);r.bindBuffer(r.ARRAY_BUFFER,he);for(let S=0;S<Y.locationSize;S++)m(Y.location+S,pe/Y.locationSize,Se,K,Ee*se,(ze+pe/Y.locationSize*S)*se,oe)}else{if(re.isInstancedBufferAttribute){for(let ae=0;ae<Y.locationSize;ae++)d(Y.location+ae,re.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ae=0;ae<Y.locationSize;ae++)u(Y.location+ae);r.bindBuffer(r.ARRAY_BUFFER,he);for(let ae=0;ae<Y.locationSize;ae++)m(Y.location+ae,pe/Y.locationSize,Se,K,pe*se,pe/Y.locationSize*ae*se,oe)}}else if(k!==void 0){let K=k[q];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(Y.location,K);break;case 3:r.vertexAttrib3fv(Y.location,K);break;case 4:r.vertexAttrib4fv(Y.location,K);break;default:r.vertexAttrib1fv(Y.location,K)}}}}p()})(v,_,x,M),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let v in i){let _=i[v];for(let x in _){let M=_[x];for(let T in M)c(M[T].object),delete M[T];delete _[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let x in _){let M=_[x];for(let T in M)c(M[T].object),delete M[T];delete _[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let x=i[_];if(x[v.id]===void 0)continue;let M=x[v.id];for(let T in M)c(M[T].object),delete M[T];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Cf(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)n(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,i,1)}}}function Rf(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===bi||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Fi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Mi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Pf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Pi,o=new Fe,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=c.value,p!==!0||g===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,x=d;_!==m;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,_=4*v,x=f.clippingState||null;c.value=x,x=l(p,u,_,d);for(let M=0;M!==_;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function If(r){let e=new WeakMap;function t(n,s){return s===Po?n.mapping=Ir:s===Io&&(n.mapping=Vn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Po||s===Io){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ga(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Ld=[.125,.215,.35,.446,.526,.582],Vs=20,lh=new Ns,Dd=new Ne,ch=null,hh=0,uh=0,dh=!1,Zn=(1+Math.sqrt(5))/2,Or=1/Zn,Ud=[new C(-Zn,Or,0),new C(Zn,Or,0),new C(-Or,0,Zn),new C(Or,0,Zn),new C(0,Zn,-Or),new C(0,Zn,Or),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Lf=new C,Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Lf}=s;ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Vn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Dr,format:bi,colorSpace:On,depthBuffer:!1},n=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Ld.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=Ld[d-a+4-1]:d===0&&(m=0),l.push(m);let g=1/(p-2),f=-g,v=1+g,_=[f,f,v,f,v,v,f,f,v,v,f,v],x=6,M=6,T=3,A=2,I=1,N=new Float32Array(T*M*x),D=new Float32Array(A*M*x),G=new Float32Array(I*M*x);for(let O=0;O<x;O++){let Z=O%3*2/3-1,k=O>2?0:-1,q=[Z,k,0,Z+2/3,k,0,Z+2/3,k+1,0,Z,k,0,Z+2/3,k+1,0,Z,k+1,0];N.set(q,T*M*O),D.set(_,A*M*O);let Y=[O,O,O,O,O,O];G.set(Y,I*M*O)}let V=new lt;V.setAttribute("position",new kt(N,T)),V.setAttribute("uv",new kt(D,A)),V.setAttribute("faceIndex",new kt(G,I)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Vs),h=new C(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,n,s){let a=new Dt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Dd),l.toneMapping=nn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ni({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new rt(new xi,d),m=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,m=!0):(d.color.copy(Dd),m=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):v===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let _=this._cubeSize;Ho(n,v*_,f>2?_:0,_,_),l.setRenderTarget(n),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ir||e.mapping===Vn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ho(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ud[(n-s-1)%Ud.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new rt(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,g=isFinite(s)?1+Math.floor(3*m):Vs;g>Vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],v=0;for(let M=0;M<Vs;++M){let T=M/m,A=Math.exp(-T*T/2);f.push(A),M===0?v+=A:M<g&&(v+=2*A)}for(let M=0;M<f.length;M++)f[M]=f[M]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];Ho(t,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,lh)}};function Nd(r,e,t){let i=new Ui(r,e,t);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ho(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Od(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Fd(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function Df(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Po||s===Io,o=s===Ir||s===Vn;if(a||o){let c=e.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new Xo(r)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Xo(r)),c=a?t.fromEquirectangular(n):t.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),n.addEventListener("dispose",i),c.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Uf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Nf(r,e,t,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,v=g.length;f<v;f+=3){let _=g[f+0],x=g[f+1],M=g[f+2];l.push(_,x,x,M,M,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let _=f+0,x=f+1,M=f+2;l.push(_,x,x,M,M,_)}}}let p=new(nh(l)?fs:ps)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Of(r,e,t){let i,n,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(i,c,n,o*s,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(i,c,n,o*s),t.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,n,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function Ff(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Bf(r,e,t){let i=new WeakMap,n=new ot;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let N=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*M*4*h),A=new us(T,x,M,h);A.type=Mi,A.needsUpdate=!0;let I=4*_;for(let D=0;D<h;D++){let G=g[D],V=f[D],O=v[D],Z=x*M*4*D;for(let k=0;k<G.count;k++){let q=k*I;d===!0&&(n.fromBufferAttribute(G,k),T[Z+q+0]=n.x,T[Z+q+1]=n.y,T[Z+q+2]=n.z,T[Z+q+3]=0),p===!0&&(n.fromBufferAttribute(V,k),T[Z+q+4]=n.x,T[Z+q+5]=n.y,T[Z+q+6]=n.z,T[Z+q+7]=0),m===!0&&(n.fromBufferAttribute(O,k),T[Z+q+8]=n.x,T[Z+q+9]=n.y,T[Z+q+10]=n.z,T[Z+q+11]=O.itemSize===4?n.w:1)}}u={count:h,texture:A,size:new ne(x,M)},i.set(a,u),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function zf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var ip=new Ft,Bd=new ys(1,1),np=new us,rp=new za,sp=new ms,zd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function Br(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=zd[n];if(s===void 0&&(s=new Float32Array(n),zd[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function yt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function qo(r,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function kf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Gf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function Vf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function Hf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function Wf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Hd.set(i),r.uniformMatrix2fv(this.addr,!1,Hd),Mt(t,i)}}function Xf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Vd.set(i),r.uniformMatrix3fv(this.addr,!1,Vd),Mt(t,i)}}function jf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Gd.set(i),r.uniformMatrix4fv(this.addr,!1,Gd),Mt(t,i)}}function qf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Yf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Zf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function Jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Kf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function $f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function Qf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function tm(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Bd.compareFunction=th,s=Bd):s=ip,t.setTexture2D(e||s,n)}function im(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||rp,n)}function nm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||sp,n)}function rm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||np,n)}function sm(r,e){r.uniform1fv(this.addr,e)}function am(r,e){let t=Br(e,this.size,2);r.uniform2fv(this.addr,t)}function om(r,e){let t=Br(e,this.size,3);r.uniform3fv(this.addr,t)}function lm(r,e){let t=Br(e,this.size,4);r.uniform4fv(this.addr,t)}function cm(r,e){let t=Br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function hm(r,e){let t=Br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function um(r,e){let t=Br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function dm(r,e){r.uniform1iv(this.addr,e)}function pm(r,e){r.uniform2iv(this.addr,e)}function fm(r,e){r.uniform3iv(this.addr,e)}function mm(r,e){r.uniform4iv(this.addr,e)}function gm(r,e){r.uniform1uiv(this.addr,e)}function vm(r,e){r.uniform2uiv(this.addr,e)}function _m(r,e){r.uniform3uiv(this.addr,e)}function xm(r,e){r.uniform4uiv(this.addr,e)}function ym(r,e,t){let i=this.cache,n=e.length,s=qo(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||ip,s[a])}function Mm(r,e,t){let i=this.cache,n=e.length,s=qo(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||rp,s[a])}function bm(r,e,t){let i=this.cache,n=e.length,s=qo(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||sp,s[a])}function Sm(r,e,t){let i=this.cache,n=e.length,s=qo(t,n);yt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||np,s[a])}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return kf;case 35664:return Gf;case 35665:return Vf;case 35666:return Hf;case 35674:return Wf;case 35675:return Xf;case 35676:return jf;case 5124:case 35670:return qf;case 35667:case 35671:return Yf;case 35668:case 35672:return Zf;case 35669:case 35673:return Jf;case 5125:return Kf;case 36294:return $f;case 36295:return Qf;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return rm}})(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return sm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return fm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return vm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}})(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Wd(r,e){r.seq.push(e),r.map[e.id]=e}function Tm(r,e,t){let i=r.name,n=i.length;for(ph.lastIndex=0;;){let s=ph.exec(i),a=ph.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){Wd(t,l===void 0?new fh(o,r,e):new mh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new gh(o),Wd(t,h)),t=h}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Tm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Xd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var wm=0,jd=new Fe;function qd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Em(r,e){let t=(function(i){Je._getMatrix(jd,Je.workingColorSpace,i);let n=`mat3( ${jd.elements.map(s=>s.toFixed(4))} )`;switch(Je.getTransfer(i)){case ls:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Am(r,e){let t;switch(e){case nd:t="Linear";break;case rd:t="Reinhard";break;case sd:t="Cineon";break;case ad:t="ACESFilmic";break;case ld:t="AgX";break;case cd:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new C;function Cm(){return Je.getLuminanceCoefficients(Wo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Wo.x.toFixed(4)}, ${Wo.y.toFixed(4)}, ${Wo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hs(r){return r!==""}function Yd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(r){return r.replace(Rm,Im)}var Pm=new Map;function Im(r,e){let t=ke[e];if(t===void 0){let i=Pm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return vh(t)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(r){return r.replace(Lm,Dm)}function Dm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Kd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Um(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(V){let O="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===gc?O="SHADOWMAP_TYPE_PCF":V.shadowMapType===bo?O="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===Oi&&(O="SHADOWMAP_TYPE_VSM"),O})(t),l=(function(V){let O="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case Ir:case Vn:O="ENVMAP_TYPE_CUBE";break;case Bs:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(V){let O="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===Vn&&(O="ENVMAP_MODE_REFRACTION"),O})(t),u=(function(V){let O="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case ed:O="ENVMAP_BLENDING_MULTIPLY";break;case td:O="ENVMAP_BLENDING_MIX";break;case id:O="ENVMAP_BLENDING_ADD"}return O})(t),d=(function(V){let O=V.envMapCubeUVHeight;if(O===null)return null;let Z=Math.log2(O)-2,k=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:k,maxMip:Z}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)})(t),m=(function(V){let O=[];for(let Z in V){let k=V[Z];k!==!1&&O.push("#define "+Z+" "+k)}return O.join(`
`)})(s),g=n.createProgram(),f,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),v.length>0&&(v+=`
`)):(f=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),v=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?ke.tonemapping_pars_fragment:"",t.toneMapping!==nn?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Em("linearToOutputTexel",t.outputColorSpace),Cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=vh(a),a=Yd(a,t),a=Zd(a,t),o=vh(o),o=Yd(o,t),o=Zd(o,t),a=Jd(a),o=Jd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+f+a,M=_+v+o,T=Xd(n,n.VERTEX_SHADER,x),A=Xd(n,n.FRAGMENT_SHADER,M);function I(V){if(r.debug.checkShaderErrors){let O=n.getProgramInfoLog(g)||"",Z=n.getShaderInfoLog(T)||"",k=n.getShaderInfoLog(A)||"",q=O.trim(),Y=Z.trim(),re=k.trim(),K=!0,pe=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,T,A);else{let _e=qd(n,T,"vertex"),he=qd(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+q+`
`+_e+`
`+he)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):Y!==""&&re!==""||(pe=!1);pe&&(V.diagnostics={runnable:K,programLog:q,vertexShader:{log:Y,prefix:f},fragmentShader:{log:re,prefix:v}})}n.deleteShader(T),n.deleteShader(A),N=new Fr(n,g),D=(function(O,Z){let k={},q=O.getProgramParameter(Z,O.ACTIVE_ATTRIBUTES);for(let Y=0;Y<q;Y++){let re=O.getActiveAttrib(Z,Y),K=re.name,pe=1;re.type===O.FLOAT_MAT2&&(pe=2),re.type===O.FLOAT_MAT3&&(pe=3),re.type===O.FLOAT_MAT4&&(pe=4),k[K]={type:re.type,location:O.getAttribLocation(Z,K),locationSize:pe}}return k})(n,g)}let N,D;n.attachShader(g,T),n.attachShader(g,A),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return N===void 0&&I(this),N},this.getAttributes=function(){return D===void 0&&I(this),D};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=n.getProgramParameter(g,37297)),G},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}var Nm=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xh(e),t.set(e,i)),i}},xh=class{constructor(e){this.id=Nm++,this.code=e,this.usedTimes=0}};function Om(r,e,t,i,n,s,a){let o=new ds,c=new _h,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,_,x,M){let T=x.fog,A=M.geometry,I=f.isMeshStandardMaterial?x.environment:null,N=(f.isMeshStandardMaterial?t:e).get(f.envMap||I),D=N&&N.mapping===Bs?N.image.height:null,G=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let V=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,O=V!==void 0?V.length:0,Z,k,q,Y,re=0;if(A.morphAttributes.position!==void 0&&(re=1),A.morphAttributes.normal!==void 0&&(re=2),A.morphAttributes.color!==void 0&&(re=3),G){let Pt=Bi[G];Z=Pt.vertexShader,k=Pt.fragmentShader}else Z=f.vertexShader,k=f.fragmentShader,c.update(f),q=c.getVertexShaderID(f),Y=c.getFragmentShaderID(f);let K=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),_e=M.isInstancedMesh===!0,he=M.isBatchedMesh===!0,Se=!!f.map,se=!!f.matcap,oe=!!N,ae=!!f.aoMap,Ee=!!f.lightMap,ze=!!f.bumpMap,S=!!f.normalMap,b=!!f.displacementMap,F=!!f.emissiveMap,P=!!f.metalnessMap,y=!!f.roughnessMap,E=f.anisotropy>0,U=f.clearcoat>0,R=f.dispersion>0,X=f.iridescence>0,B=f.sheen>0,z=f.transmission>0,te=E&&!!f.anisotropyMap,ce=U&&!!f.clearcoatMap,ie=U&&!!f.clearcoatNormalMap,fe=U&&!!f.clearcoatRoughnessMap,ve=X&&!!f.iridescenceMap,Te=X&&!!f.iridescenceThicknessMap,je=B&&!!f.sheenColorMap,$e=B&&!!f.sheenRoughnessMap,Qe=!!f.specularMap,ue=!!f.specularColorMap,Ae=!!f.specularIntensityMap,We=z&&!!f.transmissionMap,Rt=z&&!!f.thicknessMap,ge=!!f.gradientMap,et=!!f.alphaMap,qe=f.alphaTest>0,ui=!!f.alphaHash,Hi=!!f.extensions,L=nn;f.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(L=r.toneMapping));let St={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:k,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:he,batchingColor:he&&M._colorsTexture!==null,instancing:_e,instancingColor:_e&&M.instanceColor!==null,instancingMorph:_e&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:On,alphaToCoverage:!!f.alphaToCoverage,map:Se,matcap:se,envMap:oe,envMapMode:oe&&N.mapping,envMapCubeUVHeight:D,aoMap:ae,lightMap:Ee,bumpMap:ze,normalMap:S,displacementMap:d&&b,emissiveMap:F,normalMapObjectSpace:S&&f.normalMapType===gd,normalMapTangentSpace:S&&f.normalMapType===md,metalnessMap:P,roughnessMap:y,anisotropy:E,anisotropyMap:te,clearcoat:U,clearcoatMap:ce,clearcoatNormalMap:ie,clearcoatRoughnessMap:fe,dispersion:R,iridescence:X,iridescenceMap:ve,iridescenceThicknessMap:Te,sheen:B,sheenColorMap:je,sheenRoughnessMap:$e,specularMap:Qe,specularColorMap:ue,specularIntensityMap:Ae,transmission:z,transmissionMap:We,thicknessMap:Rt,gradientMap:ge,opaque:f.transparent===!1&&f.blending===Os&&f.alphaToCoverage===!1,alphaMap:et,alphaTest:qe,alphaHash:ui,combine:f.combine,mapUv:Se&&g(f.map.channel),aoMapUv:ae&&g(f.aoMap.channel),lightMapUv:Ee&&g(f.lightMap.channel),bumpMapUv:ze&&g(f.bumpMap.channel),normalMapUv:S&&g(f.normalMap.channel),displacementMapUv:b&&g(f.displacementMap.channel),emissiveMapUv:F&&g(f.emissiveMap.channel),metalnessMapUv:P&&g(f.metalnessMap.channel),roughnessMapUv:y&&g(f.roughnessMap.channel),anisotropyMapUv:te&&g(f.anisotropyMap.channel),clearcoatMapUv:ce&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:je&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:$e&&g(f.sheenRoughnessMap.channel),specularMapUv:Qe&&g(f.specularMap.channel),specularColorMapUv:ue&&g(f.specularColorMap.channel),specularIntensityMapUv:Ae&&g(f.specularIntensityMap.channel),transmissionMapUv:We&&g(f.transmissionMap.channel),thicknessMapUv:Rt&&g(f.thicknessMap.channel),alphaMapUv:et&&g(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(S||E),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!A.attributes.uv&&(Se||et),fog:!!T,useFog:f.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:M.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:re,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:L,decodeVideoTexture:Se&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===tt,decodeVideoTextureEmissive:F&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===At,flipSided:f.side===$t,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Hi&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Hi&&f.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)v.push(_),v.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,f),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],_;if(v){let x=Bi[v];_=Ad.clone(x.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,v){let _;for(let x=0,M=h.length;x<M;x++){let T=h[x];if(T.cacheKey===v){_=T,++_.usedTimes;break}}return _===void 0&&(_=new Um(r,v,f,s),h.push(_)),_},releaseProgram:function(f){if(--f.usedTimes===0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Fm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Bm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $d(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Qd(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Bm),i.length>1&&i.sort(o||$d),n.length>1&&n.sort(o||$d)}}}function zm(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Qd,r.set(e,[n])):t>=i.length?(n=new Qd,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function km(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C}}return r[e.id]=t,t}}}var Gm=0;function Vm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hm(r){let e=new km,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);let n=new C,s=new Ue,a=new Ue;return{setup:function(o){let c=0,l=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,d=0,p=0,m=0,g=0,f=0,v=0,_=0,x=0,M=0,T=0;o.sort(Vm);for(let I=0,N=o.length;I<N;I++){let D=o[I],G=D.color,V=D.intensity,O=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=G.r*V,l+=G.g*V,h+=G.b*V;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],V);T++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=D.shadow.matrix,f++}i.directional[u]=k,u++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(G).multiplyScalar(V),k.distance=O,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[p]=k;let q=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,q.updateMatrices(D),D.castShadow&&M++),i.spotLightMatrix[p]=q.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=Z,_++}p++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(G).multiplyScalar(V),k.halfWidth.set(.5*D.width,0,0),k.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=k,m++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let q=D.shadow,Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=Z,i.pointShadowMatrix[d]=D.shadow.matrix,v++}i.point[d]=k,d++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(V),k.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[g]=k,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let A=i.hash;A.directionalLength===u&&A.pointLength===d&&A.spotLength===p&&A.rectAreaLength===m&&A.hemiLength===g&&A.numDirectionalShadows===f&&A.numPointShadows===v&&A.numSpotShadows===_&&A.numSpotMaps===x&&A.numLightProbes===T||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,A.directionalLength=u,A.pointLength=d,A.spotLength=p,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=f,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=x,A.numLightProbes=T,i.version=Gm++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),l++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),p++}}},state:i}}function ep(r){let e=new Hm(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Wm(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new ep(r),e.set(t,[s])):i>=n.length?(s=new ep(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}function Xm(r,e,t){let i=new yn,n=new ne,s=new ne,a=new ot,o=new co({depthPacking:fd}),c=new ho,l={},h=t.maxTextureSize,u={[Rr]:$t,[$t]:Rr,[At]:At},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let v=this.type;function _(A,I){let N=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ui(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(I,null,N,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(I,null,N,p,g,null)}function x(A,I,N,D){let G=null,V=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(V!==void 0)G=V;else if(G=N.isPointLight===!0?c:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=G.uuid,Z=I.uuid,k=l[O];k===void 0&&(k={},l[O]=k);let q=k[Z];q===void 0&&(q=G.clone(),k[Z]=q,I.addEventListener("dispose",T)),G=q}return G.visible=I.visible,G.wireframe=I.wireframe,G.side=D===Oi?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],G.alphaMap=I.alphaMap,G.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,G.map=I.map,G.clipShadows=I.clipShadows,G.clippingPlanes=I.clippingPlanes,G.clipIntersection=I.clipIntersection,G.displacementMap=I.displacementMap,G.displacementScale=I.displacementScale,G.displacementBias=I.displacementBias,G.wireframeLinewidth=I.wireframeLinewidth,G.linewidth=I.linewidth,N.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(r.properties.get(G).light=N),G}function M(A,I,N,D,G){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===Oi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let O=e.update(A),Z=A.material;if(Array.isArray(Z)){let k=O.groups;for(let q=0,Y=k.length;q<Y;q++){let re=k[q],K=Z[re.materialIndex];if(K&&K.visible){let pe=x(A,K,D,G);A.onBeforeShadow(r,A,I,N,O,pe,re),r.renderBufferDirect(N,null,O,pe,A,re),A.onAfterShadow(r,A,I,N,O,pe,re)}}}else if(Z.visible){let k=x(A,Z,D,G);A.onBeforeShadow(r,A,I,N,O,k,null),r.renderBufferDirect(N,null,O,k,A,null),A.onAfterShadow(r,A,I,N,O,k,null)}}let V=A.children;for(let O=0,Z=V.length;O<Z;O++)M(V[O],I,N,D,G)}function T(A){A.target.removeEventListener("dispose",T);for(let I in l){let N=l[I],D=A.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}this.render=function(A,I,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let D=r.getRenderTarget(),G=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Tn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Z=v!==Oi&&this.type===Oi,k=v===Oi&&this.type!==Oi;for(let q=0,Y=A.length;q<Y;q++){let re=A[q],K=re.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let pe=K.getFrameExtents();if(n.multiply(pe),s.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/pe.x),n.x=s.x*pe.x,K.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/pe.y),n.y=s.y*pe.y,K.mapSize.y=s.y)),K.map===null||Z===!0||k===!0){let he=this.type!==Oi?{minFilter:Li,magFilter:Li}:{};K.map!==null&&K.map.dispose(),K.map=new Ui(n.x,n.y,he),K.map.texture.name=re.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let _e=K.getViewportCount();for(let he=0;he<_e;he++){let Se=K.getViewport(he);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),O.viewport(a),K.updateMatrices(re,he),i=K.getFrustum(),M(I,N,K.camera,re,this.type)}K.isPointLightShadow!==!0&&this.type===Oi&&_(K,N),K.needsUpdate=!1}v=this.type,f.needsUpdate=!1,r.setRenderTarget(D,G,V)}}var jm={[So]:To,[wo]:Co,[Eo]:Ro,[Fs]:Ao,[To]:So,[Co]:wo,[Ro]:Eo,[Ao]:Fs};function qm(r,e){let t=new function(){let y=!1,E=new ot,U=null,R=new ot(0,0,0,0);return{setMask:function(X){U===X||y||(r.colorMask(X,X,X,X),U=X)},setLocked:function(X){y=X},setClear:function(X,B,z,te,ce){ce===!0&&(X*=te,B*=te,z*=te),E.set(X,B,z,te),R.equals(E)===!1&&(r.clearColor(X,B,z,te),R.copy(E))},reset:function(){y=!1,U=null,R.set(-1,0,0,0)}}},i=new function(){let y=!1,E=!1,U=null,R=null,X=null;return{setReversed:function(B){if(E!==B){let z=e.get("EXT_clip_control");B?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),E=B;let te=X;X=null,this.setClear(te)}},getReversed:function(){return E},setTest:function(B){B?oe(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(B){U===B||y||(r.depthMask(B),U=B)},setFunc:function(B){if(E&&(B=jm[B]),R!==B){switch(B){case So:r.depthFunc(r.NEVER);break;case To:r.depthFunc(r.ALWAYS);break;case wo:r.depthFunc(r.LESS);break;case Fs:r.depthFunc(r.LEQUAL);break;case Eo:r.depthFunc(r.EQUAL);break;case Ao:r.depthFunc(r.GEQUAL);break;case Co:r.depthFunc(r.GREATER);break;case Ro:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}R=B}},setLocked:function(B){y=B},setClear:function(B){X!==B&&(E&&(B=1-B),r.clearDepth(B),X=B)},reset:function(){y=!1,U=null,R=null,X=null,E=!1}}},n=new function(){let y=!1,E=null,U=null,R=null,X=null,B=null,z=null,te=null,ce=null;return{setTest:function(ie){y||(ie?oe(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(ie){E===ie||y||(r.stencilMask(ie),E=ie)},setFunc:function(ie,fe,ve){U===ie&&R===fe&&X===ve||(r.stencilFunc(ie,fe,ve),U=ie,R=fe,X=ve)},setOp:function(ie,fe,ve){B===ie&&z===fe&&te===ve||(r.stencilOp(ie,fe,ve),B=ie,z=fe,te=ve)},setLocked:function(ie){y=ie},setClear:function(ie){ce!==ie&&(r.clearStencil(ie),ce=ie)},reset:function(){y=!1,E=null,U=null,R=null,X=null,B=null,z=null,te=null,ce=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,_=null,x=null,M=new Ne(0,0,0),T=0,A=!1,I=null,N=null,D=null,G=null,V=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,k=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=k>=2);let Y=null,re={},K=r.getParameter(r.SCISSOR_BOX),pe=r.getParameter(r.VIEWPORT),_e=new ot().fromArray(K),he=new ot().fromArray(pe);function Se(y,E,U,R){let X=new Uint8Array(4),B=r.createTexture();r.bindTexture(y,B),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let z=0;z<U;z++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(E,0,r.RGBA,1,1,R,0,r.RGBA,r.UNSIGNED_BYTE,X):r.texImage2D(E+z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,X);return B}let se={};function oe(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function ae(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}se[r.TEXTURE_2D]=Se(r.TEXTURE_2D,r.TEXTURE_2D,1),se[r.TEXTURE_CUBE_MAP]=Se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[r.TEXTURE_2D_ARRAY]=Se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),se[r.TEXTURE_3D]=Se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(r.DEPTH_TEST),i.setFunc(Fs),b(!1),F(mc),oe(r.CULL_FACE),S(Tn);let Ee={[Pr]:r.FUNC_ADD,[Nu]:r.FUNC_SUBTRACT,[Ou]:r.FUNC_REVERSE_SUBTRACT};Ee[Fu]=r.MIN,Ee[Bu]=r.MAX;let ze={[zu]:r.ZERO,[ku]:r.ONE,[Gu]:r.SRC_COLOR,[Hu]:r.SRC_ALPHA,[Zu]:r.SRC_ALPHA_SATURATE,[qu]:r.DST_COLOR,[Xu]:r.DST_ALPHA,[Vu]:r.ONE_MINUS_SRC_COLOR,[Wu]:r.ONE_MINUS_SRC_ALPHA,[Yu]:r.ONE_MINUS_DST_COLOR,[ju]:r.ONE_MINUS_DST_ALPHA,[Ju]:r.CONSTANT_COLOR,[Ku]:r.ONE_MINUS_CONSTANT_COLOR,[$u]:r.CONSTANT_ALPHA,[Qu]:r.ONE_MINUS_CONSTANT_ALPHA};function S(y,E,U,R,X,B,z,te,ce,ie){if(y!==Tn){if(d===!1&&(oe(r.BLEND),d=!0),y===Uu)X=X||E,B=B||U,z=z||R,E===m&&X===v||(r.blendEquationSeparate(Ee[E],Ee[X]),m=E,v=X),U===g&&R===f&&B===_&&z===x||(r.blendFuncSeparate(ze[U],ze[R],ze[B],ze[z]),g=U,f=R,_=B,x=z),te.equals(M)!==!1&&ce===T||(r.blendColor(te.r,te.g,te.b,ce),M.copy(te),T=ce),p=y,A=!1;else if(y!==p||ie!==A){if(m===Pr&&v===Pr||(r.blendEquation(r.FUNC_ADD),m=Pr,v=Pr),ie)switch(y){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vc:r.blendFunc(r.ONE,r.ONE);break;case _c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case _c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}g=null,f=null,_=null,x=null,M.set(0,0,0),T=0,p=y,A=ie}}else d===!0&&(ae(r.BLEND),d=!1)}function b(y){I!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),I=y)}function F(y){y!==Lu?(oe(r.CULL_FACE),y!==N&&(y===mc?r.cullFace(r.BACK):y===Du?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),N=y}function P(y,E,U){y?(oe(r.POLYGON_OFFSET_FILL),G===E&&V===U||(r.polygonOffset(E,U),G=E,V=U)):ae(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:ae,bindFramebuffer:function(y,E){return c[y]!==E&&(r.bindFramebuffer(y,E),c[y]=E,y===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=E),y===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=E),!0)},drawBuffers:function(y,E){let U=h,R=!1;if(y){U=l.get(E),U===void 0&&(U=[],l.set(E,U));let X=y.textures;if(U.length!==X.length||U[0]!==r.COLOR_ATTACHMENT0){for(let B=0,z=X.length;B<z;B++)U[B]=r.COLOR_ATTACHMENT0+B;U.length=X.length,R=!0}}else U[0]!==r.BACK&&(U[0]=r.BACK,R=!0);R&&r.drawBuffers(U)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:S,setMaterial:function(y,E){y.side===At?ae(r.CULL_FACE):oe(r.CULL_FACE);let U=y.side===$t;E&&(U=!U),b(U),y.blending===Os&&y.transparent===!1?S(Tn):S(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),i.setFunc(y.depthFunc),i.setTest(y.depthTest),i.setMask(y.depthWrite),t.setMask(y.colorWrite);let R=y.stencilWrite;n.setTest(R),R&&(n.setMask(y.stencilWriteMask),n.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),n.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),P(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:b,setCullFace:F,setLineWidth:function(y){y!==D&&(Z&&r.lineWidth(y),D=y)},setPolygonOffset:P,setScissorTest:function(y){y?oe(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+O-1),Y!==y&&(r.activeTexture(y),Y=y)},bindTexture:function(y,E,U){U===void 0&&(U=Y===null?r.TEXTURE0+O-1:Y);let R=re[U];R===void 0&&(R={type:void 0,texture:void 0},re[U]=R),R.type===y&&R.texture===E||(Y!==U&&(r.activeTexture(U),Y=U),r.bindTexture(y,E||se[y]),R.type=y,R.texture=E)},unbindTexture:function(){let y=re[Y];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,E){let U=a.get(E);U===void 0&&(U=new WeakMap,a.set(E,U));let R=U.get(y);R===void 0&&(R=r.getUniformBlockIndex(E,y.name),U.set(y,R))},uniformBlockBinding:function(y,E){let U=a.get(E).get(y);s.get(E)!==U&&(r.uniformBlockBinding(E,U,y.__bindingPointIndex),s.set(E,U))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){_e.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),_e.copy(y))},viewport:function(y){he.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),he.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,re={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,_=null,x=null,M=new Ne(0,0,0),T=0,A=!1,I=null,N=null,D=null,G=null,V=null,_e.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Ym(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function m(S,b){return p?new OffscreenCanvas(S,b):hs("canvas")}function g(S,b,F){let P=1,y=ze(S);if((y.width>F||y.height>F)&&(P=F/Math.max(y.width,y.height)),P<1){if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let E=Math.floor(P*y.width),U=Math.floor(P*y.height);u===void 0&&(u=m(E,U));let R=b?m(E,U):u;return R.width=E,R.height=U,R.getContext("2d").drawImage(S,0,0,E,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+E+"x"+U+")."),R}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),S}return S}function f(S){return S.generateMipmaps}function v(S){r.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?r.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(S,b,F,P,y=!1){if(S!==null){if(r[S]!==void 0)return r[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let E=b;if(b===r.RED&&(F===r.FLOAT&&(E=r.R32F),F===r.HALF_FLOAT&&(E=r.R16F),F===r.UNSIGNED_BYTE&&(E=r.R8)),b===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(E=r.R8UI),F===r.UNSIGNED_SHORT&&(E=r.R16UI),F===r.UNSIGNED_INT&&(E=r.R32UI),F===r.BYTE&&(E=r.R8I),F===r.SHORT&&(E=r.R16I),F===r.INT&&(E=r.R32I)),b===r.RG&&(F===r.FLOAT&&(E=r.RG32F),F===r.HALF_FLOAT&&(E=r.RG16F),F===r.UNSIGNED_BYTE&&(E=r.RG8)),b===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(E=r.RG8UI),F===r.UNSIGNED_SHORT&&(E=r.RG16UI),F===r.UNSIGNED_INT&&(E=r.RG32UI),F===r.BYTE&&(E=r.RG8I),F===r.SHORT&&(E=r.RG16I),F===r.INT&&(E=r.RG32I)),b===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(E=r.RGB8UI),F===r.UNSIGNED_SHORT&&(E=r.RGB16UI),F===r.UNSIGNED_INT&&(E=r.RGB32UI),F===r.BYTE&&(E=r.RGB8I),F===r.SHORT&&(E=r.RGB16I),F===r.INT&&(E=r.RGB32I)),b===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(E=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(E=r.RGBA16UI),F===r.UNSIGNED_INT&&(E=r.RGBA32UI),F===r.BYTE&&(E=r.RGBA8I),F===r.SHORT&&(E=r.RGBA16I),F===r.INT&&(E=r.RGBA32I)),b===r.RGB&&(F===r.UNSIGNED_INT_5_9_9_9_REV&&(E=r.RGB9_E5),F===r.UNSIGNED_INT_10F_11F_11F_REV&&(E=r.R11F_G11F_B10F)),b===r.RGBA){let U=y?ls:Je.getTransfer(P);F===r.FLOAT&&(E=r.RGBA32F),F===r.HALF_FLOAT&&(E=r.RGBA16F),F===r.UNSIGNED_BYTE&&(E=U===tt?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(E=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(E=r.RGB5_A1)}return E!==r.R16F&&E!==r.R32F&&E!==r.RG16F&&E!==r.RG32F&&E!==r.RGBA16F&&E!==r.RGBA32F||e.get("EXT_color_buffer_float"),E}function M(S,b){let F;return S?b===null||b===Wn||b===Ur?F=r.DEPTH24_STENCIL8:b===Mi?F=r.DEPTH32F_STENCIL8:b===Lr&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wn||b===Ur?F=r.DEPTH_COMPONENT24:b===Mi?F=r.DEPTH_COMPONENT32F:b===Lr&&(F=r.DEPTH_COMPONENT16),F}function T(S,b){return f(S)===!0||S.isFramebufferTexture&&S.minFilter!==Li&&S.minFilter!==Di?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function A(S){let b=S.target;b.removeEventListener("dispose",A),(function(F){let P=i.get(F);if(P.__webglInit===void 0)return;let y=F.source,E=d.get(y);if(E){let U=E[P.__cacheKey];U.usedTimes--,U.usedTimes===0&&N(F),Object.keys(E).length===0&&d.delete(y)}i.remove(F)})(b),b.isVideoTexture&&h.delete(b)}function I(S){let b=S.target;b.removeEventListener("dispose",I),(function(F){let P=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(P.__webglFramebuffer[E]))for(let U=0;U<P.__webglFramebuffer[E].length;U++)r.deleteFramebuffer(P.__webglFramebuffer[E][U]);else r.deleteFramebuffer(P.__webglFramebuffer[E]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[E])}else{if(Array.isArray(P.__webglFramebuffer))for(let E=0;E<P.__webglFramebuffer.length;E++)r.deleteFramebuffer(P.__webglFramebuffer[E]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let E=0;E<P.__webglColorRenderbuffer.length;E++)P.__webglColorRenderbuffer[E]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[E]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let y=F.textures;for(let E=0,U=y.length;E<U;E++){let R=i.get(y[E]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(y[E])}i.remove(F)})(b)}function N(S){let b=i.get(S);r.deleteTexture(b.__webglTexture);let F=S.source;delete d.get(F)[b.__cacheKey],a.memory.textures--}let D=0;function G(S,b){let F=i.get(S);if(S.isVideoTexture&&(function(P){let y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let P=S.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(P.complete!==!1)return void re(F,S,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+b)}let V={[_r]:r.REPEAT,[xr]:r.CLAMP_TO_EDGE,[yr]:r.MIRRORED_REPEAT},O={[Li]:r.NEAREST,[hd]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Di]:r.LINEAR,[Lo]:r.LINEAR_MIPMAP_NEAREST,[Hn]:r.LINEAR_MIPMAP_LINEAR},Z={[vd]:r.NEVER,[Sd]:r.ALWAYS,[_d]:r.LESS,[th]:r.LEQUAL,[xd]:r.EQUAL,[bd]:r.GEQUAL,[yd]:r.GREATER,[Md]:r.NOTEQUAL};function k(S,b){if(b.type!==Mi||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Di&&b.magFilter!==Lo&&b.magFilter!==zs&&b.magFilter!==Hn&&b.minFilter!==Di&&b.minFilter!==Lo&&b.minFilter!==zs&&b.minFilter!==Hn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(S,r.TEXTURE_WRAP_S,V[b.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,V[b.wrapT]),S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY||r.texParameteri(S,r.TEXTURE_WRAP_R,V[b.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,O[b.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,O[b.minFilter]),b.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Li||b.minFilter!==zs&&b.minFilter!==Hn||b.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function q(S,b){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",A));let P=b.source,y=d.get(P);y===void 0&&(y={},d.set(P,y));let E=(function(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()})(b);if(E!==S.__cacheKey){y[E]===void 0&&(y[E]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),y[E].usedTimes++;let U=y[S.__cacheKey];U!==void 0&&(y[S.__cacheKey].usedTimes--,U.usedTimes===0&&N(b)),S.__cacheKey=E,S.__webglTexture=y[E].texture}return F}function Y(S,b,F){return Math.floor(Math.floor(S/F)/b)}function re(S,b,F){let P=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(P=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(P=r.TEXTURE_3D);let y=q(S,b),E=b.source;t.bindTexture(P,S.__webglTexture,r.TEXTURE0+F);let U=i.get(E);if(E.version!==U.__version||y===!0){t.activeTexture(r.TEXTURE0+F);let R=Je.getPrimaries(Je.workingColorSpace),X=b.colorSpace===Xn?null:Je.getPrimaries(b.colorSpace),B=b.colorSpace===Xn||R===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let z=g(b.image,!1,n.maxTextureSize);z=Ee(b,z);let te=s.convert(b.format,b.colorSpace),ce=s.convert(b.type),ie,fe=x(b.internalFormat,te,ce,b.colorSpace,b.isVideoTexture);k(P,b);let ve=b.mipmaps,Te=b.isVideoTexture!==!0,je=U.__version===void 0||y===!0,$e=E.dataReady,Qe=T(b,z);if(b.isDepthTexture)fe=M(b.format===Gs,b.type),je&&(Te?t.texStorage2D(r.TEXTURE_2D,1,fe,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,fe,z.width,z.height,0,te,ce,null));else if(b.isDataTexture)if(ve.length>0){Te&&je&&t.texStorage2D(r.TEXTURE_2D,Qe,fe,ve[0].width,ve[0].height);for(let ue=0,Ae=ve.length;ue<Ae;ue++)ie=ve[ue],Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ie.width,ie.height,te,ce,ie.data):t.texImage2D(r.TEXTURE_2D,ue,fe,ie.width,ie.height,0,te,ce,ie.data);b.generateMipmaps=!1}else Te?(je&&t.texStorage2D(r.TEXTURE_2D,Qe,fe,z.width,z.height),$e&&(function(ue,Ae,We,Rt){let ge=ue.updateRanges;if(ge.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ae.width,Ae.height,We,Rt,Ae.data);else{ge.sort((L,St)=>L.start-St.start);let et=0;for(let L=1;L<ge.length;L++){let St=ge[et],Pt=ge[L],dt=St.start+St.count,An=Y(Pt.start,Ae.width,4),Cn=Y(St.start,Ae.width,4);Pt.start<=dt+1&&An===Cn&&Y(Pt.start+Pt.count-1,Ae.width,4)===An?St.count=Math.max(St.count,Pt.start+Pt.count-St.start):(++et,ge[et]=Pt)}ge.length=et+1;let qe=r.getParameter(r.UNPACK_ROW_LENGTH),ui=r.getParameter(r.UNPACK_SKIP_PIXELS),Hi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ae.width);for(let L=0,St=ge.length;L<St;L++){let Pt=ge[L],dt=Math.floor(Pt.start/4),An=Math.ceil(Pt.count/4),Cn=dt%Ae.width,Yr=Math.floor(dt/Ae.width),na=An;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Cn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Yr),t.texSubImage2D(r.TEXTURE_2D,0,Cn,Yr,na,1,We,Rt,Ae.data)}ue.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,qe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ui),r.pixelStorei(r.UNPACK_SKIP_ROWS,Hi)}})(b,z,te,ce)):t.texImage2D(r.TEXTURE_2D,0,fe,z.width,z.height,0,te,ce,z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Qe,fe,ve[0].width,ve[0].height,z.depth);for(let ue=0,Ae=ve.length;ue<Ae;ue++)if(ie=ve[ue],b.format!==bi)if(te!==null)if(Te){if($e)if(b.layerUpdates.size>0){let We=oh(ie.width,ie.height,b.format,b.type);for(let Rt of b.layerUpdates){let ge=ie.data.subarray(Rt*We/ie.data.BYTES_PER_ELEMENT,(Rt+1)*We/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Rt,ie.width,ie.height,1,te,ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,z.depth,te,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,fe,ie.width,ie.height,z.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$e&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,z.depth,te,ce,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,fe,ie.width,ie.height,z.depth,0,te,ce,ie.data)}else{Te&&je&&t.texStorage2D(r.TEXTURE_2D,Qe,fe,ve[0].width,ve[0].height);for(let ue=0,Ae=ve.length;ue<Ae;ue++)ie=ve[ue],b.format!==bi?te!==null?Te?$e&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,ie.width,ie.height,te,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,fe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ie.width,ie.height,te,ce,ie.data):t.texImage2D(r.TEXTURE_2D,ue,fe,ie.width,ie.height,0,te,ce,ie.data)}else if(b.isDataArrayTexture)if(Te){if(je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Qe,fe,z.width,z.height,z.depth),$e)if(b.layerUpdates.size>0){let ue=oh(z.width,z.height,b.format,b.type);for(let Ae of b.layerUpdates){let We=z.data.subarray(Ae*ue/z.data.BYTES_PER_ELEMENT,(Ae+1)*ue/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ae,z.width,z.height,1,te,ce,We)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,te,ce,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,z.width,z.height,z.depth,0,te,ce,z.data);else if(b.isData3DTexture)Te?(je&&t.texStorage3D(r.TEXTURE_3D,Qe,fe,z.width,z.height,z.depth),$e&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,te,ce,z.data)):t.texImage3D(r.TEXTURE_3D,0,fe,z.width,z.height,z.depth,0,te,ce,z.data);else if(b.isFramebufferTexture){if(je)if(Te)t.texStorage2D(r.TEXTURE_2D,Qe,fe,z.width,z.height);else{let ue=z.width,Ae=z.height;for(let We=0;We<Qe;We++)t.texImage2D(r.TEXTURE_2D,We,fe,ue,Ae,0,te,ce,null),ue>>=1,Ae>>=1}}else if(ve.length>0){if(Te&&je){let ue=ze(ve[0]);t.texStorage2D(r.TEXTURE_2D,Qe,fe,ue.width,ue.height)}for(let ue=0,Ae=ve.length;ue<Ae;ue++)ie=ve[ue],Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,te,ce,ie):t.texImage2D(r.TEXTURE_2D,ue,fe,te,ce,ie);b.generateMipmaps=!1}else if(Te){if(je){let ue=ze(z);t.texStorage2D(r.TEXTURE_2D,Qe,fe,ue.width,ue.height)}$e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,te,ce,z)}else t.texImage2D(r.TEXTURE_2D,0,fe,te,ce,z);f(b)&&v(P),U.__version=E.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function K(S,b,F,P,y,E){let U=s.convert(F.format,F.colorSpace),R=s.convert(F.type),X=x(F.internalFormat,U,R,F.colorSpace),B=i.get(b),z=i.get(F);if(z.__renderTarget=b,!B.__hasExternalTextures){let te=Math.max(1,b.width>>E),ce=Math.max(1,b.height>>E);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?t.texImage3D(y,E,X,te,ce,b.depth,0,U,R,null):t.texImage2D(y,E,X,te,ce,0,U,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,S),ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,P,y,z.__webglTexture,0,oe(b)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,P,y,z.__webglTexture,E),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pe(S,b,F){if(r.bindRenderbuffer(r.RENDERBUFFER,S),b.depthBuffer){let P=b.depthTexture,y=P&&P.isDepthTexture?P.type:null,E=M(b.stencilBuffer,y),U=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=oe(b);ae(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,E,b.width,b.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,E,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,E,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,S)}else{let P=b.textures;for(let y=0;y<P.length;y++){let E=P[y],U=s.convert(E.format,E.colorSpace),R=s.convert(E.type),X=x(E.internalFormat,U,R,E.colorSpace),B=oe(b);F&&ae(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,B,X,b.width,b.height):ae(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,B,X,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,X,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _e(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,S),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(b.depthTexture);F.__renderTarget=b,F.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let P=F.__webglTexture,y=oe(b);if(b.depthTexture.format===ks)ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,P,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,P,0);else{if(b.depthTexture.format!==Gs)throw new Error("Unknown depthTexture format");ae(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,P,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,P,0)}}function he(S){let b=i.get(S),F=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let P=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),P){let y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,P.removeEventListener("dispose",y)};P.addEventListener("dispose",y),b.__depthDisposeCallback=y}b.__boundDepthTexture=P}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let P=S.texture.mipmaps;P&&P.length>0?_e(b.__webglFramebuffer[0],S):_e(b.__webglFramebuffer,S)}else if(F){b.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[P]),b.__webglDepthbuffer[P]===void 0)b.__webglDepthbuffer[P]=r.createRenderbuffer(),pe(b.__webglDepthbuffer[P],S,!1);else{let y=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,E=b.__webglDepthbuffer[P];r.bindRenderbuffer(r.RENDERBUFFER,E),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,E)}}else{let P=S.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),pe(b.__webglDepthbuffer,S,!1);else{let y=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,E=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,E),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,E)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Se=[],se=[];function oe(S){return Math.min(n.maxSamples,S.samples)}function ae(S){let b=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(S,b){let F=S.colorSpace,P=S.format,y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==On&&F!==Xn&&(Je.getTransfer(F)===tt?P===bi&&y===Fi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function ze(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=function(){let S=D;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),D+=1,S},this.resetTextureUnits=function(){D=0},this.setTexture2D=G,this.setTexture2DArray=function(S,b){let F=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version?re(F,S,b):t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+b)},this.setTexture3D=function(S,b){let F=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version?re(F,S,b):t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+b)},this.setTextureCube=function(S,b){let F=i.get(S);S.version>0&&F.__version!==S.version?(function(P,y,E){if(y.image.length!==6)return;let U=q(P,y),R=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+E);let X=i.get(R);if(R.version!==X.__version||U===!0){t.activeTexture(r.TEXTURE0+E);let B=Je.getPrimaries(Je.workingColorSpace),z=y.colorSpace===Xn?null:Je.getPrimaries(y.colorSpace),te=y.colorSpace===Xn||B===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ce=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let ge=0;ge<6;ge++)fe[ge]=ce||ie?ie?y.image[ge].image:y.image[ge]:g(y.image[ge],!0,n.maxCubemapSize),fe[ge]=Ee(y,fe[ge]);let ve=fe[0],Te=s.convert(y.format,y.colorSpace),je=s.convert(y.type),$e=x(y.internalFormat,Te,je,y.colorSpace),Qe=y.isVideoTexture!==!0,ue=X.__version===void 0||U===!0,Ae=R.dataReady,We,Rt=T(y,ve);if(k(r.TEXTURE_CUBE_MAP,y),ce){Qe&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$e,ve.width,ve.height);for(let ge=0;ge<6;ge++){We=fe[ge].mipmaps;for(let et=0;et<We.length;et++){let qe=We[et];y.format!==bi?Te!==null?Qe?Ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et,0,0,qe.width,qe.height,Te,qe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et,0,0,qe.width,qe.height,Te,je,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et,$e,qe.width,qe.height,0,Te,je,qe.data)}}}else{if(We=y.mipmaps,Qe&&ue){We.length>0&&Rt++;let ge=ze(fe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$e,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ie){Qe?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe[ge].width,fe[ge].height,Te,je,fe[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,$e,fe[ge].width,fe[ge].height,0,Te,je,fe[ge].data);for(let et=0;et<We.length;et++){let qe=We[et].image[ge].image;Qe?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et+1,0,0,qe.width,qe.height,Te,je,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et+1,$e,qe.width,qe.height,0,Te,je,qe.data)}}else{Qe?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Te,je,fe[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,$e,Te,je,fe[ge]);for(let et=0;et<We.length;et++){let qe=We[et];Qe?Ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et+1,0,0,Te,je,qe.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,et+1,$e,Te,je,qe.image[ge])}}}f(y)&&v(r.TEXTURE_CUBE_MAP),X.__version=R.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version})(F,S,b):t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+b)},this.rebindTextures=function(S,b,F){let P=i.get(S);b!==void 0&&K(P.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&he(S)},this.setupRenderTarget=function(S){let b=S.texture,F=i.get(S),P=i.get(b);S.addEventListener("dispose",I);let y=S.textures,E=S.isWebGLCubeRenderTarget===!0,U=y.length>1;if(U||(P.__webglTexture===void 0&&(P.__webglTexture=r.createTexture()),P.__version=b.version,a.memory.textures++),E){F.__webglFramebuffer=[];for(let R=0;R<6;R++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[R]=[];for(let X=0;X<b.mipmaps.length;X++)F.__webglFramebuffer[R][X]=r.createFramebuffer()}else F.__webglFramebuffer[R]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let R=0;R<b.mipmaps.length;R++)F.__webglFramebuffer[R]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(U)for(let R=0,X=y.length;R<X;R++){let B=i.get(y[R]);B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture(),a.memory.textures++)}if(S.samples>0&&ae(S)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let R=0;R<y.length;R++){let X=y[R];F.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[R]);let B=s.convert(X.format,X.colorSpace),z=s.convert(X.type),te=x(X.internalFormat,B,z,X.colorSpace,S.isXRRenderTarget===!0),ce=oe(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,te,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,F.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),pe(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(E){t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture),k(r.TEXTURE_CUBE_MAP,b);for(let R=0;R<6;R++)if(b.mipmaps&&b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)K(F.__webglFramebuffer[R][X],S,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,X);else K(F.__webglFramebuffer[R],S,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);f(b)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let R=0,X=y.length;R<X;R++){let B=y[R],z=i.get(B),te=r.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(te,z.__webglTexture),k(te,B),K(F.__webglFramebuffer,S,B,r.COLOR_ATTACHMENT0+R,te,0),f(B)&&v(te)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(R=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,P.__webglTexture),k(R,b),b.mipmaps&&b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)K(F.__webglFramebuffer[X],S,b,r.COLOR_ATTACHMENT0,R,X);else K(F.__webglFramebuffer,S,b,r.COLOR_ATTACHMENT0,R,0);f(b)&&v(R),t.unbindTexture()}S.depthBuffer&&he(S)},this.updateRenderTargetMipmap=function(S){let b=S.textures;for(let F=0,P=b.length;F<P;F++){let y=b[F];if(f(y)){let E=_(S),U=i.get(y).__webglTexture;t.bindTexture(E,U),v(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ae(S)===!1){let b=S.textures,F=S.width,P=S.height,y=r.COLOR_BUFFER_BIT,E=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=i.get(S),R=b.length>1;if(R)for(let B=0;B<b.length;B++)t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let X=S.texture.mipmaps;X&&X.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let B=0;B<b.length;B++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,U.__webglColorRenderbuffer[B]);let z=i.get(b[B]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,z,0)}r.blitFramebuffer(0,0,F,P,0,0,F,P,y,r.NEAREST),c===!0&&(Se.length=0,se.length=0,Se.push(r.COLOR_ATTACHMENT0+B),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Se.push(E),se.push(E),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,se)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let B=0;B<b.length;B++){t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,U.__webglColorRenderbuffer[B]);let z=i.get(b[B]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let b=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ae}function Zm(r,e){return{convert:function(t,i=Xn){let n,s=Je.getTransfer(i);if(t===Fi)return r.UNSIGNED_BYTE;if(t===Uo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===No)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Sc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Tc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Mc)return r.BYTE;if(t===bc)return r.SHORT;if(t===Lr)return r.UNSIGNED_SHORT;if(t===Do)return r.INT;if(t===Wn)return r.UNSIGNED_INT;if(t===Mi)return r.FLOAT;if(t===Dr)return r.HALF_FLOAT;if(t===ud)return r.ALPHA;if(t===dd)return r.RGB;if(t===bi)return r.RGBA;if(t===ks)return r.DEPTH_COMPONENT;if(t===Gs)return r.DEPTH_STENCIL;if(t===Oo)return r.RED;if(t===Fo)return r.RED_INTEGER;if(t===pd)return r.RG;if(t===wc)return r.RG_INTEGER;if(t===Ec)return r.RGBA_INTEGER;if(t===Bo||t===zo||t===ko||t===Go)if(s===tt){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Bo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===zo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ko)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Go)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Bo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===zo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ko)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Go)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ac||t===Cc||t===Rc||t===Pc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Ac)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Cc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Rc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Pc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ic||t===Lc||t===Dc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Ic||t===Lc)return s===tt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Dc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Uc||t===Nc||t===Oc||t===Fc||t===Bc||t===zc||t===kc||t===Gc||t===Vc||t===Hc||t===Wc||t===Xc||t===jc||t===qc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Uc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Nc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Oc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Fc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Bc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===zc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===kc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Gc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Vc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Hc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Wc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Xc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===jc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===qc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Yc||t===Zc||t===Jc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Yc)return s===tt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Zc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Jc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kc||t===$c||t===Qc||t===eh){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Kc)return n.COMPRESSED_RED_RGTC1_EXT;if(t===$c)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Qc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===eh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ur?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ms(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yi({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends tn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,g=typeof XRWebGLBinding!="undefined",f=new yh,v={},_=t.getContextAttributes(),x=null,M=null,T=[],A=[],I=new ne,N=null,D=new Dt;D.viewport=new ot;let G=new Dt;G.viewport=new ot;let V=[D,G],O=new Mo,Z=null,k=null;function q(se){let oe=A.indexOf(se.inputSource);if(oe===-1)return;let ae=T[oe];ae!==void 0&&(ae.update(se.inputSource,se.frame,l||a),ae.dispatchEvent({type:se.type,data:se.inputSource}))}function Y(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",re);for(let se=0;se<T.length;se++){let oe=A[se];oe!==null&&(A[se]=null,T[se].disconnect(oe))}Z=null,k=null,f.reset();for(let se in v)delete v[se];e.setRenderTarget(x),p=null,d=null,u=null,n=null,M=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function re(se){for(let oe=0;oe<se.removed.length;oe++){let ae=se.removed[oe],Ee=A.indexOf(ae);Ee>=0&&(A[Ee]=null,T[Ee].disconnect(ae))}for(let oe=0;oe<se.added.length;oe++){let ae=se.added[oe],Ee=A.indexOf(ae);if(Ee===-1){for(let S=0;S<T.length;S++){if(S>=A.length){A.push(ae),Ee=S;break}if(A[S]===null){A[S]=ae,Ee=S;break}}if(Ee===-1)break}let ze=T[Ee];ze&&ze.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let oe=T[se];return oe===void 0&&(oe=new Tr,T[se]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(se){let oe=T[se];return oe===void 0&&(oe=new Tr,T[se]=oe),oe.getGripSpace()},this.getHand=function(se){let oe=T[se];return oe===void 0&&(oe=new Tr,T[se]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(se){if(n=se,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",re),_.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ae=null,Ee=null;_.depth&&(Ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Gs:ks,ae=_.stencil?Ur:Wn);let ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ze),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ui(d.textureWidth,d.textureHeight,{format:bi,type:Fi,depthTexture:new ys(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ui(p.framebufferWidth,p.framebufferHeight,{format:bi,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Se.setContext(n),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let K=new C,pe=new C;function _e(se,oe){oe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(oe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(n===null)return;let oe=se.near,ae=se.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),O.near=G.near=D.near=oe,O.far=G.far=D.far=ae,Z===O.near&&k===O.far||(n.updateRenderState({depthNear:O.near,depthFar:O.far}),Z=O.near,k=O.far),O.layers.mask=6|se.layers.mask,D.layers.mask=3&O.layers.mask,G.layers.mask=5&O.layers.mask;let Ee=se.parent,ze=O.cameras;_e(O,Ee);for(let S=0;S<ze.length;S++)_e(ze[S],Ee);ze.length===2?(function(S,b,F){K.setFromMatrixPosition(b.matrixWorld),pe.setFromMatrixPosition(F.matrixWorld);let P=K.distanceTo(pe),y=b.projectionMatrix.elements,E=F.projectionMatrix.elements,U=y[14]/(y[10]-1),R=y[14]/(y[10]+1),X=(y[9]+1)/y[5],B=(y[9]-1)/y[5],z=(y[8]-1)/y[0],te=(E[8]+1)/E[0],ce=U*z,ie=U*te,fe=P/(-z+te),ve=fe*-z;if(b.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(ve),S.translateZ(fe),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),y[10]===-1)S.projectionMatrix.copy(b.projectionMatrix),S.projectionMatrixInverse.copy(b.projectionMatrixInverse);else{let Te=U+fe,je=R+fe,$e=ce-ve,Qe=ie+(P-ve),ue=X*R/je*Te,Ae=B*R/je*Te;S.projectionMatrix.makePerspective($e,Qe,ue,Ae,Te,je),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(O,D,G):O.projectionMatrix.copy(D.projectionMatrix),(function(S,b,F){F===null?S.matrix.copy(b.matrixWorld):(S.matrix.copy(F.matrixWorld),S.matrix.invert(),S.matrix.multiply(b.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(b.projectionMatrix),S.projectionMatrixInverse.copy(b.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Oa*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(se,O,Ee)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(se){return v[se]};let he=null,Se=new tp;Se.setAnimationLoop(function(se,oe){if(h=oe.getViewerPose(l||a),m=oe,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ee=!1;ae.length!==O.cameras.length&&(O.cameras.length=0,Ee=!0);for(let S=0;S<ae.length;S++){let b=ae[S],F=null;if(p!==null)F=p.getViewport(b);else{let y=u.getViewSubImage(d,b);F=y.viewport,S===0&&(e.setRenderTargetTextures(M,y.colorTexture,y.depthStencilTexture),e.setRenderTarget(M))}let P=V[S];P===void 0&&(P=new Dt,P.layers.enable(S),P.viewport=new ot,V[S]=P),P.matrix.fromArray(b.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(b.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(F.x,F.y,F.width,F.height),S===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ee===!0&&O.cameras.push(P)}let ze=n.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let S=u.getDepthInformation(ae[0]);S&&S.isValid&&S.texture&&f.init(S,n.renderState)}if(ze&&ze.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let S=0;S<ae.length;S++){let b=ae[S].camera;if(b){let F=v[b];F||(F=new Ms,v[b]=F);let P=u.getCameraImage(b);F.sourceTexture=P}}}}for(let ae=0;ae<T.length;ae++){let Ee=A[ae],ze=T[ae];Ee!==null&&ze!==void 0&&ze.update(Ee,oe,l||a)}he&&he(se,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}),this.setAnimationLoop=function(se){he=se},this.dispose=function(){}}},Yn=new Jt,Jm=new Ue;function Km(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===$t&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===$t&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(n.envMap.value=o,Yn.copy(c),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),n.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Yn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,rh(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function $m(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let v=f.uniforms,_=0,x=16;for(let T=0,A=v.length;T<A;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let N=0,D=I.length;N<D;N++){let G=I[N],V=Array.isArray(G.value)?G.value:[G.value];for(let O=0,Z=V.length;O<Z;O++){let k=l(V[O]),q=_%x,Y=q%k.boundary,re=q+Y;_+=Y,re!==0&&x-re<k.storage&&(_+=x-re),G.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=k.storage}}}let M=_%x;M>0&&(_+=x-M),f.__size=_,f.__cache={}})(u),p=(function(f){let v=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let _=r.createBuffer(),x=f.__size,M=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(u),n[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;s[u.id]!==g&&((function(f){let v=n[f.id],_=f.uniforms,x=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let M=0,T=_.length;M<T;M++){let A=Array.isArray(_[M])?_[M]:[_[M]];for(let I=0,N=A.length;I<N;I++){let D=A[I];if(c(D,M,I,x)===!0){let G=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],O=0;for(let Z=0;Z<V.length;Z++){let k=V[Z],q=l(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,G+O,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var jo=class{constructor(e={}){let{canvas:t=Td(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=Ot;let A=0,I=0,N=null,D=-1,G=null,V=new ot,O=new ot,Z=null,k=new Ne(0),q=0,Y=t.width,re=t.height,K=1,pe=null,_e=null,he=new ot(0,0,Y,re),Se=new ot(0,0,Y,re),se=!1,oe=new yn,ae=!1,Ee=!1,ze=new Ue,S=new C,b=new ot,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function y(){return N===null?K:1}let E,U,R,X,B,z,te,ce,ie,fe,ve,Te,je,$e,Qe,ue,Ae,We,Rt,ge,et,qe,ui,Hi,L=i;function St(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",An,!1),t.addEventListener("webglcontextrestored",Cn,!1),t.addEventListener("webglcontextcreationerror",Yr,!1),L===null){let H="webgl2";if(L=St(H,w),L===null)throw St(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Pt(){E=new Uf(L),E.init(),qe=new Zm(L,E),U=new Rf(L,E,e,qe),R=new qm(L,E),U.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),X=new Ff(L),B=new Fm,z=new Ym(L,E,R,B,U,qe,X),te=new If(M),ce=new Df(M),ie=new Tf(L),ui=new Af(L,ie),fe=new Nf(L,ie,X,ui),ve=new zf(L,fe,ie,X),Rt=new Bf(L,U,z),ue=new Pf(B),Te=new Om(M,te,ce,E,U,ui,ue),je=new Km(M,B),$e=new zm,Qe=new Wm(E),We=new Ef(M,te,ce,R,ve,p,c),Ae=new Xm(M,ve,U),Hi=new $m(L,X,U,R),ge=new Cf(L,E,X),et=new Of(L,E,X),X.programs=Te.programs,M.capabilities=U,M.extensions=E,M.properties=B,M.renderLists=$e,M.shadowMap=Ae,M.state=R,M.info=X}Pt();let dt=new Mh(M,L);function An(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Cn(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=X.autoReset,H=Ae.enabled,j=Ae.autoUpdate,J=Ae.needsUpdate,W=Ae.type;Pt(),X.autoReset=w,Ae.enabled=H,Ae.autoUpdate=j,Ae.needsUpdate=J,Ae.type=W}function Yr(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function na(w){let H=w.target;H.removeEventListener("dispose",na),(function(j){(function(J){let W=B.get(J).programs;W!==void 0&&(W.forEach(function(ee){Te.releaseProgram(ee)}),J.isShaderMaterial&&Te.releaseShaderCache(J))})(j),B.remove(j)})(H)}function _l(w,H,j){w.transparent===!0&&w.side===At&&w.forceSinglePass===!1?(w.side=$t,w.needsUpdate=!0,sa(w,H,j),w.side=Rr,w.needsUpdate=!0,sa(w,H,j),w.side=At):sa(w,H,j)}this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=E.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=E.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(Y,re,!1))},this.getSize=function(w){return w.set(Y,re)},this.setSize=function(w,H,j=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=w,re=H,t.width=Math.floor(w*K),t.height=Math.floor(H*K),j===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H))},this.getDrawingBufferSize=function(w){return w.set(Y*K,re*K).floor()},this.setDrawingBufferSize=function(w,H,j){Y=w,re=H,K=j,t.width=Math.floor(w*j),t.height=Math.floor(H*j),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,H,j,J){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,H,j,J),R.viewport(V.copy(he).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,H,j,J){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,H,j,J),R.scissor(O.copy(Se).multiplyScalar(K).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){R.setScissorTest(se=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){_e=w},this.getClearColor=function(w){return w.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,j=!0){let J=0;if(w){let W=!1;if(N!==null){let ee=N.texture.format;W=ee===Ec||ee===wc||ee===Fo}if(W){let ee=N.texture.type,de=ee===Fi||ee===Wn||ee===Lr||ee===Ur||ee===Uo||ee===No,me=We.getClearColor(),xe=We.getClearAlpha(),Re=me.r,Ie=me.g,Pe=me.b;de?(m[0]=Re,m[1]=Ie,m[2]=Pe,m[3]=xe,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=Re,g[1]=Ie,g[2]=Pe,g[3]=xe,L.clearBufferiv(L.COLOR,0,g))}else J|=L.COLOR_BUFFER_BIT}H&&(J|=L.DEPTH_BUFFER_BIT),j&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",An,!1),t.removeEventListener("webglcontextrestored",Cn,!1),t.removeEventListener("webglcontextcreationerror",Yr,!1),We.dispose(),$e.dispose(),Qe.dispose(),B.dispose(),te.dispose(),ce.dispose(),ve.dispose(),ui.dispose(),Hi.dispose(),Te.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Vh),dt.removeEventListener("sessionend",Hh),Rn.stop()},this.renderBufferDirect=function(w,H,j,J,W,ee){H===null&&(H=F);let de=W.isMesh&&W.matrixWorld.determinant()<0,me=(function(Ye,pt,Et,Ve,De){pt.isScene!==!0&&(pt=F),z.resetTextureUnits();let di=pt.fog,Ml=Ve.isMeshStandardMaterial?pt.environment:null,aa=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:On,cn=(Ve.isMeshStandardMaterial?ce:te).get(Ve.envMap||Ml),wi=Ve.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,ir=!!Et.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Wi=!!Et.morphAttributes.position,bl=!!Et.morphAttributes.normal,nr=!!Et.morphAttributes.color,Zh=nn;Ve.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(Zh=M.toneMapping));let Jh=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Ap=Jh!==void 0?Jh.length:0,Ze=B.get(Ve),Cp=v.state.lights;if(ae===!0&&(Ee===!0||Ye!==G)){let Qt=Ye===G&&Ve.id===D;ue.setState(Ve,Ye,Qt)}let pi=!1;Ve.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Cp.state.version||Ze.outputColorSpace!==aa||De.isBatchedMesh&&Ze.batching===!1?pi=!0:De.isBatchedMesh||Ze.batching!==!0?De.isBatchedMesh&&Ze.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&Ze.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&Ze.instancing===!1?pi=!0:De.isInstancedMesh||Ze.instancing!==!0?De.isSkinnedMesh&&Ze.skinning===!1?pi=!0:De.isSkinnedMesh||Ze.skinning!==!0?De.isInstancedMesh&&Ze.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Ze.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Ze.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Ze.instancingMorph===!1&&De.morphTexture!==null||Ze.envMap!==cn||Ve.fog===!0&&Ze.fog!==di?pi=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===ue.numPlanes&&Ze.numIntersection===ue.numIntersection?(Ze.vertexAlphas!==wi||Ze.vertexTangents!==ir||Ze.morphTargets!==Wi||Ze.morphNormals!==bl||Ze.morphColors!==nr||Ze.toneMapping!==Zh||Ze.morphTargetsCount!==Ap)&&(pi=!0):pi=!0:pi=!0:pi=!0:pi=!0:(pi=!0,Ze.__version=Ve.version);let Pn=Ze.currentProgram;pi===!0&&(Pn=sa(Ve,pt,De));let Kh=!1,Zr=!1,Sl=!1,vt=Pn.getUniforms(),hn=Ze.uniforms;if(R.useProgram(Pn.program)&&(Kh=!0,Zr=!0,Sl=!0),Ve.id!==D&&(D=Ve.id,Zr=!0),Kh||G!==Ye){R.buffers.depth.getReversed()&&Ye.reversedDepth!==!0&&(Ye._reversedDepth=!0,Ye.updateProjectionMatrix()),vt.setValue(L,"projectionMatrix",Ye.projectionMatrix),vt.setValue(L,"viewMatrix",Ye.matrixWorldInverse);let Qt=vt.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,S.setFromMatrixPosition(Ye.matrixWorld)),U.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(Ye.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&vt.setValue(L,"isOrthographic",Ye.isOrthographicCamera===!0),G!==Ye&&(G=Ye,Zr=!0,Sl=!0)}if(De.isSkinnedMesh){vt.setOptional(L,De,"bindMatrix"),vt.setOptional(L,De,"bindMatrixInverse");let Qt=De.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),vt.setValue(L,"boneTexture",Qt.boneTexture,z))}De.isBatchedMesh&&(vt.setOptional(L,De,"batchingTexture"),vt.setValue(L,"batchingTexture",De._matricesTexture,z),vt.setOptional(L,De,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",De._indirectTexture,z),vt.setOptional(L,De,"batchingColorTexture"),De._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",De._colorsTexture,z));let Tl=Et.morphAttributes;Tl.position===void 0&&Tl.normal===void 0&&Tl.color===void 0||Rt.update(De,Et,Pn),(Zr||Ze.receiveShadow!==De.receiveShadow)&&(Ze.receiveShadow=De.receiveShadow,vt.setValue(L,"receiveShadow",De.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(hn.envMap.value=cn,hn.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&pt.environment!==null&&(hn.envMapIntensity.value=pt.environmentIntensity),Zr&&(vt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&(fi=Sl,(Ei=hn).ambientLightColor.needsUpdate=fi,Ei.lightProbe.needsUpdate=fi,Ei.directionalLights.needsUpdate=fi,Ei.directionalLightShadows.needsUpdate=fi,Ei.pointLights.needsUpdate=fi,Ei.pointLightShadows.needsUpdate=fi,Ei.spotLights.needsUpdate=fi,Ei.spotLightShadows.needsUpdate=fi,Ei.rectAreaLights.needsUpdate=fi,Ei.hemisphereLights.needsUpdate=fi),di&&Ve.fog===!0&&je.refreshFogUniforms(hn,di),je.refreshMaterialUniforms(hn,Ve,K,re,v.state.transmissionRenderTarget[Ye.id]),Fr.upload(L,qh(Ze),hn,z));var Ei,fi;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Fr.upload(L,qh(Ze),hn,z),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&vt.setValue(L,"center",De.center),vt.setValue(L,"modelViewMatrix",De.modelViewMatrix),vt.setValue(L,"normalMatrix",De.normalMatrix),vt.setValue(L,"modelMatrix",De.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Qt=Ve.uniformsGroups;for(let wl=0,Rp=Qt.length;wl<Rp;wl++){let $h=Qt[wl];Hi.update($h,Pn),Hi.bind($h,Pn)}}return Pn})(w,H,j,J,W);R.setMaterial(J,de);let xe=j.index,Re=1;if(J.wireframe===!0){if(xe=fe.getWireframeAttribute(j),xe===void 0)return;Re=2}let Ie=j.drawRange,Pe=j.attributes.position,Ge=Ie.start*Re,ct=(Ie.start+Ie.count)*Re;ee!==null&&(Ge=Math.max(Ge,ee.start*Re),ct=Math.min(ct,(ee.start+ee.count)*Re)),xe!==null?(Ge=Math.max(Ge,0),ct=Math.min(ct,xe.count)):Pe!=null&&(Ge=Math.max(Ge,0),ct=Math.min(ct,Pe.count));let mt=ct-Ge;if(mt<0||mt===1/0)return;let gt;ui.setup(W,J,me,j,xe);let ht=ge;if(xe!==null&&(gt=ie.get(xe),ht=et,ht.setIndex(gt)),W.isMesh)J.wireframe===!0?(R.setLineWidth(J.wireframeLinewidth*y()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(W.isLine){let Ye=J.linewidth;Ye===void 0&&(Ye=1),R.setLineWidth(Ye*y()),W.isLineSegments?ht.setMode(L.LINES):W.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else W.isPoints?ht.setMode(L.POINTS):W.isSprite&&ht.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,pt=W._multiDrawCounts,Et=W._multiDrawCount,Ve=xe?ie.get(xe).bytesPerElement:1,De=B.get(J).currentProgram.getUniforms();for(let di=0;di<Et;di++)De.setValue(L,"_gl_DrawID",di),ht.render(Ye[di]/Ve,pt[di])}else if(W.isInstancedMesh)ht.renderInstances(Ge,mt,W.count);else if(j.isInstancedBufferGeometry){let Ye=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,pt=Math.min(j.instanceCount,Ye);ht.renderInstances(Ge,mt,pt)}else ht.render(Ge,mt)},this.compile=function(w,H,j=null){j===null&&(j=w),v=Qe.get(j),v.init(H),x.push(v),j.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),w!==j&&w.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();let J=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ee=W.material;if(ee)if(Array.isArray(ee))for(let de=0;de<ee.length;de++){let me=ee[de];_l(me,j,W),J.add(me)}else _l(ee,j,W),J.add(ee)}),v=x.pop(),J},this.compileAsync=function(w,H,j=null){let J=this.compile(w,H,j);return new Promise(W=>{function ee(){J.forEach(function(de){B.get(de).currentProgram.isReady()&&J.delete(de)}),J.size!==0?setTimeout(ee,10):W(w)}E.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let xl=null;function Vh(){Rn.stop()}function Hh(){Rn.start()}let Rn=new tp;function yl(w,H,j,J){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||oe.intersectsSprite(w)){J&&b.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ze);let ee=ve.update(w),de=w.material;de.visible&&f.push(w,ee,de,j,b.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||oe.intersectsObject(w))){let ee=ve.update(w),de=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),b.copy(w.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),b.copy(ee.boundingSphere.center)),b.applyMatrix4(w.matrixWorld).applyMatrix4(ze)),Array.isArray(de)){let me=ee.groups;for(let xe=0,Re=me.length;xe<Re;xe++){let Ie=me[xe],Pe=de[Ie.materialIndex];Pe&&Pe.visible&&f.push(w,ee,Pe,j,b.z,Ie)}}else de.visible&&f.push(w,ee,de,j,b.z,null)}}let W=w.children;for(let ee=0,de=W.length;ee<de;ee++)yl(W[ee],H,j,J)}function Wh(w,H,j,J){let W=w.opaque,ee=w.transmissive,de=w.transparent;v.setupLightsView(j),ae===!0&&ue.setGlobalState(M.clippingPlanes,j),J&&R.viewport(V.copy(J)),W.length>0&&ra(W,H,j),ee.length>0&&ra(ee,H,j),de.length>0&&ra(de,H,j),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Xh(w,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[J.id]===void 0&&(v.state.transmissionRenderTarget[J.id]=new Ui(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?Dr:Fi,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let W=v.state.transmissionRenderTarget[J.id],ee=J.viewport||V;W.setSize(ee.z*M.transmissionResolutionScale,ee.w*M.transmissionResolutionScale);let de=M.getRenderTarget(),me=M.getActiveCubeFace(),xe=M.getActiveMipmapLevel();M.setRenderTarget(W),M.getClearColor(k),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),P&&We.render(j);let Re=M.toneMapping;M.toneMapping=nn;let Ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),ae===!0&&ue.setGlobalState(M.clippingPlanes,J),ra(w,j,J),z.updateMultisampleRenderTarget(W),z.updateRenderTargetMipmap(W),E.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ge=0,ct=H.length;Ge<ct;Ge++){let mt=H[Ge],gt=mt.object,ht=mt.geometry,Ye=mt.material,pt=mt.group;if(Ye.side===At&&gt.layers.test(J.layers)){let Et=Ye.side;Ye.side=$t,Ye.needsUpdate=!0,jh(gt,j,J,ht,Ye,pt),Ye.side=Et,Ye.needsUpdate=!0,Pe=!0}}Pe===!0&&(z.updateMultisampleRenderTarget(W),z.updateRenderTargetMipmap(W))}M.setRenderTarget(de,me,xe),M.setClearColor(k,q),Ie!==void 0&&(J.viewport=Ie),M.toneMapping=Re}function ra(w,H,j){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ee=w.length;W<ee;W++){let de=w[W],me=de.object,xe=de.geometry,Re=de.group,Ie=de.material;Ie.allowOverride===!0&&J!==null&&(Ie=J),me.layers.test(j.layers)&&jh(me,H,j,xe,Ie,Re)}}function jh(w,H,j,J,W,ee){w.onBeforeRender(M,H,j,J,W,ee),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(M,H,j,J,w,ee),W.transparent===!0&&W.side===At&&W.forceSinglePass===!1?(W.side=$t,W.needsUpdate=!0,M.renderBufferDirect(j,H,J,W,w,ee),W.side=Rr,W.needsUpdate=!0,M.renderBufferDirect(j,H,J,W,w,ee),W.side=At):M.renderBufferDirect(j,H,J,W,w,ee),w.onAfterRender(M,H,j,J,W,ee)}function sa(w,H,j){H.isScene!==!0&&(H=F);let J=B.get(w),W=v.state.lights,ee=v.state.shadowsArray,de=W.state.version,me=Te.getParameters(w,W.state,ee,H,j),xe=Te.getProgramCacheKey(me),Re=J.programs;J.environment=w.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(w.isMeshStandardMaterial?ce:te).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",na),Re=new Map,J.programs=Re);let Ie=Re.get(xe);if(Ie!==void 0){if(J.currentProgram===Ie&&J.lightsStateVersion===de)return Yh(w,me),Ie}else me.uniforms=Te.getUniforms(w),w.onBeforeCompile(me,M),Ie=Te.acquireProgram(me,xe),Re.set(xe,Ie),J.uniforms=me.uniforms;let Pe=J.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Pe.clippingPlanes=ue.uniform),Yh(w,me),J.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(w),J.lightsStateVersion=de,J.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMap.value=W.state.directionalShadowMap,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotShadowMap.value=W.state.spotShadowMap,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMap.value=W.state.pointShadowMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Ie,J.uniformsList=null,Ie}function qh(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Yh(w,H){let j=B.get(w);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}Rn.setAnimationLoop(function(w){xl&&xl(w)}),typeof self!="undefined"&&Rn.setContext(self),this.setAnimationLoop=function(w){xl=w,dt.setAnimationLoop(w),w===null?Rn.stop():Rn.start()},dt.addEventListener("sessionstart",Vh),dt.addEventListener("sessionend",Hh),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,H,N),v=Qe.get(w,x.length),v.init(H),x.push(v),ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),oe.setFromProjectionMatrix(ze,en,H.reversedDepth),Ee=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Ee),f=$e.get(w,_.length),f.init(),_.push(f),dt.enabled===!0&&dt.isPresenting===!0){let ee=M.xr.getDepthSensingMesh();ee!==null&&yl(ee,H,-1/0,M.sortObjects)}yl(w,H,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(pe,_e),P=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,P&&We.addToRenderList(f,w),this.info.render.frame++,ae===!0&&ue.beginShadows();let j=v.state.shadowsArray;Ae.render(j,w,H),ae===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=f.opaque,W=f.transmissive;if(v.setupLights(),H.isArrayCamera){let ee=H.cameras;if(W.length>0)for(let de=0,me=ee.length;de<me;de++)Xh(J,W,w,ee[de]);P&&We.render(w);for(let de=0,me=ee.length;de<me;de++){let xe=ee[de];Wh(f,w,xe,xe.viewport)}}else W.length>0&&Xh(J,W,w,H),P&&We.render(w),Wh(f,w,H);N!==null&&I===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(M,w,H),ui.resetDefaultState(),D=-1,G=null,x.pop(),x.length>0?(v=x[x.length-1],ae===!0&&ue.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,_.pop(),f=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,H,j){let J=B.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),B.get(w.texture).__webglTexture=H,B.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let j=B.get(w);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let Tp=L.createFramebuffer();this.setRenderTarget=function(w,H=0,j=0){N=w,A=H,I=j;let J=!0,W=null,ee=!1,de=!1;if(w){let me=B.get(w);if(me.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(me.__webglFramebuffer===void 0)z.setupRenderTarget(w);else if(me.__hasExternalTextures)z.rebindTextures(w,B.get(w.texture).__webglTexture,B.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(me.__boundDepthTexture!==Ie){if(Ie!==null&&B.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let Re=B.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(W=Array.isArray(Re[H])?Re[H][j]:Re[H],ee=!0):W=w.samples>0&&z.useMultisampledRTT(w)===!1?B.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[j]:Re,V.copy(w.viewport),O.copy(w.scissor),Z=w.scissorTest}else V.copy(he).multiplyScalar(K).floor(),O.copy(Se).multiplyScalar(K).floor(),Z=se;if(j!==0&&(W=Tp),R.bindFramebuffer(L.FRAMEBUFFER,W)&&J&&R.drawBuffers(w,W),R.viewport(V),R.scissor(O),R.setScissorTest(Z),ee){let me=B.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,me.__webglTexture,j)}else if(de){let me=H;for(let xe=0;xe<w.textures.length;xe++){let Re=B.get(w.textures[xe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xe,Re.__webglTexture,j,me)}}else if(w!==null&&j!==0){let me=B.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,j)}D=-1},this.readRenderTargetPixels=function(w,H,j,J,W,ee,de,me=0){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){R.bindFramebuffer(L.FRAMEBUFFER,xe);try{let Re=w.textures[me],Ie=Re.format,Pe=Re.type;if(!U.textureFormatReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=w.width-J&&j>=0&&j<=w.height-W&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+me),L.readPixels(H,j,J,W,qe.convert(Ie),qe.convert(Pe),ee))}finally{let Re=N!==null?B.get(N).__webglFramebuffer:null;R.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,H,j,J,W,ee,de,me=0){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){if(H>=0&&H<=w.width-J&&j>=0&&j<=w.height-W){R.bindFramebuffer(L.FRAMEBUFFER,xe);let Re=w.textures[me],Ie=Re.format,Pe=Re.type;if(!U.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.bufferData(L.PIXEL_PACK_BUFFER,ee.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+me),L.readPixels(H,j,J,W,qe.convert(Ie),qe.convert(Pe),0);let ct=N!==null?B.get(N).__webglFramebuffer:null;R.bindFramebuffer(L.FRAMEBUFFER,ct);let mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wd(L,mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ee),L.deleteBuffer(Ge),L.deleteSync(mt),ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,j=0){let J=Math.pow(2,-j),W=Math.floor(w.image.width*J),ee=Math.floor(w.image.height*J),de=H!==null?H.x:0,me=H!==null?H.y:0;z.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,de,me,W,ee),R.unbindTexture()};let wp=L.createFramebuffer(),Ep=L.createFramebuffer();this.copyTextureToTexture=function(w,H,j=null,J=null,W=0,ee=null){let de,me,xe,Re,Ie,Pe,Ge,ct,mt;ee===null&&(W!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=W,W=0):ee=0);let gt=w.isCompressedTexture?w.mipmaps[ee]:w.image;if(j!==null)de=j.max.x-j.min.x,me=j.max.y-j.min.y,xe=j.isBox3?j.max.z-j.min.z:1,Re=j.min.x,Ie=j.min.y,Pe=j.isBox3?j.min.z:0;else{let wi=Math.pow(2,-W);de=Math.floor(gt.width*wi),me=Math.floor(gt.height*wi),xe=w.isDataArrayTexture?gt.depth:w.isData3DTexture?Math.floor(gt.depth*wi):1,Re=0,Ie=0,Pe=0}J!==null?(Ge=J.x,ct=J.y,mt=J.z):(Ge=0,ct=0,mt=0);let ht=qe.convert(H.format),Ye=qe.convert(H.type),pt;H.isData3DTexture?(z.setTexture3D(H,0),pt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),pt=L.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),pt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let Et=L.getParameter(L.UNPACK_ROW_LENGTH),Ve=L.getParameter(L.UNPACK_IMAGE_HEIGHT),De=L.getParameter(L.UNPACK_SKIP_PIXELS),di=L.getParameter(L.UNPACK_SKIP_ROWS),Ml=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);let aa=w.isDataArrayTexture||w.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let wi=B.get(w),ir=B.get(H),Wi=B.get(wi.__renderTarget),bl=B.get(ir.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,Wi.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,bl.__webglFramebuffer);for(let nr=0;nr<xe;nr++)aa&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(w).__webglTexture,W,Pe+nr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(H).__webglTexture,ee,mt+nr)),L.blitFramebuffer(Re,Ie,de,me,Ge,ct,de,me,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||B.has(w)){let wi=B.get(w),ir=B.get(H);R.bindFramebuffer(L.READ_FRAMEBUFFER,wp),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ep);for(let Wi=0;Wi<xe;Wi++)aa?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wi.__webglTexture,W,Pe+Wi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wi.__webglTexture,W),cn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ir.__webglTexture,ee,mt+Wi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ir.__webglTexture,ee),W!==0?L.blitFramebuffer(Re,Ie,de,me,Ge,ct,de,me,L.COLOR_BUFFER_BIT,L.NEAREST):cn?L.copyTexSubImage3D(pt,ee,Ge,ct,mt+Wi,Re,Ie,de,me):L.copyTexSubImage2D(pt,ee,Ge,ct,Re,Ie,de,me);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(pt,ee,Ge,ct,mt,de,me,xe,ht,Ye,gt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(pt,ee,Ge,ct,mt,de,me,xe,ht,gt.data):L.texSubImage3D(pt,ee,Ge,ct,mt,de,me,xe,ht,Ye,gt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ee,Ge,ct,de,me,ht,Ye,gt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ee,Ge,ct,gt.width,gt.height,ht,gt.data):L.texSubImage2D(L.TEXTURE_2D,ee,Ge,ct,de,me,ht,Ye,gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ml),ee===0&&H.generateMipmaps&&L.generateMipmap(pt),R.unbindTexture()},this.initRenderTarget=function(w){B.get(w).__webglFramebuffer===void 0&&z.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?z.setTextureCube(w,0):w.isData3DTexture?z.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?z.setTexture2DArray(w,0):z.setTexture2D(w,0),R.unbindTexture()},this.resetState=function(){A=0,I=0,N=null,R.reset(),ui.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var nt=(...r)=>new C(...r),lp=Math.PI*2,cp=nt(0,1,0),{sin:bt,cos:ri,abs:Th,PI:ap}=Math,Qm=new Gt({vertexColors:!0,shininess:17,specular:1381658,side:At}),wh=new Gt({vertexColors:!0,shininess:40,specular:3420475,side:At});function wn(r,e=Qm){let t=[],i=[],n=[],s=[],a=(u,d,p=nt(),m=[0,0,0],g=[1,1,1])=>{let f=new Ne(d);u.scale(...g),u.applyMatrix4(new Ue().makeRotationFromEuler(new Jt(...m))),u.translate(p.x,p.y,p.z);let v=t.length/3,{position:_,normal:x}=u.attributes;t.push(..._.array),i.push(...x.array);for(let M=0;M<_.count;M++)n.push(f.r,f.g,f.b);for(let M of u.index.array)s.push(M+v);u.dispose()},o=(u,d,p,m,g,f,v,_=[0,0,0],x=16)=>a(new Cr(1,x,Math.max(7,x*.67|0)),u,nt(d,p,m),_,[g,f,v]),c=(u,d,p=28,m=0)=>{let g=[],f=[];d.forEach(([_,x,M=x,T=0,A=0],I)=>{for(let N=0;N<p;N++){let D=lp*N/p,G=1+m*ri(D*16)*(1-I/d.length);if(g.push(A+x*bt(D)*G,_+m*.035*ri(D*16),T+M*ri(D)*G),I){let V=(I-1)*p+N,O=(I-1)*p+(N+1)%p;f.push(V,O,V+p,O,O+p,V+p)}}});let v=new lt;v.setAttribute("position",new we(g,3)),v.setIndex(f),v.computeVertexNormals(),a(v,u)},l=(u,d,p=.01,m=6,g=!1)=>a(new Sn(new bn(d.map(f=>nt(...f)),g),Math.max(8,d.length*3),p,m,g),u);function h(){let u=new lt;for(let[p,m]of[["position",t],["normal",i],["color",n]])u.setAttribute(p,new we(m,3));u.setIndex(s);let d=new rt(u,e);return d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}return{oval:o,profile:c,tube:l,finish:h}}var Vt=16776439,rn=16757116,hp=16730431,Jn=1319498,Ws=381381;function eg(r,e){let{oval:t,tube:i,finish:n}=wn(r,wh),s=e?5514265:2236727,a=e?7878692:3617875;t(rn,0,-.018,-.045,.322,.323,.306,[],32),t(s,0,.066,.036,.359,.346,.338,[],32);for(let o of[-1,1]){t(rn,.306*o,-.046,-.026,.06,.081,.052),t(15170145,.322*o,-.044,-.067,.028,.043,.017),e&&t(Ws,.327*o,-.104,-.056,.019,.019,.018);let c=[0,-o*.32,0];t(Vt,.124*o,-.033,-.322,.081,.096,.023,c),t(4333623,.119*o,-.034,-.337,.056,.077,.024,c),t(1513001,.118*o,-.023,-.354,.043,.063,.017,c),t(Vt,.119*o-.016,-.001,-.371,.018,.022,.011),t(16748670,.196*o,-.131,-.268,.054,.021,.01,[0,-o*.63,0]),i(s,[[o*.05,.077,-.331],[o*.129,.113,-.31],[o*.195,.103,-.274]],.013),i(s,[[o*.049,-.008,-.339],[o*.119,.058,-.336],[o*.211,.018,-.293]],.01),t(s,o*.279,.115,-.121,.07,.17,.109,[.12,0,o*.25])}if(t(rn,0,-.108,-.342,.035,.028,.026),i(9450027,[[-.072,-.175,-.294],[0,-.198,-.291],[.072,-.175,-.294]],.009),e){t(a,-.108,.232,-.206,.244,.113,.145,[0,0,.42],24),t(s,.181,.223,-.174,.177,.103,.132,[0,0,-.57],22);for(let o=-4;o<=4;o++){let c=o*.316;i(o%2?6630428:7616801,[[bt(c)*.285,-.109,.04+ri(c)*.28],[bt(c)*.35,.068,.038+ri(c)*.331],[bt(c)*.275,.241,.05+ri(c)*.28],[bt(c)*.085,.346,.21]],.011)}t(Ws,0,.354,.226,.14,.105,.125)}else{for(let o=-3;o<=3;o++)t(o%2?a:s,o*.079,.309-Th(o)*.022,-.05,.108,.2-Th(o)*.012,.2,[.12,0,-.46],14);t(Vt,0,.173,0,.373,.079,.375),t(3369983,0,.177,0,.376,.036,.378)}return n()}function tg(r){let{profile:e,tube:t,finish:i}=wn(r,wh);e(6301976,[[-.59,.001,.001,.49,.158],[-.55,.068,.065,.395,.086],[-.452,.125,.106,.34,.014],[-.3,.17,.155,.302,-.034],[-.17,.195,.18,.269,-.035],[-.04,.18,.193,.218,-.024],[.082,.146,.17,.159],[.133,.106,.099,.122],[.14,0,0,.118]]);for(let s=-3;s<=3;s++){let a=s*.36;t(s%2?7746340:5317398,[[.064*bt(a),.11,.14+.068*ri(a)],[.18*bt(a)-.032,-.06,.22+.19*ri(a)],[.165*bt(a)-.039,-.28,.299+.153*ri(a)],[.116*bt(a)+.018,-.457,.34+.101*ri(a)],[.145,-.574,.49]],.014)}let n=i();return n.position.set(0,.393,.238),n}function ig(r,e){let{oval:t,tube:i,profile:n,finish:s}=wn(r);if(n(e?hp:2377412,[[.008,.148,.129],[.047,.217,.179],[.163,.187,.152],[.312,.23,.16],[.398,.247,.157],[.456,.17,.113],[.458,0]]),n(e?14035242:Jn,[[-.006,.186,.15],[.022,.211,.169],[.07,.217,.181]]),t(rn,0,.501,0,.095,.131,.104),e){t(15018802,0,.353,.128,.222,.161,.106,[-.27,0,0]),t(16736337,0,.437,.07,.263,.09,.201),i(16744818,[[-.19,.429,.156],[0,.454,.266],[.19,.429,.156]],.017);for(let o of[-1,1])i(Vt,[[.045*o,.425,-.119],[.067*o,.266,-.161],[.086*o,.22,-.162]],.008)}else for(let o of[-1,1])i(Vt,[[.044*o,.3,-.161],[.182*o,.399,-.109],[.222*o,.405,-.017]],.025);return s()}function ng(r,e){let{tube:t,oval:i,finish:n}=wn(r,wh),s=e?Ws:16756263;t(Jn,[[0,-.17,0],[0,.05,0],[0,.218,0]],.035),t(Vt,[[0,-.146,0],[0,0,0],[0,.143,0]],.038);for(let o=0;o<7;o++)t(13554144,[[-.03,-.129+o*.04,-.024],[0,-.119+o*.04,-.038],[.03,-.109+o*.04,-.024]],.003);i(s,0,-.157,0,.047,.02,.047);for(let o of[-1,1])t(Jn,[[0,.166,0],[.059*o,.302,0],[.185*o,.455,0]],.023);let a=(o,c=0)=>[.218*Math.sin(o),.604+.279*Math.cos(o),c];t(Jn,Array.from({length:32},(o,c)=>a(lp*c/32)),.024,8,!0),t(s,Array.from({length:25},(o,c)=>a(-2.1+4.2*c/24)),.026,8);for(let o=-6;o<=6;o++){let c=o/7,l=Math.sqrt(1-c*c),h=c*.218,u=.604+.279*c;t(14678271,[[h,.604-.279*l,0],[h,.604+.279*l,0]],.0029,3),t(14678271,[[-.218*l,u,0],[.218*l,u,0]],.0029,3)}return n()}function Yo(r,e,t){let{oval:i,profile:n,finish:s}=wn(r);return e==="sleeve"?(i(t?hp:2377412,0,.39,0,.108,.602,.105),n(t?15217460:Vt,[[.74,.092],[.82,.099],[.95,.089],[1,.078]]),t&&n(16738643,[[.74,.094],[.791,.099]])):e==="arm"?(i(rn,0,.43,0,.074,.69,.074),n(t?Ws:Vt,[[.636,.064],[.685,.077],[.878,.074],[.89,.06]])):e==="leg"?(i(rn,0,.416,0,.109,.78,.114),t||n(Jn,[[-.21,.112],[0,.132],[.75,.135],[.78,.111]])):(i(rn,0,.414,0,.083,.702,.086),n(Vt,[[.401,.081],[.433,.094],[.575,.086],[1,.074]]),n(t?Ws:Jn,[[.484,.094],[.55,.091]])),s()}function rg(r,e){let{oval:t,tube:i,finish:n}=wn(r),s=e?899006:2316508;t(2306138,0,-.085,-.066,.119,.043,.214),t(Vt,0,-.061,-.064,.124,.069,.22),t(s,0,-.014,-.059,.12,.102,.202),t(Vt,0,-.018,-.187,.109,.066,.09);for(let a=0;a<3;a++)i(Vt,[[-.073,.041,-.07-a*.037],[0,.081-a*.012,-.07-a*.037],[.073,.041,-.07-a*.037]],.01);return t(Vt,0,.006,.118,.062,.026,.023),n()}function Zo(r,e,t){let i=t.clone().sub(e);r.scale.y=i.length(),r.position.copy(e),r.quaternion.setFromUnitVectors(cp,i.normalize())}function op(r,e,t,i){let n=e.clone().sub(r),s=Math.sqrt(Math.max(3e-4,i*i-n.lengthSq()*.25));return n.normalize(),t.addScaledVector(n,-t.dot(n)).normalize(),r.clone().lerp(e,.5).addScaledVector(t,s)}var Xs=class{constructor(e,t){this.root=new $i,e.add(this.root),this.girl=t,this.torso=ig(this.root,t),this.head=eg(this.root,t),t&&(this.hair=tg(this.head));let i=wn(this.root);t?(i.profile(Vt,[[-.198,.321,.258],[-.182,.319,.252],[-.036,.249,.192],[.044,.181,.141]],96,.059),i.profile(16748947,[[-.18,.32,.255],[-.171,.317,.254]],96,.056)):i.oval(Jn,0,-.049,0,.24,.143,.172),this.pelvis=i.finish(),this.limbs=[-1,1].map(n=>{let s=wn(this.root);return s.oval(rn,0,0,0,.077,.093,.082),s.oval(rn,-n*.052,.02,-.046,.043,.059,.04),{s:n,hand:s.finish(),arm:Yo(this.root,"arm",t),sleeve:Yo(this.root,"sleeve",t),thigh:Yo(this.root,"leg",t),calf:Yo(this.root,"calf",t),shoe:rg(this.root,t)}}),this.racket=ng(this.root,t)}pose(e,t,i){let n=e.side,s=this.girl?i:1;this.root.scale.x=s,this.root.rotation.y=this.girl?0:ap,this.root.position.set(e.x,0,e.z);let a=t.clock,o=Ce(Math.hypot(e.dx,e.dz)*.29,0,1),l=t.phase==="point"&&t.winner===n?Math.max(0,bt((t.t-.18)*7.3))*Ce((1-t.t)*3,0,1):0,h=e.hitAge<.56,u=e.hitAge,d=h?Math.min(1,u*5.8)*Ce((.57-u)*3.6,0,1):0,p=h?Ce(1-u*4.5,0,1):0,m=(h&&e.swingSide||e.sideHit)*n*s,g=h?0:e.drive||0,f=h?0:e.wind*(1-g*.64),v=e.serve&&(h||t.phase==="toss"),_=e.dx*n*s,x=.825+.018*bt(a*5)+.058*o*Th(bt(e.step))-.102*f+.23*l+.1*p*(v?1:0),M=m*(-f*.93+d*1.18-(m<0?.77:.11)*p)-_*.044,T=-.046*_+.085*d*m;this.pelvis.position.y=x,this.pelvis.rotation.set(.05,M*.53,T*.65),this.torso.position.set(0,x,0),this.torso.rotation.set(-.16-.19*o,M,T,"YXZ");let A=nt(0,.44,0).applyQuaternion(this.torso.quaternion).add(this.torso.position);this.head.position.copy(A).add(nt(.017*_,.302,-.02)),this.head.rotation.set(.045*bt(a*3)+.045*f,M*.32-(t.ball?Ce((t.ball.x-e.x)*.087,-.52,.52)*n*s:0),T*.55),this.hair&&this.hair.rotation.set(-.12-.29*o+.14*bt(a*5)-.69*d,-.57+.15*bt(a*4)+M*.76,_*.11+.18*ri(a*4));for(let{s:N,hand:D,arm:G,sleeve:V,thigh:O,calf:Z,shoe:k}of this.limbs){let q=e.step+(N<0?ap:0),Y=Math.max(0,ri(q))*o,re=nt(N*.121,x,0),K=nt(N*(.345+.124*f+.121*p)+.225*bt(q)*o*Math.sign(_),.13+.213*Y+.235*l+.104*d*(N===m?1:0),N*(.045+.127*(f+p)*m)+.18*bt(q)*o),pe=op(re,K,nt(.39*N,0,-1),.395);Zo(O,re,pe),Zo(Z,pe,K),k.position.copy(K),k.rotation.set(-Y*.76,-N*.34+M*.28,-.12*_*o);let _e=nt(.209*N,.371,0).applyQuaternion(this.torso.quaternion).add(this.torso.position),he=nt(N*(.234+.098*o),x+.164+.055*bt(q)*o,-.47+.17*o*bt(q));if(N===1){var I;he.lerp(v?nt(.33,x+.794,.115):nt(.51*m,x+.236,.197),f),he.lerp(nt(-m*.28,x+.619,-.48),d);let se=v?nt(.37,1.756,-.245):nt(.58*m,Ce(g?((I=t.intercept)===null||I===void 0?void 0:I.y)||1:e.hitHeight,.68,1.47),-.354);he.lerp(se,p||g),he.y+=l*.44,this.racket.position.copy(he);let oe=nt(.51,.75,-.31).lerp(v?nt(.34,.46,.78):nt(.68*m,.52,.59),f);oe.lerp(nt(-m*.613,.67,.084),d),oe.lerp(v?nt(.39,.8,-.25):nt(m*.87,.048,-.14),p||g),this.racket.quaternion.setFromUnitVectors(cp,oe.normalize()),this.racket.rotateY(.19*(f-d))}else he.lerp(v?nt(.038,1.57,-.458):nt(-.45*m,x+.317,-.339),f),he.lerp(nt(-.279,x+.22,.19),d),he.lerp(m<0&&!v?nt(-.483,Ce(e.hitHeight,.69,1.47),-.34):nt(-.677,x+.14,.134),p),he.y+=l*.751;D.position.copy(he);let Se=op(_e,he,nt(.46*N,-1,.68),.307);Zo(V,_e,Se),Zo(G,Se,he)}}};function up(r){let e={base:1718353,trim:11169091,shine:16768153,seat:8737846,leaves:2323791,bloom:16341863,pot:5588025},t={},i={},n=[[1454920,8606776,16773064,11037246,1071424,16072285,8934715],[1118765,3417446,6356991,4661396,4598105,16669389,1644595],[7813164,13536321,16760910,9910054,10316565,16758290,9189415]],s=new xi,a=new Ar(1,0),o=Jr(244);for(let h of Object.keys(e))t[h]=h==="shine"?new Ni:new Gt({shininess:21}),i[h]=[];let c=(h,u,d,p,m,g,f,v=0)=>{let _=new wt;_.position.set(u,d,p),_.scale.set(m,g,f),_.rotation.z=v,_.updateMatrix(),i[h].push(_.matrix)};for(let h of[-1,1]){let u=h*8.75;c("base",u,.105,0,.26,.21,32),c("trim",u,1.03,0,.15,.089,32),c("shine",u-h*.08,1.03,0,.018,.027,32),c("shine",u-h*.133,.16,0,.015,.044,32);for(let d=0;d<16;d++){let p=2*d-15;c("base",u,.56,p,.12,1.13,.12),c("trim",u,1.125,p,.16,.09,.16),c("base",u,.49,p,.039,.04,2.1)}for(let d of[-11,-4,4,11]){let p=h*7.98;for(let m=0;m<4;m++)c("seat",p+h*(m*.129-.2),.48,d,.12,.082,2.7);for(let m=0;m<3;m++)c("seat",p+h*.283,.67+m*.126,d,.08,.11,2.7);for(let m of[-.93,.93])c("base",p+h*.24,.46,d+m,.089,.91,.092),c("base",p-h*.17,.217,d+m,.089,.434,.092),c("base",p,.396,d+m,.63,.068,.092)}for(let d of[-14,-7.6,0,7.6,14]){let p=h*8;c("pot",p,.263,d,.89,.526,1.93),c("trim",p,.522,d,.966,.12,1.995);for(let m=0;m<76;m++){let g=.17+o()*.23;c(m%4===0?"bloom":"leaves",p+.75*(o()-.5),.54+o()*.27+(m%4===0?.18:0),d+(o()-.5)*1.78,.069+o()*.113,m%4===0?.11:g,.175,o()*1.6-.8)}c("base",u,1.25,d,.302,.43,.302),c("shine",u,1.51,d,.255,.34,.255),c("trim",u,1.735,d,.428,.11,.428)}}for(let h of Object.keys(i)){let u=new _s(h==="leaves"||h==="bloom"?a:s,t[h],i[h].length);i[h].forEach((d,p)=>u.setMatrixAt(p,d)),u.receiveShadow=!0,u.castShadow=h!=="bloom"&&h!=="leaves",r.add(u)}let l=new Gt({color:7574458,transparent:!0,opacity:.27,side:At,depthWrite:!1});for(let h of[-1,1]){let u=new rt(new ni(32,.846),l);u.position.set(h*8.75,.619,0),u.rotation.y=Math.PI/2,r.add(u)}return{set(h){Object.keys(t).forEach((u,d)=>t[u].color.setHex(n[h][d]))},pulse(h,u){t.shine.color.setHex(n[h][2]).lerp(new Ne(16449394),u)}}}var Qo=(...r)=>new C(...r),kr=Math.PI,si=2*kr,Kn=r=>{if(globalThis.rallyFiles&&globalThis.rallyFiles[r])return globalThis.rallyFiles[r];var e;return((e=globalThis.rallyFiles)===null||e===void 0?void 0:e[r])||"assets/"+r},{sin:js,cos:sg,pow:ag}=Math,Ht=[{name:"\u96EA\u5CF0\u6668\u5149",en:"ALPINE GLOW",tag:"\u745E\u58EB\u963F\u5C14\u5351\u65AF",time:"06:20",zone:"\u6668\u66E6",ground:"#2186b4",paint:"#1752a5",line:"#f7ffff",sky:16775149,fill:11783149,sun:16768429,rim:16760199,metal:1452872,light:6810879,spark:"#bafaff"},{name:"\u9713\u8679\u9CB8\u6E7E",en:"NEON BAY",tag:"\u672A\u6765\u4E1C\u4EAC",time:"21:45",zone:"\u591C\u5E55",ground:"#203c64",paint:"#313674",line:"#e8fcff",sky:14409471,fill:9532652,sun:9235199,rim:16733881,metal:1581118,light:6942207,spark:"#46f5ff"},{name:"\u91D1\u9619\u79CB\u5EAD",en:"GOLDEN COURT",tag:"\u4E1C\u65B9\u7687\u57CE",time:"17:10",zone:"\u66AE\u8272",ground:"#397364",paint:"#377d65",line:"#fff9e8",sky:16772565,fill:14074285,sun:16768156,rim:16758869,metal:5646121,light:16763745,spark:"#ffce5e"}];function Eh(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");t(n,r,e);let s=new xs(i);return s.colorSpace=Ot,s.anisotropy=4,s}function dp(r){let e=Ht[r],t=Jr(1024);return Eh(1536,2048,(i,n,s)=>{i.translate(n/2,s/2),i.scale(64,64),i.fillStyle=e.ground,i.fillRect(-12,-16,24,32),i.fillStyle=e.paint,i.fillRect(-5.485,-11.885,5.485*2,11.885*2),i.strokeStyle=e.line,i.lineWidth=.064,i.strokeRect(-5.485,-11.885,5.485*2,2*11.885),i.strokeRect(-4.115,-11.885,4.115*2,2*11.885),i.strokeRect(-4.115,-6.4,4.115*2,2*6.4),i.beginPath(),i.moveTo(0,-6.4),i.lineTo(0,6.4);for(let l of[-1,1])i.moveTo(0,11.885*l),i.lineTo(0,(11.885-.15)*l);i.stroke(),i.fillStyle="#ffffff8a",i.textAlign="center",i.font="italic 900 0.44px Arial",i.save(),i.scale(.01,.01),i.font="italic 900 53px Arial",i.fillText("R A L L Y    T R I P",0,-1328),i.restore();for(let l of[-1,1])i.save(),i.translate(l*7.25,-3),i.rotate(-kr/2),i.scale(.01,.01),i.font="italic 900 66px Arial",i.fillStyle="#ffffff73",i.fillText(e.en,0,0),i.restore();let o=i.createLinearGradient(-7,7,6,-8);if(o.addColorStop(0,"rgba(3,8,47,.22)"),o.addColorStop(.54,"rgba(255,255,255,.03)"),o.addColorStop(1,["#ffe5be35","#00d9ff2d","#ffeea44a"][r]),i.fillStyle=o,i.fillRect(-12,-16,24,32),r!==1)for(let l=0;l<18;l++){let h=l%2?1:-1,u=h*(6.9+t()*3.9),d=t()*33-16;for(let p=0;p<68;p++){let m=u+(t()-.5)*3.8,g=d+(t()-.5)*3.6,f=i.createRadialGradient(m,g,0,m,g,.12+t()*.54);f.addColorStop(0,"rgba(8,24,46,.15)"),f.addColorStop(1,"rgba(15,28,50,0)"),i.fillStyle=f,i.fillRect(m-.72,g-.72,1.44,1.44)}}else for(let l=0;l<55;l++){let h=(t()*6+5.55)*(l%2?1:-1),u=t()*30-15,d=i.createLinearGradient(h,u-3,h,u+3);d.addColorStop(0,"#00000000"),d.addColorStop(.5,l%3?"#009fff45":"#ec3ffa58"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(h,u-3,.04+t()*.29,6)}for(let l of[-1,1]){i.save(),i.scale(l,1),i.fillStyle=["#a67550","#132550","#d6ae84"][r],i.fillRect(8.74,-16,4,32);for(let h=0;h<32;h+=r===0?.29:1.22){let u=h-16;i.fillStyle="rgba(255,248,225,"+t()*.13+")",i.fillRect(8.74,u,4,r===0?.286:1.2),i.fillStyle="rgba(5,10,25,.38)",i.fillRect(8.74,u,4,.02)}i.fillStyle="#081d4c36",i.fillRect(8.73,-16,.21,32),i.restore()}let c=i.getImageData(0,0,n,s);for(let l=0;l<c.data.length;l+=4){let h=(t()-.5)*16;c.data[l]+=h,c.data[l+1]+=h,c.data[l+2]+=h}i.putImageData(c,0,0)})}function og(){let r=Eh(128,128,e=>{e.fillStyle="#091326ef";for(let t=0;t<128;t+=16)e.fillRect(t,0,2,128),e.fillRect(0,t,128,2)});return r.wrapS=r.wrapT=_r,r.repeat.set(27,2.06),r}function lg(r){let e=new ni(12.8,1,48,1),t=e.attributes.position;for(let c=0;c<t.count;c++){let l=t.getY(c)>0;t.setY(c,l?.914+.156*(t.getX(c)/6.4)**2:.015)}let i=new rt(e,new Ni({map:og(),side:At,transparent:!0,depthWrite:!1}));r.add(i);let n=new rt(new Sn(new bn([Qo(-6.4,1.07,0),Qo(0,.914,0),Qo(6.4,1.07,0)]),48,.029,6),new Gt({color:16777215}));n.castShadow=!0,r.add(n);let s=new rt(new xi(.042,.929,.033),n.material);s.position.y=.46,r.add(s);let a=new Gt({color:1582907}),o=new Gt({color:5306330});for(let c of[-1,1])for(let[l,h,u,d]of[[.063,1.136,.568,a],[.073,.045,1.132,o],[.095,.085,.045,a],[.064,.04,.926,o]]){let p=new rt(new Bn(l,l,h,14),d);p.position.set(c*6.4,u,0),p.castShadow=!0,r.add(p)}return{posts:a,cap:o}}var zr=(r,e,t,i,n,s,a=2)=>{r.beginPath(),r.ellipse(e,t,i,n,0,0,si),r.lineWidth=a,r.strokeStyle=s,r.stroke()},el=class{constructor(e,t,i,n=!1){this.canvas=e,this.fx=t,this.ctx=t.getContext("2d"),this.sky=i,this.cam=new Dt(36,16/9,.1,90),this.trail=[],this.flares=[],this.pulses=[],this.kick=0,this.zoom=0;let s=Jr(412);if(this.motes=Array.from({length:54},()=>({x:s(),y:s(),speed:.025+s()*.074,r:s()*3+1,a:s()*si})),n){this.lite=!0,this.actors=[0,1].map(a=>{let o=new Image;return o.onerror=()=>{o.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u5458\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF08athlete"+a+".webp\uFF09\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u5458\u4EE3\u66FF\u3002")},o.src=Kn("athlete"+a+".webp"),o}),this.plate=new Image,this.plate.onload=()=>this.paintPlate(),this.plate.onerror=()=>{this.plate.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u573A\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u573A\u4EE3\u66FF\u3002"),this.paintPlate()},this.canvas2d=e.getContext("2d"),this.resize();return}{let a=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),o=a==null?void 0:a.getExtension("WEBGL_debug_renderer_info");this.software=!!o&&/SwiftShader|llvmpipe|software/i.test(a.getParameter(o.UNMASKED_RENDERER_WEBGL)),this.renderer=new jo({canvas:e,context:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});let c=this.renderer;c.setClearColor(0,0),c.shadowMap.enabled=!0,c.shadowMap.type=bo,this.scene=new gs,this.hemi=new Us(16774900,9676510,2.05),this.sun=new Gn(16771788,2.18),this.sun.position.set(8,11,-7),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:65}),this.sun.position.multiplyScalar(2);let l=this.software?512:1536;this.sun.shadow.mapSize.set(l,l),this.sun.shadow.bias=-32e-5,this.sun.shadow.normalBias=.021,this.back=new Gn(16760979,1.75),this.back.position.set(-3,2,-5);let h=new Gn(16775670,.96);h.position.set(-3,6,4),this.scene.add(this.hemi,this.sun,this.back,h),this.p=new Xs(this.scene,!0),this.cpu=new Xs(this.scene,!1),this.net=lg(this.scene),this.maps=[],this.surround=up(this.scene);let u=new ni(120,32,100,1),d=u.attributes.uv;for(let m=0;m<d.count;m++){let g=u.attributes.position.getX(m),f=Math.abs(g);d.setX(m,.5+Math.sign(g)*(f<=9.6?f:9.6+(f-9.6)*.045)/24)}this.floor=new rt(u,new Gt({specular:197381,shininess:8})),this.floor.rotation.x=-kr/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);let p=Eh(128,128,m=>{let g=m.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#020a21a8"),g.addColorStop(1,"#09102b00"),m.fillStyle=g,m.fillRect(0,0,128,128)});this.feet=[0,1].map(()=>{let m=new rt(new ni(1.8,1.15),new Ni({map:p,transparent:!0,depthWrite:!1}));return m.rotation.x=-kr/2,this.scene.add(m),m}),this.setCourt(0),this.resize()}}setCourt(e){var t,i;let n=this.theme=Ht[e];if(this.index=e,this.sky.src=Kn("sky"+e+".png"),this.lite){this.plate.src=Kn("court"+e+".webp"),this.clear();return}(i=(t=this.maps)[e])!==null&&i!==void 0||(t[e]=dp(e)),this.floor.material.map=this.maps[e],this.floor.material.needsUpdate=!0,this.floor.material.map.wrapS=yr,this.net.posts.color.setHex(n.metal),this.net.cap.color.setHex(n.light),this.surround.set(e),this.floor.material.color.setHex(e===1?12105439:14411002),this.hemi.color.setHex(n.sky),this.hemi.groundColor.setHex(n.fill),this.sun.color.setHex(n.sun),this.back.color.setHex(n.rim),this.back.intensity=e===1?2.35:1.18,this.hemi.intensity=e===2?1.85:2.06,this.clear()}clear(){this.pulses=[],this.flares=[],this.trail=[],this.zoom=0,this.kick=0}cancelTransition(){this.wipe&&(this.wipe.old.hidden=!0),this.wipe=null}warm(){if(!this.warmed){this.warmed=[];for(let n=0;n<3;n++){var e,t,i;for(let s of["sky"+n+".png",...this.lite?["court"+n+".webp"]:[]]){let a=new Image;a.src=Kn(s),this.warmed.push(a),a.decode&&a.decode().catch(()=>{})}this.lite||(i=(e=this.maps)[t=n])!==null&&i!==void 0||(e[t]=dp(n))}}}transition(e,t,i){var n,s,a,o;if(this.cancelTransition(),i.still){this.setCourt(e);return}let c=document.getElementById("portal"),l=c.getContext("2d"),h=(n=(s=t.ball)===null||s===void 0?void 0:s.x)!==null&&n!==void 0?n:0,u=(a=(o=t.ball)===null||o===void 0?void 0:o.z)!==null&&a!==void 0?a:-9,[d,p]=this.project(h,.01,u);c.width=this.w,c.height=this.h,this.sky.naturalWidth&&l.drawImage(this.sky,0,0,this.w,this.sky.clientHeight),this.lite||this.renderer.render(this.scene,this.cam),l.drawImage(this.canvas,0,0,this.w,this.h),c.hidden=!1,this.wipe={old:c,c:l,originX:d,originY:p,age:0},this.setCourt(e)}paintTransition(e){if(!this.wipe||e<=0)return;let{old:t,c:i,originX:n,originY:s}=this.wipe;this.wipe.age+=e;let a=Ce(this.wipe.age/.53,0,1),o=Math.hypot(this.w,this.h)*Math.pow(a,1.48);if(a===1){this.cancelTransition();return}i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(n,s,o,0,si),i.fill(),i.restore(),i.save(),i.shadowBlur=24,i.shadowColor=this.theme.spark,i.globalAlpha=.83*(1-a),zr(i,n,s,o,o,this.theme.spark,12),zr(i,n,s,o*.99,o*.99,"white",3),i.restore()}resize(e=(t=>(t=this.quality)!==null&&t!==void 0?t:1)()){this.quality=e,this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let t=Math.min(window.devicePixelRatio||1,1.65,(this.software?1080:1860)/this.w)*e;this.lite||(this.renderer.setPixelRatio(t),this.renderer.setSize(this.w,this.h,!1));let i=Math.min(window.devicePixelRatio||1,2,2130/Math.max(this.w,this.h)),n=Math.round(this.w*i),s=Math.round(this.h*i);this.fx.width!==n&&(this.fx.width=n),this.fx.height!==s&&(this.fx.height=s),this.ctx.setTransform(i,0,0,i,0,0),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.lite&&(this.canvas.width=this.fx.width,this.canvas.height=this.fx.height,this.cam.aspect=Ce(this.w/this.h,1.69,2.4),this.cam.position.set(0,4.41,21.24),this.cam.rotation.x=-.207,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.paintPlate())}paintPlate(){if(!this.plate.complete||!this.plate.naturalWidth){this.canvas2d&&this.w&&this.paintFallbackCourt();return}let e=this.plate,t=e.naturalWidth*this.cam.aspect/2.4;this.canvas2d.clearRect(0,0,this.canvas.width,this.canvas.height),this.canvas2d.drawImage(e,(e.naturalWidth-t)/2,0,t,e.naturalHeight,0,0,this.canvas.width,this.canvas.height),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}paintFallbackCourt(){let e=this.canvas2d,t=this.canvas.width,i=this.canvas.height,n=this.project(0,0,-16)[1]/this.h*i,s=e.createLinearGradient(0,n,0,i);s.addColorStop(0,"#1d4e89"),s.addColorStop(1,"#0d2c5c"),e.fillStyle=s,e.fillRect(0,n,t,i-n);let a=t/this.w,o=i/this.h,c=(l,h,u,d)=>{let p=this.project(l,0,h),m=this.project(u,0,d);e.beginPath(),e.moveTo(p[0]*a,p[1]*o),e.lineTo(m[0]*a,m[1]*o),e.stroke()};e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=Math.max(2,i*.004),c(-5.5,-11,5.5,-11),c(-5.5,11,5.5,11),c(-5.5,-11,-5.5,11),c(5.5,-11,5.5,11),c(-4.1,-6.4,4.1,-6.4),c(-4.1,6.4,4.1,6.4),c(0,-6.4,0,6.4),c(-6.2,0,6.2,0),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}drawSilhouette(e,t,i,n,s,a,o){let c=s*1.9,l=n*1.1;e.save(),e.translate(t,i),e.fillStyle="rgba(4,22,55,.45)",e.beginPath(),e.ellipse(0,0,n*.62,s*.155,0,0,si),e.fill(),e.scale(o,1),e.fillStyle=a===1?"#ff5d73":"#39c2ff",e.strokeStyle=a===1?"#ff5d73":"#39c2ff",e.lineCap="round",e.beginPath(),e.arc(0,-c*.92,c*.11,0,si),e.fill(),e.lineWidth=c*.13,e.beginPath(),e.moveTo(0,-c*.8),e.lineTo(0,-c*.42),e.stroke(),e.lineWidth=c*.09,e.beginPath(),e.moveTo(0,-c*.42),e.lineTo(-l*.34,0),e.moveTo(0,-c*.42),e.lineTo(l*.34,0),e.moveTo(0,-c*.72),e.lineTo(-l*.42,-c*.48),e.moveTo(0,-c*.72),e.lineTo(l*.5,-c*.58),e.stroke(),e.lineWidth=Math.max(2,c*.025),e.strokeStyle="#eaffb0",e.beginPath(),e.ellipse(l*.72,-c*.66,l*.3,c*.17,-.6,0,si),e.stroke(),e.restore()}drawActors(e){let t=this.ctx;for(let i of[e.cpu,e.p]){let n=i.side,s=this.actors[n===1?0:1],a=n===1?e.opt.hand:1;if(s.failed||!s.complete||!s.naturalWidth){let[_,x]=this.project(i.x,0,i.z),[M]=this.project(i.x+1,0,i.z);this.drawSilhouette(t,_,x,M-_,(x-this.project(i.x,2,i.z)[1])/1.91,n,a);continue}let[o,c]=this.project(i.x,0,i.z),[l]=this.project(i.x+1,0,i.z),h=l-o,u=(c-this.project(i.x,2,i.z)[1])/1.91,d=e.phase==="point"&&e.winner===n&&e.t>.18&&e.t<.66,p=Math.floor(e.clock*7)%8;if(d)p=92+Math.floor((e.t-.18)/.06);else if(i.hitAge<.555||i.wind>.08){let _=i.hitAge<.555,x=(_&&i.swingSide||i.sideHit)*n*a;p=32+(i.overhead||i.serve&&(e.phase==="toss"||_)?40:x<0?20:0)+(_?7+Math.min(12,Math.floor(i.hitAge/.043)):i.drive>.79?7:Math.max(0,Math.round(7*i.wind)-1))}else Math.hypot(i.dx,i.dz)>.45&&(p=8+(i.dx*a>0?12:0)+Math.floor(i.step*6/kr)%12);let m=s.naturalWidth/10,g=s.naturalHeight/10,f=p%10*m,v=Math.floor(p/10)*g;t.save(),t.translate(o,c),t.fillStyle="#04163760",t.beginPath(),t.ellipse(0,0,h*.62,u*.155,0,0,si),t.fill(),t.save(),t.transform(a*.67,-.035,.55,-.32,0,0),t.globalAlpha=.18,t.drawImage(s,f,v,m,g,-h*1.68,-u*2.54,h*3.36,u*2.8),t.restore(),t.scale(a,1),t.drawImage(s,f,v,m,g,-h*1.68,-u*2.54,h*3.36,u*2.8),t.restore()}}project(e,t,i){{let n=Qo(e,t,i).project(this.cam);return[(1+n.x)*this.w*.5,(1-n.y)*this.h*.5]}}event(e,t,i){if(e==="setup"){this.clear();return}if(e==="hit"){this.trail=[],this.kick=t.side===1?t.q*.072:0,this.pulses.push({age:0,position:t.position,hit:!0});let n=t.side<0?"#94e8ff":t.q>.73?"#e4ff3f":"#fff";this.burst(t.position,n,t.side===1?Math.round(6+21*t.q):7)}else e==="bounce"?this.pulses.push({age:0,position:{x:t.x,y:.02,z:t.z},good:t.good}):e==="point"&&t.winner===1&&this.burst(i.ball,this.theme.spark,34)}burst(e,t,i){for(let n=0;n<i;n++){let s=Math.random()*si,a=.13+Math.random()*.38;this.flares.push({position:e,age:0,color:t,dx:a*sg(s),dy:a*js(s),life:.17+Math.random()*.36})}}render(e,t,i){let{w:n,h:s,cam:a,ctx:o}=this;if(o.clearRect(0,0,n,s),this.lite){o.save();try{this.drawActors(e)}catch(u){o.restore(),this.fx.width=this.fx.width;let d=this.fx.width/n;o.setTransform(d,0,0,d,0,0);for(let p of this.actors)p.failed=!0;this.drawActors(e),console.warn("Player image unavailable",u)}o.restore()}else{let u=n/s,d=i.still?0:this.kick;this.kick*=Math.exp(-t*14);let p=u<1.72?(1.72/u-1)*8:0,m=i.still?0:ag(1-Ce(e.clock/1.45,0,1),3);a.position.set(0,4.41+p*.36+m*.75,21.24+p+m*2.6-d),a.rotation.x=-.207-m*.046,a.fov=36+Math.max(0,1.25-u)*18,a.updateProjectionMatrix(),a.updateMatrixWorld();let g=this.project(0,0,-16)[1];if(this.sky.style.height=g+1+"px",this.p.pose(e.p,e,e.opt.hand),this.cpu.pose(e.cpu,e,1),this.feet[0].position.set(e.p.x,.008,e.p.z),this.feet[1].position.set(e.cpu.x,.008,e.cpu.z),this.surround.pulse(this.index,e.phase==="point"&&e.winner===1?Math.max(0,js(e.t*5)):0),this.renderer.render(this.scene,a),!this.blankChecked&&(this.blankFrames=(this.blankFrames||0)+1,this.blankFrames>=30)){this.blankChecked=!0;try{let f=this.renderer.getContext(),v=new Uint8Array(4),_=0;for(let x=1;x<=4;x++)f.readPixels(Math.floor(f.drawingBufferWidth*x/5),Math.floor(f.drawingBufferHeight*.25),1,1,f.RGBA,f.UNSIGNED_BYTE,v),v[3]>8&&_++;!_&&window.__rallyGraphicsBlank&&window.__rallyGraphicsBlank()}catch(f){}}}let c=s/780,l=this.project(0,0,-16)[1],h=e.phase==="point"&&e.winner===1;if(!i.still){let u=e.clock;for(let d of this.motes){let p=(d.x+.028*js(u+d.a)+.055*u*d.speed)%1,m=(d.y+u*d.speed)%1;!h&&p>.165&&p<.835&&m>.26||(o.save(),o.translate(p*n,m*s),o.rotate(d.a+u*2),o.globalAlpha=(.3+.23*js(d.a+u*2))*(h?1:.76),o.fillStyle=this.theme.spark,o.beginPath(),o.ellipse(0,0,d.r*c*(this.index===2?2.2:1),d.r*c*.65,0,0,si),o.fill(),o.restore())}if(h){let d=e.t/1.72,p=o.createLinearGradient(0,0,0,l),m=parseInt(this.theme.spark.slice(1),16),g="rgba("+(m>>16)+","+(m>>8&255)+","+(m&255)+",";p.addColorStop(0,g+".416)"),p.addColorStop(1,g+"0)"),o.globalAlpha=Math.max(0,js(kr*d)),o.fillStyle=p,o.fillRect(0,0,n,l),o.globalAlpha=1}}if(e.target!=null&&!["point","end"].includes(e.phase)){let u=e.target*Xi.x;this.mark(u,Xi.z,Xi.rx,Xi.rz,"#deff4c",.42)}if(i.guide&&e.incoming&&e.f&&e.t<e.f.time&&this.mark(e.f.x,e.f.z,.28+.34*(1-e.t/e.f.time),.42,"#fbff91",.22),e.ball&&!["point","end","fault"].includes(e.phase)&&this.drawBall(e,t,i),i.still?(this.cancelTransition(),this.pulses.length=0,this.flares.length=0):this.paintTransition(t),!i.still){this.pulses=this.pulses.filter(u=>(u.age+=t)<.36);for(let u of this.pulses){let{x:d,y:p,z:m}=u.position,g=u.age/.36;o.globalAlpha=1-g;let[f,v]=this.project(d,p,m),_=(u.hit?7+40*g:5+47*g)*c*18/(a.position.z-m);zr(o,f,v,_,_*(u.hit?1:.36),u.hit?"#ffffdb":u.good?"#c8ff64":"#ff7861",2.1*c)}this.flares=this.flares.filter(u=>(u.age+=t)<u.life);for(let u of this.flares){let{x:d,y:p,z:m}=u.position,[g,f]=this.project(d,p,m),v=u.age/u.life,_=s*u.age*13/(a.position.z-m);o.globalAlpha=1-v,o.strokeStyle=u.color,o.lineWidth=2.6*c,o.beginPath(),o.moveTo(g+u.dx*_,f+u.dy*_+v*v*18),o.lineTo(g+u.dx*_*.76,f+u.dy*_*.76+v*v*18),o.stroke()}o.globalAlpha=1}}mark(e,t,i,n,s,a){let[o,c]=this.project(e,0,t),l=this.ctx,h=this.project(e+i,0,t)[0]-o,u=this.project(e,0,t+n)[1]-c;l.globalAlpha=a,l.fillStyle=s,l.beginPath(),l.ellipse(o,c,h,u,0,0,si),l.fill(),l.globalAlpha=1,zr(l,o,c,h,u,s,1.6),zr(l,o,c,h*.48,u*.48,"#ffffff90",1)}drawBall(e,t,i){let{x:n,y:s,z:a}=e.ball,[o,c]=this.project(n,s,a),[l,h]=this.project(n,.02,a),u=this.ctx,d=this.h/780,p=Ce(this.project(n+.105,s,a)[0]-o,6*d,15*d);if(u.fillStyle="rgba(3,9,33,"+Ce(.55-s*.12,.12,.5)+")",u.beginPath(),u.ellipse(l,h,p*1.13,p*.41,0,0,si),u.fill(),this.trail=this.trail.filter(g=>e.clock-g.t<.107),!i.still)for(let g of this.trail){let f=Ce(1-(e.clock-g.t)/.107,0,1);u.lineWidth=p*1.25*f,u.strokeStyle="rgba(239,255,94,"+.16*f+")",u.beginPath(),u.moveTo(g.x,g.y),u.lineTo(o,c),u.stroke()}t>0&&this.trail.push({t:e.clock,x:o,y:c}),u.save(),u.translate(o,c),u.shadowColor="#ebff55",u.shadowBlur=p*1.36;let m=u.createRadialGradient(-p*.34,-p*.4,0,0,0,p);if(m.addColorStop(0,"#ffffbf"),m.addColorStop(.5,"#f2ff15"),m.addColorStop(1,"#bad60a"),u.fillStyle=m,u.beginPath(),u.arc(0,0,p,0,si),u.fill(),u.shadowBlur=0,u.lineWidth=1,u.strokeStyle="#47420a94",u.stroke(),u.rotate(e.clock*8),u.strokeStyle="#ffffed",u.lineWidth=p*.124,u.beginPath(),u.moveTo(-.87*p,.4*p),u.bezierCurveTo(.2*p,1.1*p,-.2*p,-1.1*p,.87*p,-.4*p),u.stroke(),u.restore(),i.guide&&e.left<.69&&!e.missed&&!(e.phase==="toss"&&e.server===-1)){let g=Ce(Math.abs(e.left-.065)/.64,0,1);zr(u,o,c,p+(8+g*36)*d,p+(8+g*36)*d,e.timing?e.left<-.01?"#ff9866":Math.abs(e.left-.065)<.058?"#fff":"#e6ff36":"#ffffffbd",3*d)}}};var tl=r=>{var e;return r&&Number.isFinite(r.x+r.y)&&((e=r.visibility)!==null&&e!==void 0?e:1)>.44&&r.x>0&&r.x<1&&r.y>0&&r.y<1},il=class{constructor(){this.reset()}reset(e=-1e3){this.point=null,this.target=null,this.committed=null,this.ready=e+450,this.time=-1/0,this.since=0}move(e,t){let i=Ce(.5+e.x/e.width*.69,.024,.976),n=Ce(.5-e.y/e.width*.63,.024,.976);if(t-this.time>260||!this.point)this.point={x:i,y:n},this.target=null,this.since=t;else{let s=this.point,a=Math.hypot(i-s.x,n-s.y),o=1-Math.exp(-(t-this.time)/(a>.08?42:98));s.x+=(i-s.x)*o,s.y+=(n-s.y)*o}return this.time=t,this.point}dwell(e,t){if(this.target!==e&&(this.target=e,this.since=t),this.committed!==e&&(this.committed=null),!e||this.committed||t<this.ready)return 0;let i=Ce((t-Math.max(this.since,this.ready))/1050,0,1);return i===1&&(this.committed=e),i}};function Ah(r,e=1,t=4/3){if(!r||!tl(r[11])||!tl(r[12]))return null;let i=e===1?16:15,n=r[i],s=r[i-2],a=r[11],o=r[12];if(!tl(n))return null;let c=(a.x+o.x)/2,l=(a.y+o.y)/2,h=Math.hypot(o.x-a.x,(o.y-a.y)/t);return h<.048||h>.7?null:{width:h,cx:c,cy:l,x:c-n.x,y:(l-n.y)/t,z:((a.z||0)+(o.z||0))/2-(n.z||0),elbow:tl(s)?c-s.x:0,px:1-n.x,py:n.y,raise:(l-n.y)/t/h}}var nl=class{constructor(){this.scale=0,this.gain=1,this.reset()}reset(){this.queue=[],this.idle=!0,this.last=-1e5,this.previous=null,this.slowAt=0}read(e,t,i=!1){if(!e){this.queue=[],this.previous=null;return}(!this.previous||t-this.previous.t>340)&&(this.queue=[],this.previous=null,this.scale=e.width),this.scale=.95*this.scale+.05*Ce(e.width,this.scale*.73,this.scale*1.22);let n=this.scale,s=this.previous,a={t,x:e.x/n,y:e.y/n,z:e.z/n,e:e.elbow/n};if(s){if(t<=s.t)return;let M=Ce((t-s.t)/54,.45,.93);for(let T of["x","y","z","e"])a[T]=s[T]+M*(a[T]-s[T])}for(this.previous=a,this.queue.push(a);this.queue.length>2&&t-this.queue[0].t>205;)this.queue.shift();if(!s)return;let o=Math.hypot(a.x-s.x,a.y-s.y)*1e3/Math.max(t-s.t,20);if(!this.idle){o>1.85&&(this.slowAt=t),t-this.last>450&&t-this.slowAt>85&&(this.idle=!0,this.queue=[a]);return}let c=this.queue[0],l=(t-c.t)/1e3;if(l<.055||a.y<-1.42||a.y>1.75)return;let h=a.x-c.x,u=a.y-c.y,d=a.z-c.z,p=a.e-c.e,m=(i?.3:.46)/this.gain,g=Math.abs(h)>m&&Math.abs(h)/l>(i?1.84:2.42),f=d>.34&&u>m*.58&&u/l>1.36,v=u>m*1.25&&u/l>2.75;if(!(g||f||v)||Math.abs(h)>(l>.14&&Math.abs(p)>.24?3.65:2.65)||Math.abs(u)>2.55||Math.abs(p)<.025&&Math.abs(h)<m*1.42&&!f&&!v)return;this.idle=!1,this.last=this.slowAt=t;let _=Math.abs(h)>Math.max(.27,Math.abs(u)*.59)?Math.sign(h):0,x=Math.hypot(h,u,d*.35)/l;return{dir:_,power:Ce(.16+(x-1.8)*.097,.16,1),range:Math.hypot(h,u),side:Math.abs(c.x)>.31?Math.sign(c.x):-_,lift:u>Math.abs(h)*1.18&&u>.48}}},rl=class{constructor(e=96,t=72){this.w=e,this.h=t,this.prev=new Uint8Array(e*t),this.curr=new Uint8Array(e*t),this.time=-1/0,this.last=-1/0,this.first=null,this.activity=0}read(e,t,i=!1){let{prev:n,curr:s,w:a,h:o}=this,c=0,l=0,h=0,u=0;for(let M=0;M<s.length;M++){let T=M*4;s[M]=e[T]+e[T+1]*2+e[T+2]>>2,u+=s[M]-n[M]}u/=s.length;for(let M=3;M<o*.89;M++)for(let T=3;T<a-3;T++){let A=M*a+T,I=s[A]-n[A];Math.abs(I-u)<23||Math.abs(I)<Math.abs(u)*.5||(c++,l+=T,h+=M)}this.curr=n,this.prev=s;let d=t-this.time;this.time=t;let p=c/(a*o);if(this.activity=Math.min(1,p/.055),d>380||p>.39){this.first=null,this.activity=0;return}if(p<(i?.003:.006)){this.first&&t-this.first.t>130&&(this.first=null);return}let m=1-l/(c*a),g=h/(c*o);if(!this.first||t-this.first.t>290){this.first={x:m,y:g,t};return}let f=m-this.first.x,v=g-this.first.y;if(t-this.first.t<38||t-this.last<550||Math.hypot(f,v)<.034&&p<(i?.012:.021))return;let _=Math.hypot(f,v)*1e3/(t-this.first.t),x=this.first.x-.5;return this.first=null,this.last=t,{dir:Math.abs(f)>Math.max(.026,Math.abs(v)*.65)?Math.sign(f):0,side:Math.abs(x)>.085?Math.sign(x):-Math.sign(f),lift:-v>Math.max(.055,Math.abs(f)*1.25),power:Ce(.12+_*.4+Math.min(.16,p*1.7),.16,1)}}};function cg(r){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)return navigator.mediaDevices.getUserMedia(r);let e=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia;if(e)return new Promise((i,n)=>e.call(navigator,r,i,n));let t=new Error("mediaDevices \u4E0D\u5B58\u5728");return t.name="NotSupportedError",Promise.reject(t)}function hg(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia)}var sl=class{constructor(e,t,i){this.video=e,this.onFrame=t,this.onError=i,this.reader=new nl,this.hand=1,this.id=0,this.active=!1}stop(){var e,t;this.id++,this.opening=!1,clearTimeout(this.hint),clearTimeout(this.playCheck),this.cancelWait&&this.cancelWait(),this.cancelWait=null,this.reader.reset(),this.active=!1,this.busy=!1,(e=this.stream)===null||e===void 0||e.getTracks().forEach(i=>i.stop()),this.stream=null,this.video.srcObject=null,(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.simple=!1,this.flow=null,this.surface=null,clearTimeout(this.loop),clearTimeout(this.timeout),clearTimeout(this.frameWatch)}suspend(e){var t;this.reader.reset(),(t=this.stream)===null||t===void 0||t.getVideoTracks().forEach(i=>{i.enabled=!e}),e||(this.frameAt=performance.now(),this.stream&&this.video.paused&&this.playVideo())}useSimple(){var e,t;if(!((e=this.stream)!==null&&e!==void 0&&e.active)||this.video.readyState<2)return!1;this.id++,clearTimeout(this.timeout),clearTimeout(this.loop),(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.busy=!1,this.flow=new rl;let i=document.createElement("canvas");i.width=this.flow.w,i.height=this.flow.h,this.surface=i.getContext("2d",{willReadFrequently:!0}),this.opening=!1,this.cancelWait&&this.cancelWait(),this.cancelWait=null,clearTimeout(this.playCheck),this.requestedSimple=this.simple=this.active=!0,this.previousFrame=-1,this.latency=0;let n=this.id;this.stream.getVideoTracks()[0].onended=()=>{n===this.id&&this.onError("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")};let s=this.id;return clearTimeout(this.frameWatch),this.frameWatch=setTimeout(()=>{s===this.id&&this.simple&&(this.stop(),this.onError("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762\uFF08\u9996\u5E27\u8D85\u65F6\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"))},1e4),this.capture(this.id),!0}playVideo(){let e=this.video;e.muted=!0,e.playsInline=!0;let t=e.play();t&&t.catch&&t.catch(()=>{})}async start(e=!1,t=!1){this.stop(),this.requestedSimple=e,this.requestedBasic=t,this.opening=!0;let i=this.id,n=o=>{i===this.id&&this.onStatus&&this.onStatus(o)},s=o=>{i===this.id&&(this.stop(),this.onError(o))};if(window.isSecureContext===!1)return s("\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7684 HTTPS \u7F51\u5740\uFF0C\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u7533\u8BF7\u6444\u50CF\u5934\u3002");let a=document.permissionsPolicy||document.featurePolicy;if(a&&a.allowsFeature&&!a.allowsFeature("camera"))return s("\u5F53\u524D\u9875\u9762\u7981\u6B62\u8C03\u7528\u6444\u50CF\u5934\u3002\u8BF7\u5728 Chrome \u72EC\u7ACB\u6807\u7B7E\u9875\u6253\u5F00\u6E38\u620F\u3002");if(!hg())return s("\u6B64\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7F51\u5740\u3002");try{n("\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934 \xB7 \u8BF7\u5728\u5F39\u7A97\u4E2D\u5141\u8BB8");let o=async d=>{let m=await cg({audio:!1,video:d});return i!==this.id?(m.getTracks().forEach(g=>g.stop()),null):m},c=()=>{i!==this.id||this.stream||(n("\u4ECD\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u54CD\u5E94 \xB7 \u672A\u5F39\u7A97\u53EF\u8BD5\u9ED8\u8BA4\u955C\u5934"),this.onPrompt&&this.onPrompt("pending"),navigator.permissions&&navigator.permissions.query&&navigator.permissions.query({name:"camera"}).then(d=>{if(!(i!==this.id||this.stream)){if(d.state==="denied")return s("\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u5E94\u7528\u6743\u9650\u548C\u6D4F\u89C8\u5668\u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u76F8\u673A\u3002");d.state==="granted"&&n("\u7F51\u7AD9\u6743\u9650\u5DF2\u5141\u8BB8 \xB7 \u7B49\u5F85\u7CFB\u7EDF\u6253\u5F00\u955C\u5934")}}).catch(()=>{}))};this.hint=setTimeout(c,4500);let l;try{l=await o(t?!0:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}})}catch(d){if(i!==this.id)return;if(!t&&["OverconstrainedError","ConstraintNotSatisfiedError","NotFoundError","TypeError","NotReadableError","AbortError"].includes(d.name))n("\u524D\u7F6E\u955C\u5934\u6CA1\u6709\u5C31\u7EEA \xB7 \u6B63\u5728\u5C1D\u8BD5\u9ED8\u8BA4\u955C\u5934"),l=await o(!0);else throw d}if(!l)return;if(i===this.id&&clearTimeout(this.hint),i!==this.id){l.getTracks().forEach(d=>d.stop());return}this.stream=l,this.onPrompt&&this.onPrompt("stream"),n("\u5DF2\u62FF\u5230\u6444\u50CF\u5934\uFF0C\u6B63\u5728\u6253\u5F00\u753B\u9762\u2026");try{this.video.srcObject=l}catch(d){}if(this.video.srcObject!==l)try{this.video.src=URL.createObjectURL(l)}catch(d){}if(document.hidden&&this.suspend(!0),l.getVideoTracks()[0].onended=()=>s("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"),this.playVideo(),await new Promise((d,p)=>{this.cancelWait=d;let m=0,g=()=>{if(i!==this.id)return d();if(!document.hidden){if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return d();if(m+=150,m===3e3&&this.onPrompt&&this.onPrompt("play"),m>=15e3)return p(new Error("\u955C\u5934\u5DF2\u6388\u6743\uFF0C\u4F46\u6CA1\u6709\u9001\u6765\u753B\u9762\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u76F8\u673A\u7684\u5E94\u7528\uFF0C\u518D\u8BD5\u9ED8\u8BA4\u955C\u5934\u3002"))}this.playCheck=setTimeout(g,150)};g()}),i!==this.id)return;if(this.cancelWait=null,this.opening=!1,e||typeof createImageBitmap!="function")return this.useSimple()?void 0:s("\u6444\u50CF\u5934\u753B\u9762\u672A\u5C31\u7EEA\uFF0C\u514D\u6821\u51C6\u6A21\u5F0F\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002");n("\u6B63\u5728\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026"),this.timeout=setTimeout(()=>s("\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u8D85\u65F6\uFF08worker \u672A\u5C31\u7EEA\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),15e3);let h=globalThis.rallyVision?globalThis.rallyVision():void 0,u=this.worker=new Worker(h&&h.worker||"src/pose-worker.js");u.onerror=d=>s("\u52A8\u4F5C\u8BC6\u522B\u542F\u52A8\u5931\u8D25"+(d&&d.message?"\uFF08"+d.message+"\uFF09":"")+"\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),u.onmessage=({data:d})=>{if(i!==this.id)return;if(d.error){console.error(d.error),s("\u59FF\u6001\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF08"+String(d.error).slice(0,120)+"\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002");return}if(d.ready){clearTimeout(this.timeout),this.active=!0,this.latency=0,this.fps=0,this.frameAt=performance.now(),this.previousFrame=-1,this.capture(i);return}if(this.busy=!1,document.hidden)return;let p=performance.now();this.latency=this.latency*.8+(p-d.stamp)*.2,this.fps=.85*this.fps+.15*(1e3/Math.max(p-this.frameAt,16)),this.frameAt=p;let m=this.video.videoWidth/this.video.videoHeight,g=Ah(d.lm,this.hand,m),f=Ah(d.lm,-this.hand,m),v=this.reader.read(g,d.stamp,this.compact);this.onFrame({lm:d.lm,a:g,other:f,swing:v,stamp:d.stamp,now:p})},u.postMessage({init:!0,assets:h})}catch(o){let c={NotAllowedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",PermissionDeniedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",DevicesNotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotReadableError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",TrackStartError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotSupportedError:"\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"}[o.name];s(c||"\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\uFF1A"+(o.step?o.step+"\u8D85\u65F6":o.message||"\u672A\u77E5\u9519\u8BEF")+"\uFF08"+(o.name||"Error")+"\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002")}}async capture(e){if(e!==this.id)return;this.loop=setTimeout(()=>this.capture(e),16);let t=this.video;if(document.hidden||this.busy||t.readyState<2||this.previousFrame===t.currentTime)return;this.previousFrame=t.currentTime,this.busy=!0;let i=performance.now();try{if(this.simple){let{w:s,h:a}=this.flow;this.surface.drawImage(t,0,0,s,a);let o=this.flow.read(this.surface.getImageData(0,0,s,a).data,i,this.compact);clearTimeout(this.frameWatch),this.busy=!1,this.onFrame({simple:!0,swing:o,activity:this.flow.activity,now:i});return}let n=await createImageBitmap(t);if(e!==this.id){n.close();return}if(document.hidden){n.close(),this.busy=!1;return}this.worker.postMessage({frame:n,stamp:i},[n])}catch(n){e===this.id&&(this.busy=!1)}}};var al=class{constructor(){this.enabled=!0,this.court=0}unlock(){if(!(!this.enabled||!window.AudioContext)){if(!this.ctx){let e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=this.master=e.createGain();t.gain.value=.58;let i=e.createDynamicsCompressor();t.connect(i),i.connect(e.destination);let s=(this.noise=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate)).getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}mute(e){this.enabled=!e,this.master&&this.master.gain.setTargetAtTime(e?0:.58,this.ctx.currentTime,.022)}tick(e,t,i,n,s=0,a=0,o=!1){if(!this.ctx||!this.enabled)return;let c=this.ctx,l=c.currentTime+s,h=c.createStereoPanner(),u=c.createGain();h.pan.value=Math.max(-.8,Math.min(.8,a*.14)),u.connect(h),h.connect(this.master),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(n,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+i);let d=o?c.createBufferSource():c.createOscillator(),p=d.frequency;if(o){d.buffer=this.noise;let m=c.createBiquadFilter();m.type="bandpass",m.Q.value=.75,d.connect(m),m.connect(u),p=m.frequency}else d.connect(u);p.setValueAtTime(e,l),p.exponentialRampToValueAtTime(t,l+i),d.start(l),d.stop(l+i+.01)}play(e,t={}){if(!(!this.enabled||!this.ctx)){if(e==="hit"){let i=t.position.x,n=(t.side===1?1:.6)*(.46+.65*t.q);this.tick(195+t.q*212,81,.143,.7*n,0,i),this.tick(1220+1050*t.q,343,.085,.73*n,0,i,!0),this.tick(658,310,.076,.18*n,.005,i),this.court!==1&&this.tick(1050,120,.32,.113*n,this.court===0?.127:.071,-i,!0)}e==="bounce"&&(this.tick(412,117,.131,.29,0,t.x),this.tick(1290,510,.06,.23,0,t.x,!0)),(e==="early"||e==="armed")&&this.tick(564,2730,.155,.12,0,0,!0),e==="toss"&&this.tick(218,652,.16,.09),e==="click"&&this.tick(920,530,.078,.16),e==="swap"&&(this.tick(469,2300,.23,.16,0,0,!0),this.tick(681,421,.123,.18,.04)),(e==="fault"||e==="point"&&t.winner===-1)&&this.tick(191,71,.36,.25),e==="point"&&t.winner===1&&(this.tick(540,1610,.41,.21),this.tick(1700,530,.96,.22,0,0,!0),this.court===1&&this.tick(197,414,1.28,.17,.096),this.court===2&&this.tick(1898,1878,.9,.095,.13))}}};async function pp(r,e){let t=document.createElement("canvas");t.width=1600,t.height=1e3;let i=t.getContext("2d"),n=(v,_,x,M,T="white",A="800",I=!1)=>{i.fillStyle=T,i.font=(I?"italic ":"")+A+" "+M+'px "Segoe UI","Microsoft YaHei",sans-serif',i.fillText(v,_,x)},s=[...r].sort((v,_)=>_.stats.best-v.stats.best)[0],a=s.court,o=Ht[a],c=document.querySelectorAll("#covers img")[a];c.decode&&await c.decode().catch(()=>{}),i.fillStyle="#091833",i.fillRect(0,0,1600,1e3),c.naturalWidth&&i.drawImage(c,0,0,1600,900);let l=i.createLinearGradient(0,0,1100,0);l.addColorStop(0,"rgba(4,19,45,.93)"),l.addColorStop(1,"rgba(3,21,57,0)"),i.fillStyle=l,i.fillRect(0,0,1600,900),l=i.createLinearGradient(0,420,0,850),l.addColorStop(0,"rgba(6,21,50,0)"),l.addColorStop(1,"#091833"),i.fillStyle=l,i.fillRect(0,420,1600,480);let h="#dcff40",u="#c5dbef";n("RALLY TRIP    /    \u6325\u62CD\u53BB\u65C5\u884C",80,96,34,h,"900",!0),n(e==="warp"?"\u4E00\u7403\u7A7F\u8D8A":e==="tour"?"\u73AF\u7403\u8D5B\u7EAA\u5FF5":o.name,72,275,106,"white","900",!0),n(e==="tour"?r.map(v=>Ht[v.court].name).join("   /   "):o.en+"    \xB7    "+o.tag,80,349,32);let d=v=>r.reduce((_,x)=>_+x.stats[v],0),p=Math.round(d("hits")*100/Math.max(1,d("tries"))),m=e==="warp"?s.stats.points+"":e==="practice"?s.stats.legalReturns+" / 10":e==="tour"?r.filter(v=>v.won).length+" / "+r.length:s.scores.join(" : ");n(m,75,590,142,h,"900",!0),n(e==="warp"?"\u603B\u5206 \xB7 "+s.stats.streak+" \u8FDE\u51FB \xB7 \u7A7F\u8D8A "+s.stats.portals+" \u6B21":e==="practice"?"\u56DE\u5230\u754C\u5185":e==="tour"?"\u83B7\u80DC\u7AD9\u6570":"\u6700\u7EC8\u6BD4\u5206",84,655,34),(e==="quick"||e==="tour")&&r.filter(v=>v.won).reverse().forEach((v,_)=>{i.save(),i.translate(1440-_*151,609+_%2*21),i.rotate(.24-_*.21),i.shadowBlur=20,i.shadowColor="rgba(0,0,0,.6)",i.shadowOffsetY=10,i.drawImage(Rl(v.court),-94,-94,188,188),i.restore()});let g=[e==="practice"?["\u76EE\u6807\u547D\u4E2D",s.stats.targets+" / 6"]:["\u6700\u957F\u76F8\u6301",s.stats.best+" \u62CD"],[e==="practice"?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387",p+"%"],["\u5B8C\u7F8E\u51FB\u7403",d("perfect")+" \u6B21"],["\u6700\u5FEB\u51FA\u7403",Math.max(...r.map(v=>v.stats.fast))+" km/h"]];i.fillStyle="rgba(255,255,255,.33)",i.fillRect(80,740,1440,2),g.forEach(([v,_],x)=>{n(v,84+x*376,816,30,u),n(_,78+x*376,891,58)}),n("TENNIS   /   TRAVEL LOG                                         "+new Date().toLocaleDateString("zh-CN"),80,959,23,u);let f=document.createElement("a");f.download="\u6325\u62CD\u53BB\u65C5\u884C-"+o.name+".png",f.href=t.toDataURL("image/png"),f.click()}function ug(r){let{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o}=r;return{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o,server:r.server,portals:r.stats.portals,ball:r.ball?ut({},r.ball):null,p:ut({},r.p),cpu:ut({},r.cpu),opt:{hand:r.opt.hand},left:99,target:null,incoming:!1}}var ol=class{constructor(){this.reset()}reset(){this.best=null,this.rating=-1,this.pending=[],this.nextTick=0,this.speed=.65,this.paused=!1,this.position=0,this.frames=null}sample(e,t=!1){if(!(!t&&e.clock<this.nextTick))for(this.nextTick=e.clock+1/70,this.pending.push(ug(e));this.pending[0].clock<e.clock-8.8;)this.pending.shift()}event(e,t){if(e==="setup"||e==="fault"){this.pending=[],this.nextTick=0;return}if((e==="hit"||e==="bounce")&&this.sample(t,!0),e==="point"&&t.rally>0&&this.pending.length>1){this.sample(t,!0);let i=t.rally+(t.winner===1?8:0)+(t.reason==="\u5236\u80DC\u5206"?3:0);i>=this.rating&&(this.rating=i,this.best=this.pending.slice())}}play(){var e;return(e=this.best)!==null&&e!==void 0&&e.length?(this.frames=this.best,this.start=this.frames[0].clock,this.duration=this.frames[this.frames.length-1].clock-this.start+.75,this.position=0,this.paused=!1,this.speed=.65,!0):!1}seek(e){this.position=this.duration*Ce(e,0,1)}advance(e){this.paused||(this.position+=e*this.speed),this.position>=this.duration&&(this.position=this.duration,this.paused=!0);let t=this.start+this.position,i=0,n=this.frames.length-1;for(;i<n;){let h=i+n+1>>1;this.frames[h].clock<=t?i=h:n=h-1}let s=this.frames[i],a=this.frames[i+1];if(!a)return Ai(ut({},s),{t:t-s.clock,clock:t});if(s.phase!==a.phase||s.hitter!==a.hitter)return s;let o=Ce((t-s.clock)/Math.max(1e-4,a.clock-s.clock),0,1),c=(h,u)=>h+(u-h)*o,l=(h,u)=>{if(!h||!u)return null;let d=ut({},h);for(let p of["x","y","z","dx","dz","wind","step","hitAge","drive"])Number.isFinite(u[p])&&Number.isFinite(h[p])&&(d[p]=c(h[p],u[p]));return d};return Ai(ut({},s),{clock:t,t:c(s.t,a.t),p:l(s.p,a.p),cpu:l(s.cpu,a.cpu),ball:l(s.ball,a.ball)})}};var dg={book:"M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",gear:"M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",full:"M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5",moon:"M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z",go:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",check:"M5 12l5 5L20 7",play:"M6 4v16l14-8Z",pause:"M6 5h3v14H6zM15 5h3v14h-3z",close:"M6 6l12 12m0-12L6 18",camera:"M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3",key:"M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8",rotate:"M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z",download:"M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5",retry:"M4 10a8 8 0 1 1 1 7M4 4v6h6",home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"},qs=r=>'<svg viewBox="0 0 24 24" fill="'+(["pause","play"].includes(r)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(r==="check"?3:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+dg[r]+'"/></svg>',$n=r=>"<i>"+qs(r)+"</i>",Q=r=>document.getElementById(r),Ke=(r,e,t="secondary",i="")=>'<button class="'+t+'" data-act="'+r+'">'+(i?$n(i):"")+e+"</button>";function Xe(r,e){let t=Q(r);t.textContent!==String(e)&&(t.textContent=e)}function ai(r,e){let t=Q(r);t.dataset.html!==e&&(t.innerHTML=e,t.dataset.html=e)}function Ch(r,e){try{var t;return(t=JSON.parse(localStorage.getItem("rt."+r)))!==null&&t!==void 0?t:e}catch(i){return e}}function Rh(r,e){try{localStorage.setItem("rt."+r,JSON.stringify(e))}catch(t){}}var fp;function Wt(r){Q("toast").hidden=!1,Xe("toast",r),clearTimeout(fp),fp=setTimeout(()=>Q("toast").hidden=!0,2600)}function ll(r,e,t="calview",i={}){let n=Q(t);if(!n)return;let s=n.clientWidth,a=n.clientHeight;(n.width!==s*2||n.height!==a*2)&&(n.width=s*2,n.height=a*2);let o=n.getContext("2d"),c=n.width,l=n.height;o.clearRect(0,0,c,l),o.strokeStyle="#ffffff24",o.lineWidth=2;for(let g=-6;t==="calview"&&g<=6;g++)o.beginPath(),o.moveTo(c/2+l*g*.18,0),o.lineTo(c/2+l*g*.18,l),o.stroke(),o.beginPath(),o.moveTo(0,l/2+g*.18*l),o.lineTo(c,l/2+g*.18*l),o.stroke();let h=[[.5,.24],[.4,.44],[.6,.44],[.27,.53],[.72,.53],[.25,.28],[.76,.28],[.425,.89],[.575,.89]],u=[0,11,12,13,14,15,16,23,24].map((g,f)=>{var v;let _=r==null?void 0:r[g];if(!_&&r)return null;let x=_?1-_.x:h[f][0],M=_?_.y:h[f][1];return[c/2+(x-.5)*Math.min(c,l*1.45),l*M,(v=_==null?void 0:_.visibility)!==null&&v!==void 0?v:1]}),d=i.step,p=i.now||performance.now();if(t==="calview"&&(d===1||d===2)){let g=d===1?-1:1;o.save(),o.translate(c/2,l*.5),o.scale(g,1);let f=-c*.3,v=c*.315;if(o.strokeStyle="#dfff6277",o.lineWidth=l*.014,o.lineCap="round",o.setLineDash([l*.026,l*.033]),o.beginPath(),o.moveTo(f,0),o.quadraticCurveTo(0,-l*.23,v,0),o.stroke(),o.setLineDash([]),o.strokeStyle="#e2ff54",o.lineWidth=l*.019,o.beginPath(),o.moveTo(v-l*.059,-l*.071),o.lineTo(v,0),o.lineTo(v-l*.092,l*.037),o.stroke(),!i.still){let _=Math.min(1,p%1570/1170);o.fillStyle="#deff40",o.shadowBlur=13,o.shadowColor="#e5ff65",o.beginPath(),o.arc((1-_)*f+_*v,-.46*l*_*(1-_),.025*l,0,2*Math.PI),o.fill()}o.restore()}let m=u[e===1?6:5];if(r&&m&&m[2]>=.44){let[g,f]=m;if(!i.still){let v=n.trail=(n.trail||[]).filter(_=>p-_.t<240);v.push({x:g,y:f,t:p}),o.save(),o.strokeStyle="#deff54",o.lineCap="round";for(let _=1;_<v.length;_++){let x=v[_-1],M=v[_],T=1-(p-x.t)/240;o.globalAlpha=T*.82,o.lineWidth=l*(.015+.05*T),o.beginPath(),o.moveTo(x.x,x.y),o.lineTo(M.x,M.y),o.stroke()}o.restore()}d===0&&i.hold>0&&(o.lineWidth=l*.017,o.strokeStyle="#e6ff39",o.beginPath(),o.arc(g,f,l*.076,-Math.PI/2,2*Math.PI*i.hold-Math.PI/2),o.stroke())}else n.trail=[];o.lineWidth=.026*l,o.lineCap="round";for(let[g,f]of[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])!u[g]||!u[f]||(o.strokeStyle=r?Math.min(u[g][2],u[f][2])<.44?"#ff955ca8":"#d7f9ff":"#aaccef77",o.beginPath(),o.moveTo(...u[g].slice(0,2)),o.lineTo(...u[f].slice(0,2)),o.stroke());for(let g=0;g<u.length;g++){if(!u[g])continue;let[f,v,_]=u[g];o.fillStyle=r?_<.44?"#ff9267":g===(e===1?6:5)?"#dcff40":"#52dfed":"#bdd4faba",o.beginPath(),o.arc(f,v,l*(g===0?.076:g===5||g===6?.047:.025),0,Math.PI*2),o.fill()}}var ye=ut({hand:1,hard:!1,guide:!0,slow:!1,compact:!1,lite:!1,still:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0},Ch("options",{}));function pg(){try{let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"});if(!r)return!0;let e=r.getExtension("WEBGL_debug_renderer_info"),t=e&&/SwiftShader|llvmpipe|software|basic render/i.test(r.getParameter(e.UNMASKED_RENDERER_WEBGL)),i=r.getExtension("WEBGL_lose_context");return i&&i.loseContext(),!!t}catch(r){return!0}}var ki=!1,mp=!1;function Uh(){return mp||(mp=!0,ki=pg()),ki}var cl=Ch("passport",{}),Ct=cl&&typeof cl=="object"&&!Array.isArray(cl)?cl:{};for(let r of["0","1","2"]){if(!(r in Ct))continue;let e=Ct[r];if(!e||typeof e!="object"||Array.isArray(e)){delete Ct[r];continue}for(let t of["plays","wins","best"])Number.isFinite(e[t])||(e[t]=0)}Number.isFinite(Ct.warpBest)||(Ct.warpBest=0);ye.hand=ye.hand===-1?-1:1;var Gi=new al,ml={quick:"\u5FEB\u901F\u8D5B",practice:"\u7EC3\u4E60\u573A",tour:"\u73AF\u7403\u8D5B",warp:"\u4E00\u7403\u7A7F\u8D8A"},st=0,xt="quick",Oe="",Le="home",Be="",$,be,Si=[],$s=0,er=0,Gr=0,jt=0,oi=0,Qn=!1,tr=!1,Ih="",ln=!1,Bt=0,Xt=0,an=null,Vi=!1,Lh=new il,Ys=0,hl=0,Ti=null,Me=new sl(Q("camera"),xg,Fh);window.__rallyAssetError=r=>Wt(r);window.__rallyGraphicsBlank=()=>{if(ki||Le!=="play")return;ki=!0;let r=be?be.index:st;vl(),fl(r),Wt("3D\u753B\u9762\u672A\u6E32\u67D3\uFF0C\u5DF2\u5207\u6362\u7B80\u6613\u6A21\u5F0F")};Me.onStatus=r=>{let e=Q("calinfo");e&&(e.textContent=r)};Me.onPrompt=r=>{let e=Q("cameraHelp");e&&(e.hidden=r==="stream",e.hidden||(e.innerHTML=r==="play"?Nt(Ke("playVideo","\u70B9\u51FB\u5F00\u542F\u6444\u50CF\u5934\u753B\u9762","primary","camera")):"<p>\u6CA1\u6709\u5F39\u7A97\uFF1F\u8BF7\u68C0\u67E5\u5B89\u5353\u8BBE\u7F6E\u4E2D\u6D4F\u89C8\u5668\u7684\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u5730\u5740\u680F\u91CC\u672C\u7AD9\u7684\u6444\u50CF\u5934\u6743\u9650\u3002\u8FD4\u56DE\u540E\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002</p>"+Nt(Ke("basicCamera","\u8BD5\u7528\u9ED8\u8BA4\u955C\u5934","primary","camera"))))};var Qs=()=>matchMedia("(pointer:coarse)").matches?"touch":"keys",ea=()=>Qs()==="touch"?"\u6539\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6539\u7528\u6309\u952E",it=new ol,Zs=!1,sn=0,dl=[],gp=0;Me.hand=ye.hand;Me.compact=ye.compact;Gi.mute(!ye.sound);var Xr=()=>Ht[st].name,fg=()=>xt==="warp"?"12 \u7403\u6311\u6218 \xB7 \u6BCF\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A\u4E00\u6B21\uFF0C\u5B8C\u7F8E\u51FB\u7403\u989D\u5916\u52A0 80 \u5206":xt==="quick"?"\u5148\u5F97 5 \u5206\u83B7\u80DC \xB7 \u9010\u5206\u8F6E\u6362\u53D1\u7403":xt==="tour"?"\u73AF\u6E38\u4E09\u5EA7\u7403\u573A \xB7 \u6BCF\u7AD9\u5148\u5F97 2 \u5206\u83B7\u80DC":"\u5341\u7403\u7EC3\u4E60 \xB7 \u5148\u63A5\u56DB\u7403\uFF0C\u518D\u7784\u51C6\u516D\u6B21",mg=()=>Oe==="motion"?"\u4F53\u611F":Oe==="touch"?"\u89E6\u63A7":"\u6309\u952E",Nt=(...r)=>'<div class="footer">'+r.join("")+"</div>",ci=(r,e)=>'<div class="kicker">'+r+'</div><h2 id="panelTitle">'+e+"</h2>",gg='<button class="close" data-act="back" aria-label="\u5173\u95ED">'+$n("close")+"</button>",Vr=(r,e,t,i,n=!1)=>'<button class="option '+(n?"best":"")+'" data-act="'+r+'">'+$n(e)+"<div><strong>"+t+"</strong><small>"+i+"</small></div>"+$n("right")+"</button>",Js=r=>Array.from(document.querySelectorAll(r));Js("[data-icon]").forEach(r=>r.innerHTML=qs(r.dataset.icon));Q("venues").innerHTML=Ht.map((r,e)=>'<button data-court="'+e+'" class="venue"><img alt="" src="'+Kn("sky"+e+".png")+'">'+$n("check")+"<b>"+r.name+"</b></button>").join("");function on(r,e=!0){st=(r+3)%3;let t=Ht[st];Gi.court=st,e&&Gi.play("swap"),Js("#covers img").forEach((i,n)=>i.classList.toggle("selected",n===st)),Js(".venue").forEach((i,n)=>{i.classList.toggle("selected",n===st),i.setAttribute("aria-pressed",n===st)}),Xe("courtNo","0"+(st+1)),Xe("courtEn",t.en),Xe("courtName",t.name),Xe("place",t.tag),Xe("time",t.time+"  "+t.zone),Q("sun").innerHTML=qs(st===1?"moon":"sun"),Q("heroText").classList.remove("arrive"),Q("heroText").offsetWidth,Q("heroText").classList.add("arrive")}function Nh(r){xt=r,Js("[data-mode]").forEach(e=>{e.classList.toggle("selected",e.dataset.mode===r),e.setAttribute("aria-pressed",e.dataset.mode===r)}),Q("start").querySelector("strong").textContent=r==="warp"?"\u5F00\u542F\u7A7F\u8D8A":r==="tour"?"\u51FA\u53D1\u73AF\u6E38":r==="practice"?"\u5F00\u59CB\u7EC3\u4E60":"\u5F00\u59CB\u6BD4\u8D5B"}function Ks(){Rh("options",ye),Me.hand=ye.hand,Me.compact=ye.compact,Gi.mute(!ye.sound),document.querySelector('[data-icon="sound"]').innerHTML=qs(ye.sound?"sound":"mute"),Q("game").classList.toggle("still",ye.still)}on(0,!1);Nh("quick");Ks();window.__rallyReady&&window.__rallyReady();function hi(r,e,t=!1,i=!0){var n;qr(),Q("mirror")&&(Q("mirror").srcObject=null);let s=Q("dialog");Be=r,Q("veil").hidden=!1,Q("home").inert=!0,Q("stage").inert=!0,s.innerHTML=(i?gg:"")+e,s.classList.toggle("wide",t),s.setAttribute("aria-labelledby","panelTitle"),s.scrollTop=0,(n=s.querySelector(".primary,.option"))===null||n===void 0||n.focus({preventScroll:!0})}function jr(){qr(),Q("mirror")&&(Q("mirror").srcObject=null),Be="",Q("veil").hidden=!0,Q("dialog").innerHTML="",Q("home").inert=!1,Q("stage").inert=!1,Q("cursor").hidden=!0}function pl(){Uh();let r=matchMedia("(pointer:coarse)").matches;hi("input",ci(ml[xt]+"   /   "+Ht[st].en,"\u9009\u62E9\u64CD\u4F5C\u65B9\u5F0F")+"<p>"+Xr()+"\u3000\xB7\u3000"+fg()+"</p>"+Vr("simple","camera","\u514D\u6821\u51C6\u5F00\u6253","\u6444\u50CF\u5934\u611F\u5E94\u52A8\u4F5C \xB7 \u7EFF\u5708\u4EAE\u65F6\u6325\u624B\uFF0C\u4E0D\u7528\u4E3E\u624B\u6216\u8BD5\u6325",!0)+Vr("motion","camera","\u7CBE\u51C6\u4F53\u611F","\u8BC6\u522B\u4EBA\u4F53\u9AA8\u67B6 \xB7 \u652F\u6301\u5DE6\u53F3\u624B\u548C\u9694\u7A7A\u64CD\u4F5C",!1)+Vr("direct","key",r?"\u89E6\u5C4F\u6E38\u73A9":"\u952E\u76D8 / \u9F20\u6807",r?"\u8F7B\u89E6\u629B\u7403\uFF0C\u70B9\u51FB\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u9009\u62E9\u51FB\u7403\u65B9\u5411":"\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u51FB\u5411\u5DE6\u3001\u4E2D\u3001\u53F3")+'<div class="line"><span>\u60EF\u7528\u624B</span>'+vp("hand","\u5DE6\u624B","\u53F3\u624B")+"</div>"+(xt==="warp"?'<div class="line">\u4E2A\u4EBA\u6700\u9AD8\u5206 <strong>'+Number(Ct.warpBest||0)+"</strong></div>":xt==="practice"?"":'<div class="line"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+vp("hard","\u8F7B\u677E","\u7ADE\u6280")+"</div>")+'<button class="link" data-act="help">\u67E5\u770B\u73A9\u6CD5 '+$n("right")+"</button>")}function vp(r,e,t){let i=r==="hand"?ye.hand===1:ye[r];return'<div class="pick"><button data-opt="'+r+'" data-value="0" class="'+(i?"":"selected")+'">'+e+'</button><button data-opt="'+r+'" data-value="1" class="'+(i?"selected":"")+'">'+t+"</button></div>"}function xp(){Uh();let r=(e,t,i)=>'<div class="line"><div>'+t+"<small>"+i+'</small></div><button class="toggle '+(ye[e]?"on":"")+'" aria-label="'+t+'" aria-pressed="'+ye[e]+'" data-opt="'+e+'"></button></div>';hi("settings",ci("SETTINGS","\u504F\u597D\u8BBE\u7F6E")+r("sound","\u6E38\u620F\u97F3\u6548","\u51FB\u7403\u3001\u843D\u5730\u4E0E\u5F97\u5206\u53CD\u9988")+r("guide","\u8F85\u52A9\u63D0\u793A","\u663E\u793A\u843D\u70B9\u3001\u65F6\u673A\u5708\u548C\u8282\u594F\u6761")+r("slow","\u6162\u901F\u6765\u7403","\u964D\u4F4E\u98DE\u884C\u901F\u5EA6\uFF0C\u7559\u51FA\u66F4\u591A\u53CD\u5E94\u65F6\u95F4")+r("compact","\u5C0F\u5E45\u6325\u62CD","\u63D0\u9AD8\u77ED\u8DDD\u79BB\u6325\u62CD\u7684\u7075\u654F\u5EA6")+r("still","\u51CF\u5C11\u52A8\u6001\u6548\u679C","\u5173\u95ED\u955C\u5934\u63A8\u8FDB\u3001\u73AF\u5883\u7C92\u5B50\u548C\u51FB\u7403\u95EA\u5149")+(Le==="home"&&!ki?r("lite","\u6D41\u7545\u4F18\u5148","\u4F7F\u7528\u9884\u6E32\u67D3\u52A8\u4F5C\uFF0C\u7ED9\u4F53\u611F\u8BC6\u522B\u7559\u51FA\u66F4\u591A\u6027\u80FD"):"")+Nt(Ke("back","\u5B8C\u6210","primary","check")))}function vg(){Ih=Be,hi("help",ci("HOW TO PLAY","\u7B2C\u4E00\u62CD\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB")+'<div class="guide"><i>1</i><div><b>\u539F\u5730\u7AD9\u597D\uFF0C\u89D2\u8272\u81EA\u52A8\u8FFD\u7403</b><p>\u6B63\u5BF9\u955C\u5934\uFF0C\u7559\u8DB3\u6325\u81C2\u7A7A\u95F4\u3002\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u76F4\u63A5\u611F\u5E94\u753B\u9762\u91CC\u7684\u8FD0\u52A8\uFF0C\u8BF7\u56FA\u5B9A\u955C\u5934\u3001\u907F\u5F00\u8D70\u52A8\u7684\u4EBA\u3002\u300C\u7CBE\u51C6\u4F53\u611F\u300D\u4E3E\u60EF\u7528\u624B\uFF0C\u5411\u5DE6\u3001\u5411\u53F3\u5404\u8BD5\u6325\u4E00\u6B21\u3002</p></div><i>2</i><div><b>\u770B\u7403\u4E0A\u7684\u5706\u5708\uFF0C\u53D8\u7EFF\u65F6\u6325\u62CD</b><p>\u4F53\u611F\u6A21\u5F0F\u81EA\u52A8\u629B\u7403\u3002\u7528\u60EF\u7528\u624B\u4ECE\u4E00\u4FA7\u5411\u53E6\u4E00\u4FA7\u6325\u8FC7\u8EAB\u524D\uFF0C\u4ECE\u6301\u62CD\u4FA7\u8D77\u6325\u6253\u6B63\u624B\uFF0C\u4ECE\u53E6\u4E00\u4FA7\u8D77\u6325\u6253\u53CD\u624B\u3002\u5FEB\u6325\u6253\u6DF1\uFF0C\u8F7B\u6321\u653E\u77ED\u3002\u6BD4\u8D5B\u4E2D\u5411\u4E0A\u6311\u9AD8\u7403\uFF0C\u538B\u4F4F\u5BF9\u65B9\u540E\u81EA\u52A8\u4E0A\u7F51\u3002\u767D\u5708\u65F6\u51FB\u7403\u6700\u4F73\uFF0C\u6A59\u5708\u504F\u665A\u3002\u952E\u76D8\u6309\u4F4F Shift \u51FB\u7403\u653E\u77ED\uFF0C\u2191 \u6311\u9AD8\u3002</p></div><i>3</i><div><b>\u63A7\u5236\u7EBF\u8DEF\uFF0C\u8C03\u52A8\u5BF9\u624B</b><p>\u952E\u76D8\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u76F4\u63A5\u56DE\u7403\u3002\u9F20\u6807\u6216\u89E6\u5C4F\u53EF\u70B9\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u3002\u63D0\u524D\u592A\u591A\u4F1A\u51FA\u754C\uFF0C\u9519\u8FC7\u4E24\u6B21\u53D1\u7403\u4E22\u4E00\u5206\u3002</p></div><i>4</i><div><b>\u56DB\u79CD\u73A9\u6CD5</b><p>\u5FEB\u901F\u8D5B\u62A2 5 \u5206\u3002\u73AF\u7403\u8D5B\u6BCF\u7AD9\u62A2 2 \u5206\uFF0C\u4E09\u7AD9\u8D62\u4E24\u7AD9\u593A\u51A0\u3002\u7EC3\u4E60\u573A\u540E\u516D\u7403\u7784\u51C6\u53D1\u5149\u5706\u3002\u4E00\u7403\u7A7F\u8D8A\u5171 12 \u7403\uFF0C\u6BCF\u8FDE\u56DE 2 \u7403\u6362\u666F\u3002\u6309 Esc \u6216\u53F3\u4E0A\u89D2\u6309\u94AE\u6682\u505C\uFF0C\u7CBE\u51C6\u4F53\u611F\u8FD8\u53EF\u53CC\u624B\u4E3E\u8FC7\u80A9\u4E00\u79D2\u6682\u505C\u3002</p></div></div>'+Nt(Ke("back","\u77E5\u9053\u4E86","primary","check")))}function _g(){let r=Ht.map((t,i)=>{let n=Ct[i];return'<div class="stamp '+(n?n.wins?"done":"":"dim")+'"><div class="stampView"><img class="stampSky" src="'+Kn("sky"+i+".png")+'" alt="">'+(n!=null&&n.wins?Pl(i):"")+"</div><b>"+t.name+"</b><small>"+(n?(n.wins?"\u5DF2\u96C6\u7AE0 \xB7 "+n.wins+" \u80DC":"\u5DF2\u5230\u8BBF")+(n.best?"<br>\u6700\u957F "+n.best+" \u62CD":""):"\u5C1A\u672A\u5230\u8BBF")+"</small></div>"}).join(""),e=Ht.filter((t,i)=>{var n;return(n=Ct[i])===null||n===void 0?void 0:n.wins}).length;hi("passport",ci("RALLY TRIP   /   PASSPORT","\u65C5\u884C\u62A4\u7167")+"<p>\u6536\u96C6\u8FDB\u5EA6 "+e+" / 3\u3000\xB7\u3000"+(e===3?"\u4E09\u5EA7\u7403\u573A\u7684\u7EAA\u5FF5\u7AE0\u90FD\u6536\u9F50\u4E86\uFF01":"\u8D62\u4E0B\u5FEB\u901F\u8D5B\u6216\u73AF\u7403\u8D5B\u4E2D\u7684\u4E00\u7AD9\uFF0C\u6536\u96C6\u5BF9\u5E94\u5370\u7AE0\u3002")+'</p><div class="stamps">'+r+'</div><p class="logNote">\u4E00\u7403\u7A7F\u8D8A\u6700\u9AD8\u5206\u3000<b>'+Number(Ct.warpBest||0)+"</b>\u3000 \xB7\u3000\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>"+Nt(Ke("back","\u8FD4\u56DE"),Ke("goTour","\u53C2\u52A0\u73AF\u7403\u8D5B","primary","go")),!0)}function gl(r){let e=Q("hands"),t=r?"\u5173\u95ED\u4F53\u611F":"\u4F53\u611F\u9009\u573A";e.classList.toggle("active",r),e.querySelector("b").innerText=t,e.title=r?"\u5173\u95ED\u6444\u50CF\u5934":"\u7528\u6444\u50CF\u5934\u9694\u7A7A\u9009\u573A",e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",r),Q("motionHint").hidden=!r}function zi(r=!1){Q("hud").hidden=!1,Q("replayHud").hidden=!0,it.reset(),Zs=!1,jr(),Le="home",ln=!1,tr=!1,Q("portal").hidden=!0,Vi=!1,Q("tracker").trail=[],Q("tracker").getContext("2d").clearRect(0,0,Q("tracker").width,Q("tracker").height),r&&Me.active?(Oe="motion",oi=performance.now(),Me.reader.reset()):(Me.stop(),Oe=""),gl(Oe==="motion"),Q("home").hidden=!1,Q("stage").hidden=!0,Q("rotate").hidden=!0,$=null,Si=[],on(st,!1),Q("start").focus({preventScroll:!0})}function Oh(){if(Be==="lost"){zi();return}if(Be==="help"){Ih==="input"?pl():Ih==="pause"?li():jr();return}if(Be==="settings"&&Le==="play"){li();return}if(Be==="pause"){Wr();return}if(Be==="cal"||Be==="cameraError"){if(Me.stop(),Vi){zi();return}ln?li():pl();return}if(Be==="finish"||Be==="error"){zi();return}jr()}function Fh(r){if(Me.stop(),tr=!1,ln=Le==="play",Le==="home"&&Oe==="motion"&&(Oe="",gl(!1),Vi=!0),($==null?void 0:$.phase)==="end"||Le==="clip"){Oe=Qs(),qr(),Be==="finish"&&ta(),Wt(Oe==="touch"?"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u6309\u952E\u6E38\u73A9");return}let e=Me.requestedSimple,t=e?Ke("basicCamera","\u9ED8\u8BA4\u955C\u5934\u91CD\u8BD5","primary","camera"):Ke("motion","\u91CD\u65B0\u8FDE\u63A5\u6444\u50CF\u5934","secondary","camera"),i=e?Ke("simple","\u91CD\u8BD5\u524D\u7F6E\u955C\u5934","secondary","retry"):Ke("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera");hi("cameraError",ci("CAMERA",r.includes("\u6743\u9650")?"\u9700\u8981\u76F8\u673A\u6743\u9650":"\u6444\u50CF\u5934\u672A\u8FDE\u63A5")+'<p id="deviceError"></p>'+Nt(t,i)+Nt(Vi?Ke("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):Ke("direct",ea(),"secondary","key"))),Xe("deviceError",r.includes("\u6743\u9650")?"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u300C\u8BBE\u7F6E \u2192 \u5E94\u7528 \u2192 \u5F53\u524D\u6D4F\u89C8\u5668 \u2192 \u6743\u9650\u300D\u5141\u8BB8\u76F8\u673A\uFF0C\u518D\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u7684\u300C\u7F51\u7AD9\u8BBE\u7F6E\u300D\u5141\u8BB8\u6444\u50CF\u5934\u3002":r)}function ul(r=!1){Vi=r,ln=Le==="play",Bt=0,Xt=0,Qn=!1,oi=performance.now(),dl=[],Me.reader.gain=1,hi("cal",ci("MOTION   /   "+(ye.hand===1?"\u53F3\u624B":"\u5DE6\u624B"),"\u7A7A\u624B\u8BD5\u6325")+'<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">\u663E\u793A\u53D6\u666F</button></div><h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p id="calhint">\u8BA9\u80A9\u8180\u548C\u624B\u8155\u5165\u955C\u3002\u770B\u4E0D\u5230\u52A8\u4F5C\u65F6\u53EF\u76F4\u63A5\u514D\u6821\u51C6\u5F00\u6253\u3002</p>'+Nt(Ke("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera"))+Nt(r?Ke("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):Ke("direct",ea(),"secondary","key"),Ke("switchHand","\u5207\u6362\u60EF\u7528\u624B","secondary","retry"))+'<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">\u4EC5\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u5F55\u5236\u3001\u4E0D\u4E0A\u4F20</p>'),ll(null,ye.hand),Me.hand=ye.hand,Me.start()}function Dh(r=!1){ln=Le==="play",Vi=!1,hi("cal",ci("MOTION","\u514D\u6821\u51C6\u5F00\u6253")+'<h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p>\u5141\u8BB8\u6444\u50CF\u5934\u540E\u76F4\u63A5\u5F00\u59CB\u3002\u4FDD\u6301\u955C\u5934\u7A33\u5B9A\uFF0C\u7EFF\u5708\u4EAE\u65F6\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B\u3002\u4EC5\u672C\u673A\u5904\u7406\u3002</p><div id="cameraHelp" hidden></div>'+Nt(Ke("direct",ea(),"secondary","key"))),(r||!Me.useSimple())&&Me.start(!0,r)}function xg({lm:r,a:e,other:t,swing:i,now:n,simple:s,activity:a}){if(s){if(oi=n,Be==="cal"||Be==="lost"){Oe="motion",ln||$&&Le==="play"?($.opt.motion=!0,Wr(!0)):Hr();return}if(Le!=="play"||Be||!$||!Q("rotate").hidden)return;Q("live").style.setProperty("--motion",Math.round(a*100)+"%"),i&&jt<=0&&$.left<=$.window+.08&&!$.missed?$.swing(i.dir,i.power,i):i&&(Me.flow.last=-1/0);return}if(Be==="cal"){var o,c;let p=Bt===0&&((o=t==null?void 0:t.raise)!==null&&o!==void 0?o:-2)>((c=e==null?void 0:e.raise)!==null&&c!==void 0?c:-2)?-ye.hand:ye.hand;if(ll(r,p,"calview",{step:Bt,now:n,still:ye.still,hold:Xt?Math.min(1,(n-Xt)/480):0}),Js(".cal-steps b").forEach((g,f)=>g.classList.toggle("done",f<Bt)),Xe("latency","\u672C\u673A\u8BC6\u522B\u3000\xB7\u3000"+Math.round(Me.fps)+" \u5E27/\u79D2\u3000\xB7\u3000\u5904\u7406 "+Math.round(Me.latency)+" ms"),Bt===3)return;if(!e&&!(Bt===0&&(t==null?void 0:t.raise)>.18)){Bt===0&&(Xt=0),Xe("calinfo",r?"\u8BF7\u8BA9\u60EF\u7528\u624B\u548C\u53CC\u80A9\u5B8C\u6574\u5165\u955C":"\u8BF7\u7AD9\u5230\u53D6\u666F\u6846\u4E2D\u592E"),Xe("calhint","\u53EF\u70B9\u300C\u663E\u793A\u53D6\u666F\u300D\u68C0\u67E5\u7AD9\u4F4D\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u3002");return}if(Bt===0){var l,h;if(Xe("calinfo","\u60EF\u7528\u624B\u4E3E\u5230\u80A9\u8180\u4E0A\u65B9\uFF0C\u4FDD\u6301\u534A\u79D2"),((l=e==null?void 0:e.raise)!==null&&l!==void 0?l:-2)>.18||((h=t==null?void 0:t.raise)!==null&&h!==void 0?h:-2)>.18){if(Xt||(Xt=n),n-Xt>480){var u,d;((u=t==null?void 0:t.raise)!==null&&u!==void 0?u:-2)>((d=e==null?void 0:e.raise)!==null&&d!==void 0?d:-2)&&(ye.hand*=-1),Ks(),Bt=1,Me.reader.reset(),Xt=n,Q("dialog").querySelector(".kicker").textContent="MOTION   /   "+(ye.hand===1?"\u53F3\u624B":"\u5DE6\u624B")}}else Xt=0;return}let m=Bt===1?-1:1;if(Xe("calinfo",Bt===1?"01 / 02\u3000\u5411\u5DE6\u6325\u62CD \u2190":"02 / 02\u3000\u5411\u53F3\u6325\u62CD \u2192"),Xe("calhint",Xt&&n-Xt>6100?"\u8BD5\u7740\u52A0\u5FEB\u624B\u8155\u79FB\u52A8\uFF0C\u6CBF\u7BAD\u5934\u6325\u8FC7\u80F8\u524D\u3002":"\u7528"+(ye.hand===1?"\u53F3\u624B":"\u5DE6\u624B")+"\u6CBF\u7BAD\u5934\u6325\u8FC7\u8EAB\u524D\uFF0C\u6325\u5B8C\u7A0D\u505C\u3002"),i&&i.dir===m&&n-Xt>180&&(dl.push(i.range),Bt++,Xt=n,Gi.play("hit",{position:{x:0},side:1,q:.83}),Bt===3)){Me.reader.gain=Ce(.67/Math.min(...dl),.97,1.34),Xe("calinfo","\u8BD5\u6325\u6210\u529F\uFF01"),Xe("calhint",Vi?"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u6307\u5411\u7403\u573A\u6216\u6309\u94AE\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4\u3002":"\u7EFF\u5708\u4EAE\u8D77\u5C31\u6325\u62CD\u3002\u53CC\u624B\u4E3E\u8FC7\u80A9\u5E76\u4FDD\u6301\u4E00\u79D2\u53EF\u6682\u505C\u3002");let g=Me.id;setTimeout(()=>{Be!=="cal"||Bt!==3||g!==Me.id||(Oe="motion",oi=performance.now(),Vi?zi(!0):ln?($.opt.motion=!0,$.opt.hand=ye.hand,Wr(!0)):Hr())},1270)}return}if(Oe==="motion"){if(e?oi=n:n-oi>260&&!Q("cursor").hidden&&qr(),Be){Be==="lost"?e?(Qn||(Qn=n),n-Qn>840&&(Qn=!1,Wr(!0))):Qn=!1:e&&["finish","pause","settings","help","passport"].includes(Be)&&Ph(e,n);return}if(Le==="home"){e&&Ph(e,n);return}if(Le==="play"&&n-gp>40)if(ll(r,ye.hand,"tracker",{now:n,still:ye.still}),gp=n,(e==null?void 0:e.raise)>.42&&(t==null?void 0:t.raise)>.42&&jt<=0){if(sn||(sn=n),n-sn>1e3){sn=0,li();return}}else sn=0;Le==="clip"&&e&&Ph(e,n),Le==="play"&&e&&i&&jt<=0&&!sn&&Q("rotate").hidden&&!$.swing(i.dir,i.power,i)&&$.phase==="setup"&&Gi.play("early")}}function qr(){an==null||an.classList.remove("aimed"),an=null,Lh.reset(performance.now()),Q("cursor").hidden=!0}function Ph(r,e){var t;if(document.hidden)return;let i=Lh.move(r,e),n=i.x*innerWidth,s=i.y*innerHeight,a=Q("cursor");a.hidden=!1,a.style.left=n+"px",a.style.top=s+"px";let o=(t=document.elementFromPoint(n,s))===null||t===void 0?void 0:t.closest("button");an!==o&&(an==null||an.classList.remove("aimed"),an=o,o==null||o.classList.add("aimed"));let c=Lh.dwell(o,e);a.style.setProperty("--f",c*100+"%"),c===1&&o.click()}function vl(){var r,e,t;let i=be,n=Q("gl");be=null,i==null||i.cancelTransition(),n.removeEventListener("webglcontextlost",yp),n.replaceWith(n.cloneNode()),i==null||(r=i.renderer)===null||r===void 0||r.dispose(),i!=null&&(e=i.renderer)!==null&&e!==void 0&&e.getContext().isContextLost()||i==null||(t=i.renderer)===null||t===void 0||t.forceContextLoss()}function fl(r){be&&!!be.lite!==(ki||ye.lite)&&vl(),be||(be=new el(Q("gl"),Q("fx"),Q("sky"),ki||ye.lite),be.lite||Q("gl").addEventListener("webglcontextlost",yp)),be.cancelTransition(),Q("portal").hidden=!0,be.setCourt(r),be.resize(),xt==="warp"&&be.warm()}function yp(r){if(r.currentTarget!==Q("gl")||!be||be.lite)return;r.preventDefault();let e=be.index;ki=!0,vl(),Le!=="home"&&(fl(e),Le==="clip"?(it.paused=!0,be.render(it.advance(0),0,Ai(ut({},ye),{guide:!1}))):$&&(!Be&&["setup","toss","flight"].includes($.phase)&&(jt=Math.max(2,jt)),be.render($,0,ye)),er=performance.now(),Wt("\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F\uFF0C\u6BD4\u8D5B\u8FDB\u5EA6\u5DF2\u4FDD\u7559"))}function Hr(r=!1){Uh(),jr(),Le="play",ln=!1,tr=!1,gl(!1),Vi=!1,it.reset(),sn=0,Zs=!1,Q("tracker").hidden=Oe!=="motion"||Me.simple,r||(Si=[],$s=st),Q("home").hidden=!0,Q("stage").hidden=!1;try{try{fl(st)}catch(e){if(ki||ye.lite)throw e;ki=!0,vl(),fl(st),Wt("\u5DF2\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F")}Q("warpTag").hidden=!0}catch(e){console.error(e),Me.stop(),hi("error",ci("GRAPHICS","\u65E0\u6CD5\u5EFA\u7ACB 3D \u753B\u9762")+"<p>\u8BF7\u5728 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u662F\u5426\u5F00\u542F\u3002</p>"+Nt(Ke("back","\u8FD4\u56DE\u9009\u573A","primary")));return}$=new oa({practice:xt==="practice",warp:xt==="warp",hard:ye.hard&&!["practice","warp"].includes(xt),to:xt==="tour"?2:5,hand:ye.hand,slow:ye.slow,motion:Oe==="motion"},Mg),jt=Oe==="motion"?3:1.65,er=performance.now(),oi=er,Gr=0,Q("grade").textContent="",Q("grade").dataset.html="",ai("callout",""),Q("live").hidden=Oe!=="motion",Q("touchzones").hidden=Oe!=="touch",Me.reader.reset(),ia(),kh(),be.render($,0,ye)}function li(){Le!=="play"||!$||$.phase==="end"||(tr=!1,hi("pause",ci("PAUSED   /   "+Xr(),"\u6BD4\u8D5B\u6682\u505C")+"<p>"+ml[xt]+"\u3000\xB7\u3000"+mg()+"\u3000\xB7\u3000"+($.warp?$.stats.points+" \u5206":$.practice?"\u7B2C "+($.index+1)+" \u7403":$.scores.join(" : "))+"</p>"+Vr("resume","play","\u7EE7\u7EED\u6BD4\u8D5B","\u5012\u6570\u7ED3\u675F\u540E\u6062\u590D\u5F53\u524D\u753B\u9762",!0)+Vr("settings","gear","\u8C03\u6574\u8F85\u52A9","\u97F3\u6548\u3001\u6162\u901F\u7403\u3001\u63D0\u793A\u548C\u7075\u654F\u5EA6")+Vr("change",Oe==="motion"?"key":"camera",Oe==="motion"?ea():"\u5207\u6362\u5230\u4F53\u611F","\u4FDD\u7559\u5DF2\u6709\u6BD4\u5206\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206")+Nt(Ke("home","\u9000\u51FA\u6BD4\u8D5B","secondary","home"),Ke("help","\u73A9\u6CD5\u8BF4\u660E","secondary","help")),!1,!1))}function Wr(r=!1){if(Oe==="motion"&&!Me.active){Me.requestedSimple?Dh(Me.requestedBasic):ul();return}jr(),r&&$.replay(),$.phase!=="end"&&(jt=["point","fault"].includes($.phase)?0:3,tr=!1,ln=!1,oi=er=performance.now(),Me.reader.reset(),Q("live").hidden=Oe!=="motion",Q("touchzones").hidden=Oe!=="touch",Q("tracker").hidden=Oe!=="motion"||Me.simple,Zs=!1,sn=0,ia(),kh(),be.render($,0,ye))}function yg(){if(Me.simple){Fh("\u6444\u50CF\u5934\u753B\u9762\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u5F53\u524D\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u8FDE\u955C\u5934\u6216\u5207\u6362\u5230\u89E6\u5C4F\u7EE7\u7EED\u3002");return}tr=!0,Qn=!1,hi("lost",ci("TRACKING PAUSED","\u6682\u65F6\u770B\u4E0D\u5230\u6325\u62CD\u624B")+"<p>\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BA9\u80A9\u3001\u8098\u548C\u60EF\u7528\u624B\u91CD\u65B0\u5165\u955C\uFF0C\u7AD9\u7A33\u540E\u81EA\u52A8\u5012\u6570\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206\u3002</p>"+Nt(Ke("simple","\u514D\u6821\u51C6\u7EE7\u7EED","primary","camera"))+Nt(Ke("direct",ea(),"secondary","key"),Ke("motion","\u91CD\u65B0\u6821\u51C6","primary","camera"))+Ke("home","\u8FD4\u56DE\u9009\u573A","link"),!1,!1)}function _p(){Me.stop(),Oe=Qs(),Le==="play"&&$?($.opt.motion=!1,Wr(!0)):Hr()}function Mg(r,e){if(it.event(r,$),r==="setup"){be==null||be.clear(),Gr=0;return}if(Gi.play(r,e),be.event(r,e,$),r==="end"){bg();return}if(r==="warp"&&(e.swap&&(on(st+1),be.transition(st,$,ye)),ai("grade","<strong>+"+e.award+"</strong><small>"+(e.swap?"\u7A7F\u8D8A \xB7 "+Xr():"\u518D\u56DE\u4E00\u7403\u7A7F\u8D8A")+"</small>"),Gr=$.clock+1.07),r==="reach"&&(ai("grade","<strong>\u5DEE\u4E00\u6B65</strong><small>\u6765\u7403\u8D85\u51FA\u63A5\u7403\u8303\u56F4</small>"),Gr=$.clock+.7),r==="grade"||r==="early"){let t=r==="early"?"\u518D\u7B49\u4E00\u4E0B":{perfect:"\u5B8C\u7F8E\u51FB\u7403",good:"\u597D\u7403",soon:"\u6325\u65E9\u4E86",late:"\u6325\u665A\u4E86"}[e.result],i=r==="early"?"\u7B49\u7403\u9760\u8FD1\u518D\u6325":(e.dir<0?"\u5DE6\u8DEF":e.dir>0?"\u53F3\u8DEF":"\u4E2D\u8DEF")+"\u3000"+$.speed+" km/h",n=r==="early"?"":e.stroke+" \xB7 "+t,s=r==="early"?"":'<span class="pace"><i style="width:'+Math.round(e.power*100)+'%"></i></span><small>'+(Math.abs(e.offset)<25?"\u6B63\u4E2D\u751C\u533A":(e.offset>0?"\u65E9 ":"\u665A ")+Math.abs(e.offset)+" ms")+"\u3000\u529B\u5EA6 "+Math.round(e.power*100)+"%</small>";ai("grade","<strong>"+(n||t)+"</strong><small>"+i+"</small>"+s),Gr=$.clock+.89}if(r==="fault"&&ai("callout",e.reason+"<small>"+(e.letBall?"\u672C\u6B21\u53D1\u7403\u91CD\u6765":"\u8FD8\u6709\u4E00\u6B21\u53D1\u7403\u673A\u4F1A")+"</small>"),r==="point"){let t=e.winner===1,i=$.warp?t?"\u6311\u6218\u5B8C\u6210":"\u8FDE\u51FB\u4E2D\u65AD":$.practice?e.reason:t?"\u6211\u65B9\u5F97\u5206":"\u5BF9\u624B\u5F97\u5206",n=$.warp?$.stats.points+" \u5206 \xB7 "+$.stats.tries+" / 12":$.practice?$.index+1+" / 10":e.reason+"\u3000\xB7\u3000"+$.scores.join(" : ");e.reason==="\u672A\u63A5\u5230\u7403"&&!$.duel&&(n=$.failures>=2?"\u7403\u843D\u5730\u65F6\u5F00\u59CB\u5F15\u62CD":"\u7B49\u5706\u5708\u53D8\u7EFF\u518D\u6325\u62CD"),ai("callout",(t?"<strong>"+i+"</strong>":i)+"<small>"+n+"</small>")}}function bg(){var r,e;let t=$.stats,i={court:st,stats:ut({},t),scores:[...$.scores],won:$.scores[0]>$.scores[1]};Si.push(i);let n=(e=Ct[r=st])!==null&&e!==void 0?e:Ct[r]={wins:0,best:0,plays:0};if(n.plays++,n.best=Math.max(n.best,t.best),!$.practice&&!$.warp&&i.won&&n.wins++,$.warp){i.record=t.points>(Ct.warpBest||0),Ct.warpBest=Math.max(t.points,Ct.warpBest||0);for(let a=0;a<=Math.min(2,t.portals);a++){var s;let o=($s+a)%3;(s=Ct[o])!==null&&s!==void 0||(Ct[o]={wins:0,best:0,plays:0})}}Rh("passport",Ct),ta()}function Sg(){let r={ok:"\u6210\u529F",wide:"\u504F\u79BB\u76EE\u6807",out:"\u51FA\u754C\u6216\u4E0B\u7F51",miss:"\u672A\u63A5\u5230"};return'<ol class="drills" aria-label="\u524D\u56DB\u7403\u81EA\u7531\u56DE\u7403\uFF0C\u540E\u516D\u7403\u76EE\u6807\u533A\u7ED3\u679C">'+$.drills.map((t,i)=>{let n=t.target==null?"\u81EA\u7531":["\u5DE6\u8DEF","\u4E2D\u8DEF","\u53F3\u8DEF"][1+t.target],s=t.success?"\u2713":t.outcome==="wide"?"\u504F":t.outcome==="out"?"\u51FA":"\xD7";return'<li class="'+t.outcome+'" aria-label="\u7B2C '+(i+1)+" \u7403\uFF0C"+n+"\uFF0C"+r[t.outcome]+'"><small>'+(i<4?i+1:["\u5DE6","\u4E2D","\u53F3"][1+t.target])+"</small><b>"+s+"</b></li>"}).join("")+'</ol><p class="tip">'+ru($.drills,Oe==="motion")+"</p>"}function ta(){let r=Si[Si.length-1],e=r.stats,t=xt==="tour",i=t&&Si.length<3,n=Si.filter(g=>g.won).length,s=i?[r]:Si,a=g=>s.reduce((f,v)=>f+v.stats[g],0),o=g=>Math.max(...s.map(f=>f.stats[g])),c=Math.round(a("hits")*100/Math.max(1,a("tries"))),l=$.practice?"\u5341\u7403\u7EC3\u4E60\u5B8C\u6210":r.won?"\u6BD4\u8D5B\u80DC\u5229\uFF01":"\u60DC\u8D25\uFF0C\u518D\u6765\u4E00\u5C40",h=$.practice?e.legalReturns+" / 10":r.scores.join(" : "),u=$.practice?"\u56DE\u5230\u754C\u5185\u3000\xB7\u3000\u5B8C\u7F8E\u51FB\u7403 "+e.perfect+" \u6B21":r.won?"\u5DF2\u6536\u96C6\u300C"+Xr()+"\u300D\u5370\u7AE0":"\u5C1D\u8BD5\u628A\u7403\u6253\u5411\u5BF9\u624B\u7684\u53E6\u4E00\u4FA7";t&&!i&&(l=n>=2?"\u73AF\u7403\u51A0\u519B\uFF01":"\u73AF\u7403\u8D5B\u5B8C\u6210",h=n+" : "+(3-n),u=Si.map(g=>Ht[g.court].name+" "+g.scores.join("\u2013")).join("\u3000")),$.warp&&(l=r.record?"\u7A7F\u8D8A\u65B0\u7EAA\u5F55\uFF01":"\u7A7F\u8D8A\u6311\u6218\u5B8C\u6210",h=e.points+" \u5206",u="\u56DE\u7403\u6210\u529F "+e.legalReturns+" / 12\u3000\xB7\u3000\u7A7F\u8D8A "+e.portals+" \u6B21");let d=(g,f)=>"<div><b>"+g+"</b><span>"+f+"</span></div>",p=!$.warp&&!$.practice?s.filter(g=>g.won):[],m=p.length?'<div class="trophies">'+p.map(g=>Pl(g.court)).join("")+"</div>":"";hi("finish",ci(ml[xt]+"   /   "+Xr(),l)+m+'<div class="result"><span>'+h+"</span><p>"+u+'</p></div><div class="stats">'+d($.warp?e.streak:$.practice?e.targets+"/6":o("best"),$.warp?"\u6700\u9AD8\u8FDE\u51FB":$.practice?"\u76EE\u6807\u547D\u4E2D":"\u6700\u957F\u76F8\u6301")+d(c+"%",$.practice?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387")+d(o("fast"),"\u6700\u5FEB km/h")+"</div>"+($.practice?Sg():"<p>\u5B8C\u7F8E\u51FB\u7403 "+a("perfect")+" \u6B21"+(i?"\u3000\xB7\u3000\u4E0B\u4E00\u7AD9 "+Ht[(st+1)%3].name:"")+"</p>")+Nt(Oe==="motion"&&!Me.simple?Ke("lobby","\u4F53\u611F\u9009\u573A","secondary","camera"):Ke("home","\u6362\u7403\u573A","secondary","home"),Ke(i?"continue":"replay",i?"\u524D\u5F80\u4E0B\u4E00\u7AD9":"\u518D\u6765\u4E00\u5C40","primary",i?"go":"retry"))+'<div class="links">'+(it.best?Ke("watch","\u7CBE\u5F69\u56DE\u653E","link","play"):"")+(Oe==="motion"?Ke("home","\u5173\u95ED\u4F53\u611F","link","close"):"")+Ke("card","\u4FDD\u5B58\u65C5\u884C\u660E\u4FE1\u7247","link","download")+"</div>"+(Oe==="motion"&&!Me.simple?'<p class="ghost">\u79FB\u52A8\u60EF\u7528\u624B\u9009\u62E9\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4</p>':""),!1,!1)}function Tg(){it.play()&&(jr(),Le="clip",Q("hud").hidden=!0,Q("replayHud").hidden=!1,be.clear(),ia(),Bh(),Xe("speedBtn","0.65\xD7"))}function Bh(){if(be.cancelTransition(),be.clear(),xt!=="warp")return;let r=($s+it.advance(0).portals)%3;be.index!==r&&be.setCourt(r)}function zh(){be.index!==st&&be.setCourt(st),be.cancelTransition(),Le="play",Q("hud").hidden=!1,Q("replayHud").hidden=!0,Q("rotate").hidden=!0,be.clear(),ta()}function Mp(){if(it.position>=it.duration){it.seek(0),Bh(),it.paused=!1;return}it.paused=!it.paused}Q("scrub").addEventListener("input",r=>{it.seek(+r.target.value/1e3),Bh()});function kh(){let r=$,e=r.practice,t=Oe==="motion",i=Oe==="touch";if(Xe("boardLabel",e?"\u7EC3\u4E60\u573A \xB7 "+Math.min(10,r.index+1)+"/10":(xt==="tour"?"\u7B2C "+(Si.length+1)+" \u7AD9":"\u5FEB\u901F\u8D5B")+" \xB7 \u62A2 "+r.opt.to+" \u5206"),Xe("name1",e?"\u754C\u5185":"\u6211\u65B9"),Xe("name2",e?"\u76EE\u6807":"\u5BF9\u624B"),Xe("score1",e?r.stats.legalReturns:r.scores[0]),Xe("score2",e?r.stats.targets:r.scores[1]),Q("serve1").hidden=e||r.server!==1,Q("serve2").hidden=e||r.server!==-1,Xe("statusTop",Xr()),Xe("statusBot",e?r.target==null?"\u81EA\u7531\u56DE\u7403":["\u7784\u51C6\u5DE6\u4FA7","\u7784\u51C6\u4E2D\u8DEF","\u7784\u51C6\u53F3\u4FA7"][r.target+1]:r.scores.every(l=>l===r.opt.to-1)?"\u51B3\u80DC\u5206":r.rally>0?"\u76F8\u6301 "+r.rally+" \u62CD":r.server===1?r.fault?"\u4E8C\u53D1":"\u6211\u65B9\u53D1\u7403":"\u5BF9\u624B\u53D1\u7403"),t){let l=performance.now()-oi>430;Q("live").classList.toggle("flow",!!Me.simple),Q("live").classList.toggle("warn",l),Xe("live",l?"\u8BF7\u4FDD\u6301\u5165\u955C":Me.simple?"\u25CF  \u52A8\u4F5C\u611F\u5E94":sn?"\u4FDD\u6301\u4E3E\u624B\u6682\u505C":"\u25CF  \u4F53\u611F\u5728\u7EBF")}if(r.warp){let l=r.stats;Xe("boardLabel","\u4E00\u7403\u7A7F\u8D8A \xB7 "+Math.min(l.tries+(r.hitter===1&&r.phase==="flight"&&r.t<r.f.time||r.phase==="point"?0:1),12)+"/12"),Xe("name1","\u5F97\u5206"),Xe("name2","\u7A7F\u8D8A"),Xe("score1",l.points),Xe("score2",l.portals),Q("serve1").hidden=Q("serve2").hidden=!0,Xe("statusBot",l.tries>=11?"\u6700\u540E\u51B2\u523A":l.combo%2?"\u518D\u56DE 1 \u7403\u7A7F\u8D8A":"\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A"),Q("warpTag").hidden=!l.combo,l.combo&&ai("warpTag","\xD7 "+l.combo+"<b>COMBO</b>")}r.clock>=Gr&&ai("grade",""),["point","fault"].includes(r.phase)||ai("callout","");let n="",s=!1,a=r.phase==="toss"&&r.server===1;if(jt>0&&!["point","fault"].includes(r.phase))ai("callout","<strong>"+Math.ceil(jt)+"</strong><small>"+(t?Me.simple?"\u7EFF\u5708\u4EAE\u65F6\uFF0C\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B":"\u7A7A\u624B\u6325\u62CD\u3000\xB7\u3000\u81EA\u52A8\u8DD1\u4F4D":i?"\u70B9\u51FB\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u51FB\u7403":"\u2190\u3000\u7A7A\u683C\u3000\u2192\u3000\u63A7\u5236\u7EBF\u8DEF")+"</small>");else if(r.phase==="point"||r.phase==="fault"){let l=Math.max(1,Math.ceil((r.practice?1.12:1.72)-r.t));n=(r.phase==="fault"?"\u91CD\u65B0\u53D1\u7403":"\u81EA\u52A8\u7EE7\u7EED")+" \xB7 "+l+" \u79D2"+(i?"\u3000\u8F7B\u89E6\u8DF3\u8FC7":"")}else if(r.ready)n=t?"\u51C6\u5907\u81EA\u52A8\u629B\u7403":i?"\u8F6E\u5230\u4F60\u53D1\u7403 \xB7 \u8F7B\u89E6\u5C4F\u5E55\u629B\u7403":"\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u629B\u7403",i&&r.t>1.2&&ai("callout","<strong>\u8F6E\u5230\u4F60\u53D1\u7403</strong><small>\u8F7B\u89E6\u7403\u573A\u4EFB\u610F\u4F4D\u7F6E\u629B\u7403</small>");else if((r.incoming||a)&&!r.missed){var o,c;r.queued?n="\u5DF2\u6325\u62CD":r.left<-r.grace?n="\u9519\u8FC7\u51FB\u7403\u70B9":r.timing?(s=!0,n=t?"\u6325\u62CD\uFF01":i?"\u51FB\u7403\uFF01":"\u51FB\u7403\uFF01\u3000\u2190\u3000\u7A7A\u683C\u3000\u2192"):a?n="\u7B49\u7403\u4E0B\u843D":r.left<.89&&ye.guide&&(n=(o=r.f)!==null&&o!==void 0&&o.volley?r.intercept.y>1.68?"\u9AD8\u7403 \xB7 \u51C6\u5907\u6263\u6740":"\u7F51\u524D \xB7 \u51C6\u5907\u622A\u51FB":(c=r.f)!==null&&c!==void 0&&c.drop?"\u77ED\u7403 \xB7 \u5411\u524D\u8FFD":"\u51C6\u5907\u6325\u62CD")}if(Xe("instruction",n),Q("instruction").classList.toggle("hot",s),Q("meter").hidden=!(ye.guide&&jt<=0&&(r.incoming||a)&&!r.missed&&!r.queued&&r.left<.93),!Q("meter").hidden){let l=u=>100*Ce((.93-u)/1.15,0,1)+"%",h=Q("meter").firstElementChild;h.style.left=l(r.window),h.style.width=(r.window+r.grace)/1.15*100+"%",Q("meter").lastElementChild.style.left=l(r.left)}}function ia(){Ti=null;let r=innerHeight>innerWidth;Q("rotate").hidden=!((Le==="play"||Le==="clip")&&!Be&&r),Le!=="home"&&be&&(be.resize(),Le==="play"&&Be&&$&&be.render($,0,ye))}function bp(r){requestAnimationFrame(bp);try{wg(r)}catch(e){if(console.error(e),Le==="clip"){zh(),Wt("\u56DE\u653E\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u8FD4\u56DE\u6210\u7EE9\u9875");return}if(Le==="play"&&$&&be&&!Be){if($.phase==="end"){hi("finish",ci(ml[xt],"\u6BD4\u8D5B\u7ED3\u675F")+"<p>"+$.scores.join(" : ")+"</p>"+Nt(Ke("home","\u6362\u7403\u573A","secondary","home"),Ke("replay","\u518D\u6765\u4E00\u5C40","primary","retry")),!1,!1);return}ye.still?(li(),Wt("\u753B\u9762\u4E2D\u65AD\uFF0C\u7EE7\u7EED\u6BD4\u8D5B\u53EF\u6062\u590D")):(ye.still=!0,be.clear(),Wt("\u5DF2\u5173\u95ED\u7279\u6548\uFF0C\u6BD4\u8D5B\u7EE7\u7EED"))}}}function wg(r){let e=Ce((r-er)/1e3,0,.1);if(er=r,Oe==="motion"&&Me.active&&Be!=="cal"){let t=r-oi;Le==="home"&&Xe("motionHint",t>700?"\u8BF7\u4FDD\u6301\u5165\u955C\uFF0C\u79BB\u5F00 30 \u79D2\u5C06\u5173\u95ED\u6444\u50CF\u5934":"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u505C\u7559\u4E00\u79D2\u9009\u62E9"),t>3e4&&(Le==="home"||Le==="clip"||Be)&&(Me.stop(),Oe=Qs(),gl(!1),qr(),Le==="play"&&$&&($.opt.motion=!1,Be==="finish"?ta():li()),Wt("\u957F\u65F6\u95F4\u672A\u5165\u955C\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"))}if(Le==="clip"&&Q("rotate").hidden){let t=it.advance(e),i=($s+t.portals)%3;xt==="warp"&&i!==be.index&&be.transition(i,t,ye),be.render(t,it.paused?0:e*it.speed,Ai(ut({},ye),{guide:!1})),Q("scrub").value=Math.round(1e3*it.position/it.duration),Xe("clipBtn",it.paused?it.position>=it.duration?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C")}if(Le==="play"&&be&&$&&!Be&&Q("rotate").hidden){if(Oe==="motion"&&!tr&&r-oi>(Me.simple?3e3:1450)&&$.phase!=="point"){yg();return}if(Zs=Oe==="motion"&&r-oi>480&&["toss","flight"].includes($.phase),Zs){Xe("live",Me.simple?"\u7B49\u5F85\u6444\u50CF\u5934\u753B\u9762":"\u8BF7\u4FDD\u6301\u5165\u955C");return}jt>0?jt-=e:(Oe==="motion"&&$.ready&&$.t>.84&&$.toss(),$.opt.lag=Oe==="motion"?Me.latency:0,$.update(e),($.phase==="flight"||$.phase==="toss")&&it.sample($)),$.phase!=="end"&&(kh(),be.render($,e,ye),e>.044?(Ys++,hl=0):(Ys=Math.max(0,Ys-1),hl++),!be.lite&&Ys>19&&be.quality>.61&&(be.resize(be.quality-.2),Ys=0),!be.lite&&hl>360&&be.quality<.99&&(be.resize(Math.min(1,be.quality+.2)),hl=0))}}requestAnimationFrame(bp);function Gh(r){var e,t,i;switch(r){case"start":Oe==="motion"&&Me.active?Hr():pl();break;case"hands":Oe==="motion"?zi():ul(!0);break;case"lobby":zi(!0);break;case"home":zi();break;case"prev":on(st-1);break;case"next":on(st+1);break;case"sound":ye.sound=!ye.sound,Ks(),Gi.unlock(),Wt(ye.sound?"\u97F3\u6548\u5DF2\u5F00\u542F":"\u97F3\u6548\u5DF2\u5173\u95ED");break;case"full":(e=document.fullscreenElement?document.exitFullscreen():(t=(i=document.documentElement).requestFullscreen)===null||t===void 0?void 0:t.call(i))===null||e===void 0||e.catch(()=>Wt("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break;case"settings":xp();break;case"help":vg();break;case"back":Oh();break;case"passport":_g();break;case"goTour":Nh("tour"),Gh("start");break;case"switchHand":ye.hand*=-1,Ks(),Bt=0,Xt=0,dl=[],Me.reader.reset(),Xe("calhint","\u624B\u8155\u3001\u80A9\u8180\u548C\u624B\u8098\u8BF7\u4FDD\u6301\u5728\u753B\u9762\u4E2D\u3002"),Q("dialog").querySelector(".kicker").textContent="MOTION   /   "+(ye.hand===1?"\u53F3\u624B":"\u5DE6\u624B");break;case"motion":ul(Be==="cameraError"&&Vi);break;case"basicCamera":Dh(!0);break;case"playVideo":Me.playVideo();break;case"simple":Dh();break;case"preview":{let n=Q("mirror");if(!n||!Me.stream){Wt("\u8BF7\u5148\u5141\u8BB8\u6444\u50CF\u5934\u8BBF\u95EE");break}n.hidden=!n.hidden,n.srcObject=n.hidden?null:Me.stream,document.querySelector(".previewBtn").textContent=n.hidden?"\u663E\u793A\u53D6\u666F":"\u9690\u85CF\u53D6\u666F";break}case"direct":_p();break;case"change":Oe==="motion"?_p():ul();break;case"pause":li();break;case"resume":Wr();break;case"continue":on(st+1),Hr(!0);break;case"replay":on($s),Hr();break;case"watch":Tg();break;case"exitClip":zh();break;case"toggleClip":Mp();break;case"speed":it.speed=it.speed===.65?1:it.speed===1?.35:.65,Xe("speedBtn",it.speed+"\xD7");break;case"card":pp(Si,xt).catch(()=>Wt("\u672A\u80FD\u751F\u6210\u660E\u4FE1\u7247\uFF0C\u8BF7\u91CD\u8BD5"));break}}document.addEventListener("click",r=>{let e=r.target.closest("button");if(!e||e.disabled)return;Gi.unlock(),Gi.play("click");let t=e.dataset;if(t.court!=null&&on(+t.court),t.mode&&Nh(t.mode),t.act&&Gh(t.act),t.opt){let i=t.opt;ye[i]=t.value!=null?i==="hand"?+t.value?1:-1:!!+t.value:!ye[i],$&&($.opt.slow=ye.slow),Ks(),Be==="input"?pl():xp()}});function Sp(r,e=1,t=!1){if(!(!$||Le!=="play"||Be||!Q("rotate").hidden)){if(jt>0){jt=0;return}if(["point","fault"].includes($.phase)){$.t>.43&&$.advance();return}$.swing(r,e,{lift:t})}}window.addEventListener("keydown",r=>{if(r.repeat||r.altKey||r.ctrlKey||r.metaKey)return;let e=r.code;if(Le==="clip"){e==="Escape"&&zh(),e==="Space"&&(r.preventDefault(),Mp());return}if(e==="Escape"){Be?Oh():Le==="play"?li():Oe==="motion"&&zi();return}if(Be)return;if(Le==="home"){(e==="ArrowLeft"||e==="ArrowRight")&&(r.preventDefault(),on(st+(e==="ArrowLeft"?-1:1))),e==="Enter"&&document.activeElement===document.body&&Gh("start");return}let t={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:0,ArrowUp:0,KeyS:0}[e];t!=null&&(r.preventDefault(),Sp(t,r.shiftKey?.26:1,e==="ArrowUp")),e==="KeyP"&&li()});Q("stage").addEventListener("pointerdown",r=>{var e;Be||r.isPrimary===!1||r.target.closest("[data-act]")||(Ti={x:r.clientX,y:r.clientY,dir:(e=r.target.closest("button"))===null||e===void 0?void 0:e.dataset.dir})});Q("stage").addEventListener("pointerup",r=>{if(!Ti||r.isPrimary===!1)return;if(Be||Le!=="play"||!Q("rotate").hidden){Ti=null;return}let e=r.clientX,t=e-Ti.x,i=Ti.dir!=null?Number(Ti.dir):Math.abs(t)>30?Math.sign(t):e<innerWidth*.38?-1:e>innerWidth*.62?1:0;Ti=null,Sp(i)});Q("stage").addEventListener("pointercancel",()=>Ti=null);if(!window.PointerEvent){let r=e=>({isPrimary:!0,clientX:e.clientX,clientY:e.clientY});Q("stage").addEventListener("touchstart",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerdown",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),Q("stage").addEventListener("touchend",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerup",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),Q("stage").addEventListener("touchcancel",()=>Ti=null)}document.addEventListener("visibilitychange",()=>{if(Me.suspend(document.hidden),!!document.hidden){if(qr(),Be==="cal"){if(Me.opening)return;Oh();return}Le==="play"&&!Be&&li(),Le==="clip"&&(it.paused=!0),Le==="home"&&Oe==="motion"&&zi()}});window.addEventListener("pagehide",()=>{Ti=null,Le==="play"&&!Be&&li(),Me.stop()});window.addEventListener("pageshow",r=>{r.persisted&&(er=performance.now(),Be==="cal"&&!Me.active?Fh("\u5DF2\u79BB\u5F00\u6444\u50CF\u5934\u9875\u9762\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"):Oe==="motion"&&!Me.active&&(Le==="home"?zi():$&&$.phase==="end"?(Oe=Qs(),Be==="finish"&&ta()):(!Be||Be==="lost")&&li()),ia())});window.addEventListener("resize",ia);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
