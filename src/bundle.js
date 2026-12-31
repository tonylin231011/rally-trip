(()=>{var Bp=Object.defineProperty,zp=Object.defineProperties;var kp=Object.getOwnPropertyDescriptors;var su=Object.getOwnPropertySymbols;var Gp=Object.prototype.hasOwnProperty,Hp=Object.prototype.propertyIsEnumerable;var au=(r,e,t)=>e in r?Bp(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,at=(r,e)=>{for(var t in e||(e={}))Gp.call(e,t)&&au(r,t,e[t]);if(su)for(var t of su(e))Hp.call(e,t)&&au(r,t,e[t]);return r},Ai=(r,e)=>zp(r,kp(e));var pe=(r,e,t)=>Math.max(e,Math.min(r,t)),Al=(r,e,t)=>r+pe(e-r,-t,t);function Cl(r){return{x:-.42-.18*r,y:.99+.9*r,z:-.36}}function ou(r,e){let t=pe((e-.34)/.65,0,1),i=Cl(pe(e/.51,0,2/3));return{x:r.x+r.sideHit*(i.x+(.55-i.x)*t),y:i.y+.1+.64*t+2.28*t*(1-t),z:r.z+r.side*(i.z-.08*t)}}var Wi={x:2.94,z:-9.15,rx:1.16,rz:2.12};function Vp(r,e,t){return((r-Wi.x*t)/Wi.rx)**2+((e-Wi.z)/Wi.rz)**2<=1}function lu(r,e,t=0){return Math.abs(r)>4.115+.03||Math.abs(e)>(t?6.4:11.885)+.03?!1:!t||Math.sign(t)*r<=.03}function hu(r){return .914+.156*(r/6.4)**2}function Wp(r,e,t,i,n=!1){let a=(e-r.x)/i,o=(t-r.z)/i,c=(.065-r.y)/i+.5*11.6*i,l=-r.z/o,h=r.x+a*l,u=r.y+c*l-.5*11.6*l*l-.065-hu(h),d=pe((11.6*i-c)*.73,4.48,5.5),p=pe((11.885-.32-Math.abs(t))/(Math.abs(o)*.76),.17,.49);return{from:r,x:e,z:t,time:i,serve:n,vx:a,vy:c,vz:o,g:11.6,tn:l,clearance:u,bounceV:d,contact:i+p,second:i+2*d/11.6}}function un(r,e){if(e<r.time)return{x:r.from.x+r.vx*e,z:r.from.z+r.vz*e,y:r.from.y+r.vy*e-r.g*e*e/2};let t=e-r.time;return{x:r.x+r.vx*t*.76,z:r.z+r.vz*t*.76,y:Math.max(.065,.065+r.bounceV*t-r.g*t*t/2)}}function Kr(r=1){return()=>(r=1664525*r+1013904223>>>0,r/4294967296)}function cu(r){return{side:r,x:0,z:r*12,dx:0,dz:0,step:0,sideHit:r,hitAge:10,wind:0,hitHeight:1,serve:!1}}var ca=class{constructor(e={},t=()=>{},i=Math.random){this.opt=at({practice:!1,hard:!1,slow:!1,hand:1,motion:!1},e),this.emit=t,this.rand=i,this.p=cu(1),this.cpu=cu(-1),this.scores=[0,0],this.stats={best:0,tries:0,hits:0,perfect:0,targets:0,fast:0},this.stats=Ai(at({},this.stats),{combo:0,streak:0,portals:0,points:0,legalReturns:0}),this.clock=0,this.index=0,this.fault=0,this.failures=0,this.rally=0,this.drills=[],this.restart()}get side(){return this.index%2?-1:1}get practice(){return this.opt.practice}get warp(){return this.opt.warp}get server(){return this.practice||this.warp?-1:this.side}get boxSide(){return(Math.floor(this.index/2)%2?-1:1)*this.server}get ready(){return this.phase==="setup"&&this.server===1}get incoming(){return this.phase==="flight"&&this.hitter===-1}get left(){return this.phase==="toss"?.99-this.t:this.incoming?this.f.contact-this.t:99}get assisted(){return this.opt.motion&&this.opt.simple}get inputLimit(){return this.assisted?this.phase==="toss"?.79:.59:this.window+.055}get window(){return this.assisted?.46:this.opt.motion?.365:this.opt.hard?.16:.215}get grace(){return this.opt.motion?.155:.09}get duel(){return!this.practice&&!this.warp}get target(){return this.practice&&this.index>=4?[-1,1,0,1,-1,0][this.index-4]:null}get timing(){return this.left<=this.window&&this.left>=-this.grace}enter(e){this.phase=e,this.t=0}restart(){this.checkpoint=at({},this.stats),this.attempt=null,this.enter("setup"),this.ball=null,this.f=null,this.queued=null,this.contactHold=0,this.missed=!1,this.rally=0,this.lock=0,this.pressure=0;for(let e of[this.p,this.cpu]){let t=e.side===this.server;e.x=this.practice||this.warp?0:t?this.boxSide*1.1:-this.boxSide*1.25,e.net=!1,e.overhead=e.lob=e.volley=!1,e.shot="",e.z=e.side*12.15,e.dx=e.dz=e.wind=e.drive=0,e.hitAge=10,e.contact=null,e.swingRate=1,e.serve=!1,e.sideHit=e.side===1?this.opt.hand:-1}this.emit("setup")}replay(){if(this.phase!=="end"){if(this.phase==="point"||this.phase==="fault"){this.advance();return}this.checkpoint&&(this.stats=at({},this.checkpoint)),this.restart()}}toss(){this.enter("toss");let e=this.server===1?this.p:this.cpu;e.sideHit=e.side===1?this.opt.hand:-1,e.serve=!0,this.ball=ou(e,0),this.emit("toss")}swing(e=0,t=.75,i={}){if(e=pe(e,-1,1),t=pe(t,0,1),this.ready)return this.toss(),"toss";if(this.queued||this.missed||this.lock>0||!(this.incoming||this.phase==="toss"&&this.server===1))return;let n=this.left;if(n>(this.assisted?this.inputLimit:this.window+.19))return this.assisted||(this.lock=.24,this.p.hitAge=0,this.p.serve=!1,this.emit("early")),"early";if(n<-this.grace)return;let s=this.incoming?i.side||this.p.sideHit:this.opt.hand,a=this.incoming?pe((n-.08)*.5,0,.095):0;return this.queued={dir:e,power:t,at:n,side:s,gesture:i,lead:a},this.incoming&&this.prepareStroke(s,a),this.phase!=="toss"&&(this.p.wind=1),n<=0?this.humanHit():this.emit("armed"),"armed"}prepareStroke(e,t){let i=un(this.f,this.f.contact-t);this.p.sideHit=e,this.runTo.x=pe(i.x-e*(this.f.volley?1.04:1.14),-5.5,5.5),this.runTo.z=i.z+.46}humanHit(){let{power:e,at:t,side:i,gesture:n}=this.queued,{lift:s,cross:a}=n,o=this.incoming?n.side||i:this.opt.hand;this.p.sideHit=o;let c=Number.isFinite(n.power)?pe(n.power,0,1):e,l=n.dir==null?this.queued.dir:pe(n.dir,-1,1);this.queued=null;let h=this.phase==="toss",u=!h&&this.f.volley;if(!h&&this.duel&&(Math.abs(this.ball.x-this.p.x)>2.03||Math.abs(this.ball.z-this.p.z)>2.32)){this.missed=!0,this.stats.tries++,this.p.hitAge=0,this.p.swingSide=o,this.emit("reach");return}let d=!h&&!!s,p=!h&&!d&&!!a,f=u&&!d&&!p&&this.ball.y>1.68,g=t-(this.opt.motion&&n.range!=null?.145:.065),m=pe(1-Math.abs(g)/(g>0?this.window+.05:this.grace+.07),this.assisted?.26:0,1),v=Math.abs(g)<.058,_=(.12+.88*c)*(.67+.33*m);this.stats.tries++,this.stats.hits++,v&&this.stats.perfect++;let x,y,T,w=(this.rand()-.5)*(.12+(1-m)*.42),I=o===this.opt.hand?"\u6B63\u624B":"\u53CD\u624B",D=this.duel&&!h&&!f&&!d&&!p&&c<.3,P=h?"\u53D1\u7403":f?"\u9AD8\u538B\u6263\u6740":I+(d?"\u6311\u9AD8":p?"\u659C\u7EBF":D?"\u653E\u77ED":u?"\u622A\u51FB":c>.76?"\u5F3A\u653B":"");if(h)x=-this.boxSide*2+l*1.15+w,y=-(4.65+_*1.28),T=1.14-.36*_,m<.13&&(y=-6.85);else{let H=-o*pe(g*5,-1,1);x=l*(2.55+.95*m)+w+H*(this.assisted?.74:this.duel?1.46:.68),y=-(6.35+_*4.13+g*3.3),d?(x=l*2.65+w,y=-9-1.85*_,T=1.89+.36*c):p?(x=(Math.abs(this.ball.x)>.65?-Math.sign(this.ball.x):l||-o)*(3.05+.47*m)+w,y=-7.25-2.25*_,T=Math.hypot(x-this.ball.x,y-this.ball.z)/(13+11*_)):D?(y=-3.2-2*c,T=1.26):(u&&(y=-(4.7+_*3.15)),f&&(y=-5.6,x=l*3.25+w),T=Math.hypot(x-this.ball.x,y-this.ball.z)/(f?19+_*14:u?10+_*15:9.6+_*18.6)),m<.09&&g>0&&(l?x=Math.sign(l)*4.54:y=-12.38)}this.assisted&&n.singlePair&&!h&&(y=Math.max(y,-11.48));let k=v?"perfect":g>.095?"soon":g<-.075?"late":"good";if(this.practice&&(this.attempt={dir:l,result:k}),this.perfect=v,!h){let H=f?.55:u&&!d?1.06:1.15,F=f?this.opt.hand:o;this.p.x+=pe(this.ball.x-F*H-this.p.x,-.38,.38),this.p.z+=pe(this.ball.z+.46-this.p.z,-.38,.38),this.p.dx=this.p.dz=0}this.p.overhead=!!f,this.p.net=this.duel&&!h&&!d&&!D&&(u||this.p.z<8.6||_>.72&&Math.abs(x)>2.25),this.p.shot=P,this.strike(1,x,y,T,h,_,{drop:D,lob:d,smash:f,volley:u,clean:m>.18}),this.emit("grade",{result:k,dir:p?Math.sign(x):l,stroke:P,power:c,offset:Math.round(g*1e3)})}botHit(e=!1){let t=this.rand,i=this.opt.hard,n,s,a,o={};if(this.warp){let c=this.stats.tries;n=[-1.4,1.88,-2.57,1.7,2.15,-2.69,1.94,-2.44,-.5,2.44,-2.74,2.82][c],s=8.42+Math.sin(c*2.1)*.87,a=1.36-Math.min(.31,.031*this.stats.combo)}else if(this.practice)n=(this.index%2?1:-1)*(this.index<4?1.72:2.44),s=8.45,a=this.failures>=2?1.72:1.39,this.checkpoint=at({},this.stats),e=!1;else if(e)n=-this.boxSide*(1.2+t()*1.48),s=5.35+t()*.48,a=i?.88:1.02;else{let c=pe(Math.abs(this.cpu.x)/5+Math.abs(this.cpu.dx)*.06,0,1),l=i&&Math.abs(this.p.x)>.85?-Math.sign(this.p.x):t()>.5?1:-1;n=l*(.46+t()*2.4+(i?.48:0)),s=9.6-2.15*c+.36*t(),a=(i?1.03:1.23)+.16*c+.06*t();let h=this.f.volley,u=h&&this.ball.y>1.68,d=this.p.net&&!u&&t()<.32,p=!d&&!h&&!this.p.net&&this.rally>=3&&t()<.26;if(d){let f=c>.44||t()<.35;s=f?7.8:10.35,a=f?1.42:2.06}else p?(s=3.6+t(),a=1.28):h?(s=4.4+t()*2.3,n=l*(2.75+t()*.81),a=u?.46:.69):this.p.net&&(n=l*(3.23+t()*.7),a=1.04);this.cpu.net=!d&&(h||this.cpu.z>-8.8||p||this.rally>=3&&c<.62&&t()<.53),this.cpu.shot=u?"\u9AD8\u538B\u6263\u6740":d?"\u6311\u9AD8\u7403":p?"\u653E\u77ED":h?"\u622A\u51FB":"\u5E95\u7EBF\u8FDB\u653B",o={volley:h,smash:u,lob:d,drop:p,clean:!0}}this.strike(-1,n,s,a,e,.6,o)}strike(e,t,i,n,s,a,o={}){let c=e===1?this.p:this.cpu,l=e===1?this.cpu:this.p;this.hitter=e,this.contactHold=e===1?.028+.026*a:0,c.lob=!!o.lob,c.volley=!!o.volley,c.overhead=!!o.smash,l.overhead=l.lob=l.volley=!1,c.hitAge=0,c.swingRate=.74+.56*a,c.serve=s,c.hitHeight=this.ball.y,c.contact=at({},this.ball),c.swingSide=c.sideHit;let h=this.ball.z/(this.ball.z-i);if(o.clean&&!s&&h>0&&h<1){let f=hu(this.ball.x+(t-this.ball.x)*h)+.065+(o.drop?.14:.085);n=Math.max(n,Math.sqrt(Math.max(0,f-this.ball.y*(1-h)-.065*h)/(5.8*h*(1-h))))}this.f=Wp(at({},this.ball),t,i,n,s);let u=this.f;if(u.drop=!!o.drop,u.lob=!!o.lob,o.drop&&(u.bounceV=3.1,u.second=n+6.2/u.g,u.contact=n+.29),this.duel&&!s&&l.net){let f=pe(Math.abs(l.z)-1.25,2.65,6.8),g=(l.side*f-u.from.z)/u.vz;if(o.lob&&un(u,g).y>2.62){let m=(l.side*(f+1.9)-u.from.z)/u.vz;m<n-.12&&un(u,m).y<=2.62&&(g=m)}g>u.tn&&g<n-.05&&un(u,g).y<2.62?(u.contact=g,u.volley=l.volley=!0,l.overhead=un(u,g).y>1.68):o.lob&&(l.net=!1)}this.enter("flight"),this.missed=!1,this.queued=null,this.lock=0;let d=this.f;this.intercept=un(d,d.contact);let p=this.intercept.x;l.sideHit=Math.abs(p-l.x)<.48?e===1?-1:this.opt.hand:Math.sign(p-l.x),l.side===1&&Math.abs(p)>.55&&(l.sideHit=Math.sign(p)),this.runTo={x:pe(p-l.sideHit*1.12,-4.6,4.6),z:this.intercept.z+l.side*.43},this.reaction=e===1?(this.opt.hard?.15:.29)+.12*this.rand():.1,this.rally++,this.stats.best=Math.max(this.stats.best,this.rally),this.speed=Math.round(3.6*Math.hypot(d.vx,d.vz)),e===1&&(this.stats.fast=Math.max(this.stats.fast,this.speed)),this.emit("hit",{side:e,q:a,serve:s,speed:this.speed,position:at({},this.ball)})}faulted(e,t=!1){if(!t&&this.fault){this.finish(-this.server,"\u53CC\u8BEF");return}t||this.fault++,this.enter("fault"),this.emit("fault",{reason:e,letBall:t})}scoreWarp(){let e=this.stats;e.legalReturns++,e.combo++,e.streak=Math.max(e.streak,e.combo);let t=100+Math.min(5,e.combo-1)*20+(this.perfect?80:0);e.points+=t;let i=e.combo%2===0&&e.tries<12;i&&e.portals++,this.emit("warp",{award:t,swap:i,combo:e.combo}),this.checkpoint=at({},e)}finish(e,t){if(this.warp&&e!==1&&(this.stats.combo=0),this.practice){var i,n,s;let a=e===1,o=a&&(this.target==null||Vp(this.f.x,this.f.z,this.target));a&&this.stats.legalReturns++,this.target!=null&&o&&this.stats.targets++,this.drills.push({target:this.target,dir:(i=(n=this.attempt)===null||n===void 0?void 0:n.dir)!==null&&i!==void 0?i:null,timing:((s=this.attempt)===null||s===void 0?void 0:s.result)||"miss",landed:a,success:o,outcome:o?"ok":a?"wide":this.attempt?"out":"miss"}),this.failures=a?0:this.failures+1,a&&(t=this.target==null?"\u56DE\u7403\u6210\u529F":o?"\u547D\u4E2D\u76EE\u6807":"\u504F\u79BB\u76EE\u6807"),e=o?1:-1}this.scores[e===1?0:1]++,this.winner=e,this.reason=t,this.enter("point"),this.emit("point",{winner:e,reason:t})}advance(){if(this.phase==="point"){if(this.index++,this.fault=0,this.warp?this.stats.tries>=12:this.practice?this.index>=10:Math.max(...this.scores)>=(this.opt.to||5)){this.enter("end"),this.emit("end");return}}else if(this.phase!=="fault")return;this.restart()}move(e,t){if(e.hitAge+=t*(e.swingRate||1),e.side===1&&this.incoming&&this.queued){let m=this.queued.gesture.side;m&&m!==e.sideHit&&this.prepareStroke(m,this.queued.lead)}let i=this.phase==="flight"&&e.side!==this.hitter,n=i&&this.t>this.reaction,s=e.x,a=e.z;n?(s=this.runTo.x,a=this.runTo.z):!i&&this.phase==="flight"&&this.t>.16&&(s=e.net?this.f.x*.36:0,a=e.side*(e.net?3.45:12.06));let o=e.side===1&&i&&this.opt.motion?8.8:e.side===1||this.warp?7.3:this.opt.hard?3.94:3.47,c=e.net&&!i?e.side===1?6.9:5.45:i?o:e.side===1?o*.6:this.opt.hard?1.19:.88;if(e.dx=Al(e.dx,pe((s-e.x)*9,-c,c),t*32),e.dz=Al(e.dz,pe((a-e.z)*8,-c,c),t*28),i&&e.side===1&&this.queued){let m=Math.max(t,this.left-this.queued.lead);e.dx=pe((s-e.x)/m,-9,9),e.dz=pe((a-e.z)/m,-8,8)}e.x+=e.dx*t,e.z+=e.dz*t,e.step+=t*Math.hypot(e.dx,e.dz)*4.9;let l=i?pe((this.t-this.f.contact+.61)*2.5,0,1):this.phase==="toss"&&e.side===this.server?pe(this.t/.51,0,1):0;e.wind=Al(e.wind,this.missed?0:l,t*6);let h=i||this.phase==="toss"&&e.side===this.server,u=i?this.f.contact-this.t:.99-this.t;i&&e.side===1&&this.queued&&(e.lob=!!this.queued.gesture.lift,e.overhead=!!this.f.volley&&!e.lob&&!this.queued.gesture.cross&&un(this.f,this.f.contact).y>1.68);let d=e.side===1&&this.queued?this.queued.gesture.power:void 0,p=(i?.205:.245)/(Number.isFinite(d)?.8+.38*d:1),f=e.side===-1||this.queued,g=e.side===1&&this.queued?this.queued.lead:0;e.drive=h&&!this.missed?pe(1-(u-g)/p,0,f?1:.55):0}step(e){var t;if(this.phase==="end")return;if(this.contactHold>0){let s=Math.min(e,this.contactHold);if(this.contactHold-=s,e-=s,e<=0)return}this.opt.slow&&this.phase==="flight"&&(e*=.79),this.opt.motion&&this.left<.35&&this.left>-this.grace&&!this.missed&&!this.queued&&(e*=1-pe(((this.opt.lag||0)-65)/260,0,.48)),this.incoming&&!this.missed&&this.left<.14&&this.left>-this.grace&&(e*=this.opt.hard?.94:.84),this.opt.motion&&!this.queued&&!this.missed&&this.left<.11&&this.left>-this.grace&&(this.incoming||this.phase==="toss"&&this.server===1)&&(e*=this.assisted?.51:.72);let i=this.t;if(this.clock+=e,this.t+=e,this.lock-=e,this.move(this.p,e),this.move(this.cpu,e),this.phase==="point"||this.phase==="fault"){this.t>(this.practice?1.12:1.72)&&this.advance();return}if(this.phase==="setup"){(this.practice||this.warp)&&this.t>.94?(this.ball={x:-1.12,z:-11.7,y:1.08},this.botHit()):this.server===-1&&!this.practice&&!this.warp&&this.t>.83&&this.toss();return}if(this.phase==="toss"){let s=this.server===1?this.p:this.cpu;this.ball=ou(s,this.t),this.missed&&(this.ball.y=Math.max(.065,2.33-5*(this.t-.99))),this.t>=.99&&(this.server===-1?this.botHit(!0):this.queued?this.humanHit():this.t>.99+this.grace&&!this.missed?(this.missed=!0,this.p.wind=0):this.t>1.43&&(this.stats.tries++,this.faulted("\u9519\u8FC7\u629B\u7403")));return}let n=this.f;if(this.ball=un(n,this.t),i<n.tn&&this.t>=n.tn&&n.clearance<0){n.serve&&n.clearance>-.11&&lu(n.x,n.z,n.from.x)?this.faulted("\u64E6\u7F51\u91CD\u53D1",!0):n.serve?this.faulted("\u53D1\u7403\u4E0B\u7F51"):this.finish(-this.hitter,"\u4E0B\u7F51");return}if(i<n.time&&this.t>=n.time){let s=lu(n.x,n.z,n.serve?this.boxSide:0);if(this.emit("bounce",{x:n.x,z:n.z,good:s}),!s){n.serve?this.faulted("\u53D1\u7403\u51FA\u754C"):this.finish(-this.hitter,"\u51FA\u754C");return}if(this.warp&&this.hitter===1&&(this.scoreWarp(),this.stats.tries>=12)){this.finish(1,"\u7A7F\u8D8A\u5B8C\u6210");return}if(this.practice&&this.hitter===1){this.finish(1,"");return}}if(!this.missed&&this.t>=n.contact-(((t=this.queued)===null||t===void 0?void 0:t.lead)||0))if(this.hitter===1){let s=Math.abs(this.runTo.x-this.cpu.x);if(this.warp||s<(this.opt.hard?.82:.68)&&Math.abs(this.runTo.z-this.cpu.z)<1.52){this.botHit();return}this.missed=!0}else if(this.queued){this.humanHit();return}else this.t>n.contact+this.grace&&(this.missed=!0,this.stats.tries++);if(this.t>=n.second){let s=this.hitter===1?this.p:this.cpu,a=n.drop?"\u77ED\u7403\u5F97\u5206":n.lob?"\u6311\u9AD8\u8FC7\u9876":s.shot.includes("\u6263\u6740")?"\u6263\u6740\u5F97\u5206":s.shot.includes("\u622A\u51FB")?"\u622A\u51FB\u5F97\u5206":n.volley?"\u7A7F\u8D8A\u5F97\u5206":n.serve?"ACE":this.hitter===1?"\u5236\u80DC\u5206":"\u672A\u63A5\u5230\u7403";this.finish(this.hitter,a)}}update(e){for(;e>1e-8;){let t=Math.min(e,.008333333333333333);this.step(t),e-=t}}};function uu(r,e=!1){let t=i=>r.filter(n=>n.outcome===i).length;return t("miss")>=3?"\u5148\u7EC3\u8282\u594F\uFF0C\u7403\u843D\u5730\u65F6\u5C31\u5F00\u59CB\u5F15\u62CD\uFF0C\u7EFF\u5708\u4EAE\u8D77\u518D\u6325\u3002":t("out")>=2?"\u6709\u51E0\u62CD\u51FA\u4E86\u754C\uFF0C\u8BD5\u7740\u7B49\u5706\u5708\u518D\u6536\u7D27\u4E00\u70B9\u3002":r.some(i=>i.target===0&&i.outcome==="wide")?e?"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u624B\u8155\u5411\u524D\u4E0A\u65B9\u8F7B\u63D0\uFF0C\u5C11\u5F80\u4E24\u4FA7\u5E26\u3002":"\u6253\u4E2D\u8DEF\u65F6\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u753B\u9762\u4E2D\u592E\u3002":t("wide")?e?"\u8BD5\u7740\u6CBF\u76EE\u6807\u65B9\u5411\u6325\u8FC7\u8EAB\u524D\uFF0C\u5411\u5DE6\u6325\u6253\u5DE6\u8DEF\uFF0C\u5411\u53F3\u6325\u6253\u53F3\u8DEF\u3002":"\u5148\u770B\u8FDC\u573A\u76EE\u6807\uFF0C\u7B49\u7EFF\u5708\u4EAE\u8D77\u518D\u9009\u5BF9\u5E94\u65B9\u5411\u3002":t("miss")||t("out")?"\u6700\u540E\u516D\u7403\u76EF\u4F4F\u76EE\u6807\u5708\uFF0C\u6325\u5B8C\u7A0D\u505C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD\u3002":"\u5341\u7403\u5168\u90E8\u56DE\u5230\u754C\u5185\uFF0C\u516D\u4E2A\u76EE\u6807\u5168\u4E2D\uFF01\u53EF\u4EE5\u8BD5\u8BD5\u4E00\u7403\u7A7F\u8D8A\u4E86\u3002"}var Xp=["#b2ecff","#79fcf6","#ffe197"],jp=["#0b3970","#343075","#8b3521"],Pl=["ALPINE GLOW","NEON BAY","GOLDEN COURT"],qp=[["M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z","M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12","M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23"],["M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z","M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1","M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35"],["M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28","M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25","M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28"]],Rl=[];function Il(r){if(Rl[r])return Rl[r];let e=document.createElement("canvas");e.width=e.height=360;let t=e.getContext("2d"),i=jp[r],n=Xp[r];t.scale(2,2),t.translate(90,90);let s=(o,c,l,h=1)=>{t.beginPath(),t.arc(0,0,o,0,2*Math.PI),c&&(t.fillStyle=c,t.fill()),l&&(t.strokeStyle=l,t.lineWidth=h,t.stroke())};s(87,n,i,2),s(81,null,i,4),s(57,null,i,2.5),t.strokeStyle=i,t.fillStyle=i,t.lineJoin="round",t.lineCap="round",t.save(),t.beginPath(),t.arc(0,0,53,0,2*Math.PI),t.clip();try{qp[r].forEach((o,c)=>{t.lineWidth=c===0?4.7:3.7,t.stroke(new Path2D(o))})}catch(o){t.font="bold 40px sans-serif",t.textAlign="center",t.fillText("0"+(r+1),0,14)}t.restore(),t.font='900 15px "Bahnschrift", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle";function a(o,c){for(let h=0;h<o.length;h++)t.save(),t.rotate(c*(h-(o.length-1)*.5)*.182),t.fillText(o[h],0,-c*68),t.restore()}a(Pl[r],1),a("RALLY  /  0"+(r+1),-1);for(let o of[-1,1]){t.save(),t.translate(o*68,0),t.beginPath(),t.moveTo(0,-8);for(let[c,l]of[[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])t.lineTo(c,l);t.closePath(),t.fill(),t.restore()}return Rl[r]=e,e}function Ll(r){try{return'<img class="badge" alt="'+Pl[r]+' \u7EAA\u5FF5\u7AE0" src="'+Il(r).toDataURL("image/png")+'">'}catch(e){return'<span class="badge">'+Pl[r]+" \u2713</span>"}}var zu=0,vc=1,ku=2;var _c=1,To=2,Fi=3,Rr=0,$t=1,At=2,wn=0,Os=1,xc=2,yc=3,Mc=4,Gu=5,Pr=100,Hu=101,Vu=102,Wu=103,Xu=104,ju=200,qu=201,Yu=202,Zu=203,Ju=204,Ku=205,$u=206,Qu=207,ed=208,td=209,id=210,nd=211,rd=212,sd=213,ad=214,wo=0,Eo=1,Ao=2,Bs=3,Co=4,Ro=5,Po=6,Io=7,od=0,ld=1,cd=2,tn=0,hd=1,ud=2,dd=3,pd=4,fd=5,md=6,gd=7;var bc=300,Ir=301,Vn=302,Lo=303,Do=304,zs=306,_r=1e3,xr=1001,yr=1002,Li=1003,vd=1004;var ks=1005;var Di=1006,Uo=1007;var Wn=1008;var Oi=1009,Sc=1010,Tc=1011,Lr=1012,No=1013,Xn=1014,bi=1015,Dr=1016,Fo=1017,Oo=1018,Ur=1020,wc=35902,Ec=35899,_d=1021,xd=1022,Si=1023,Gs=1026,Hs=1027,Bo=1028,zo=1029,yd=1030,Ac=1031;var Cc=1033,ko=33776,Go=33777,Ho=33778,Vo=33779,Rc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,Bc=37810,zc=37811,kc=37812,Gc=37813,Hc=37814,Vc=37815,Wc=37816,Xc=37817,jc=37818,qc=37819,Yc=37820,Zc=37821,Jc=36492,Kc=36494,$c=36495,Qc=36283,eh=36284,th=36285,ih=36286;var ls=2300,Oa=2301,Na=2302,oc=2400,lc=2401,cc=2402;var Md=3201;var bd=0,Sd=1,jn="",Ot="srgb",On="srgb-linear",cs="linear",it="srgb";var Fn=7680;var Td=512,wd=513,Ed=514,nh=515,Ad=516,Cd=517,Rd=518,Pd=519,hc=35044;var rh="300 es",Qi=2e3,hs=2001;var en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,Ba=180/Math.PI;function Nr(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&r]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ve(r,e,t){return Math.max(e,Math.min(t,r))}function Yp(r,e){return(r%e+e)%e}function Dl(r,e,t){return(1-t)*r+t*e}function $r(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==f){let m=1-o,v=c*d+l*p+h*f+u*g,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,v*_);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}let y=o*_;if(c=c*m+d*y,l=l*m+p*y,h=h*m+f*y,u=u*m+g*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+c*p-l*d,e[t+1]=c*f+h*d+l*u-o*p,e[t+2]=l*f+h*p+o*d-c*u,e[t+3]=h*f-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),p=c(n/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new C,du=new xi,Be=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],v=n[6],_=n[1],x=n[4],y=n[7],T=n[2],w=n[5],I=n[8];return s[0]=a*g+o*_+c*T,s[3]=a*m+o*x+c*w,s[6]=a*v+o*y+c*I,s[1]=l*g+h*_+u*T,s[4]=l*m+h*x+u*w,s[7]=l*v+h*y+u*I,s[2]=d*g+p*_+f*T,s[5]=d*m+p*x+f*w,s[8]=d*v+p*y+f*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*c)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Be;function sh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Id(){let r=us("canvas");return r.style.display="block",r}var pu={};function Mr(r){r in pu||(pu[r]=!0,console.warn(r))}function Ld(r,e,t){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var fu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let r={enabled:!0,workingColorSpace:On,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===it&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?cs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[On]:{primaries:e,whitePoint:i,transfer:cs,toXYZ:fu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:it,toXYZ:fu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),r}var Ke=Zp();function $i(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function vr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var sr,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=us("canvas")),sr.width=e.width,sr.height=e.height;let n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*$i(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*$i(t[i]/255)):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Fl(n[a].image)):s.push(Fl(n[a]))}else s=Fl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Fl(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?za.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kp=0,Ol=new C,Bt=class r extends en{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Nr(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=bc,Bt.DEFAULT_ANISOTROPY=1;var lt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],g=c[2],m=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,T=(v+1)/2,w=(h+d)/4,I=(u+g)/4,D=(f+m)/4;return x>y&&x>T?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=w/i,s=I/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=D/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=I/s,n=D/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends en{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new Bt(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ds=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Li,this.minFilter=Li,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),ua.subVectors(this.max,Qr),ar.subVectors(e.a,Qr),or.subVectors(e.b,Qr),lr.subVectors(e.c,Qr),dn.subVectors(or,ar),pn.subVectors(lr,or),Ln.subVectors(ar,lr);let t=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Ln.z,Ln.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Ln.z,0,-Ln.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Ln.y,Ln.x,0];return!!Bl(t,ar,or,lr,ua)&&(t=[1,0,0,0,1,0,0,0,1],!!Bl(t,ar,or,lr,ua)&&(da.crossVectors(dn,pn),t=[da.x,da.y,da.z],Bl(t,ar,or,lr,ua)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new C,new C,new C,new C,new C,new C,new C,new C],gi=new C,ha=new ii,ar=new C,or=new C,lr=new C,dn=new C,pn=new C,Ln=new C,Qr=new C,ua=new C,da=new C,Dn=new C;function Bl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Dn.fromArray(r,s);let o=n.x*Math.abs(Dn.x)+n.y*Math.abs(Dn.y)+n.z*Math.abs(Dn.z),c=e.dot(Dn),l=t.dot(Dn),h=i.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $p=new ii,es=new C,zl=new C,ni=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$p.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(es,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(zl)),this.expandByPoint(es.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new C,kl=new C,pa=new C,fn=new C,Gl=new C,fa=new C,Hl=new C,Bn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){kl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),fn.copy(this.origin).sub(kl);let s=.5*e.distanceTo(t),a=-this.direction.dot(pa),o=fn.dot(this.direction),c=-fn.dot(pa),l=fn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(kl).addScaledVector(pa,d),p}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,n,s){Gl.subVectors(t,e),fa.subVectors(i,e),Hl.crossVectors(Gl,fa);let a,o=this.direction.dot(Hl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fn.subVectors(this.origin,e);let c=a*this.direction.dot(fa.crossVectors(fn,fa));if(c<0)return null;let l=a*this.direction.dot(Gl.cross(fn));if(l<0||c+l>o)return null;let h=-a*fn.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m)}set(e,t,i,n,s,a,o,c,l,h,u,d,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+f*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=f*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,ef)}lookAt(e,t,i){let n=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),mn.crossVectors(i,qt),mn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),mn.crossVectors(i,qt)),mn.normalize(),ma.crossVectors(qt,mn),n[0]=mn.x,n[4]=ma.x,n[8]=qt.x,n[1]=mn.y,n[5]=ma.y,n[9]=qt.y,n[2]=mn.z,n[6]=ma.z,n[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],_=i[3],x=i[7],y=i[11],T=i[15],w=n[0],I=n[4],D=n[8],P=n[12],k=n[1],H=n[5],F=n[9],V=n[13],z=n[2],X=n[6],Y=n[10],ne=n[14],$=n[3],fe=n[7],xe=n[11],ve=n[15];return s[0]=a*w+o*k+c*z+l*$,s[4]=a*I+o*H+c*X+l*fe,s[8]=a*D+o*F+c*Y+l*xe,s[12]=a*P+o*V+c*ne+l*ve,s[1]=h*w+u*k+d*z+p*$,s[5]=h*I+u*H+d*X+p*fe,s[9]=h*D+u*F+d*Y+p*xe,s[13]=h*P+u*V+d*ne+p*ve,s[2]=f*w+g*k+m*z+v*$,s[6]=f*I+g*H+m*X+v*fe,s[10]=f*D+g*F+m*Y+v*xe,s[14]=f*P+g*V+m*ne+v*ve,s[3]=_*w+x*k+y*z+T*$,s[7]=_*I+x*H+y*X+T*fe,s[11]=_*D+x*F+y*Y+T*xe,s[15]=_*P+x*V+y*ne+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-n*a*p+n*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*h-i*l*h)+e[15]*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],_=u*m*l-g*d*l+g*c*p-o*m*p-u*c*v+o*d*v,x=f*d*l-h*m*l-f*c*p+a*m*p+h*c*v-a*d*v,y=h*g*l-f*u*l+f*o*p-a*g*p-h*o*v+a*u*v,T=f*u*c-h*g*c-f*o*d+a*g*d+h*o*m-a*u*m,w=t*_+i*x+n*y+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=_*I,e[1]=(g*d*s-u*m*s-g*n*p+i*m*p+u*n*v-i*d*v)*I,e[2]=(o*m*s-g*c*s+g*n*l-i*m*l-o*n*v+i*c*v)*I,e[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*p-i*c*p)*I,e[4]=x*I,e[5]=(h*m*s-f*d*s+f*n*p-t*m*p-h*n*v+t*d*v)*I,e[6]=(f*c*s-a*m*s-f*n*l+t*m*l+a*n*v-t*c*v)*I,e[7]=(a*d*s-h*c*s+h*n*l-t*d*l-a*n*p+t*c*p)*I,e[8]=y*I,e[9]=(f*u*s-h*g*s-f*i*p+t*g*p+h*i*v-t*u*v)*I,e[10]=(a*g*s-f*o*s+f*i*l-t*g*l-a*i*v+t*o*v)*I,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*p-t*o*p)*I,e[12]=T*I,e[13]=(h*g*n-f*u*n+f*i*d-t*g*d-h*i*m+t*u*m)*I,e[14]=(f*o*n-a*g*n-f*i*c+t*g*c+a*i*m-t*o*m)*I,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,_=c*l,x=c*h,y=c*u,T=i.x,w=i.y,I=i.z;return n[0]=(1-(g+v))*T,n[1]=(p+y)*T,n[2]=(f-x)*T,n[3]=0,n[4]=(p-y)*w,n[5]=(1-(d+v))*w,n[6]=(m+_)*w,n[7]=0,n[8]=(f+x)*I,n[9]=(m-_)*I,n[10]=(1-(d+g))*I,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=cr.set(n[0],n[1],n[2]).length(),a=cr.set(n[4],n[5],n[6]).length(),o=cr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],vi.copy(this);let c=1/s,l=1/a,h=1/o;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,g;if(c)f=s/(a-s),g=a*s/(a-s);else if(o===Qi)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==hs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,g;if(c)f=1/(a-s),g=a/(a-s);else if(o===Qi)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==hs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new C,vi=new Fe,Qp=new C(0,0,0),ef=new C(1,1,1),mn=new C,ma=new C,qt=new C,gu=new Fe,vu=new xi,Jt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tf=0,_u=new C,hr=new xi,qi=new Fe,ga=new C,ts=new C,nf=new C,rf=new xi,xu=new C(1,0,0),yu=new C(0,1,0),Mu=new C(0,0,1),bu={type:"added"},sf={type:"removed"},ur={type:"childadded",child:null},Vl={type:"childremoved",child:null},wt=class r extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new Jt,i=new xi,n=new C(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Be}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ts,ga,this.up):qi.lookAt(ga,ts,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(qi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ai(at({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>at({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};wt.DEFAULT_UP=new C(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new C,Yi=new C,Wl=new C,Zi=new C,dr=new C,pr=new C,Su=new C,Xl=new C,jl=new C,ql=new C,Yl=new lt,Zl=new lt,Jl=new lt,Ji=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),_i.subVectors(e,t),n.cross(_i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){_i.subVectors(n,t),Yi.subVectors(i,t),Wl.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Yi),c=_i.dot(Wl),l=Yi.dot(Yi),h=Yi.dot(Wl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Zi)!==null&&Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zi.x),c.addScaledVector(a,Zi.y),c.addScaledVector(o,Zi.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,i),Jl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Yl,s.x),a.addScaledVector(Zl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,i,n){return _i.subVectors(i,t),Yi.subVectors(e,t),_i.cross(Yi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),.5*_i.cross(Yi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;dr.subVectors(n,i),pr.subVectors(s,i),Xl.subVectors(e,i);let c=dr.dot(Xl),l=pr.dot(Xl);if(c<=0&&l<=0)return t.copy(i);jl.subVectors(e,n);let h=dr.dot(jl),u=pr.dot(jl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(dr,a);ql.subVectors(e,s);let p=dr.dot(ql),f=pr.dot(ql);if(f>=0&&p<=f)return t.copy(s);let g=p*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(pr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Su.subVectors(s,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(Su,o);let v=1/(m+g+d);return a=g*v,o=d*v,t.copy(i).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},va={h:0,s:0,l:0};function Kl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ke.workingColorSpace){if(e=Yp(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Kl(a,s,e+1/3),this.g=Kl(a,s,e),this.b=Kl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,n),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=Dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ke.workingToColorSpace(Lt.copy(this),e),65536*Math.round(Ve(255*Lt.r,0,255))+256*Math.round(Ve(255*Lt.g,0,255))+Math.round(Ve(255*Lt.b,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Lt.copy(this),t);let i=Lt.r,n=Lt.g,s=Lt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Ot){Ke.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,i=Lt.g,n=Lt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(va);let i=Dl(gn.h,va.h,t),n=Dl(gn.s,va.s,t),s=Dl(gn.l,va.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Oe;Oe.NAMES=Dd;var af=0,yn=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bg=of();function of(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var xt=new C,_a=new se,lf=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$r(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$r(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$r(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$r(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var fs=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ms=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ae=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},cf=0,ti=new Fe,$l=new wt,fr=new C,Yt=new ii,is=new ii,Tt=new C,ct=class r extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?ms:fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];is.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Yt.min,is.min),Yt.expandByPoint(Tt),Tt.addVectors(Yt.max,is.max),Yt.expandByPoint(Tt)):(Yt.expandByPoint(is.min),Yt.expandByPoint(is.max))}Yt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tt.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),Tt.add(fr)),n=Math.max(n,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<i.count;D++)o[D]=new C,c[D]=new C;let l=new C,h=new C,u=new C,d=new se,p=new se,f=new se,g=new C,m=new C;function v(D,P,k){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,k),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,k),h.sub(l),u.sub(l),p.sub(d),f.sub(d);let H=1/(p.x*f.y-f.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(H),o[D].add(g),o[P].add(g),o[k].add(g),c[D].add(m),c[P].add(m),c[k].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,P=_.length;D<P;++D){let k=_[D],H=k.start;for(let F=H,V=H+k.count;F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new C,y=new C,T=new C,w=new C;function I(D){T.fromBufferAttribute(n,D),w.copy(T);let P=o[D];x.copy(P),x.sub(T.multiplyScalar(T.dot(P))).normalize(),y.crossVectors(w,P);let k=y.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,k)}for(let D=0,P=_.length;D<P;++D){let k=_[D],H=k.start;for(let F=H,V=H+k.count;F<V;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let g=0,m=c.length;g<m;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let v=0;v<h;v++)d[f++]=l[p++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new Fe,Un=new Bn,xa=new ni,wu=new C,ya=new C,Ma=new C,ba=new C,Ql=new C,Sa=new C,Eu=new C,Ta=new C,rt=class extends wt{constructor(e=new ct,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Sa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Ql.fromBufferAttribute(u,e),a?Sa.addScaledVector(Ql,h):Sa.addScaledVector(Ql.sub(t),h))}t.add(Sa)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),Un.copy(e.ray).recast(e.near),xa.containsPoint(Un.origin)===!1&&(Un.intersectSphere(xa,wu)===null||Un.origin.distanceToSquared(wu)>(e.far-e.near)**2))return;Tu.copy(s).invert(),Un.copy(e.ray).applyMatrix4(Tu),i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Un)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=wa(this,v,e,i,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=wa(this,a,e,i,l,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)n=wa(this,v,e,i,l,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);f<g;f+=3)n=wa(this,a,e,i,l,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function wa(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,ya),r.getVertexPosition(c,Ma),r.getVertexPosition(l,ba);let h=(function(u,d,p,f,g,m,v,_){let x;if(x=d.side===1?f.intersectTriangle(v,m,g,!0,_):f.intersectTriangle(g,m,v,d.side===0,_),x===null)return null;Ta.copy(_),Ta.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Ta);return y<p.near||y>p.far?null:{distance:y,point:Ta.clone(),object:u}})(r,e,t,i,ya,Ma,ba,Eu);if(h){let u=new C;Ji.getBarycoord(Eu,ya,Ma,ba,u),n&&(h.uv=Ji.getInterpolatedAttribute(n,o,c,l,u,new se)),s&&(h.uv1=Ji.getInterpolatedAttribute(s,o,c,l,u,new se)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Ji.getNormal(ya,Ma,ba,d.normal),h.face=d,h.barycoord=u}return h}var yi=class r extends ct{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function f(g,m,v,_,x,y,T,w,I,D,P){let k=y/I,H=T/D,F=y/2,V=T/2,z=w/2,X=I+1,Y=D+1,ne=0,$=0,fe=new C;for(let xe=0;xe<Y;xe++){let ve=xe*H-V;for(let we=0;we<X;we++){let re=we*k-F;fe[g]=re*_,fe[m]=ve*x,fe[v]=z,l.push(fe.x,fe.y,fe.z),fe[g]=0,fe[m]=0,fe[v]=w>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(we/I),u.push(1-xe/D),ne+=1}}for(let xe=0;xe<D;xe++)for(let ve=0;ve<I;ve++){let we=d+ve+X*xe,re=d+ve+X*(xe+1),oe=d+(ve+1)+X*(xe+1),ae=d+(ve+1)+X*xe;c.push(we,re,ae),c.push(re,oe,ae),$+=6}o.addGroup(p,$,P),p+=$,d+=ne}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ut(r){let e={};for(let t=0;t<r.length;t++){let i=qn(r[t]);for(let n in i)e[n]=i[n]}return e}function ah(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Ud={clone:qn,merge:Ut},Mi=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new C,Au=new se,Cu=new se,Dt=class extends Sr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ba*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ba*Math.atan(Math.tan(.5*Fa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vn.x,vn.y).multiplyScalar(-e/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-e/vn.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Cu),t.subVectors(Cu,Au)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fa*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,Ha=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(mr,1,e,t);n.layers=this.layers,this.add(n);let s=new Dt(mr,1,e,t);s.layers=this.layers,this.add(s);let a=new Dt(mr,1,e,t);a.layers=this.layers,this.add(a);let o=new Dt(mr,1,e,t);o.layers=this.layers,this.add(o);let c=new Dt(mr,1,e,t);c.layers=this.layers,this.add(c);let l=new Dt(mr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==hs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},gs=class extends Bt{constructor(e=[],t=301,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new gs(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yi(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new rt(n,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Di),new Ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Ki=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var vs=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zg=new C;var kg=new C,Gg=new C,Hg=new C,Vg=new se,Wg=new se,Xg=new Fe,jg=new C,qg=new C,Yg=new C,Zg=new se,Jg=new se,Kg=new se;var $g=new C,Qg=new C;var e0=new C,t0=new lt,i0=new lt,n0=new C,r0=new Fe,s0=new C,a0=new ni,o0=new Fe,l0=new Bn;var Wa=class extends Bt{constructor(e=null,t=1,i=1,n,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c0=new Fe,h0=new Fe;var _s=class extends Gt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Fe,Ru=new Fe,Ea=[],Pu=new ii,uf=new Fe,ns=new rt,rs=new ni,xs=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),Pu.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),rs.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(i),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,gr),Ru.multiplyMatrices(i,gr),ns.matrixWorld=Ru,ns.raycast(e,Ea);for(let a=0,o=Ea.length;a<o;a++){let c=Ea[a];c.instanceId=s,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(n*this.count),n,this.count,Bo,bi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new C,df=new C,pf=new Be,Pi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ec.subVectors(i,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ec),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pf.getNormalMatrix(e),n=this.coplanarPoint(ec).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new ni,ff=new se(.5,.5),Aa=new C,Mn=class{constructor(e=new Pi,t=new Pi,i=new Pi,n=new Pi,s=new Pi,a=new Pi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],g=s[9],m=s[10],v=s[11],_=s[12],x=s[13],y=s[14],T=s[15];if(n[0].setComponents(l-a,p-h,v-f,T-_).normalize(),n[1].setComponents(l+a,p+h,v+f,T+_).normalize(),n[2].setComponents(l+o,p+u,v+g,T+x).normalize(),n[3].setComponents(l-o,p-u,v-g,T-x).normalize(),i)n[4].setComponents(c,d,m,y).normalize(),n[5].setComponents(l-c,p-d,v-m,T-y).normalize();else if(n[4].setComponents(l-c,p-d,v-m,T-y).normalize(),t===Qi)n[5].setComponents(l+c,p+d,v+m,T+y).normalize();else{if(t!==hs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){Nn.center.set(0,0,0);let t=ff.distanceTo(e.center);return Nn.radius=.7071067811865476+t,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Aa.x=n.normal.x>0?e.max.x:e.min.x,Aa.y=n.normal.y>0?e.max.y:e.min.y,Aa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Fe,Ri=new Mn,Xa=class r{constructor(){this.coordinateSystem=Qi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,n.coordinateSystem,n.reversedDepth),Ri.containsPoint(e))return!0}return!1}clone(){return new r}};var uc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},u0=new Fe,d0=new Oe(1,1,1),p0=new Mn,f0=new Xa,m0=new ii,g0=new ni,v0=new C,_0=new C,x0=new C,y0=new uc,M0=new rt;var b0=new C,S0=new C,T0=new Fe,w0=new Bn,E0=new ni,A0=new C,C0=new C;var R0=new C,P0=new C;var I0=new Fe,L0=new Bn,D0=new ni,U0=new C;var ys=class extends Bt{constructor(e,t,i,n,s,a,o,c,l){super(e,t,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ms=class extends Bt{constructor(e,t,i=1014,n,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Gs&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bs=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ja=class r extends ct{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*i+s,g=n+1,m=new C,v=new C;for(let _=0;_<=f;_++){let x=0,y=0,T=0,w=0;if(_<=i){let P=_/i,k=P*Math.PI/2;y=-h-e*Math.cos(k),T=e*Math.sin(k),w=-e*Math.cos(k),x=P*u}else if(_<=i+s){let P=(_-i)/s;y=P*t-h,T=e,w=0,x=u+P*d}else{let P=(_-i-s)/i,k=P*Math.PI/2;y=h+e*Math.sin(k),T=e*Math.cos(k),w=e*Math.sin(k),x=u+d+P*u}let I=Math.max(0,Math.min(1,x/p)),D=0;_===0?D=.5/n:_===f&&(D=-.5/n);for(let P=0;P<=n;P++){let k=P/n,H=k*Math.PI*2,F=Math.sin(H),V=Math.cos(H);v.x=-T*V,v.y=y,v.z=T*F,o.push(v.x,v.y,v.z),m.set(-T*V,w,T*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(k+D,I)}if(_>0){let P=(_-1)*g;for(let k=0;k<n;k++){let H=P+k,F=P+k+1,V=_*g+k,z=_*g+k+1;a.push(H,F,V),a.push(F,z,V)}}}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qa=class r extends ct{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,h=new se;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zn=class r extends ct{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,v=0;function _(x){let y=f,T=new se,w=new C,I=0,D=x===!0?e:t,P=x===!0?1:-1;for(let H=1;H<=n;H++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let k=f;for(let H=0;H<=n;H++){let F=H/n*c+o,V=Math.cos(F),z=Math.sin(F);w.x=D*z,w.y=m*P,w.z=D*V,u.push(w.x,w.y,w.z),d.push(0,P,0),T.x=.5*V+.5,T.y=.5*z*P+.5,p.push(T.x,T.y),f++}for(let H=0;H<n;H++){let F=y+H,V=k+H;x===!0?h.push(V,V+1,F):h.push(V+1,V,F),I+=3}l.addGroup(v,I,x===!0?1:2),v+=I}(function(){let x=new C,y=new C,T=0,w=(t-e)/i;for(let I=0;I<=s;I++){let D=[],P=I/s,k=P*(t-e)+e;for(let H=0;H<=n;H++){let F=H/n,V=F*c+o,z=Math.sin(V),X=Math.cos(V);y.x=k*z,y.y=-P*i+m,y.z=k*X,u.push(y.x,y.y,y.z),x.set(z,w,X).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-P),D.push(f++)}g.push(D)}for(let I=0;I<n;I++)for(let D=0;D<s;D++){let P=g[D][I],k=g[D+1][I],H=g[D+1][I+1],F=g[D][I+1];(e>0||D!==0)&&(h.push(P,k,F),T+=3),(t>0||D!==s-1)&&(h.push(k,H,F),T+=3)}l.addGroup(v,T,0),v+=T})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class r extends zn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bn=class r extends ct{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,f,g,m){let v=m+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let y=p.clone().lerp(g,x/v),T=f.clone().lerp(g,x/v),w=v-x;for(let I=0;I<=w;I++)_[x][I]=I===0&&x===v?y:y.clone().lerp(T,I/w)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let T=Math.floor(y/2);y%2==0?(c(_[x][T+1]),c(_[x+1][T]),c(_[x][T])):(c(_[x][T+1]),c(_[x+1][T+1]),c(_[x+1][T]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,f){let g=3*p;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new C,g=new C,m=new C;for(let v=0;v<t.length;v+=3)l(t[v+0],f),l(t[v+1],g),l(t[v+2],m),o(f,g,m,p)})(n),(function(p){let f=new C;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(i),(function(){let p=new C;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new C,g=new C,m=new C,v=new C,_=new se,x=new se,y=new se;for(let T=0,w=0;T<s.length;T+=9,w+=6){f.set(s[T+0],s[T+1],s[T+2]),g.set(s[T+3],s[T+4],s[T+5]),m.set(s[T+6],s[T+7],s[T+8]),_.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),v.copy(f).add(g).add(m).divideScalar(3);let I=u(v);h(_,w+0,f,I),h(x,w+2,g,I),h(y,w+4,m,I)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],_=Math.max(g,m,v),x=Math.min(g,m,v);_>.9&&x<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Za=class r extends bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ca=new C,Ra=new C,tc=new C,Pa=new Ji,Ja=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Fa*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:v}=Pa;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Pa.getNormal(tc),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],T=u[x],w=Pa[h[_]],I=Pa[h[x]],D=`${y}_${T}`,P=`${T}_${y}`;P in d&&d[P]?(tc.dot(d[P].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(I.x,I.y,I.z)),d[P]=null):D in d||(d[D]={index0:l[_],index1:l[x],normal:tc.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Ca.fromBufferAttribute(o,g),Ra.fromBufferAttribute(o,m),p.push(Ca.x,Ca.y,Ca.z),p.push(Ra.x,Ra.y,Ra.z)}this.setAttribute("position",new Ae(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new se:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],s=[],a=[],o=new C,c=new Fe;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ve(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Ve(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Kt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new se){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ka=class extends wr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Ia=new C,ic=new oh,nc=new oh,rc=new oh,Sn=class extends Kt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(Ia.subVectors(n[0],n[1]).add(n[0]),o=Ia);let u=n[l%s],d=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(Ia.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),ic.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,f,g,m),nc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,f,g,m),rc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),nc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),rc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(ic.calc(h),nc.calc(h),rc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function as(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function os(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ss=class extends Kt{constructor(e=new se,t=new se,i=new se,n=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new se){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(os(e,n.x,s.x,a.x,o.x),os(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Kt{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(os(e,n.x,s.x,a.x,o.x),os(e,n.y,s.y,a.y,o.y),os(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ts=class extends Kt{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Kt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Kt{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(as(e,n.x,s.x,a.x),as(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends Kt{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(as(e,n.x,s.x,a.x),as(e,n.y,s.y,a.y),as(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Iu(o,c.x,l.x,h.x,u.x),Iu(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new se().fromArray(n))}return this}},eo=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Sn,CubicBezierCurve:Ss,CubicBezierCurve3:$a,EllipseCurve:wr,LineCurve:Ts,LineCurve3:Qa,QuadraticBezierCurve:ws,QuadraticBezierCurve3:Es,SplineCurve:As}),to=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new eo[n.type]().fromJSON(n))}return this}},Cs=class extends to{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ts(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new ws(this.currentPoint.clone(),new se(e,t),new se(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ss(this.currentPoint.clone(),new se(e,t),new se(i,n),new se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new As(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,s,a,o,c),this}absellipse(e,t,i,n,s,a,o,c){let l=new wr(e,t,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class extends Cs{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Cs().fromJSON(n))}return this}};function mf(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Lu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=(function(h,u,d,p){let f=[];for(let g=0,m=u.length;g<m;g++){let v=Lu(h,u[g]*p,g<m-1?u[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),f.push(Sf(v))}f.sort(yf);for(let g=0;g<f.length;g++)d=Mf(f[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=r[d],f=r[d+1];p<o&&(o=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ps(s,a,t,o,c,l,0),a}function Lu(r,e,t,i,n){let s;if(n===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=Du(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Du(a/i|0,r[a],r[a+1],s);return s&&Er(s,s.next)&&(Ls(s),s=s.next),s}function kn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Er(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(Ls(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ps(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=dc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let _=null;for(f=0;v;){f++;let x=v,y=0;for(let w=0;w<g&&(y++,x=x.nextZ,x);w++);let T=g;for(;y>0||T>0&&x;)y!==0&&(T===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,y--):(m=x,x=x.nextZ,T--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;v=x}_.nextZ=null,g*=2}while(f>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?vf(r,i,n,s):gf(r))e.push(c.i,r.i,l.i),Ls(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Ps(r=_f(kn(r),e),e,t,i,n,s,2):a===2&&xf(r,e,t,i,n,s):Ps(kn(r),e,t,i,n,s,1);break}}}function gf(r){let e=r.prev,t=r,i=r.next;if(ft(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),p=Math.max(o,c,l),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&ss(n,o,s,c,a,l,f.x,f.y)&&ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function vf(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ft(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,c,l),f=Math.min(h,u,d),g=Math.max(o,c,l),m=Math.max(h,u,d),v=dc(p,f,e,t,i),_=dc(g,m,e,t,i),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&ss(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&ss(o,h,c,u,l,d,y.x,y.y)&&ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&ss(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&ss(o,h,c,u,l,d,y.x,y.y)&&ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _f(r,e){let t=r;do{let i=t.prev,n=t.next.next;!Er(i,n)&&Fd(i,t,t.next,n)&&Is(i,n)&&Is(n,i)&&(e.push(i.i,t.i,n.i),Ls(t),Ls(t.next),t=r=n),t=t.next}while(t!==r);return kn(t)}function xf(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tf(a,o)){let c=Od(a,o);return a=kn(a,a.next),c=kn(c,c.next),Ps(a,e,t,i,n,s,0),void Ps(c,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function yf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Mf(r,e){let t=(function(n,s){let a=s,o=n.x,c=n.y,l,h=-1/0;if(Er(n,a))return a;do{if(Er(n,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Nd(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Is(a,n)&&(g<f||g===f&&(a.x>l.x||a.x===l.x&&bf(l,a)))&&(l=a,f=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let i=Od(t,r);return kn(i,i.next),kn(t,t.next)}function bf(r,e){return ft(r.prev,r,e.prev)<0&&ft(e.next,r,r.next)<0}function dc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Sf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Nd(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function ss(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Nd(r,e,t,i,n,s,a,o)}function Tf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Fd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Is(r,e)&&Is(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ft(r.prev,r,e.prev)||ft(r,e.prev,e))||Er(r,e)&&ft(r.prev,r,r.next)>0&&ft(e.prev,e,e.next)>0)}function ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Er(r,e){return r.x===e.x&&r.y===e.y}function Fd(r,e,t,i){let n=Da(ft(r,e,t)),s=Da(ft(r,e,i)),a=Da(ft(t,i,r)),o=Da(ft(t,i,e));return n!==s&&a!==o||!(n!==0||!La(r,t,e))||!(s!==0||!La(r,i,e))||!(a!==0||!La(t,r,i))||!(o!==0||!La(t,e,i))}function La(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Da(r){return r>0?1:r<0?-1:0}function Is(r,e){return ft(r.prev,r,r.next)<0?ft(r,e,r.next)>=0&&ft(r,r.prev,e)>=0:ft(r,e,r.prev)<0||ft(r,r.next,e)<0}function Od(r,e){let t=pc(r.i,r.x,r.y),i=pc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Du(r,e,t,i){let n=pc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ls(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function pc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var fc=class{static triangulate(e,t,i=2){return mf(e,t,i)}},Ii=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Uu(e),Nu(i,e);let a=e.length;t.forEach(Uu);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Nu(i,t[c]);let o=fc.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Uu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Nu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var io=class r extends ct{constructor(e=new Rs([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:wf,x,y,T,w,I,D=!1;v&&(x=v.getSpacedPoints(h),D=!0,d=!1,y=v.computeFrenetFrames(h,!1),T=new C,w=new C,I=new C),d||(m=0,p=0,f=0,g=0);let P=o.extractPoints(l),k=P.shape,H=P.holes;if(!Ii.isClockWise(k)){k=k.reverse();for(let L=0,M=H.length;L<M;L++){let A=H[L];Ii.isClockWise(A)&&(H[L]=A.reverse())}}function F(L){let M=10000000000000001e-36,A=L[0];for(let U=1;U<=L.length;U++){let R=U%L.length,q=L[R],B=q.x-A.x,G=q.y-A.y,ee=B*B+G*G,he=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(A.x),Math.abs(A.y));ee<=M*he*he?(L.splice(R,1),U--):A=q}}F(k),H.forEach(F);let V=H.length,z=k;for(let L=0;L<V;L++){let M=H[L];k=k.concat(M)}function X(L,M,A){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(M,A)}let Y=k.length;function ne(L,M,A){let U,R,q,B=L.x-M.x,G=L.y-M.y,ee=A.x-L.x,he=A.y-L.y,te=B*B+G*G,me=B*he-G*ee;if(Math.abs(me)>Number.EPSILON){let ye=Math.sqrt(te),Ee=Math.sqrt(ee*ee+he*he),qe=M.x-G/ye,Qe=M.y+B/ye,et=((A.x-he/Ee-qe)*he-(A.y+ee/Ee-Qe)*ee)/(B*he-G*ee);U=qe+B*et-L.x,R=Qe+G*et-L.y;let ue=U*U+R*R;if(ue<=2)return new se(U,R);q=Math.sqrt(ue/2)}else{let ye=!1;B>Number.EPSILON?ee>Number.EPSILON&&(ye=!0):B<-Number.EPSILON?ee<-Number.EPSILON&&(ye=!0):Math.sign(G)===Math.sign(he)&&(ye=!0),ye?(U=-G,R=B,q=Math.sqrt(te)):(U=B,R=G,q=Math.sqrt(te/2))}return new se(U/q,R/q)}let $=[];for(let L=0,M=z.length,A=M-1,U=L+1;L<M;L++,A++,U++)A===M&&(A=0),U===M&&(U=0),$[L]=ne(z[L],z[A],z[U]);let fe=[],xe,ve,we=$.concat();for(let L=0,M=V;L<M;L++){let A=H[L];xe=[];for(let U=0,R=A.length,q=R-1,B=U+1;U<R;U++,q++,B++)q===R&&(q=0),B===R&&(B=0),xe[U]=ne(A[U],A[q],A[B]);fe.push(xe),we=we.concat(xe)}if(m===0)ve=Ii.triangulateShape(z,H);else{let L=[],M=[];for(let A=0;A<m;A++){let U=A/m,R=p*Math.cos(U*Math.PI/2),q=f*Math.sin(U*Math.PI/2)+g;for(let B=0,G=z.length;B<G;B++){let ee=X(z[B],$[B],q);Se(ee.x,ee.y,-R),U===0&&L.push(ee)}for(let B=0,G=V;B<G;B++){let ee=H[B];xe=fe[B];let he=[];for(let te=0,me=ee.length;te<me;te++){let ye=X(ee[te],xe[te],q);Se(ye.x,ye.y,-R),U===0&&he.push(ye)}U===0&&M.push(he)}}ve=Ii.triangulateShape(L,M)}let re=ve.length,oe=f+g;for(let L=0;L<Y;L++){let M=d?X(k[L],we[L],oe):k[L];D?(w.copy(y.normals[0]).multiplyScalar(M.x),T.copy(y.binormals[0]).multiplyScalar(M.y),I.copy(x[0]).add(w).add(T),Se(I.x,I.y,I.z)):Se(M.x,M.y,0)}for(let L=1;L<=h;L++)for(let M=0;M<Y;M++){let A=d?X(k[M],we[M],oe):k[M];D?(w.copy(y.normals[L]).multiplyScalar(A.x),T.copy(y.binormals[L]).multiplyScalar(A.y),I.copy(x[L]).add(w).add(T),Se(I.x,I.y,I.z)):Se(A.x,A.y,u/h*L)}for(let L=m-1;L>=0;L--){let M=L/m,A=p*Math.cos(M*Math.PI/2),U=f*Math.sin(M*Math.PI/2)+g;for(let R=0,q=z.length;R<q;R++){let B=X(z[R],$[R],U);Se(B.x,B.y,u+A)}for(let R=0,q=H.length;R<q;R++){let B=H[R];xe=fe[R];for(let G=0,ee=B.length;G<ee;G++){let he=X(B[G],xe[G],U);D?Se(he.x,he.y+x[h-1].y,x[h-1].x+A):Se(he.x,he.y,u+A)}}}function ae(L,M){let A=L.length;for(;--A>=0;){let U=A,R=A-1;R<0&&(R=L.length-1);for(let q=0,B=h+2*m;q<B;q++){let G=Y*q,ee=Y*(q+1);b(M+U+G,M+R+G,M+R+ee,M+U+ee)}}}function Se(L,M,A){c.push(L),c.push(M),c.push(A)}function Le(L,M,A){S(L),S(M),S(A);let U=n.length/3,R=_.generateTopUV(i,n,U-3,U-2,U-1);O(R[0]),O(R[1]),O(R[2])}function b(L,M,A,U){S(L),S(M),S(U),S(M),S(A),S(U);let R=n.length/3,q=_.generateSideWallUV(i,n,R-6,R-3,R-2,R-1);O(q[0]),O(q[1]),O(q[3]),O(q[1]),O(q[2]),O(q[3])}function S(L){n.push(c[3*L+0]),n.push(c[3*L+1]),n.push(c[3*L+2])}function O(L){s.push(L.x),s.push(L.y)}(function(){let L=n.length/3;if(d){let M=0,A=Y*M;for(let U=0;U<re;U++){let R=ve[U];Le(R[2]+A,R[1]+A,R[0]+A)}M=h+2*m,A=Y*M;for(let U=0;U<re;U++){let R=ve[U];Le(R[0]+A,R[1]+A,R[2]+A)}}else{for(let M=0;M<re;M++){let A=ve[M];Le(A[2],A[1],A[0])}for(let M=0;M<re;M++){let A=ve[M];Le(A[0]+Y*h,A[1]+Y*h,A[2]+Y*h)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,M=0;ae(z,M),M+=z.length;for(let A=0,U=H.length;A<U;A++){let R=H[A];ae(R,M),M+=R.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new Ae(n,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new eo[n.type]().fromJSON(n)),new r(i,e.options)}},wf={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new se(s,a),new se(o,c),new se(l,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new se(a,1-c),new se(l,1-u),new se(d,1-f),new se(g,1-v)]:[new se(o,1-c),new se(h,1-u),new se(p,1-f),new se(m,1-v)]}},Ar=class r extends bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},no=class r extends ct{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ve(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new se,p=new C,f=new C,g=new C,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=t;_++){let x=i+_*h*n,y=Math.sin(x),T=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*T,a.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);let I=c[3*w+0]*y,D=c[3*w+1],P=c[3*w+0]*T;l.push(I,D,P)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,T=y,w=y+e.length,I=y+e.length+1,D=y+1;s.push(T,w,D),s.push(I,D,w)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ro=class r extends bn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ri=class r extends ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let _=v*d-a;for(let x=0;x<l;x++){let y=x*u-s;f.push(y,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let x=_+l*v,y=_+l*(v+1),T=_+1+l*(v+1),w=_+1+l*v;p.push(x,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class r extends ct{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new C,f=new se;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let v=0;v<i;v++){let _=v+m,x=_,y=_+i+1,T=_+i+2,w=_+1;o.push(x,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ao=class r extends ct{constructor(e=new Rs([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let _=f[m];Ii.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=Ii.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let _=f[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],x=_[0]+u,y=_[1]+u,T=_[2]+u;i.push(x,y,T),c+=3}}this.setIndex(i),this.setAttribute("position",new Ae(n,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Cr=class r extends ct{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let _=[],x=v/i,y=0;v===0&&a===0?y=.5/t:v===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(n+w*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+w*s)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+y,1-x),_.push(l++)}h.push(_)}for(let v=0;v<i;v++)for(let _=0;_<t;_++){let x=h[v][_+1],y=h[v][_],T=h[v+1][_],w=h[v+1][_+1];(v!==0||a>0)&&p.push(x,y,w),(v!==i-1||c<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},oo=class r extends bn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},lo=class r extends ct{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,v=(n+1)*(p-1)+f,_=(n+1)*p+f;a.push(g,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},co=class r extends ct{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,v=new C;for(let x=0;x<=i;++x){let y=x/i*s*Math.PI*2;_(y,s,a,e,p),_(y+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let T=0;T<=n;++T){let w=T/n*Math.PI*2,I=-t*Math.cos(w),D=t*Math.sin(w);u.x=p.x+(I*v.x+D*g.x),u.y=p.y+(I*v.y+D*g.y),u.z=p.z+(I*v.z+D*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(T/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let T=(n+1)*(x-1)+(y-1),w=(n+1)*x+(y-1),I=(n+1)*x+y,D=(n+1)*(x-1)+y;o.push(T,w,D),o.push(w,I,D)}function _(x,y,T,w,I){let D=Math.cos(x),P=Math.sin(x),k=T/y*x,H=Math.cos(k);I.x=w*(2+H)*.5*D,I.y=w*(2+H)*P*.5,I.z=w*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Tn=class r extends ct{constructor(e=new Es(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new se,h=new C,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],_=a.binormals[m];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,T=Math.sin(y),w=-Math.cos(y);c.x=w*v.x+T*_.x,c.y=w*v.y+T*_.y,c.z=w*v.z+T*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=n;v++)l.x=m/t,l.y=v/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=n;v++){let _=(n+1)*(m-1)+(v-1),x=(n+1)*m+(v-1),y=(n+1)*m+v,T=(n+1)*(m-1)+v;f.push(_,x,T),f.push(x,y,T)}})()})(),this.setIndex(f),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new eo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ho=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Fu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Fu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var N0=Object.freeze({__proto__:null,BoxGeometry:yi,CapsuleGeometry:ja,CircleGeometry:qa,ConeGeometry:Ya,CylinderGeometry:zn,DodecahedronGeometry:Za,EdgesGeometry:Ja,ExtrudeGeometry:io,IcosahedronGeometry:Ar,LatheGeometry:no,OctahedronGeometry:ro,PlaneGeometry:ri,PolyhedronGeometry:bn,RingGeometry:so,ShapeGeometry:ao,SphereGeometry:Cr,TetrahedronGeometry:oo,TorusGeometry:lo,TorusKnotGeometry:co,TubeGeometry:Tn,WireframeGeometry:ho});var Ht=class extends yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var uo=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Ef(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Gn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends Gn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:s=e,o=2*t-i;break;case cc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lc:a=e,c=2*i-t;break;case cc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let T=0;T!==o;++T)s[T]=v*a[h+T]+_*a[l+T]+x*a[c+T]+y*a[u+T];return s}},mo=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},go=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Ef(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Na,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zt.prototype.ValueTypeName="",Zt.prototype.TimeBufferType=Float32Array,Zt.prototype.ValueBufferType=Float32Array,Zt.prototype.DefaultInterpolation=Oa;var _n=class extends Zt{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="bool",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=ls,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};vo.prototype.ValueTypeName="color";var _o=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};_o.prototype.ValueTypeName="number";var xo=class extends Gn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)xi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ds=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion",Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends Zt{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="string",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=ls,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Zt{constructor(e,t,i,n){super(e,t,i,n)}};yo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bd=new Mo,bo=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ns=class extends Us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Fe,Ou=new C,Bu=new C,mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var F0=new Fe,O0=new C,B0=new C;var Fs=class extends Sr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends mc{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var z0=new Fe,k0=new Fe,G0=new Fe;var So=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var H0=new C,V0=new xi,W0=new C,X0=new C,j0=new C;var q0=new C,Y0=new xi,Z0=new C,J0=new C;var lh="\\[\\]\\.:\\/",Af=new RegExp("["+lh+"]","g"),ac="[^"+lh+"]",Cf="[^"+lh.replace("\\.","")+"]",Rf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ac)+/(WCOD+)?/.source.replace("WCOD",Cf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac)+"$"),Pf=["material","materials","bones","map"],ot=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Pf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(r,e,t){let i=t||ot.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K0=new Float32Array(1);var $0=new Fe;var Q0=new se;var ev=new C,tv=new C,iv=new C,nv=new C,rv=new C,sv=new C,av=new C;var ov=new C;var lv=new C,cv=new Fe,hv=new Fe;var uv=new C,dv=new Oe,pv=new Oe;var fv=new C,mv=new C,gv=new C;var vv=new C,_v=new Sr;var xv=new ii;var yv=new C;function ch(r,e,t,i){let n=(function(s){switch(s){case Oi:case Sc:return{byteLength:1,components:1};case Lr:case Tc:case Dr:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case Xn:case No:case bi:return{byteLength:4,components:1};case wc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return r*e;case Bo:case zo:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case Si:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lp(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Lf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},le={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Bi={basic:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ut([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ut([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ut([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ut([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ut([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ut([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ut([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ut([le.lights,le.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Bi.physical={uniforms:Ut([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Wo={r:0,b:0,g:0},Yn=new Jt,Df=new Fe;function Uf(r,e,t,i,n,s,a){let o=new Oe(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(Wo,ah(r)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,_=f(m);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===zs)?(l===void 0&&(l=new rt(new yi(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:qn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Yn.copy(v.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Df.makeRotationFromEuler(Yn)),l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new ri(2,2),new Mi({name:"BackgroundMaterial",uniforms:qn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Nf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let _=[],x=[],y=[];for(let T=0;T<t;T++)_[T]=0,x[T]=0,y[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=s.newAttributes,y=s.enabledAttributes,T=s.attributeDivisors;x[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),T[v]!==_&&(r.vertexAttribDivisor(v,_),T[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==v[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function f(v,_,x,y,T,w,I){I===!0?r.vertexAttribIPointer(v,_,x,T,w):r.vertexAttribPointer(v,_,x,y,T,w)}function g(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,x,y,T){let w=!1,I=(function(D,P,k){let H=k.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let V=F[P.id];V===void 0&&(V={},F[P.id]=V);let z=V[H];return z===void 0&&(z=l(r.createVertexArray()),V[H]=z),z})(y,x,_);s!==I&&(s=I,o(s.object)),w=(function(D,P,k,H){let F=s.attributes,V=P.attributes,z=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let ne=F[Y],$=V[Y];if($===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),ne===void 0||ne.attribute!==$||$&&ne.data!==$.data)return!0;z++}return s.attributesNum!==z||s.index!==H})(v,y,x,T),w&&(function(D,P,k,H){let F={},V=P.attributes,z=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let ne=V[Y];ne===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));let $={};$.attribute=ne,ne&&ne.data&&($.data=ne.data),F[Y]=$,z++}s.attributes=F,s.attributesNum=z,s.index=H})(v,y,x,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,(function(D,P,k,H){h();let F=H.attributes,V=k.getAttributes(),z=P.defaultAttributeValues;for(let X in V){let Y=V[X];if(Y.location>=0){let ne=F[X];if(ne===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let $=ne.normalized,fe=ne.itemSize,xe=e.get(ne);if(xe===void 0)continue;let ve=xe.buffer,we=xe.type,re=xe.bytesPerElement,oe=we===r.INT||we===r.UNSIGNED_INT||ne.gpuType===No;if(ne.isInterleavedBufferAttribute){let ae=ne.data,Se=ae.stride,Le=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let b=0;b<Y.locationSize;b++)d(Y.location+b,ae.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let b=0;b<Y.locationSize;b++)u(Y.location+b);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let b=0;b<Y.locationSize;b++)f(Y.location+b,fe/Y.locationSize,we,$,Se*re,(Le+fe/Y.locationSize*b)*re,oe)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<Y.locationSize;ae++)d(Y.location+ae,ne.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<Y.locationSize;ae++)u(Y.location+ae);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let ae=0;ae<Y.locationSize;ae++)f(Y.location+ae,fe/Y.locationSize,we,$,fe*re,fe/Y.locationSize*ae*re,oe)}}else if(z!==void 0){let $=z[X];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(Y.location,$);break;case 3:r.vertexAttrib3fv(Y.location,$);break;case 4:r.vertexAttrib4fv(Y.location,$);break;default:r.vertexAttrib1fv(Y.location,$)}}}}p()})(v,_,x,y),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let _=i[v];for(let x in _){let y=_[x];for(let T in y)c(y[T].object),delete y[T];delete _[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let x in _){let y=_[x];for(let T in y)c(y[T].object),delete y[T];delete _[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let x=i[_];if(x[v.id]===void 0)continue;let y=x[v.id];for(let T in y)c(y[T].object),delete y[T];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Ff(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)n(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,i,1)}}}function Of(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===Si||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Oi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==bi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Bf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Pi,o=new Be,c={value:null,needsUpdate:!1};function l(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==f;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,_=4*v,x=m.clippingState||null;c.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function zf(r){let e=new WeakMap;function t(n,s){return s===Lo?n.mapping=Ir:s===Do&&(n.mapping=Vn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Lo||s===Do){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Va(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var zd=[.125,.215,.35,.446,.526,.582],Vs=20,hh=new Fs,kd=new Oe,uh=null,dh=0,ph=0,fh=!1,Jn=(1+Math.sqrt(5))/2,Fr=1/Jn,Gd=[new C(-Jn,Fr,0),new C(Jn,Fr,0),new C(-Fr,0,Jn),new C(Fr,0,Jn),new C(0,Jn,-Fr),new C(0,Jn,Fr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],kf=new C,qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=kf}=s;uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,dh,ph),this._renderer.xr.enabled=fh,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Vn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Dr,format:Si,colorSpace:On,depthBuffer:!1},n=Hd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+zd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=zd[d-a+4-1]:d===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,v=1+g,_=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,T=3,w=2,I=1,D=new Float32Array(T*y*x),P=new Float32Array(w*y*x),k=new Float32Array(I*y*x);for(let F=0;F<x;F++){let V=F%3*2/3-1,z=F>2?0:-1,X=[V,z,0,V+2/3,z,0,V+2/3,z+1,0,V,z,0,V+2/3,z+1,0,V,z+1,0];D.set(X,T*y*F),P.set(_,w*y*F);let Y=[F,F,F,F,F,F];k.set(Y,I*y*F)}let H=new ct;H.setAttribute("position",new Gt(D,T)),H.setAttribute("uv",new Gt(P,w)),H.setAttribute("faceIndex",new Gt(k,I)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Vs),h=new C(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,i,n,s){let a=new Dt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(kd),l.toneMapping=tn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ni({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new rt(new yi,d),f=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,f=!0):(d.color.copy(kd),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let _=this._cubeSize;Xo(n,v*_,m>2?_:0,_,_),l.setRenderTarget(n),f&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ir||e.mapping===Vn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Xo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gd[(n-s-1)%Gd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new rt(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Vs;g>Vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<Vs;++y){let T=y/f,w=Math.exp(-T*T/2);m.push(w),y===0?v+=w:y<g&&(v+=2*w)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let x=this._sizeLods[n];Xo(t,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,hh)}};function Hd(r,e,t){let i=new Ui(r,e,t);return i.texture.mapping=zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Vd(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Wd(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function Gf(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Lo||s===Do,o=s===Ir||s===Vn;if(a||o){let c=e.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new qo(r)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new qo(r)),c=a?t.fromEquirectangular(n):t.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),n.addEventListener("dispose",i),c.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Hf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Vf(r,e,t,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let _=g[m+0],x=g[m+1],y=g[m+2];l.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(sh(l)?ms:fs)(l,1);p.version=d;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Wf(r,e,t){let i,n,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(i,c,n,o*s,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(i,c,n,o*s),t.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,n,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function Xf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function jf(r,e,t){let i=new WeakMap,n=new lt;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let D=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*y*4*h),w=new ds(T,x,y,h);w.type=bi,w.needsUpdate=!0;let I=4*_;for(let P=0;P<h;P++){let k=g[P],H=m[P],F=v[P],V=x*y*4*P;for(let z=0;z<k.count;z++){let X=z*I;d===!0&&(n.fromBufferAttribute(k,z),T[V+X+0]=n.x,T[V+X+1]=n.y,T[V+X+2]=n.z,T[V+X+3]=0),p===!0&&(n.fromBufferAttribute(H,z),T[V+X+4]=n.x,T[V+X+5]=n.y,T[V+X+6]=n.z,T[V+X+7]=0),f===!0&&(n.fromBufferAttribute(F,z),T[V+X+8]=n.x,T[V+X+9]=n.y,T[V+X+10]=n.z,T[V+X+11]=F.itemSize===4?n.w:1)}}u={count:h,texture:w,size:new se(x,y)},i.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<c.length;f++)d+=c[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function qf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var cp=new Bt,Xd=new Ms(1,1),hp=new ds,up=new Ga,dp=new gs,jd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Br(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=jd[n];if(s===void 0&&(s=new Float32Array(n),jd[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function bt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Zo(r,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Yf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Zf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),bt(t,e)}}function Jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),bt(t,e)}}function Kf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),bt(t,e)}}function $f(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Jd.set(i),r.uniformMatrix2fv(this.addr,!1,Jd),bt(t,i)}}function Qf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Zd.set(i),r.uniformMatrix3fv(this.addr,!1,Zd),bt(t,i)}}function em(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Yd.set(i),r.uniformMatrix4fv(this.addr,!1,Yd),bt(t,i)}}function tm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),bt(t,e)}}function nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),bt(t,e)}}function rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),bt(t,e)}}function sm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function am(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),bt(t,e)}}function om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),bt(t,e)}}function lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),bt(t,e)}}function cm(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Xd.compareFunction=nh,s=Xd):s=cp,t.setTexture2D(e||s,n)}function hm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||up,n)}function um(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||dp,n)}function dm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||hp,n)}function pm(r,e){r.uniform1fv(this.addr,e)}function fm(r,e){let t=Br(e,this.size,2);r.uniform2fv(this.addr,t)}function mm(r,e){let t=Br(e,this.size,3);r.uniform3fv(this.addr,t)}function gm(r,e){let t=Br(e,this.size,4);r.uniform4fv(this.addr,t)}function vm(r,e){let t=Br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _m(r,e){let t=Br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function xm(r,e){let t=Br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ym(r,e){r.uniform1iv(this.addr,e)}function Mm(r,e){r.uniform2iv(this.addr,e)}function bm(r,e){r.uniform3iv(this.addr,e)}function Sm(r,e){r.uniform4iv(this.addr,e)}function Tm(r,e){r.uniform1uiv(this.addr,e)}function wm(r,e){r.uniform2uiv(this.addr,e)}function Em(r,e){r.uniform3uiv(this.addr,e)}function Am(r,e){r.uniform4uiv(this.addr,e)}function Cm(r,e,t){let i=this.cache,n=e.length,s=Zo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||cp,s[a])}function Rm(r,e,t){let i=this.cache,n=e.length,s=Zo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||up,s[a])}function Pm(r,e,t){let i=this.cache,n=e.length,s=Zo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||dp,s[a])}function Im(r,e,t){let i=this.cache,n=e.length,s=Zo(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||hp,s[a])}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Yf;case 35664:return Zf;case 35665:return Jf;case 35666:return Kf;case 35674:return $f;case 35675:return Qf;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return im;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return sm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}})(t.type)}},vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return pm;case 35664:return fm;case 35665:return mm;case 35666:return gm;case 35674:return vm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return Mm;case 35668:case 35672:return bm;case 35669:case 35673:return Sm;case 5125:return Tm;case 36294:return wm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Im}})(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Kd(r,e){r.seq.push(e),r.map[e.id]=e}function Lm(r,e,t){let i=r.name,n=i.length;for(mh.lastIndex=0;;){let s=mh.exec(i),a=mh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){Kd(t,l===void 0?new gh(o,r,e):new vh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new _h(o),Kd(t,h)),t=h}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Lm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function $d(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Dm=0,Qd=new Be;function ep(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Um(r,e){let t=(function(i){Ke._getMatrix(Qd,Ke.workingColorSpace,i);let n=`mat3( ${Qd.elements.map(s=>s.toFixed(4))} )`;switch(Ke.getTransfer(i)){case cs:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nm(r,e){let t;switch(e){case hd:t="Linear";break;case ud:t="Reinhard";break;case dd:t="Cineon";break;case pd:t="ACESFilmic";break;case md:t="AgX";break;case gd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new C;function Fm(){return Ke.getLuminanceCoefficients(jo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${jo.x.toFixed(4)}, ${jo.y.toFixed(4)}, ${jo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ws(r){return r!==""}function tp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ip(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(r){return r.replace(Om,zm)}var Bm=new Map;function zm(r,e){let t=ke[e];if(t===void 0){let i=Bm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return xh(t)}var km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(r){return r.replace(km,Gm)}function Gm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function rp(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Hm(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(H){let F="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===_c?F="SHADOWMAP_TYPE_PCF":H.shadowMapType===To?F="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===Fi&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(H){let F="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Ir:case Vn:F="ENVMAP_TYPE_CUBE";break;case zs:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(H){let F="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Vn&&(F="ENVMAP_MODE_REFRACTION"),F})(t),u=(function(H){let F="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case od:F="ENVMAP_BLENDING_MULTIPLY";break;case ld:F="ENVMAP_BLENDING_MIX";break;case cd:F="ENVMAP_BLENDING_ADD"}return F})(t),d=(function(H){let F=H.envMapCubeUVHeight;if(F===null)return null;let V=Math.log2(F)-2,z=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:z,maxMip:V}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)})(t),f=(function(H){let F=[];for(let V in H){let z=H[V];z!==!1&&F.push("#define "+V+" "+z)}return F.join(`
`)})(s),g=n.createProgram(),m,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ws).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ws).join(`
`),v.length>0&&(v+=`
`)):(m=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),v=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tn?"#define TONE_MAPPING":"",t.toneMapping!==tn?ke.tonemapping_pars_fragment:"",t.toneMapping!==tn?Nm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Fm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),a=xh(a),a=tp(a,t),a=ip(a,t),o=xh(o),o=tp(o,t),o=ip(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+a,y=_+v+o,T=$d(n,n.VERTEX_SHADER,x),w=$d(n,n.FRAGMENT_SHADER,y);function I(H){if(r.debug.checkShaderErrors){let F=n.getProgramInfoLog(g)||"",V=n.getShaderInfoLog(T)||"",z=n.getShaderInfoLog(w)||"",X=F.trim(),Y=V.trim(),ne=z.trim(),$=!0,fe=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,T,w);else{let xe=ep(n,T,"vertex"),ve=ep(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+X+`
`+xe+`
`+ve)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):Y!==""&&ne!==""||(fe=!1);fe&&(H.diagnostics={runnable:$,programLog:X,vertexShader:{log:Y,prefix:m},fragmentShader:{log:ne,prefix:v}})}n.deleteShader(T),n.deleteShader(w),D=new Or(n,g),P=(function(F,V){let z={},X=F.getProgramParameter(V,F.ACTIVE_ATTRIBUTES);for(let Y=0;Y<X;Y++){let ne=F.getActiveAttrib(V,Y),$=ne.name,fe=1;ne.type===F.FLOAT_MAT2&&(fe=2),ne.type===F.FLOAT_MAT3&&(fe=3),ne.type===F.FLOAT_MAT4&&(fe=4),z[$]={type:ne.type,location:F.getAttribLocation(V,$),locationSize:fe}}return z})(n,g)}let D,P;n.attachShader(g,T),n.attachShader(g,w),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return D===void 0&&I(this),D},this.getAttributes=function(){return P===void 0&&I(this),P};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=n.getProgramParameter(g,37297)),k},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var Vm=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Wm(r,e,t,i,n,s,a){let o=new ps,c=new yh,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,x,y){let T=x.fog,w=y.geometry,I=m.isMeshStandardMaterial?x.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||I),P=D&&D.mapping===zs?D.image.height:null,k=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let H=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,F=H!==void 0?H.length:0,V,z,X,Y,ne=0;if(w.morphAttributes.position!==void 0&&(ne=1),w.morphAttributes.normal!==void 0&&(ne=2),w.morphAttributes.color!==void 0&&(ne=3),k){let Pt=Bi[k];V=Pt.vertexShader,z=Pt.fragmentShader}else V=m.vertexShader,z=m.fragmentShader,c.update(m),X=c.getVertexShaderID(m),Y=c.getFragmentShaderID(m);let $=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),xe=y.isInstancedMesh===!0,ve=y.isBatchedMesh===!0,we=!!m.map,re=!!m.matcap,oe=!!D,ae=!!m.aoMap,Se=!!m.lightMap,Le=!!m.bumpMap,b=!!m.normalMap,S=!!m.displacementMap,O=!!m.emissiveMap,L=!!m.metalnessMap,M=!!m.roughnessMap,A=m.anisotropy>0,U=m.clearcoat>0,R=m.dispersion>0,q=m.iridescence>0,B=m.sheen>0,G=m.transmission>0,ee=A&&!!m.anisotropyMap,he=U&&!!m.clearcoatMap,te=U&&!!m.clearcoatNormalMap,me=U&&!!m.clearcoatRoughnessMap,ye=q&&!!m.iridescenceMap,Ee=q&&!!m.iridescenceThicknessMap,qe=B&&!!m.sheenColorMap,Qe=B&&!!m.sheenRoughnessMap,et=!!m.specularMap,ue=!!m.specularColorMap,Ce=!!m.specularIntensityMap,je=G&&!!m.transmissionMap,Rt=G&&!!m.thicknessMap,_e=!!m.gradientMap,tt=!!m.alphaMap,Ye=m.alphaTest>0,di=!!m.alphaHash,Hi=!!m.extensions,N=tn;m.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(N=r.toneMapping));let St={shaderID:k,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:z,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ve,batchingColor:ve&&y._colorsTexture!==null,instancing:xe,instancingColor:xe&&y.instanceColor!==null,instancingMorph:xe&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:On,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:re,envMap:oe,envMapMode:oe&&D.mapping,envMapCubeUVHeight:P,aoMap:ae,lightMap:Se,bumpMap:Le,normalMap:b,displacementMap:d&&S,emissiveMap:O,normalMapObjectSpace:b&&m.normalMapType===Sd,normalMapTangentSpace:b&&m.normalMapType===bd,metalnessMap:L,roughnessMap:M,anisotropy:A,anisotropyMap:ee,clearcoat:U,clearcoatMap:he,clearcoatNormalMap:te,clearcoatRoughnessMap:me,dispersion:R,iridescence:q,iridescenceMap:ye,iridescenceThicknessMap:Ee,sheen:B,sheenColorMap:qe,sheenRoughnessMap:Qe,specularMap:et,specularColorMap:ue,specularIntensityMap:Ce,transmission:G,transmissionMap:je,thicknessMap:Rt,gradientMap:_e,opaque:m.transparent===!1&&m.blending===Os&&m.alphaToCoverage===!1,alphaMap:tt,alphaTest:Ye,alphaHash:di,combine:m.combine,mapUv:we&&g(m.map.channel),aoMapUv:ae&&g(m.aoMap.channel),lightMapUv:Se&&g(m.lightMap.channel),bumpMapUv:Le&&g(m.bumpMap.channel),normalMapUv:b&&g(m.normalMap.channel),displacementMapUv:S&&g(m.displacementMap.channel),emissiveMapUv:O&&g(m.emissiveMap.channel),metalnessMapUv:L&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:ee&&g(m.anisotropyMap.channel),clearcoatMapUv:he&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&g(m.sheenRoughnessMap.channel),specularMapUv:et&&g(m.specularMap.channel),specularColorMapUv:ue&&g(m.specularColorMap.channel),specularIntensityMapUv:Ce&&g(m.specularIntensityMap.channel),transmissionMapUv:je&&g(m.transmissionMap.channel),thicknessMapUv:Rt&&g(m.thicknessMap.channel),alphaMapUv:tt&&g(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(b||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!w.attributes.uv&&(we||tt),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:y.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:N,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&Ke.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:O&&m.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===At,flipSided:m.side===$t,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Hi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Hi&&m.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],_;if(v){let x=Bi[v];_=Ud.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let x=0,y=h.length;x<y;x++){let T=h[x];if(T.cacheKey===v){_=T,++_.usedTimes;break}}return _===void 0&&(_=new Hm(r,v,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function Xm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function jm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ap(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||jm),i.length>1&&i.sort(o||sp),n.length>1&&n.sort(o||sp)}}}function qm(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new ap,r.set(e,[n])):t>=i.length?(n=new ap,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Ym(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Oe};break;case"SpotLight":t={position:new C,direction:new C,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new C,halfWidth:new C,halfHeight:new C}}return r[e.id]=t,t}}}var Zm=0;function Jm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Km(r){let e=new Ym,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);let n=new C,s=new Fe,a=new Fe;return{setup:function(o){let c=0,l=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,_=0,x=0,y=0,T=0;o.sort(Jm);for(let I=0,D=o.length;I<D;I++){let P=o[I],k=P.color,H=P.intensity,F=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=k.r*H,l+=k.g*H,h+=k.b*H;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],H);T++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Y=t.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=P.shadow.matrix,m++}i.directional[u]=z,u++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(H),z.distance=F,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[p]=z;let X=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,X.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[p]=X.matrix,P.castShadow){let Y=t.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=V,_++}p++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(k).multiplyScalar(H),z.halfWidth.set(.5*P.width,0,0),z.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=z,f++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let X=P.shadow,Y=t.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=P.shadow.matrix,v++}i.point[d]=z,d++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(H),z.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[g]=z,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let w=i.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===p&&w.rectAreaLength===f&&w.hemiLength===g&&w.numDirectionalShadows===m&&w.numPointShadows===v&&w.numSpotShadows===_&&w.numSpotMaps===x&&w.numLightProbes===T||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,w.directionalLength=u,w.pointLength=d,w.spotLength=p,w.rectAreaLength=f,w.hemiLength=g,w.numDirectionalShadows=m,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=x,w.numLightProbes=T,i.version=Zm++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,f=c.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),l++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function op(r){let e=new Km(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function $m(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new op(r),e.set(t,[s])):i>=n.length?(s=new op(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}function Qm(r,e,t){let i=new Mn,n=new se,s=new se,a=new lt,o=new uo({depthPacking:Md}),c=new po,l={},h=t.maxTextureSize,u={[Rr]:$t,[$t]:Rr,[At]:At},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ct;f.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let v=this.type;function _(w,I){let D=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ui(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(I,null,D,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(I,null,D,p,g,null)}function x(w,I,D,P){let k=null,H=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)k=H;else if(k=D.isPointLight===!0?c:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=k.uuid,V=I.uuid,z=l[F];z===void 0&&(z={},l[F]=z);let X=z[V];X===void 0&&(X=k.clone(),z[V]=X,I.addEventListener("dispose",T)),k=X}return k.visible=I.visible,k.wireframe=I.wireframe,k.side=P===Fi?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],k.alphaMap=I.alphaMap,k.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,k.map=I.map,k.clipShadows=I.clipShadows,k.clippingPlanes=I.clippingPlanes,k.clipIntersection=I.clipIntersection,k.displacementMap=I.displacementMap,k.displacementScale=I.displacementScale,k.displacementBias=I.displacementBias,k.wireframeLinewidth=I.wireframeLinewidth,k.linewidth=I.linewidth,D.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(r.properties.get(k).light=D),k}function y(w,I,D,P,k){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Fi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let F=e.update(w),V=w.material;if(Array.isArray(V)){let z=F.groups;for(let X=0,Y=z.length;X<Y;X++){let ne=z[X],$=V[ne.materialIndex];if($&&$.visible){let fe=x(w,$,P,k);w.onBeforeShadow(r,w,I,D,F,fe,ne),r.renderBufferDirect(D,null,F,fe,w,ne),w.onAfterShadow(r,w,I,D,F,fe,ne)}}}else if(V.visible){let z=x(w,V,P,k);w.onBeforeShadow(r,w,I,D,F,z,null),r.renderBufferDirect(D,null,F,z,w,null),w.onAfterShadow(r,w,I,D,F,z,null)}}let H=w.children;for(let F=0,V=H.length;F<V;F++)y(H[F],I,D,P,k)}function T(w){w.target.removeEventListener("dispose",T);for(let I in l){let D=l[I],P=w.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}this.render=function(w,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let P=r.getRenderTarget(),k=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),F=r.state;F.setBlending(wn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=v!==Fi&&this.type===Fi,z=v===Fi&&this.type!==Fi;for(let X=0,Y=w.length;X<Y;X++){let ne=w[X],$=ne.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;n.copy($.mapSize);let fe=$.getFrameExtents();if(n.multiply(fe),s.copy($.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/fe.x),n.x=s.x*fe.x,$.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/fe.y),n.y=s.y*fe.y,$.mapSize.y=s.y)),$.map===null||V===!0||z===!0){let ve=this.type!==Fi?{minFilter:Li,magFilter:Li}:{};$.map!==null&&$.map.dispose(),$.map=new Ui(n.x,n.y,ve),$.map.texture.name=ne.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let xe=$.getViewportCount();for(let ve=0;ve<xe;ve++){let we=$.getViewport(ve);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),F.viewport(a),$.updateMatrices(ne,ve),i=$.getFrustum(),y(I,D,$.camera,ne,this.type)}$.isPointLightShadow!==!0&&this.type===Fi&&_($,D),$.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(P,k,H)}}var eg={[wo]:Eo,[Ao]:Po,[Co]:Io,[Bs]:Ro,[Eo]:wo,[Po]:Ao,[Io]:Co,[Ro]:Bs};function tg(r,e){let t=new function(){let M=!1,A=new lt,U=null,R=new lt(0,0,0,0);return{setMask:function(q){U===q||M||(r.colorMask(q,q,q,q),U=q)},setLocked:function(q){M=q},setClear:function(q,B,G,ee,he){he===!0&&(q*=ee,B*=ee,G*=ee),A.set(q,B,G,ee),R.equals(A)===!1&&(r.clearColor(q,B,G,ee),R.copy(A))},reset:function(){M=!1,U=null,R.set(-1,0,0,0)}}},i=new function(){let M=!1,A=!1,U=null,R=null,q=null;return{setReversed:function(B){if(A!==B){let G=e.get("EXT_clip_control");B?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),A=B;let ee=q;q=null,this.setClear(ee)}},getReversed:function(){return A},setTest:function(B){B?oe(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(B){U===B||M||(r.depthMask(B),U=B)},setFunc:function(B){if(A&&(B=eg[B]),R!==B){switch(B){case wo:r.depthFunc(r.NEVER);break;case Eo:r.depthFunc(r.ALWAYS);break;case Ao:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Ro:r.depthFunc(r.GEQUAL);break;case Po:r.depthFunc(r.GREATER);break;case Io:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}R=B}},setLocked:function(B){M=B},setClear:function(B){q!==B&&(A&&(B=1-B),r.clearDepth(B),q=B)},reset:function(){M=!1,U=null,R=null,q=null,A=!1}}},n=new function(){let M=!1,A=null,U=null,R=null,q=null,B=null,G=null,ee=null,he=null;return{setTest:function(te){M||(te?oe(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(te){A===te||M||(r.stencilMask(te),A=te)},setFunc:function(te,me,ye){U===te&&R===me&&q===ye||(r.stencilFunc(te,me,ye),U=te,R=me,q=ye)},setOp:function(te,me,ye){B===te&&G===me&&ee===ye||(r.stencilOp(te,me,ye),B=te,G=me,ee=ye)},setLocked:function(te){M=te},setClear:function(te){he!==te&&(r.clearStencil(te),he=te)},reset:function(){M=!1,A=null,U=null,R=null,q=null,B=null,G=null,ee=null,he=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Oe(0,0,0),T=0,w=!1,I=null,D=null,P=null,k=null,H=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=z>=2);let Y=null,ne={},$=r.getParameter(r.SCISSOR_BOX),fe=r.getParameter(r.VIEWPORT),xe=new lt().fromArray($),ve=new lt().fromArray(fe);function we(M,A,U,R){let q=new Uint8Array(4),B=r.createTexture();r.bindTexture(M,B),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let G=0;G<U;G++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(A,0,r.RGBA,1,1,R,0,r.RGBA,r.UNSIGNED_BYTE,q):r.texImage2D(A+G,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,q);return B}let re={};function oe(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ae(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}re[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(r.DEPTH_TEST),i.setFunc(Bs),S(!1),O(vc),oe(r.CULL_FACE),b(wn);let Se={[Pr]:r.FUNC_ADD,[Hu]:r.FUNC_SUBTRACT,[Vu]:r.FUNC_REVERSE_SUBTRACT};Se[Wu]=r.MIN,Se[Xu]=r.MAX;let Le={[ju]:r.ZERO,[qu]:r.ONE,[Yu]:r.SRC_COLOR,[Ju]:r.SRC_ALPHA,[id]:r.SRC_ALPHA_SATURATE,[ed]:r.DST_COLOR,[$u]:r.DST_ALPHA,[Zu]:r.ONE_MINUS_SRC_COLOR,[Ku]:r.ONE_MINUS_SRC_ALPHA,[td]:r.ONE_MINUS_DST_COLOR,[Qu]:r.ONE_MINUS_DST_ALPHA,[nd]:r.CONSTANT_COLOR,[rd]:r.ONE_MINUS_CONSTANT_COLOR,[sd]:r.CONSTANT_ALPHA,[ad]:r.ONE_MINUS_CONSTANT_ALPHA};function b(M,A,U,R,q,B,G,ee,he,te){if(M!==wn){if(d===!1&&(oe(r.BLEND),d=!0),M===Gu)q=q||A,B=B||U,G=G||R,A===f&&q===v||(r.blendEquationSeparate(Se[A],Se[q]),f=A,v=q),U===g&&R===m&&B===_&&G===x||(r.blendFuncSeparate(Le[U],Le[R],Le[B],Le[G]),g=U,m=R,_=B,x=G),ee.equals(y)!==!1&&he===T||(r.blendColor(ee.r,ee.g,ee.b,he),y.copy(ee),T=he),p=M,w=!1;else if(M!==p||te!==w){if(f===Pr&&v===Pr||(r.blendEquation(r.FUNC_ADD),f=Pr,v=Pr),te)switch(M){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xc:r.blendFunc(r.ONE,r.ONE);break;case yc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,_=null,x=null,y.set(0,0,0),T=0,p=M,w=te}}else d===!0&&(ae(r.BLEND),d=!1)}function S(M){I!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),I=M)}function O(M){M!==zu?(oe(r.CULL_FACE),M!==D&&(M===vc?r.cullFace(r.BACK):M===ku?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),D=M}function L(M,A,U){M?(oe(r.POLYGON_OFFSET_FILL),k===A&&H===U||(r.polygonOffset(A,U),k=A,H=U)):ae(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:ae,bindFramebuffer:function(M,A){return c[M]!==A&&(r.bindFramebuffer(M,A),c[M]=A,M===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=A),M===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(M,A){let U=h,R=!1;if(M){U=l.get(A),U===void 0&&(U=[],l.set(A,U));let q=M.textures;if(U.length!==q.length||U[0]!==r.COLOR_ATTACHMENT0){for(let B=0,G=q.length;B<G;B++)U[B]=r.COLOR_ATTACHMENT0+B;U.length=q.length,R=!0}}else U[0]!==r.BACK&&(U[0]=r.BACK,R=!0);R&&r.drawBuffers(U)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:b,setMaterial:function(M,A){M.side===At?ae(r.CULL_FACE):oe(r.CULL_FACE);let U=M.side===$t;A&&(U=!U),S(U),M.blending===Os&&M.transparent===!1?b(wn):b(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let R=M.stencilWrite;n.setTest(R),R&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),L(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:O,setLineWidth:function(M){M!==P&&(V&&r.lineWidth(M),P=M)},setPolygonOffset:L,setScissorTest:function(M){M?oe(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+F-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,A,U){U===void 0&&(U=Y===null?r.TEXTURE0+F-1:Y);let R=ne[U];R===void 0&&(R={type:void 0,texture:void 0},ne[U]=R),R.type===M&&R.texture===A||(Y!==U&&(r.activeTexture(U),Y=U),r.bindTexture(M,A||re[M]),R.type=M,R.texture=A)},unbindTexture:function(){let M=ne[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,A){let U=a.get(A);U===void 0&&(U=new WeakMap,a.set(A,U));let R=U.get(M);R===void 0&&(R=r.getUniformBlockIndex(A,M.name),U.set(M,R))},uniformBlockBinding:function(M,A){let U=a.get(A).get(M);s.get(A)!==U&&(r.uniformBlockBinding(A,U,M.__bindingPointIndex),s.set(A,U))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){xe.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),xe.copy(M))},viewport:function(M){ve.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),ve.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,ne={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,x=null,y=new Oe(0,0,0),T=0,w=!1,I=null,D=null,P=null,k=null,H=null,xe.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function ig(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(b){}function f(b,S){return p?new OffscreenCanvas(b,S):us("canvas")}function g(b,S,O){let L=1,M=Le(b);if((M.width>O||M.height>O)&&(L=O/Math.max(M.width,M.height)),L<1){if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let A=Math.floor(L*M.width),U=Math.floor(L*M.height);u===void 0&&(u=f(A,U));let R=S?f(A,U):u;return R.width=A,R.height=U,R.getContext("2d").drawImage(b,0,0,A,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+A+"x"+U+")."),R}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),b}return b}function m(b){return b.generateMipmaps}function v(b){r.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(b,S,O,L,M=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let A=S;if(S===r.RED&&(O===r.FLOAT&&(A=r.R32F),O===r.HALF_FLOAT&&(A=r.R16F),O===r.UNSIGNED_BYTE&&(A=r.R8)),S===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.R8UI),O===r.UNSIGNED_SHORT&&(A=r.R16UI),O===r.UNSIGNED_INT&&(A=r.R32UI),O===r.BYTE&&(A=r.R8I),O===r.SHORT&&(A=r.R16I),O===r.INT&&(A=r.R32I)),S===r.RG&&(O===r.FLOAT&&(A=r.RG32F),O===r.HALF_FLOAT&&(A=r.RG16F),O===r.UNSIGNED_BYTE&&(A=r.RG8)),S===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RG8UI),O===r.UNSIGNED_SHORT&&(A=r.RG16UI),O===r.UNSIGNED_INT&&(A=r.RG32UI),O===r.BYTE&&(A=r.RG8I),O===r.SHORT&&(A=r.RG16I),O===r.INT&&(A=r.RG32I)),S===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RGB8UI),O===r.UNSIGNED_SHORT&&(A=r.RGB16UI),O===r.UNSIGNED_INT&&(A=r.RGB32UI),O===r.BYTE&&(A=r.RGB8I),O===r.SHORT&&(A=r.RGB16I),O===r.INT&&(A=r.RGB32I)),S===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(A=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(A=r.RGBA16UI),O===r.UNSIGNED_INT&&(A=r.RGBA32UI),O===r.BYTE&&(A=r.RGBA8I),O===r.SHORT&&(A=r.RGBA16I),O===r.INT&&(A=r.RGBA32I)),S===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(A=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(A=r.R11F_G11F_B10F)),S===r.RGBA){let U=M?cs:Ke.getTransfer(L);O===r.FLOAT&&(A=r.RGBA32F),O===r.HALF_FLOAT&&(A=r.RGBA16F),O===r.UNSIGNED_BYTE&&(A=U===it?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(A=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(A=r.RGB5_A1)}return A!==r.R16F&&A!==r.R32F&&A!==r.RG16F&&A!==r.RG32F&&A!==r.RGBA16F&&A!==r.RGBA32F||e.get("EXT_color_buffer_float"),A}function y(b,S){let O;return b?S===null||S===Xn||S===Ur?O=r.DEPTH24_STENCIL8:S===bi?O=r.DEPTH32F_STENCIL8:S===Lr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===Ur?O=r.DEPTH_COMPONENT24:S===bi?O=r.DEPTH_COMPONENT32F:S===Lr&&(O=r.DEPTH_COMPONENT16),O}function T(b,S){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Li&&b.minFilter!==Di?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function w(b){let S=b.target;S.removeEventListener("dispose",w),(function(O){let L=i.get(O);if(L.__webglInit===void 0)return;let M=O.source,A=d.get(M);if(A){let U=A[L.__cacheKey];U.usedTimes--,U.usedTimes===0&&D(O),Object.keys(A).length===0&&d.delete(M)}i.remove(O)})(S),S.isVideoTexture&&h.delete(S)}function I(b){let S=b.target;S.removeEventListener("dispose",I),(function(O){let L=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(L.__webglFramebuffer[A]))for(let U=0;U<L.__webglFramebuffer[A].length;U++)r.deleteFramebuffer(L.__webglFramebuffer[A][U]);else r.deleteFramebuffer(L.__webglFramebuffer[A]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[A])}else{if(Array.isArray(L.__webglFramebuffer))for(let A=0;A<L.__webglFramebuffer.length;A++)r.deleteFramebuffer(L.__webglFramebuffer[A]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let A=0;A<L.__webglColorRenderbuffer.length;A++)L.__webglColorRenderbuffer[A]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[A]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let M=O.textures;for(let A=0,U=M.length;A<U;A++){let R=i.get(M[A]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(M[A])}i.remove(O)})(S)}function D(b){let S=i.get(b);r.deleteTexture(S.__webglTexture);let O=b.source;delete d.get(O)[S.__cacheKey],a.memory.textures--}let P=0;function k(b,S){let O=i.get(b);if(b.isVideoTexture&&(function(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let L=b.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void ne(O,b,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+S)}let H={[_r]:r.REPEAT,[xr]:r.CLAMP_TO_EDGE,[yr]:r.MIRRORED_REPEAT},F={[Li]:r.NEAREST,[vd]:r.NEAREST_MIPMAP_NEAREST,[ks]:r.NEAREST_MIPMAP_LINEAR,[Di]:r.LINEAR,[Uo]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},V={[Td]:r.NEVER,[Pd]:r.ALWAYS,[wd]:r.LESS,[nh]:r.LEQUAL,[Ed]:r.EQUAL,[Rd]:r.GEQUAL,[Ad]:r.GREATER,[Cd]:r.NOTEQUAL};function z(b,S){if(S.type!==bi||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Di&&S.magFilter!==Uo&&S.magFilter!==ks&&S.magFilter!==Wn&&S.minFilter!==Di&&S.minFilter!==Uo&&S.minFilter!==ks&&S.minFilter!==Wn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,H[S.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,H[S.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,H[S.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,F[S.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,F[S.minFilter]),S.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,V[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Li||S.minFilter!==ks&&S.minFilter!==Wn||S.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function X(b,S){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",w));let L=S.source,M=d.get(L);M===void 0&&(M={},d.set(L,M));let A=(function(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()})(S);if(A!==b.__cacheKey){M[A]===void 0&&(M[A]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),M[A].usedTimes++;let U=M[b.__cacheKey];U!==void 0&&(M[b.__cacheKey].usedTimes--,U.usedTimes===0&&D(S)),b.__cacheKey=A,b.__webglTexture=M[A].texture}return O}function Y(b,S,O){return Math.floor(Math.floor(b/O)/S)}function ne(b,S,O){let L=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=r.TEXTURE_3D);let M=X(b,S),A=S.source;t.bindTexture(L,b.__webglTexture,r.TEXTURE0+O);let U=i.get(A);if(A.version!==U.__version||M===!0){t.activeTexture(r.TEXTURE0+O);let R=Ke.getPrimaries(Ke.workingColorSpace),q=S.colorSpace===jn?null:Ke.getPrimaries(S.colorSpace),B=S.colorSpace===jn||R===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let G=g(S.image,!1,n.maxTextureSize);G=Se(S,G);let ee=s.convert(S.format,S.colorSpace),he=s.convert(S.type),te,me=x(S.internalFormat,ee,he,S.colorSpace,S.isVideoTexture);z(L,S);let ye=S.mipmaps,Ee=S.isVideoTexture!==!0,qe=U.__version===void 0||M===!0,Qe=A.dataReady,et=T(S,G);if(S.isDepthTexture)me=y(S.format===Hs,S.type),qe&&(Ee?t.texStorage2D(r.TEXTURE_2D,1,me,G.width,G.height):t.texImage2D(r.TEXTURE_2D,0,me,G.width,G.height,0,ee,he,null));else if(S.isDataTexture)if(ye.length>0){Ee&&qe&&t.texStorage2D(r.TEXTURE_2D,et,me,ye[0].width,ye[0].height);for(let ue=0,Ce=ye.length;ue<Ce;ue++)te=ye[ue],Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,te.width,te.height,ee,he,te.data):t.texImage2D(r.TEXTURE_2D,ue,me,te.width,te.height,0,ee,he,te.data);S.generateMipmaps=!1}else Ee?(qe&&t.texStorage2D(r.TEXTURE_2D,et,me,G.width,G.height),Qe&&(function(ue,Ce,je,Rt){let _e=ue.updateRanges;if(_e.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,je,Rt,Ce.data);else{_e.sort((N,St)=>N.start-St.start);let tt=0;for(let N=1;N<_e.length;N++){let St=_e[tt],Pt=_e[N],dt=St.start+St.count,Cn=Y(Pt.start,Ce.width,4),Rn=Y(St.start,Ce.width,4);Pt.start<=dt+1&&Cn===Rn&&Y(Pt.start+Pt.count-1,Ce.width,4)===Cn?St.count=Math.max(St.count,Pt.start+Pt.count-St.start):(++tt,_e[tt]=Pt)}_e.length=tt+1;let Ye=r.getParameter(r.UNPACK_ROW_LENGTH),di=r.getParameter(r.UNPACK_SKIP_PIXELS),Hi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ce.width);for(let N=0,St=_e.length;N<St;N++){let Pt=_e[N],dt=Math.floor(Pt.start/4),Cn=Math.ceil(Pt.count/4),Rn=dt%Ce.width,Zr=Math.floor(dt/Ce.width),sa=Cn;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Rn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Zr),t.texSubImage2D(r.TEXTURE_2D,0,Rn,Zr,sa,1,je,Rt,Ce.data)}ue.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ye),r.pixelStorei(r.UNPACK_SKIP_PIXELS,di),r.pixelStorei(r.UNPACK_SKIP_ROWS,Hi)}})(S,G,ee,he)):t.texImage2D(r.TEXTURE_2D,0,me,G.width,G.height,0,ee,he,G.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,me,ye[0].width,ye[0].height,G.depth);for(let ue=0,Ce=ye.length;ue<Ce;ue++)if(te=ye[ue],S.format!==Si)if(ee!==null)if(Ee){if(Qe)if(S.layerUpdates.size>0){let je=ch(te.width,te.height,S.format,S.type);for(let Rt of S.layerUpdates){let _e=te.data.subarray(Rt*je/te.data.BYTES_PER_ELEMENT,(Rt+1)*je/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Rt,te.width,te.height,1,ee,_e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,G.depth,ee,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,me,te.width,te.height,G.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Qe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,G.depth,ee,he,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,me,te.width,te.height,G.depth,0,ee,he,te.data)}else{Ee&&qe&&t.texStorage2D(r.TEXTURE_2D,et,me,ye[0].width,ye[0].height);for(let ue=0,Ce=ye.length;ue<Ce;ue++)te=ye[ue],S.format!==Si?ee!==null?Ee?Qe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,te.width,te.height,ee,te.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,me,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,te.width,te.height,ee,he,te.data):t.texImage2D(r.TEXTURE_2D,ue,me,te.width,te.height,0,ee,he,te.data)}else if(S.isDataArrayTexture)if(Ee){if(qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,me,G.width,G.height,G.depth),Qe)if(S.layerUpdates.size>0){let ue=ch(G.width,G.height,S.format,S.type);for(let Ce of S.layerUpdates){let je=G.data.subarray(Ce*ue/G.data.BYTES_PER_ELEMENT,(Ce+1)*ue/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,G.width,G.height,1,ee,he,je)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,ee,he,G.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,me,G.width,G.height,G.depth,0,ee,he,G.data);else if(S.isData3DTexture)Ee?(qe&&t.texStorage3D(r.TEXTURE_3D,et,me,G.width,G.height,G.depth),Qe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,ee,he,G.data)):t.texImage3D(r.TEXTURE_3D,0,me,G.width,G.height,G.depth,0,ee,he,G.data);else if(S.isFramebufferTexture){if(qe)if(Ee)t.texStorage2D(r.TEXTURE_2D,et,me,G.width,G.height);else{let ue=G.width,Ce=G.height;for(let je=0;je<et;je++)t.texImage2D(r.TEXTURE_2D,je,me,ue,Ce,0,ee,he,null),ue>>=1,Ce>>=1}}else if(ye.length>0){if(Ee&&qe){let ue=Le(ye[0]);t.texStorage2D(r.TEXTURE_2D,et,me,ue.width,ue.height)}for(let ue=0,Ce=ye.length;ue<Ce;ue++)te=ye[ue],Ee?Qe&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ee,he,te):t.texImage2D(r.TEXTURE_2D,ue,me,ee,he,te);S.generateMipmaps=!1}else if(Ee){if(qe){let ue=Le(G);t.texStorage2D(r.TEXTURE_2D,et,me,ue.width,ue.height)}Qe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,he,G)}else t.texImage2D(r.TEXTURE_2D,0,me,ee,he,G);m(S)&&v(L),U.__version=A.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function $(b,S,O,L,M,A){let U=s.convert(O.format,O.colorSpace),R=s.convert(O.type),q=x(O.internalFormat,U,R,O.colorSpace),B=i.get(S),G=i.get(O);if(G.__renderTarget=S,!B.__hasExternalTextures){let ee=Math.max(1,S.width>>A),he=Math.max(1,S.height>>A);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?t.texImage3D(M,A,q,ee,he,S.depth,0,U,R,null):t.texImage2D(M,A,q,ee,he,0,U,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,M,G.__webglTexture,0,oe(S)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,M,G.__webglTexture,A),t.bindFramebuffer(r.FRAMEBUFFER,null)}function fe(b,S,O){if(r.bindRenderbuffer(r.RENDERBUFFER,b),S.depthBuffer){let L=S.depthTexture,M=L&&L.isDepthTexture?L.type:null,A=y(S.stencilBuffer,M),U=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=oe(S);ae(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,A,S.width,S.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,A,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,A,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,b)}else{let L=S.textures;for(let M=0;M<L.length;M++){let A=L[M],U=s.convert(A.format,A.colorSpace),R=s.convert(A.type),q=x(A.internalFormat,U,R,A.colorSpace),B=oe(S);O&&ae(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,B,q,S.width,S.height):ae(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,B,q,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,q,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xe(b,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(S.depthTexture);O.__renderTarget=S,O.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let L=O.__webglTexture,M=oe(S);if(S.depthTexture.format===Gs)ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0);else{if(S.depthTexture.format!==Hs)throw new Error("Unknown depthTexture format");ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0)}}function ve(b){let S=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let L=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",M)};L.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=L}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let L=b.texture.mipmaps;L&&L.length>0?xe(S.__webglFramebuffer[0],b):xe(S.__webglFramebuffer,b)}else if(O){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=r.createRenderbuffer(),fe(S.__webglDepthbuffer[L],b,!1);else{let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}else{let L=b.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),fe(S.__webglDepthbuffer,b,!1);else{let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let we=[],re=[];function oe(b){return Math.min(n.maxSamples,b.samples)}function ae(b){let S=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Se(b,S){let O=b.colorSpace,L=b.format,M=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==On&&O!==jn&&(Ke.getTransfer(O)===it?L===Si&&M===Oi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Le(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=function(){let b=P;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),P+=1,b},this.resetTextureUnits=function(){P=0},this.setTexture2D=k,this.setTexture2DArray=function(b,S){let O=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version?ne(O,b,S):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(b,S){let O=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version?ne(O,b,S):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(b,S){let O=i.get(b);b.version>0&&O.__version!==b.version?(function(L,M,A){if(M.image.length!==6)return;let U=X(L,M),R=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+A);let q=i.get(R);if(R.version!==q.__version||U===!0){t.activeTexture(r.TEXTURE0+A);let B=Ke.getPrimaries(Ke.workingColorSpace),G=M.colorSpace===jn?null:Ke.getPrimaries(M.colorSpace),ee=M.colorSpace===jn||B===G?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,me=[];for(let _e=0;_e<6;_e++)me[_e]=he||te?te?M.image[_e].image:M.image[_e]:g(M.image[_e],!0,n.maxCubemapSize),me[_e]=Se(M,me[_e]);let ye=me[0],Ee=s.convert(M.format,M.colorSpace),qe=s.convert(M.type),Qe=x(M.internalFormat,Ee,qe,M.colorSpace),et=M.isVideoTexture!==!0,ue=q.__version===void 0||U===!0,Ce=R.dataReady,je,Rt=T(M,ye);if(z(r.TEXTURE_CUBE_MAP,M),he){et&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Qe,ye.width,ye.height);for(let _e=0;_e<6;_e++){je=me[_e].mipmaps;for(let tt=0;tt<je.length;tt++){let Ye=je[tt];M.format!==Si?Ee!==null?et?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,0,0,Ye.width,Ye.height,Ee,Ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,Qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}}else{if(je=M.mipmaps,et&&ue){je.length>0&&Rt++;let _e=Le(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Qe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(te){et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me[_e].width,me[_e].height,Ee,qe,me[_e].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Qe,me[_e].width,me[_e].height,0,Ee,qe,me[_e].data);for(let tt=0;tt<je.length;tt++){let Ye=je[tt].image[_e].image;et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}else{et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ee,qe,me[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Qe,Ee,qe,me[_e]);for(let tt=0;tt<je.length;tt++){let Ye=je[tt];et?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,0,0,Ee,qe,Ye.image[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,tt+1,Qe,Ee,qe,Ye.image[_e])}}}m(M)&&v(r.TEXTURE_CUBE_MAP),q.__version=R.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version})(O,b,S):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(b,S,O){let L=i.get(b);S!==void 0&&$(L.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ve(b)},this.setupRenderTarget=function(b){let S=b.texture,O=i.get(b),L=i.get(S);b.addEventListener("dispose",I);let M=b.textures,A=b.isWebGLCubeRenderTarget===!0,U=M.length>1;if(U||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=S.version,a.memory.textures++),A){O.__webglFramebuffer=[];for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[R]=[];for(let q=0;q<S.mipmaps.length;q++)O.__webglFramebuffer[R][q]=r.createFramebuffer()}else O.__webglFramebuffer[R]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let R=0;R<S.mipmaps.length;R++)O.__webglFramebuffer[R]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(U)for(let R=0,q=M.length;R<q;R++){let B=i.get(M[R]);B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&ae(b)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let R=0;R<M.length;R++){let q=M[R];O.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[R]);let B=s.convert(q.format,q.colorSpace),G=s.convert(q.type),ee=x(q.internalFormat,B,G,q.colorSpace,b.isXRRenderTarget===!0),he=oe(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,he,ee,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,O.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),fe(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(A){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),z(r.TEXTURE_CUBE_MAP,S);for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)$(O.__webglFramebuffer[R][q],b,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,q);else $(O.__webglFramebuffer[R],b,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(S)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let R=0,q=M.length;R<q;R++){let B=M[R],G=i.get(B),ee=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,G.__webglTexture),z(ee,B),$(O.__webglFramebuffer,b,B,r.COLOR_ATTACHMENT0+R,ee,0),m(B)&&v(ee)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(R=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,L.__webglTexture),z(R,S),S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)$(O.__webglFramebuffer[q],b,S,r.COLOR_ATTACHMENT0,R,q);else $(O.__webglFramebuffer,b,S,r.COLOR_ATTACHMENT0,R,0);m(S)&&v(R),t.unbindTexture()}b.depthBuffer&&ve(b)},this.updateRenderTargetMipmap=function(b){let S=b.textures;for(let O=0,L=S.length;O<L;O++){let M=S[O];if(m(M)){let A=_(b),U=i.get(M).__webglTexture;t.bindTexture(A,U),v(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(ae(b)===!1){let S=b.textures,O=b.width,L=b.height,M=r.COLOR_BUFFER_BIT,A=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=i.get(b),R=S.length>1;if(R)for(let B=0;B<S.length;B++)t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let q=b.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let B=0;B<S.length;B++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,U.__webglColorRenderbuffer[B]);let G=i.get(S[B]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,G,0)}r.blitFramebuffer(0,0,O,L,0,0,O,L,M,r.NEAREST),c===!0&&(we.length=0,re.length=0,we.push(r.COLOR_ATTACHMENT0+B),b.depthBuffer&&b.resolveDepthBuffer===!1&&(we.push(A),re.push(A),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let B=0;B<S.length;B++){t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,U.__webglColorRenderbuffer[B]);let G=i.get(S[B]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,G,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let S=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ae}function ng(r,e){return{convert:function(t,i=jn){let n,s=Ke.getTransfer(i);if(t===Oi)return r.UNSIGNED_BYTE;if(t===Fo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Oo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===wc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Ec)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Sc)return r.BYTE;if(t===Tc)return r.SHORT;if(t===Lr)return r.UNSIGNED_SHORT;if(t===No)return r.INT;if(t===Xn)return r.UNSIGNED_INT;if(t===bi)return r.FLOAT;if(t===Dr)return r.HALF_FLOAT;if(t===_d)return r.ALPHA;if(t===xd)return r.RGB;if(t===Si)return r.RGBA;if(t===Gs)return r.DEPTH_COMPONENT;if(t===Hs)return r.DEPTH_STENCIL;if(t===Bo)return r.RED;if(t===zo)return r.RED_INTEGER;if(t===yd)return r.RG;if(t===Ac)return r.RG_INTEGER;if(t===Cc)return r.RGBA_INTEGER;if(t===ko||t===Go||t===Ho||t===Vo)if(s===it){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===ko)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Go)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ho)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Vo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===ko)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Go)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ho)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Vo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Rc||t===Pc||t===Ic||t===Lc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Rc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Pc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ic)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Lc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Dc||t===Uc||t===Nc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Dc||t===Uc)return s===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Nc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Fc||t===Oc||t===Bc||t===zc||t===kc||t===Gc||t===Hc||t===Vc||t===Wc||t===Xc||t===jc||t===qc||t===Yc||t===Zc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Fc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Oc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Bc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===zc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===kc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Gc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Hc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Vc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Wc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Xc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===jc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===qc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Yc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Zc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Jc||t===Kc||t===$c){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Jc)return s===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Kc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$c)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Qc||t===eh||t===th||t===ih){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Qc)return n.COMPRESSED_RED_RGTC1_EXT;if(t===eh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===th)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ih)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ur?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new bs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mi({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends en{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding!="undefined",m=new bh,v={},_=t.getContextAttributes(),x=null,y=null,T=[],w=[],I=new se,D=null,P=new Dt;P.viewport=new lt;let k=new Dt;k.viewport=new lt;let H=[P,k],F=new So,V=null,z=null;function X(re){let oe=w.indexOf(re.inputSource);if(oe===-1)return;let ae=T[oe];ae!==void 0&&(ae.update(re.inputSource,re.frame,l||a),ae.dispatchEvent({type:re.type,data:re.inputSource}))}function Y(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",ne);for(let re=0;re<T.length;re++){let oe=w[re];oe!==null&&(w[re]=null,T[re].disconnect(oe))}V=null,z=null,m.reset();for(let re in v)delete v[re];e.setRenderTarget(x),p=null,d=null,u=null,n=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function ne(re){for(let oe=0;oe<re.removed.length;oe++){let ae=re.removed[oe],Se=w.indexOf(ae);Se>=0&&(w[Se]=null,T[Se].disconnect(ae))}for(let oe=0;oe<re.added.length;oe++){let ae=re.added[oe],Se=w.indexOf(ae);if(Se===-1){for(let b=0;b<T.length;b++){if(b>=w.length){w.push(ae),Se=b;break}if(w[b]===null){w[b]=ae,Se=b;break}}if(Se===-1)break}let Le=T[Se];Le&&Le.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let oe=T[re];return oe===void 0&&(oe=new Tr,T[re]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(re){let oe=T[re];return oe===void 0&&(oe=new Tr,T[re]=oe),oe.getGripSpace()},this.getHand=function(re){let oe=T[re];return oe===void 0&&(oe=new Tr,T[re]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(re){if(n=re,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ae=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Hs:Gs,ae=_.stencil?Ur:Xn);let Le={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Le),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ui(d.textureWidth,d.textureHeight,{format:Si,type:Oi,depthTexture:new Ms(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ui(p.framebufferWidth,p.framebufferHeight,{format:Si,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),we.setContext(n),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let $=new C,fe=new C;function xe(re,oe){oe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(oe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(n===null)return;let oe=re.near,ae=re.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),F.near=k.near=P.near=oe,F.far=k.far=P.far=ae,V===F.near&&z===F.far||(n.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,z=F.far),F.layers.mask=6|re.layers.mask,P.layers.mask=3&F.layers.mask,k.layers.mask=5&F.layers.mask;let Se=re.parent,Le=F.cameras;xe(F,Se);for(let b=0;b<Le.length;b++)xe(Le[b],Se);Le.length===2?(function(b,S,O){$.setFromMatrixPosition(S.matrixWorld),fe.setFromMatrixPosition(O.matrixWorld);let L=$.distanceTo(fe),M=S.projectionMatrix.elements,A=O.projectionMatrix.elements,U=M[14]/(M[10]-1),R=M[14]/(M[10]+1),q=(M[9]+1)/M[5],B=(M[9]-1)/M[5],G=(M[8]-1)/M[0],ee=(A[8]+1)/A[0],he=U*G,te=U*ee,me=L/(-G+ee),ye=me*-G;if(S.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(ye),b.translateZ(me),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),M[10]===-1)b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let Ee=U+me,qe=R+me,Qe=he-ye,et=te+(L-ye),ue=q*R/qe*Ee,Ce=B*R/qe*Ee;b.projectionMatrix.makePerspective(Qe,et,ue,Ce,Ee,qe),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(F,P,k):F.projectionMatrix.copy(P.projectionMatrix),(function(b,S,O){O===null?b.matrix.copy(S.matrixWorld):(b.matrix.copy(O.matrixWorld),b.matrix.invert(),b.matrix.multiply(S.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*Ba*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(re,F,Se)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(re){c=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(re){return v[re]};let ve=null,we=new lp;we.setAnimationLoop(function(re,oe){if(h=oe.getViewerPose(l||a),f=oe,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Se=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,Se=!0);for(let b=0;b<ae.length;b++){let S=ae[b],O=null;if(p!==null)O=p.getViewport(S);else{let M=u.getViewSubImage(d,S);O=M.viewport,b===0&&(e.setRenderTargetTextures(y,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(y))}let L=H[b];L===void 0&&(L=new Dt,L.layers.enable(b),L.viewport=new lt,H[b]=L),L.matrix.fromArray(S.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(S.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(O.x,O.y,O.width,O.height),b===0&&(F.matrix.copy(L.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Se===!0&&F.cameras.push(L)}let Le=n.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let b=u.getDepthInformation(ae[0]);b&&b.isValid&&b.texture&&m.init(b,n.renderState)}if(Le&&Le.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let b=0;b<ae.length;b++){let S=ae[b].camera;if(S){let O=v[S];O||(O=new bs,v[S]=O);let L=u.getCameraImage(S);O.sourceTexture=L}}}}for(let ae=0;ae<T.length;ae++){let Se=w[ae],Le=T[ae];Se!==null&&Le!==void 0&&Le.update(Se,oe,l||a)}ve&&ve(re,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null}),this.setAnimationLoop=function(re){ve=re},this.dispose=function(){}}},Zn=new Jt,rg=new Fe;function sg(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===$t&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===$t&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(n.envMap.value=o,Zn.copy(c),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),n.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(Zn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,ah(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ag(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,x=16;for(let T=0,w=v.length;T<w;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let D=0,P=I.length;D<P;D++){let k=I[D],H=Array.isArray(k.value)?k.value:[k.value];for(let F=0,V=H.length;F<V;F++){let z=l(H[F]),X=_%x,Y=X%z.boundary,ne=X+Y;_+=Y,ne!==0&&x-ne<z.storage&&(_+=x-ne),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=z.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let v=n[m.id],_=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,T=_.length;y<T;y++){let w=Array.isArray(_[y])?_[y]:[_[y]];for(let I=0,D=w.length;I<D;I++){let P=w[I];if(c(P,y,I,x)===!0){let k=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],F=0;for(let V=0;V<H.length;V++){let z=H[V],X=l(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,k+F,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var Yo=class{constructor(e={}){let{canvas:t=Id(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ot;let w=0,I=0,D=null,P=-1,k=null,H=new lt,F=new lt,V=null,z=new Oe(0),X=0,Y=t.width,ne=t.height,$=1,fe=null,xe=null,ve=new lt(0,0,Y,ne),we=new lt(0,0,Y,ne),re=!1,oe=new Mn,ae=!1,Se=!1,Le=new Fe,b=new C,S=new lt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function M(){return D===null?$:1}let A,U,R,q,B,G,ee,he,te,me,ye,Ee,qe,Qe,et,ue,Ce,je,Rt,_e,tt,Ye,di,Hi,N=i;function St(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Cn,!1),t.addEventListener("webglcontextrestored",Rn,!1),t.addEventListener("webglcontextcreationerror",Zr,!1),N===null){let W="webgl2";if(N=St(W,E),N===null)throw St(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Pt(){A=new Hf(N),A.init(),Ye=new ng(N,A),U=new Of(N,A,e,Ye),R=new tg(N,A),U.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),q=new Xf(N),B=new Xm,G=new ig(N,A,R,B,U,Ye,q),ee=new zf(y),he=new Gf(y),te=new Lf(N),di=new Nf(N,te),me=new Vf(N,te,q,di),ye=new qf(N,me,te,q),Rt=new jf(N,U,G),ue=new Bf(B),Ee=new Wm(y,ee,he,A,U,di,ue),qe=new sg(y,B),Qe=new qm,et=new $m(A),je=new Uf(y,ee,he,R,ye,p,c),Ce=new Qm(y,ye,U),Hi=new ag(N,q,U,R),_e=new Ff(N,A,q),tt=new Wf(N,A,q),q.programs=Ee.programs,y.capabilities=U,y.extensions=A,y.properties=B,y.renderLists=Qe,y.shadowMap=Ce,y.state=R,y.info=q}Pt();let dt=new Sh(y,N);function Cn(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Rn(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=q.autoReset,W=Ce.enabled,Z=Ce.autoUpdate,Q=Ce.needsUpdate,j=Ce.type;Pt(),q.autoReset=E,Ce.enabled=W,Ce.autoUpdate=Z,Ce.needsUpdate=Q,Ce.type=j}function Zr(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function sa(E){let W=E.target;W.removeEventListener("dispose",sa),(function(Z){(function(Q){let j=B.get(Q).programs;j!==void 0&&(j.forEach(function(ie){Ee.releaseProgram(ie)}),Q.isShaderMaterial&&Ee.releaseShaderCache(Q))})(Z),B.remove(Z)})(W)}function xl(E,W,Z){E.transparent===!0&&E.side===At&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,oa(E,W,Z),E.side=Rr,E.needsUpdate=!0,oa(E,W,Z),E.side=At):oa(E,W,Z)}this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=A.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=A.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(Y,ne,!1))},this.getSize=function(E){return E.set(Y,ne)},this.setSize=function(E,W,Z=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=E,ne=W,t.width=Math.floor(E*$),t.height=Math.floor(W*$),Z===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W))},this.getDrawingBufferSize=function(E){return E.set(Y*$,ne*$).floor()},this.setDrawingBufferSize=function(E,W,Z){Y=E,ne=W,$=Z,t.width=Math.floor(E*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(ve)},this.setViewport=function(E,W,Z,Q){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,W,Z,Q),R.viewport(H.copy(ve).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(we)},this.setScissor=function(E,W,Z,Q){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,W,Z,Q),R.scissor(F.copy(we).multiplyScalar($).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){R.setScissorTest(re=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,Z=!0){let Q=0;if(E){let j=!1;if(D!==null){let ie=D.texture.format;j=ie===Cc||ie===Ac||ie===zo}if(j){let ie=D.texture.type,de=ie===Oi||ie===Xn||ie===Lr||ie===Ur||ie===Fo||ie===Oo,ge=je.getClearColor(),Me=je.getClearAlpha(),Pe=ge.r,De=ge.g,Ie=ge.b;de?(f[0]=Pe,f[1]=De,f[2]=Ie,f[3]=Me,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=Pe,g[1]=De,g[2]=Ie,g[3]=Me,N.clearBufferiv(N.COLOR,0,g))}else Q|=N.COLOR_BUFFER_BIT}W&&(Q|=N.DEPTH_BUFFER_BIT),Z&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Cn,!1),t.removeEventListener("webglcontextrestored",Rn,!1),t.removeEventListener("webglcontextcreationerror",Zr,!1),je.dispose(),Qe.dispose(),et.dispose(),B.dispose(),ee.dispose(),he.dispose(),ye.dispose(),di.dispose(),Hi.dispose(),Ee.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Yh),dt.removeEventListener("sessionend",Zh),Pn.stop()},this.renderBufferDirect=function(E,W,Z,Q,j,ie){W===null&&(W=O);let de=j.isMesh&&j.matrixWorld.determinant()<0,ge=(function(Ze,pt,Et,He,Ne){pt.isScene!==!0&&(pt=O),G.resetTextureUnits();let pi=pt.fog,bl=He.isMeshStandardMaterial?pt.environment:null,la=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:On,cn=(He.isMeshStandardMaterial?he:ee).get(He.envMap||bl),wi=He.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,nr=!!Et.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Vi=!!Et.morphAttributes.position,Sl=!!Et.morphAttributes.normal,rr=!!Et.morphAttributes.color,tu=tn;He.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(tu=y.toneMapping));let iu=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Np=iu!==void 0?iu.length:0,Je=B.get(He),Fp=v.state.lights;if(ae===!0&&(Se===!0||Ze!==k)){let ei=Ze===k&&He.id===P;ue.setState(He,Ze,ei)}let fi=!1;He.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Fp.state.version||Je.outputColorSpace!==la||Ne.isBatchedMesh&&Je.batching===!1?fi=!0:Ne.isBatchedMesh||Je.batching!==!0?Ne.isBatchedMesh&&Je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&Je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&Je.instancing===!1?fi=!0:Ne.isInstancedMesh||Je.instancing!==!0?Ne.isSkinnedMesh&&Je.skinning===!1?fi=!0:Ne.isSkinnedMesh||Je.skinning!==!0?Ne.isInstancedMesh&&Je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&Je.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&Je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&Je.instancingMorph===!1&&Ne.morphTexture!==null||Je.envMap!==cn||He.fog===!0&&Je.fog!==pi?fi=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===ue.numPlanes&&Je.numIntersection===ue.numIntersection?(Je.vertexAlphas!==wi||Je.vertexTangents!==nr||Je.morphTargets!==Vi||Je.morphNormals!==Sl||Je.morphColors!==rr||Je.toneMapping!==tu||Je.morphTargetsCount!==Np)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,Je.__version=He.version);let In=Je.currentProgram;fi===!0&&(In=oa(He,pt,Ne));let nu=!1,Jr=!1,Tl=!1,_t=In.getUniforms(),hn=Je.uniforms;if(R.useProgram(In.program)&&(nu=!0,Jr=!0,Tl=!0),He.id!==P&&(P=He.id,Jr=!0),nu||k!==Ze){R.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",Ze.projectionMatrix),_t.setValue(N,"viewMatrix",Ze.matrixWorldInverse);let ei=_t.map.cameraPosition;ei!==void 0&&ei.setValue(N,b.setFromMatrixPosition(Ze.matrixWorld)),U.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&_t.setValue(N,"isOrthographic",Ze.isOrthographicCamera===!0),k!==Ze&&(k=Ze,Jr=!0,Tl=!0)}if(Ne.isSkinnedMesh){_t.setOptional(N,Ne,"bindMatrix"),_t.setOptional(N,Ne,"bindMatrixInverse");let ei=Ne.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),_t.setValue(N,"boneTexture",ei.boneTexture,G))}Ne.isBatchedMesh&&(_t.setOptional(N,Ne,"batchingTexture"),_t.setValue(N,"batchingTexture",Ne._matricesTexture,G),_t.setOptional(N,Ne,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",Ne._indirectTexture,G),_t.setOptional(N,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",Ne._colorsTexture,G));let wl=Et.morphAttributes;wl.position===void 0&&wl.normal===void 0&&wl.color===void 0||Rt.update(Ne,Et,In),(Jr||Je.receiveShadow!==Ne.receiveShadow)&&(Je.receiveShadow=Ne.receiveShadow,_t.setValue(N,"receiveShadow",Ne.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(hn.envMap.value=cn,hn.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&pt.environment!==null&&(hn.envMapIntensity.value=pt.environmentIntensity),Jr&&(_t.setValue(N,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&(mi=Tl,(Ei=hn).ambientLightColor.needsUpdate=mi,Ei.lightProbe.needsUpdate=mi,Ei.directionalLights.needsUpdate=mi,Ei.directionalLightShadows.needsUpdate=mi,Ei.pointLights.needsUpdate=mi,Ei.pointLightShadows.needsUpdate=mi,Ei.spotLights.needsUpdate=mi,Ei.spotLightShadows.needsUpdate=mi,Ei.rectAreaLights.needsUpdate=mi,Ei.hemisphereLights.needsUpdate=mi),pi&&He.fog===!0&&qe.refreshFogUniforms(hn,pi),qe.refreshMaterialUniforms(hn,He,$,ne,v.state.transmissionRenderTarget[Ze.id]),Or.upload(N,Qh(Je),hn,G));var Ei,mi;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(Or.upload(N,Qh(Je),hn,G),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&_t.setValue(N,"center",Ne.center),_t.setValue(N,"modelViewMatrix",Ne.modelViewMatrix),_t.setValue(N,"normalMatrix",Ne.normalMatrix),_t.setValue(N,"modelMatrix",Ne.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let ei=He.uniformsGroups;for(let El=0,Op=ei.length;El<Op;El++){let ru=ei[El];Hi.update(ru,In),Hi.bind(ru,In)}}return In})(E,W,Z,Q,j);R.setMaterial(Q,de);let Me=Z.index,Pe=1;if(Q.wireframe===!0){if(Me=me.getWireframeAttribute(Z),Me===void 0)return;Pe=2}let De=Z.drawRange,Ie=Z.attributes.position,Ge=De.start*Pe,ht=(De.start+De.count)*Pe;ie!==null&&(Ge=Math.max(Ge,ie.start*Pe),ht=Math.min(ht,(ie.start+ie.count)*Pe)),Me!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,Me.count)):Ie!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,Ie.count));let mt=ht-Ge;if(mt<0||mt===1/0)return;let vt;di.setup(j,Q,ge,Z,Me);let ut=_e;if(Me!==null&&(vt=te.get(Me),ut=tt,ut.setIndex(vt)),j.isMesh)Q.wireframe===!0?(R.setLineWidth(Q.wireframeLinewidth*M()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(j.isLine){let Ze=Q.linewidth;Ze===void 0&&(Ze=1),R.setLineWidth(Ze*M()),j.isLineSegments?ut.setMode(N.LINES):j.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else j.isPoints?ut.setMode(N.POINTS):j.isSprite&&ut.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ze=j._multiDrawStarts,pt=j._multiDrawCounts,Et=j._multiDrawCount,He=Me?te.get(Me).bytesPerElement:1,Ne=B.get(Q).currentProgram.getUniforms();for(let pi=0;pi<Et;pi++)Ne.setValue(N,"_gl_DrawID",pi),ut.render(Ze[pi]/He,pt[pi])}else if(j.isInstancedMesh)ut.renderInstances(Ge,mt,j.count);else if(Z.isInstancedBufferGeometry){let Ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pt=Math.min(Z.instanceCount,Ze);ut.renderInstances(Ge,mt,pt)}else ut.render(Ge,mt)},this.compile=function(E,W,Z=null){Z===null&&(Z=E),v=et.get(Z),v.init(W),x.push(v),Z.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),E!==Z&&E.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),v.setupLights();let Q=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ie=j.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ge=ie[de];xl(ge,Z,j),Q.add(ge)}else xl(ie,Z,j),Q.add(ie)}),v=x.pop(),Q},this.compileAsync=function(E,W,Z=null){let Q=this.compile(E,W,Z);return new Promise(j=>{function ie(){Q.forEach(function(de){B.get(de).currentProgram.isReady()&&Q.delete(de)}),Q.size!==0?setTimeout(ie,10):j(E)}A.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let yl=null;function Yh(){Pn.stop()}function Zh(){Pn.start()}let Pn=new lp;function Ml(E,W,Z,Q){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||oe.intersectsSprite(E)){Q&&S.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);let ie=ye.update(E),de=E.material;de.visible&&m.push(E,ie,de,Z,S.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||oe.intersectsObject(E))){let ie=ye.update(E),de=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),S.copy(E.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),S.copy(ie.boundingSphere.center)),S.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(de)){let ge=ie.groups;for(let Me=0,Pe=ge.length;Me<Pe;Me++){let De=ge[Me],Ie=de[De.materialIndex];Ie&&Ie.visible&&m.push(E,ie,Ie,Z,S.z,De)}}else de.visible&&m.push(E,ie,de,Z,S.z,null)}}let j=E.children;for(let ie=0,de=j.length;ie<de;ie++)Ml(j[ie],W,Z,Q)}function Jh(E,W,Z,Q){let j=E.opaque,ie=E.transmissive,de=E.transparent;v.setupLightsView(Z),ae===!0&&ue.setGlobalState(y.clippingPlanes,Z),Q&&R.viewport(H.copy(Q)),j.length>0&&aa(j,W,Z),ie.length>0&&aa(ie,W,Z),de.length>0&&aa(de,W,Z),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Kh(E,W,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new Ui(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Dr:Oi,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let j=v.state.transmissionRenderTarget[Q.id],ie=Q.viewport||H;j.setSize(ie.z*y.transmissionResolutionScale,ie.w*y.transmissionResolutionScale);let de=y.getRenderTarget(),ge=y.getActiveCubeFace(),Me=y.getActiveMipmapLevel();y.setRenderTarget(j),y.getClearColor(z),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),L&&je.render(Z);let Pe=y.toneMapping;y.toneMapping=tn;let De=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),ae===!0&&ue.setGlobalState(y.clippingPlanes,Q),aa(E,Z,Q),G.updateMultisampleRenderTarget(j),G.updateRenderTargetMipmap(j),A.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ge=0,ht=W.length;Ge<ht;Ge++){let mt=W[Ge],vt=mt.object,ut=mt.geometry,Ze=mt.material,pt=mt.group;if(Ze.side===At&&vt.layers.test(Q.layers)){let Et=Ze.side;Ze.side=$t,Ze.needsUpdate=!0,$h(vt,Z,Q,ut,Ze,pt),Ze.side=Et,Ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(G.updateMultisampleRenderTarget(j),G.updateRenderTargetMipmap(j))}y.setRenderTarget(de,ge,Me),y.setClearColor(z,X),De!==void 0&&(Q.viewport=De),y.toneMapping=Pe}function aa(E,W,Z){let Q=W.isScene===!0?W.overrideMaterial:null;for(let j=0,ie=E.length;j<ie;j++){let de=E[j],ge=de.object,Me=de.geometry,Pe=de.group,De=de.material;De.allowOverride===!0&&Q!==null&&(De=Q),ge.layers.test(Z.layers)&&$h(ge,W,Z,Me,De,Pe)}}function $h(E,W,Z,Q,j,ie){E.onBeforeRender(y,W,Z,Q,j,ie),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(y,W,Z,Q,E,ie),j.transparent===!0&&j.side===At&&j.forceSinglePass===!1?(j.side=$t,j.needsUpdate=!0,y.renderBufferDirect(Z,W,Q,j,E,ie),j.side=Rr,j.needsUpdate=!0,y.renderBufferDirect(Z,W,Q,j,E,ie),j.side=At):y.renderBufferDirect(Z,W,Q,j,E,ie),E.onAfterRender(y,W,Z,Q,j,ie)}function oa(E,W,Z){W.isScene!==!0&&(W=O);let Q=B.get(E),j=v.state.lights,ie=v.state.shadowsArray,de=j.state.version,ge=Ee.getParameters(E,j.state,ie,W,Z),Me=Ee.getProgramCacheKey(ge),Pe=Q.programs;Q.environment=E.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(E.isMeshStandardMaterial?he:ee).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",sa),Pe=new Map,Q.programs=Pe);let De=Pe.get(Me);if(De!==void 0){if(Q.currentProgram===De&&Q.lightsStateVersion===de)return eu(E,ge),De}else ge.uniforms=Ee.getUniforms(E),E.onBeforeCompile(ge,y),De=Ee.acquireProgram(ge,Me),Pe.set(Me,De),Q.uniforms=ge.uniforms;let Ie=Q.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ie.clippingPlanes=ue.uniform),eu(E,ge),Q.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(E),Q.lightsStateVersion=de,Q.needsLights&&(Ie.ambientLightColor.value=j.state.ambient,Ie.lightProbe.value=j.state.probe,Ie.directionalLights.value=j.state.directional,Ie.directionalLightShadows.value=j.state.directionalShadow,Ie.spotLights.value=j.state.spot,Ie.spotLightShadows.value=j.state.spotShadow,Ie.rectAreaLights.value=j.state.rectArea,Ie.ltc_1.value=j.state.rectAreaLTC1,Ie.ltc_2.value=j.state.rectAreaLTC2,Ie.pointLights.value=j.state.point,Ie.pointLightShadows.value=j.state.pointShadow,Ie.hemisphereLights.value=j.state.hemi,Ie.directionalShadowMap.value=j.state.directionalShadowMap,Ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ie.spotShadowMap.value=j.state.spotShadowMap,Ie.spotLightMatrix.value=j.state.spotLightMatrix,Ie.spotLightMap.value=j.state.spotLightMap,Ie.pointShadowMap.value=j.state.pointShadowMap,Ie.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=De,Q.uniformsList=null,De}function Qh(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Or.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function eu(E,W){let Z=B.get(E);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}Pn.setAnimationLoop(function(E){yl&&yl(E)}),typeof self!="undefined"&&Pn.setContext(self),this.setAnimationLoop=function(E){yl=E,dt.setAnimationLoop(E),E===null?Pn.stop():Pn.start()},dt.addEventListener("sessionstart",Yh),dt.addEventListener("sessionend",Zh),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,W,D),v=et.get(E,x.length),v.init(W),x.push(v),Le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),oe.setFromProjectionMatrix(Le,Qi,W.reversedDepth),Se=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,Se),m=Qe.get(E,_.length),m.init(),_.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Ml(ie,W,-1/0,y.sortObjects)}Ml(E,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,xe),L=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,L&&je.addToRenderList(m,E),this.info.render.frame++,ae===!0&&ue.beginShadows();let Z=v.state.shadowsArray;Ce.render(Z,E,W),ae===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,j=m.transmissive;if(v.setupLights(),W.isArrayCamera){let ie=W.cameras;if(j.length>0)for(let de=0,ge=ie.length;de<ge;de++)Kh(Q,j,E,ie[de]);L&&je.render(E);for(let de=0,ge=ie.length;de<ge;de++){let Me=ie[de];Jh(m,E,Me,Me.viewport)}}else j.length>0&&Kh(Q,j,E,W),L&&je.render(E),Jh(m,E,W);D!==null&&I===0&&(G.updateMultisampleRenderTarget(D),G.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,W),di.resetDefaultState(),P=-1,k=null,x.pop(),x.length>0?(v=x[x.length-1],ae===!0&&ue.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,W,Z){let Q=B.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),B.get(E.texture).__webglTexture=W,B.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let Z=B.get(E);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let Lp=N.createFramebuffer();this.setRenderTarget=function(E,W=0,Z=0){D=E,w=W,I=Z;let Q=!0,j=null,ie=!1,de=!1;if(E){let ge=B.get(E);if(ge.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(ge.__webglFramebuffer===void 0)G.setupRenderTarget(E);else if(ge.__hasExternalTextures)G.rebindTextures(E,B.get(E.texture).__webglTexture,B.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(ge.__boundDepthTexture!==De){if(De!==null&&B.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(E)}}let Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Pe=B.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(j=Array.isArray(Pe[W])?Pe[W][Z]:Pe[W],ie=!0):j=E.samples>0&&G.useMultisampledRTT(E)===!1?B.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[Z]:Pe,H.copy(E.viewport),F.copy(E.scissor),V=E.scissorTest}else H.copy(ve).multiplyScalar($).floor(),F.copy(we).multiplyScalar($).floor(),V=re;if(Z!==0&&(j=Lp),R.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&R.drawBuffers(E,j),R.viewport(H),R.scissor(F),R.setScissorTest(V),ie){let ge=B.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,ge.__webglTexture,Z)}else if(de){let ge=W;for(let Me=0;Me<E.textures.length;Me++){let Pe=B.get(E.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Z,ge)}}else if(E!==null&&Z!==0){let ge=B.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,Z)}P=-1},this.readRenderTargetPixels=function(E,W,Z,Q,j,ie,de,ge=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){R.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Pe=E.textures[ge],De=Pe.format,Ie=Pe.type;if(!U.textureFormatReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=E.width-Q&&Z>=0&&Z<=E.height-j&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge),N.readPixels(W,Z,Q,j,Ye.convert(De),Ye.convert(Ie),ie))}finally{let Pe=D!==null?B.get(D).__webglFramebuffer:null;R.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,W,Z,Q,j,ie,de,ge=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){if(W>=0&&W<=E.width-Q&&Z>=0&&Z<=E.height-j){R.bindFramebuffer(N.FRAMEBUFFER,Me);let Pe=E.textures[ge],De=Pe.format,Ie=Pe.type;if(!U.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge),N.readPixels(W,Z,Q,j,Ye.convert(De),Ye.convert(Ie),0);let ht=D!==null?B.get(D).__webglFramebuffer:null;R.bindFramebuffer(N.FRAMEBUFFER,ht);let mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ld(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Ge),N.deleteSync(mt),ie}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,Z=0){let Q=Math.pow(2,-Z),j=Math.floor(E.image.width*Q),ie=Math.floor(E.image.height*Q),de=W!==null?W.x:0,ge=W!==null?W.y:0;G.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,de,ge,j,ie),R.unbindTexture()};let Dp=N.createFramebuffer(),Up=N.createFramebuffer();this.copyTextureToTexture=function(E,W,Z=null,Q=null,j=0,ie=null){let de,ge,Me,Pe,De,Ie,Ge,ht,mt;ie===null&&(j!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=j,j=0):ie=0);let vt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(Z!==null)de=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,De=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let wi=Math.pow(2,-j);de=Math.floor(vt.width*wi),ge=Math.floor(vt.height*wi),Me=E.isDataArrayTexture?vt.depth:E.isData3DTexture?Math.floor(vt.depth*wi):1,Pe=0,De=0,Ie=0}Q!==null?(Ge=Q.x,ht=Q.y,mt=Q.z):(Ge=0,ht=0,mt=0);let ut=Ye.convert(W.format),Ze=Ye.convert(W.type),pt;W.isData3DTexture?(G.setTexture3D(W,0),pt=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),pt=N.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let Et=N.getParameter(N.UNPACK_ROW_LENGTH),He=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ne=N.getParameter(N.UNPACK_SKIP_PIXELS),pi=N.getParameter(N.UNPACK_SKIP_ROWS),bl=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),N.pixelStorei(N.UNPACK_SKIP_ROWS,De),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie);let la=E.isDataArrayTexture||E.isData3DTexture,cn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let wi=B.get(E),nr=B.get(W),Vi=B.get(wi.__renderTarget),Sl=B.get(nr.__renderTarget);R.bindFramebuffer(N.READ_FRAMEBUFFER,Vi.__webglFramebuffer),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sl.__webglFramebuffer);for(let rr=0;rr<Me;rr++)la&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(E).__webglTexture,j,Ie+rr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(W).__webglTexture,ie,mt+rr)),N.blitFramebuffer(Pe,De,de,ge,Ge,ht,de,ge,N.DEPTH_BUFFER_BIT,N.NEAREST);R.bindFramebuffer(N.READ_FRAMEBUFFER,null),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||B.has(E)){let wi=B.get(E),nr=B.get(W);R.bindFramebuffer(N.READ_FRAMEBUFFER,Dp),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,Up);for(let Vi=0;Vi<Me;Vi++)la?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wi.__webglTexture,j,Ie+Vi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wi.__webglTexture,j),cn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nr.__webglTexture,ie,mt+Vi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nr.__webglTexture,ie),j!==0?N.blitFramebuffer(Pe,De,de,ge,Ge,ht,de,ge,N.COLOR_BUFFER_BIT,N.NEAREST):cn?N.copyTexSubImage3D(pt,ie,Ge,ht,mt+Vi,Pe,De,de,ge):N.copyTexSubImage2D(pt,ie,Ge,ht,Pe,De,de,ge);R.bindFramebuffer(N.READ_FRAMEBUFFER,null),R.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(pt,ie,Ge,ht,mt,de,ge,Me,ut,Ze,vt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(pt,ie,Ge,ht,mt,de,ge,Me,ut,vt.data):N.texSubImage3D(pt,ie,Ge,ht,mt,de,ge,Me,ut,Ze,vt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,Ge,ht,de,ge,ut,Ze,vt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,Ge,ht,vt.width,vt.height,ut,vt.data):N.texSubImage2D(N.TEXTURE_2D,ie,Ge,ht,de,ge,ut,Ze,vt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Et),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,He),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,pi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bl),ie===0&&W.generateMipmaps&&N.generateMipmap(pt),R.unbindTexture()},this.initRenderTarget=function(E){B.get(E).__webglFramebuffer===void 0&&G.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?G.setTextureCube(E,0):E.isData3DTexture?G.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?G.setTexture2DArray(E,0):G.setTexture2D(E,0),R.unbindTexture()},this.resetState=function(){w=0,I=0,D=null,R.reset(),di.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var We=(...r)=>new C(...r),fp=Math.PI*2,mp=We(0,1,0),{sin:gt,cos:si,abs:Eh,PI:zr}=Math,og=new Ht({vertexColors:!0,shininess:17,specular:1381658,side:At}),Ah=new Ht({vertexColors:!0,shininess:40,specular:3420475,side:At});function En(r,e=og){let t=[],i=[],n=[],s=[],a=(u,d,p=We(),f=[0,0,0],g=[1,1,1])=>{let m=new Oe(d);u.scale(...g),u.applyMatrix4(new Fe().makeRotationFromEuler(new Jt(...f))),u.translate(p.x,p.y,p.z);let v=t.length/3,{position:_,normal:x}=u.attributes;t.push(..._.array),i.push(...x.array);for(let y=0;y<_.count;y++)n.push(m.r,m.g,m.b);for(let y of u.index.array)s.push(y+v);u.dispose()},o=(u,d,p,f,g,m,v,_=[0,0,0],x=16)=>a(new Cr(1,x,Math.max(7,x*.67|0)),u,We(d,p,f),_,[g,m,v]),c=(u,d,p=28,f=0)=>{let g=[],m=[];d.forEach(([_,x,y=x,T=0,w=0],I)=>{for(let D=0;D<p;D++){let P=fp*D/p,k=1+f*si(P*16)*(1-I/d.length);if(g.push(w+x*gt(P)*k,_+f*.035*si(P*16),T+y*si(P)*k),I){let H=(I-1)*p+D,F=(I-1)*p+(D+1)%p;m.push(H,F,H+p,F,F+p,H+p)}}});let v=new ct;v.setAttribute("position",new Ae(g,3)),v.setIndex(m),v.computeVertexNormals(),a(v,u)},l=(u,d,p=.01,f=6,g=!1)=>a(new Tn(new Sn(d.map(m=>We(...m)),g),Math.max(8,d.length*3),p,f,g),u);function h(){let u=new ct;for(let[p,f]of[["position",t],["normal",i],["color",n]])u.setAttribute(p,new Ae(f,3));u.setIndex(s);let d=new rt(u,e);return d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}return{oval:o,profile:c,tube:l,finish:h}}var Vt=16776439,nn=16757116,gp=16730431,Kn=1319498,Xs=381381;function lg(r,e){let{oval:t,tube:i,finish:n}=En(r,Ah),s=e?5514265:2236727,a=e?7878692:3617875;t(nn,0,-.018,-.045,.322,.323,.306,[],32),t(s,0,.066,.036,.359,.346,.338,[],32);for(let o of[-1,1]){t(nn,.306*o,-.046,-.026,.06,.081,.052),t(15170145,.322*o,-.044,-.067,.028,.043,.017),e&&t(Xs,.327*o,-.104,-.056,.019,.019,.018);let c=[0,-o*.32,0];t(Vt,.124*o,-.033,-.322,.081,.096,.023,c),t(4333623,.119*o,-.034,-.337,.056,.077,.024,c),t(1513001,.118*o,-.023,-.354,.043,.063,.017,c),t(Vt,.119*o-.016,-.001,-.371,.018,.022,.011),t(16748670,.196*o,-.131,-.268,.054,.021,.01,[0,-o*.63,0]),i(s,[[o*.05,.077,-.331],[o*.129,.113,-.31],[o*.195,.103,-.274]],.013),i(s,[[o*.049,-.008,-.339],[o*.119,.058,-.336],[o*.211,.018,-.293]],.01),t(s,o*.279,.115,-.121,.07,.17,.109,[.12,0,o*.25])}if(t(nn,0,-.108,-.342,.035,.028,.026),i(9450027,[[-.072,-.175,-.294],[0,-.198,-.291],[.072,-.175,-.294]],.009),e){t(a,-.108,.232,-.206,.244,.113,.145,[0,0,.42],24),t(s,.181,.223,-.174,.177,.103,.132,[0,0,-.57],22);for(let o=-4;o<=4;o++){let c=o*.316;i(o%2?6630428:7616801,[[gt(c)*.285,-.109,.04+si(c)*.28],[gt(c)*.35,.068,.038+si(c)*.331],[gt(c)*.275,.241,.05+si(c)*.28],[gt(c)*.085,.346,.21]],.011)}t(Xs,0,.354,.226,.14,.105,.125)}else{for(let o=-3;o<=3;o++)t(o%2?a:s,o*.079,.309-Eh(o)*.022,-.05,.108,.2-Eh(o)*.012,.2,[.12,0,-.46],14);t(Vt,0,.173,0,.373,.079,.375),t(3369983,0,.177,0,.376,.036,.378)}return n()}function cg(r){let{profile:e,tube:t,finish:i}=En(r,Ah);e(6301976,[[-.59,.001,.001,.49,.158],[-.55,.068,.065,.395,.086],[-.452,.125,.106,.34,.014],[-.3,.17,.155,.302,-.034],[-.17,.195,.18,.269,-.035],[-.04,.18,.193,.218,-.024],[.082,.146,.17,.159],[.133,.106,.099,.122],[.14,0,0,.118]]);for(let s=-3;s<=3;s++){let a=s*.36;t(s%2?7746340:5317398,[[.064*gt(a),.11,.14+.068*si(a)],[.18*gt(a)-.032,-.06,.22+.19*si(a)],[.165*gt(a)-.039,-.28,.299+.153*si(a)],[.116*gt(a)+.018,-.457,.34+.101*si(a)],[.145,-.574,.49]],.014)}let n=i();return n.position.set(0,.393,.238),n}function hg(r,e){let{oval:t,tube:i,profile:n,finish:s}=En(r);if(n(e?gp:2377412,[[.008,.148,.129],[.047,.217,.179],[.163,.187,.152],[.312,.23,.16],[.398,.247,.157],[.456,.17,.113],[.458,0]]),n(e?14035242:Kn,[[-.006,.186,.15],[.022,.211,.169],[.07,.217,.181]]),t(nn,0,.501,0,.095,.131,.104),e){t(15018802,0,.353,.128,.222,.161,.106,[-.27,0,0]),t(16736337,0,.437,.07,.263,.09,.201),i(16744818,[[-.19,.429,.156],[0,.454,.266],[.19,.429,.156]],.017);for(let o of[-1,1])i(Vt,[[.045*o,.425,-.119],[.067*o,.266,-.161],[.086*o,.22,-.162]],.008)}else for(let o of[-1,1])i(Vt,[[.044*o,.3,-.161],[.182*o,.399,-.109],[.222*o,.405,-.017]],.025);return s()}function ug(r,e){let{tube:t,oval:i,finish:n}=En(r,Ah),s=e?Xs:16756263;t(Kn,[[0,-.17,0],[0,.05,0],[0,.218,0]],.035),t(Vt,[[0,-.146,0],[0,0,0],[0,.143,0]],.038);for(let o=0;o<7;o++)t(13554144,[[-.03,-.129+o*.04,-.024],[0,-.119+o*.04,-.038],[.03,-.109+o*.04,-.024]],.003);i(s,0,-.157,0,.047,.02,.047);for(let o of[-1,1])t(Kn,[[0,.166,0],[.059*o,.302,0],[.185*o,.455,0]],.023);let a=(o,c=0)=>[.218*Math.sin(o),.604+.279*Math.cos(o),c];t(Kn,Array.from({length:32},(o,c)=>a(fp*c/32)),.024,8,!0),t(s,Array.from({length:25},(o,c)=>a(-2.1+4.2*c/24)),.026,8);for(let o=-6;o<=6;o++){let c=o/7,l=Math.sqrt(1-c*c),h=c*.218,u=.604+.279*c;t(14678271,[[h,.604-.279*l,0],[h,.604+.279*l,0]],.0029,3),t(14678271,[[-.218*l,u,0],[.218*l,u,0]],.0029,3)}return n()}function Jo(r,e,t){let{oval:i,profile:n,finish:s}=En(r);return e==="sleeve"?(i(t?gp:2377412,0,.39,0,.108,.602,.105),n(t?15217460:Vt,[[.74,.092],[.82,.099],[.95,.089],[1,.078]]),t&&n(16738643,[[.74,.094],[.791,.099]])):e==="arm"?(i(nn,0,.43,0,.074,.69,.074),n(t?Xs:Vt,[[.636,.064],[.685,.077],[.878,.074],[.89,.06]])):e==="leg"?(i(nn,0,.416,0,.109,.78,.114),t||n(Kn,[[-.21,.112],[0,.132],[.75,.135],[.78,.111]])):(i(nn,0,.414,0,.083,.702,.086),n(Vt,[[.401,.081],[.433,.094],[.575,.086],[1,.074]]),n(t?Xs:Kn,[[.484,.094],[.55,.091]])),s()}function dg(r,e){let{oval:t,tube:i,finish:n}=En(r),s=e?899006:2316508;t(2306138,0,-.085,-.066,.119,.043,.214),t(Vt,0,-.061,-.064,.124,.069,.22),t(s,0,-.014,-.059,.12,.102,.202),t(Vt,0,-.018,-.187,.109,.066,.09);for(let a=0;a<3;a++)i(Vt,[[-.073,.041,-.07-a*.037],[0,.081-a*.012,-.07-a*.037],[.073,.041,-.07-a*.037]],.01);return t(Vt,0,.006,.118,.062,.026,.023),n()}function Ko(r,e,t){let i=t.clone().sub(e);r.scale.y=i.length(),r.position.copy(e),r.quaternion.setFromUnitVectors(mp,i.normalize())}function pp(r,e,t,i){let n=e.clone().sub(r),s=Math.sqrt(Math.max(3e-4,i*i-n.lengthSq()*.25));return n.normalize(),t.addScaledVector(n,-t.dot(n)).normalize(),r.clone().lerp(e,.5).addScaledVector(t,s)}var js=class{constructor(e,t){this.root=new Ki,e.add(this.root),this.girl=t,this.torso=hg(this.root,t),this.head=lg(this.root,t),t&&(this.hair=cg(this.head));let i=En(this.root);t?(i.profile(Vt,[[-.198,.321,.258],[-.182,.319,.252],[-.036,.249,.192],[.044,.181,.141]],96,.059),i.profile(16748947,[[-.18,.32,.255],[-.171,.317,.254]],96,.056)):i.oval(Kn,0,-.049,0,.24,.143,.172),this.pelvis=i.finish(),this.limbs=[-1,1].map(n=>{let s=En(this.root);return s.oval(nn,0,0,0,.077,.093,.082),s.oval(nn,-n*.052,.02,-.046,.043,.059,.04),{s:n,hand:s.finish(),arm:Jo(this.root,"arm",t),sleeve:Jo(this.root,"sleeve",t),thigh:Jo(this.root,"leg",t),calf:Jo(this.root,"calf",t),shoe:dg(this.root,t)}}),this.racket=ug(this.root,t)}pose(e,t,i){var F;let n=e.side,s=this.girl?i:1;this.root.scale.x=s,this.root.rotation.y=this.girl?0:zr,this.root.position.set(e.x,0,e.z);let a=t.clock,o=pe(Math.hypot(e.dx,e.dz)*.29,0,1),l=t.phase==="point"&&t.winner===n?Math.max(0,gt((t.t-.18)*7.3))*pe((1-t.t)*3,0,1):0,h=e.hitAge<.56,u=e.hitAge,d=V=>(V=pe(V,0,1),V*V*(3-2*V)),p=(h&&e.swingSide||e.sideHit)*n*s,f=e.overhead||e.serve&&(h||t.phase==="toss"),g=!f&&e.lob,m=!f&&!g&&e.volley,v=h?0:d(e.drive||0),_=h?0:d(e.wind)*(1-v),x=h?1-d(u/(m?.095:.155)):v,y=h?d(u/(m?.105:.2))*(1-d((u-.265)/.3)):0,T=_*(m?.42:1),w=f?x*.125:x*.042,I=e.dx*n*s,D=.815+.018*gt(a*5)+.052*o*Eh(gt(e.step))-(f?.164:.115)*T+w+.23*l,P=p*(-T*(f?1.12:1.04)+y*(m?.33:1.17)+x*(p<0?-.84:.17))-I*.038,k=-.03*I+p*(f?-.19*T+.22*x:.09*y);this.pelvis.position.y=D,this.pelvis.rotation.set(.05,P*.49+p*.21*gt(zr*v),k*.65),this.torso.position.set(0,D,0),this.torso.rotation.set(-.12-.16*o+(f?.31*T-.23*y:-.14*T),P,k,"YXZ");let H=We(0,.44,0).applyQuaternion(this.torso.quaternion).add(this.torso.position);this.head.position.copy(H).add(We(.017*I,.302,-.02)),this.head.rotation.set(.045*gt(a*3)+.045*_,P*.32-(t.ball?pe((t.ball.x-e.x)*.087,-.52,.52)*n*s:0),k*.55),this.hair&&this.hair.rotation.set(-.12-.29*o+.14*gt(a*5)-.69*y,-.57+.15*gt(a*4)+P*.76,I*.11+.18*si(a*4));for(let{s:V,hand:z,arm:X,sleeve:Y,thigh:ne,calf:$,shoe:fe}of this.limbs){let xe=e.step+(V<0?zr:0),ve=Math.max(0,si(xe))*o,we=We(V*.121,D,0),re=V===p,oe=re?.22:-.22,ae=We(V*(.315+(f?-.125:.14)*T+.055*x)+.225*gt(xe)*o*Math.sign(I),.13+.213*ve+.235*l+(re?.17*y:0)+(f?.108*x:0),oe*(T+x)*(f?1.6:1)+(re?f?.38:-.29:-.1)*y+.18*gt(xe)*o),Se=pp(we,ae,We(.39*V,0,-1),.395);Ko(ne,we,Se),Ko($,Se,ae),fe.position.copy(ae),fe.rotation.set(-ve*.76,-V*.34+P*.28,-.12*I*o);let Le=We(.209*V,.371,0).applyQuaternion(this.torso.quaternion).add(this.torso.position),b=We(V*(.234+.098*o),D+.164+.055*gt(xe)*o,-.47+.17*o*gt(xe)),S=pe(h?e.hitHeight:((F=t.intercept)==null?void 0:F.y)||1,.65,1.45),O=f?We(.38,1.77,-.27):We(p*(m?.46:.55),S+(g?-.095:0),m?-.51:-.38),L=f?We(.54,1.38,.23):We(p*.52,D+(m?.46:.28),m?-.24:.22),M=f?We(-.36,D+.1,-.39):m?We(.25*p,D+.48,-.56):g?We(.05*p,1.55,-.51):We(-p*.31,D+.65,-.41),A=gt(zr*v),U=gt(zr*pe(u/.2,0,1))*(h?1:0),R=We(.26,D+.18,-.45).lerp(L,_).lerp(O,x);if(R.y-=A*(f?.04:m?.02:.17),R.z+=A*(f?.27:.11),h&&R.copy(O).lerp(M,d(u/(m?.105:.2))).lerp(We(.26,D+.18,-.45),d((u-.265)/.3)),R.z-=(m?.052:.21)*U,V===1){b.copy(R);let B=We(.54,.77,-.32),G=f?We(.36,.89,.34):m?We(.63*p,.71,-.15):We(.72*p,.53,.68),ee=f?We(.28,.93,-.28):We(.94*p,g?.16:.03,-.14),he=f?We(-.78,-.46,.32):m?We(.56*p,.56,-.6):g?We(-.38*p,.95,-.08):We(-.58*p,.65,.54);if(B.lerp(G,_).lerp(ee,x),f){let te=We(.12,-.91,.54);B.lerp(te,Math.sin(zr*Math.pow(v,.68))),R.x+=.12*A,b.copy(R)}else B.z+=.57*A,B.y-=A*(m?0:.58);h&&B.copy(ee).lerp(he,d(u/(m?.105:.2))).lerp(We(.54,.77,-.32),d((u-.265)/.3)),B.z-=U*.89,this.racket.position.copy(b),this.racket.quaternion.setFromUnitVectors(mp,B.normalize()),this.racket.rotateY((g?.38:.12)*p*(_+x)-.4*y)}else p<0&&!f?b.lerp(R.clone().add(We(-.135,.028,-.015)),pe(_+x+y*1.8,0,1)):(f&&!h?b.copy(Cl(e.wind)):b.lerp(We(-.18,D+.48,-.57),_),b.lerp(We(-.26,D+.21,-.31),x),b.lerp(We(-.45,D+.32,.17),y));z.position.copy(b);let q=pp(Le,b,We(.46*V,-1,.68),.307);Ko(Y,Le,q),Ko(X,q,b)}}};function vp(r){let e={base:1718353,trim:11169091,shine:16768153,seat:8737846,leaves:2323791,bloom:16341863,pot:5588025},t={},i={},n=[[1454920,8606776,16773064,11037246,1071424,16072285,8934715],[1118765,3417446,6356991,4661396,4598105,16669389,1644595],[7813164,13536321,16760910,9910054,10316565,16758290,9189415]],s=new yi,a=new Ar(1,0),o=Kr(244);for(let h of Object.keys(e))t[h]=h==="shine"?new Ni:new Ht({shininess:21}),i[h]=[];let c=(h,u,d,p,f,g,m,v=0)=>{let _=new wt;_.position.set(u,d,p),_.scale.set(f,g,m),_.rotation.z=v,_.updateMatrix(),i[h].push(_.matrix)};for(let h of[-1,1]){let u=h*8.75;c("base",u,.105,0,.26,.21,32),c("trim",u,1.03,0,.15,.089,32),c("shine",u-h*.08,1.03,0,.018,.027,32),c("shine",u-h*.133,.16,0,.015,.044,32);for(let d=0;d<16;d++){let p=2*d-15;c("base",u,.56,p,.12,1.13,.12),c("trim",u,1.125,p,.16,.09,.16),c("base",u,.49,p,.039,.04,2.1)}for(let d of[-11,-4,4,11]){let p=h*7.98;for(let f=0;f<4;f++)c("seat",p+h*(f*.129-.2),.48,d,.12,.082,2.7);for(let f=0;f<3;f++)c("seat",p+h*.283,.67+f*.126,d,.08,.11,2.7);for(let f of[-.93,.93])c("base",p+h*.24,.46,d+f,.089,.91,.092),c("base",p-h*.17,.217,d+f,.089,.434,.092),c("base",p,.396,d+f,.63,.068,.092)}for(let d of[-14,-7.6,0,7.6,14]){let p=h*8;c("pot",p,.263,d,.89,.526,1.93),c("trim",p,.522,d,.966,.12,1.995);for(let f=0;f<76;f++){let g=.17+o()*.23;c(f%4===0?"bloom":"leaves",p+.75*(o()-.5),.54+o()*.27+(f%4===0?.18:0),d+(o()-.5)*1.78,.069+o()*.113,f%4===0?.11:g,.175,o()*1.6-.8)}c("base",u,1.25,d,.302,.43,.302),c("shine",u,1.51,d,.255,.34,.255),c("trim",u,1.735,d,.428,.11,.428)}}for(let h of Object.keys(i)){let u=new xs(h==="leaves"||h==="bloom"?a:s,t[h],i[h].length);i[h].forEach((d,p)=>u.setMatrixAt(p,d)),u.receiveShadow=!0,u.castShadow=h!=="bloom"&&h!=="leaves",r.add(u)}let l=new Ht({color:7574458,transparent:!0,opacity:.27,side:At,depthWrite:!1});for(let h of[-1,1]){let u=new rt(new ri(32,.846),l);u.position.set(h*8.75,.619,0),u.rotation.y=Math.PI/2,r.add(u)}return{set(h){Object.keys(t).forEach((u,d)=>t[u].color.setHex(n[h][d]))},pulse(h,u){t.shine.color.setHex(n[h][2]).lerp(new Oe(16449394),u)}}}var tl=(...r)=>new C(...r),Gr=Math.PI,ai=2*Gr,$n=r=>{if(globalThis.rallyFiles&&globalThis.rallyFiles[r])return globalThis.rallyFiles[r];var e;return((e=globalThis.rallyFiles)===null||e===void 0?void 0:e[r])||"assets/"+r},{sin:qs,cos:pg,pow:fg}=Math,Wt=[{name:"\u96EA\u5CF0\u6668\u5149",en:"ALPINE GLOW",tag:"\u745E\u58EB\u963F\u5C14\u5351\u65AF",time:"06:20",zone:"\u6668\u66E6",ground:"#2186b4",paint:"#1752a5",line:"#f7ffff",sky:16775149,fill:11783149,sun:16768429,rim:16760199,metal:1452872,light:6810879,spark:"#bafaff"},{name:"\u9713\u8679\u9CB8\u6E7E",en:"NEON BAY",tag:"\u672A\u6765\u4E1C\u4EAC",time:"21:45",zone:"\u591C\u5E55",ground:"#203c64",paint:"#313674",line:"#e8fcff",sky:14409471,fill:9532652,sun:9235199,rim:16733881,metal:1581118,light:6942207,spark:"#46f5ff"},{name:"\u91D1\u9619\u79CB\u5EAD",en:"GOLDEN COURT",tag:"\u4E1C\u65B9\u7687\u57CE",time:"17:10",zone:"\u66AE\u8272",ground:"#397364",paint:"#377d65",line:"#fff9e8",sky:16772565,fill:14074285,sun:16768156,rim:16758869,metal:5646121,light:16763745,spark:"#ffce5e"}];function Ch(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");t(n,r,e);let s=new ys(i);return s.colorSpace=Ot,s.anisotropy=4,s}function _p(r){let e=Wt[r],t=Kr(1024);return Ch(1536,2048,(i,n,s)=>{i.translate(n/2,s/2),i.scale(64,64),i.fillStyle=e.ground,i.fillRect(-12,-16,24,32),i.fillStyle=e.paint,i.fillRect(-5.485,-11.885,5.485*2,11.885*2),i.strokeStyle=e.line,i.lineWidth=.064,i.strokeRect(-5.485,-11.885,5.485*2,2*11.885),i.strokeRect(-4.115,-11.885,4.115*2,2*11.885),i.strokeRect(-4.115,-6.4,4.115*2,2*6.4),i.beginPath(),i.moveTo(0,-6.4),i.lineTo(0,6.4);for(let l of[-1,1])i.moveTo(0,11.885*l),i.lineTo(0,(11.885-.15)*l);i.stroke(),i.fillStyle="#ffffff8a",i.textAlign="center",i.font="italic 900 0.44px Arial",i.save(),i.scale(.01,.01),i.font="italic 900 53px Arial",i.fillText("R A L L Y    T R I P",0,-1328),i.restore();for(let l of[-1,1])i.save(),i.translate(l*7.25,-3),i.rotate(-Gr/2),i.scale(.01,.01),i.font="italic 900 66px Arial",i.fillStyle="#ffffff73",i.fillText(e.en,0,0),i.restore();let o=i.createLinearGradient(-7,7,6,-8);if(o.addColorStop(0,"rgba(3,8,47,.22)"),o.addColorStop(.54,"rgba(255,255,255,.03)"),o.addColorStop(1,["#ffe5be35","#00d9ff2d","#ffeea44a"][r]),i.fillStyle=o,i.fillRect(-12,-16,24,32),r!==1)for(let l=0;l<18;l++){let h=l%2?1:-1,u=h*(6.9+t()*3.9),d=t()*33-16;for(let p=0;p<68;p++){let f=u+(t()-.5)*3.8,g=d+(t()-.5)*3.6,m=i.createRadialGradient(f,g,0,f,g,.12+t()*.54);m.addColorStop(0,"rgba(8,24,46,.15)"),m.addColorStop(1,"rgba(15,28,50,0)"),i.fillStyle=m,i.fillRect(f-.72,g-.72,1.44,1.44)}}else for(let l=0;l<55;l++){let h=(t()*6+5.55)*(l%2?1:-1),u=t()*30-15,d=i.createLinearGradient(h,u-3,h,u+3);d.addColorStop(0,"#00000000"),d.addColorStop(.5,l%3?"#009fff45":"#ec3ffa58"),d.addColorStop(1,"#00000000"),i.fillStyle=d,i.fillRect(h,u-3,.04+t()*.29,6)}for(let l of[-1,1]){i.save(),i.scale(l,1),i.fillStyle=["#a67550","#132550","#d6ae84"][r],i.fillRect(8.74,-16,4,32);for(let h=0;h<32;h+=r===0?.29:1.22){let u=h-16;i.fillStyle="rgba(255,248,225,"+t()*.13+")",i.fillRect(8.74,u,4,r===0?.286:1.2),i.fillStyle="rgba(5,10,25,.38)",i.fillRect(8.74,u,4,.02)}i.fillStyle="#081d4c36",i.fillRect(8.73,-16,.21,32),i.restore()}let c=i.getImageData(0,0,n,s);for(let l=0;l<c.data.length;l+=4){let h=(t()-.5)*16;c.data[l]+=h,c.data[l+1]+=h,c.data[l+2]+=h}i.putImageData(c,0,0)})}function mg(){let r=Ch(128,128,e=>{e.fillStyle="#091326ef";for(let t=0;t<128;t+=16)e.fillRect(t,0,2,128),e.fillRect(0,t,128,2)});return r.wrapS=r.wrapT=_r,r.repeat.set(27,2.06),r}function gg(r){let e=new ri(12.8,1,48,1),t=e.attributes.position;for(let c=0;c<t.count;c++){let l=t.getY(c)>0;t.setY(c,l?.914+.156*(t.getX(c)/6.4)**2:.015)}let i=new rt(e,new Ni({map:mg(),side:At,transparent:!0,depthWrite:!1}));r.add(i);let n=new rt(new Tn(new Sn([tl(-6.4,1.07,0),tl(0,.914,0),tl(6.4,1.07,0)]),48,.029,6),new Ht({color:16777215}));n.castShadow=!0,r.add(n);let s=new rt(new yi(.042,.929,.033),n.material);s.position.y=.46,r.add(s);let a=new Ht({color:1582907}),o=new Ht({color:5306330});for(let c of[-1,1])for(let[l,h,u,d]of[[.063,1.136,.568,a],[.073,.045,1.132,o],[.095,.085,.045,a],[.064,.04,.926,o]]){let p=new rt(new zn(l,l,h,14),d);p.position.set(c*6.4,u,0),p.castShadow=!0,r.add(p)}return{posts:a,cap:o}}var kr=(r,e,t,i,n,s,a=2)=>{r.beginPath(),r.ellipse(e,t,i,n,0,0,ai),r.lineWidth=a,r.strokeStyle=s,r.stroke()},il=class{constructor(e,t,i,n=!1){this.canvas=e,this.fx=t,this.ctx=t.getContext("2d"),this.sky=i,this.cam=new Dt(36,16/9,.1,90),this.trail=[],this.flares=[],this.pulses=[],this.kick=0,this.zoom=0;let s=Kr(412);if(this.motes=Array.from({length:54},()=>({x:s(),y:s(),speed:.025+s()*.074,r:s()*3+1,a:s()*ai})),n){this.lite=!0,this.actors=[0,1].map(a=>{let o=new Image;o.onerror=()=>{o.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u5458\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF08athlete"+a+".webp\uFF09\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u5458\u4EE3\u66FF\u3002")};let c=$n("athlete"+a+".webp");return o.src=c.startsWith("assets/")?c+"?v=140":c,o}),this.plate=new Image,this.plate.onload=()=>this.paintPlate(),this.plate.onerror=()=>{this.plate.failed=!0,window.__rallyAssetError&&window.__rallyAssetError("\u7403\u573A\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u7528\u7B80\u6613\u7403\u573A\u4EE3\u66FF\u3002"),this.paintPlate()},this.canvas2d=e.getContext("2d"),this.resize();return}{let a=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),o=a==null?void 0:a.getExtension("WEBGL_debug_renderer_info");this.software=!!o&&/SwiftShader|llvmpipe|software/i.test(a.getParameter(o.UNMASKED_RENDERER_WEBGL)),this.renderer=new Yo({canvas:e,context:a,alpha:!0,antialias:!0,powerPreference:"high-performance"});let c=this.renderer;c.setClearColor(0,0),c.shadowMap.enabled=!0,c.shadowMap.type=To,this.scene=new vs,this.hemi=new Ns(16774900,9676510,2.05),this.sun=new Hn(16771788,2.18),this.sun.position.set(8,11,-7),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:65}),this.sun.position.multiplyScalar(2);let l=this.software?512:1536;this.sun.shadow.mapSize.set(l,l),this.sun.shadow.bias=-32e-5,this.sun.shadow.normalBias=.021,this.back=new Hn(16760979,1.75),this.back.position.set(-3,2,-5);let h=new Hn(16775670,.96);h.position.set(-3,6,4),this.scene.add(this.hemi,this.sun,this.back,h),this.p=new js(this.scene,!0),this.cpu=new js(this.scene,!1),this.net=gg(this.scene),this.maps=[],this.surround=vp(this.scene);let u=new ri(120,32,100,1),d=u.attributes.uv;for(let f=0;f<d.count;f++){let g=u.attributes.position.getX(f),m=Math.abs(g);d.setX(f,.5+Math.sign(g)*(m<=9.6?m:9.6+(m-9.6)*.045)/24)}this.floor=new rt(u,new Ht({specular:197381,shininess:8})),this.floor.rotation.x=-Gr/2,this.floor.receiveShadow=!0,this.scene.add(this.floor);let p=Ch(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#020a21a8"),g.addColorStop(1,"#09102b00"),f.fillStyle=g,f.fillRect(0,0,128,128)});this.feet=[0,1].map(()=>{let f=new rt(new ri(1.8,1.15),new Ni({map:p,transparent:!0,depthWrite:!1}));return f.rotation.x=-Gr/2,this.scene.add(f),f}),this.setCourt(0),this.resize()}}setCourt(e){var t,i;let n=this.theme=Wt[e];if(this.index=e,this.sky.src=$n("sky"+e+".png"),this.lite){this.plate.src=$n("court"+e+".webp"),this.clear();return}(i=(t=this.maps)[e])!==null&&i!==void 0||(t[e]=_p(e)),this.floor.material.map=this.maps[e],this.floor.material.needsUpdate=!0,this.floor.material.map.wrapS=yr,this.net.posts.color.setHex(n.metal),this.net.cap.color.setHex(n.light),this.surround.set(e),this.floor.material.color.setHex(e===1?12105439:14411002),this.hemi.color.setHex(n.sky),this.hemi.groundColor.setHex(n.fill),this.sun.color.setHex(n.sun),this.back.color.setHex(n.rim),this.back.intensity=e===1?2.35:1.18,this.hemi.intensity=e===2?1.85:2.06,this.clear()}clear(){this.pulses=[],this.flares=[],this.trail=[],this.zoom=0,this.kick=0}cancelTransition(){this.wipe&&(this.wipe.old.hidden=!0),this.wipe=null}warm(){if(!this.warmed){this.warmed=[];for(let n=0;n<3;n++){var e,t,i;for(let s of["sky"+n+".png",...this.lite?["court"+n+".webp"]:[]]){let a=new Image;a.src=$n(s),this.warmed.push(a),a.decode&&a.decode().catch(()=>{})}this.lite||(i=(e=this.maps)[t=n])!==null&&i!==void 0||(e[t]=_p(n))}}}transition(e,t,i){var n,s,a,o;if(this.cancelTransition(),i.still){this.setCourt(e);return}let c=document.getElementById("portal"),l=c.getContext("2d"),h=(n=(s=t.ball)===null||s===void 0?void 0:s.x)!==null&&n!==void 0?n:0,u=(a=(o=t.ball)===null||o===void 0?void 0:o.z)!==null&&a!==void 0?a:-9,[d,p]=this.project(h,.01,u);c.width=this.w,c.height=this.h,this.sky.naturalWidth&&l.drawImage(this.sky,0,0,this.w,this.sky.clientHeight),this.lite||this.renderer.render(this.scene,this.cam),l.drawImage(this.canvas,0,0,this.w,this.h),c.hidden=!1,this.wipe={old:c,c:l,originX:d,originY:p,age:0},this.setCourt(e)}paintTransition(e){if(!this.wipe||e<=0)return;let{old:t,c:i,originX:n,originY:s}=this.wipe;this.wipe.age+=e;let a=pe(this.wipe.age/.53,0,1),o=Math.hypot(this.w,this.h)*Math.pow(a,1.48);if(a===1){this.cancelTransition();return}i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(n,s,o,0,ai),i.fill(),i.restore(),i.save(),i.shadowBlur=24,i.shadowColor=this.theme.spark,i.globalAlpha=.83*(1-a),kr(i,n,s,o,o,this.theme.spark,12),kr(i,n,s,o*.99,o*.99,"white",3),i.restore()}resize(e=(t=>(t=this.quality)!==null&&t!==void 0?t:1)()){this.quality=e,this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let t=Math.min(window.devicePixelRatio||1,1.65,(this.software?1080:1860)/this.w)*e;this.lite||(this.renderer.setPixelRatio(t),this.renderer.setSize(this.w,this.h,!1));let i=Math.min(window.devicePixelRatio||1,2,2130/Math.max(this.w,this.h)),n=Math.round(this.w*i),s=Math.round(this.h*i);this.fx.width!==n&&(this.fx.width=n),this.fx.height!==s&&(this.fx.height=s),this.ctx.setTransform(i,0,0,i,0,0),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.lite&&(this.canvas.width=this.fx.width,this.canvas.height=this.fx.height,this.cam.aspect=pe(this.w/this.h,1.69,2.4),this.cam.position.set(0,4.41,21.24),this.cam.rotation.x=-.207,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.paintPlate())}paintPlate(){if(!this.plate.complete||!this.plate.naturalWidth){this.canvas2d&&this.w&&this.paintFallbackCourt();return}let e=this.plate,t=e.naturalWidth*this.cam.aspect/2.4;this.canvas2d.clearRect(0,0,this.canvas.width,this.canvas.height),this.canvas2d.drawImage(e,(e.naturalWidth-t)/2,0,t,e.naturalHeight,0,0,this.canvas.width,this.canvas.height),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}paintFallbackCourt(){let e=this.canvas2d,t=this.canvas.width,i=this.canvas.height,n=this.project(0,0,-16)[1]/this.h*i,s=e.createLinearGradient(0,n,0,i);s.addColorStop(0,"#1d4e89"),s.addColorStop(1,"#0d2c5c"),e.fillStyle=s,e.fillRect(0,n,t,i-n);let a=t/this.w,o=i/this.h,c=(l,h,u,d)=>{let p=this.project(l,0,h),f=this.project(u,0,d);e.beginPath(),e.moveTo(p[0]*a,p[1]*o),e.lineTo(f[0]*a,f[1]*o),e.stroke()};e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=Math.max(2,i*.004),c(-5.5,-11,5.5,-11),c(-5.5,11,5.5,11),c(-5.5,-11,-5.5,11),c(5.5,-11,5.5,11),c(-4.1,-6.4,4.1,-6.4),c(-4.1,6.4,4.1,6.4),c(0,-6.4,0,6.4),c(-6.2,0,6.2,0),this.sky.style.height=this.project(0,0,-16)[1]+1+"px"}drawSilhouette(e,t,i,n,s,a,o){let c=s*1.9,l=n*1.1;e.save(),e.translate(t,i),e.fillStyle="rgba(4,22,55,.45)",e.beginPath(),e.ellipse(0,0,n*.62,s*.155,0,0,ai),e.fill(),e.scale(o,1),e.fillStyle=a===1?"#ff5d73":"#39c2ff",e.strokeStyle=a===1?"#ff5d73":"#39c2ff",e.lineCap="round",e.beginPath(),e.arc(0,-c*.92,c*.11,0,ai),e.fill(),e.lineWidth=c*.13,e.beginPath(),e.moveTo(0,-c*.8),e.lineTo(0,-c*.42),e.stroke(),e.lineWidth=c*.09,e.beginPath(),e.moveTo(0,-c*.42),e.lineTo(-l*.34,0),e.moveTo(0,-c*.42),e.lineTo(l*.34,0),e.moveTo(0,-c*.72),e.lineTo(-l*.42,-c*.48),e.moveTo(0,-c*.72),e.lineTo(l*.5,-c*.58),e.stroke(),e.lineWidth=Math.max(2,c*.025),e.strokeStyle="#eaffb0",e.beginPath(),e.ellipse(l*.72,-c*.66,l*.3,c*.17,-.6,0,ai),e.stroke(),e.restore()}drawActors(e){let t=this.ctx;for(let i of[e.cpu,e.p]){let n=i.side,s=this.actors[n===1?0:1],a=n===1?e.opt.hand:1;if(s.failed||!s.complete||!s.naturalWidth){let[_,x]=this.project(i.x,0,i.z),[y]=this.project(i.x+1,0,i.z);this.drawSilhouette(t,_,x,y-_,(x-this.project(i.x,2,i.z)[1])/1.91,n,a);continue}let[o,c]=this.project(i.x,0,i.z),[l]=this.project(i.x+1,0,i.z),h=l-o,u=(c-this.project(i.x,2,i.z)[1])/1.91,d=e.phase==="point"&&e.winner===n&&e.t>.18&&e.t<.66,p=Math.floor(e.clock*7)%8;if(d)p=92+Math.floor((e.t-.18)/.06);else if(i.hitAge<.555||i.wind>.08||i.serve&&e.phase==="toss"){let _=i.hitAge<.555,x=(_&&i.swingSide||i.sideHit)*n*a,y=i.overhead||i.serve&&(e.phase==="toss"||_),T=y?72:i.lob?100:i.volley?140:32,w=_?7+Math.min(12,Math.floor(i.hitAge/.043)):i.drive>0?3+Math.min(4,Math.round(i.drive*4)):y?Math.round(i.wind*3):pe(Math.ceil(i.wind*4)-1,0,3);p=T+(!y&&x<0?20:0)+w}else Math.hypot(i.dx,i.dz)>.45&&(p=8+(i.dx*a>0?12:0)+Math.floor(i.step*6/Gr)%12);let f=s.naturalWidth/12,g=s.naturalHeight/15,m=p%12*f,v=Math.floor(p/12)*g;if(t.save(),t.translate(o,c),t.fillStyle="#04163760",t.beginPath(),t.ellipse(0,0,h*.62,u*.155,0,0,ai),t.fill(),t.save(),t.transform(a*.67,-.035,.55,-.32,0,0),t.globalAlpha=.18,t.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),t.restore(),i.contact&&i.hitAge<.19){let[_,x]=this.project(i.contact.x,i.contact.y,i.contact.z),y=i.serve||i.overhead,T=y?.55*n*a:(i.volley&&!i.lob?1.06:1.15)*i.swingSide,w=y?2.33:1.04,I=y?.44:i.volley&&!i.lob?.6:.47,D=n===1?.35:.16,P=1-i.hitAge/.19,k=(w+n*I*D)/Math.hypot(1,D);t.translate(pe(_-o-h*T,-h*.35,h*.35)*P,pe(x-c+u*k,-u*.32,u*.32)*P)}t.scale(a,1),t.drawImage(s,m,v,f,g,-h*1.86,-u*2.84,h*3.72,u*3.1),t.restore()}}project(e,t,i){{let n=tl(e,t,i).project(this.cam);return[(1+n.x)*this.w*.5,(1-n.y)*this.h*.5]}}event(e,t,i){if(e==="setup"){this.clear();return}if(e==="hit"){this.trail=[],this.kick=t.side===1?t.q*.072:0,this.pulses.push({age:0,position:t.position,hit:!0,strength:t.side===1?t.q:.45});let n=t.side<0?"#94e8ff":t.q>.73?"#e4ff3f":"#fff";this.burst(t.position,n,t.side===1?Math.round(6+21*t.q):7)}else e==="bounce"?this.pulses.push({age:0,position:{x:t.x,y:.02,z:t.z},good:t.good}):e==="point"&&t.winner===1&&this.burst(i.ball,this.theme.spark,34)}burst(e,t,i){for(let n=0;n<i;n++){let s=Math.random()*ai,a=.13+Math.random()*.38;this.flares.push({position:e,age:0,color:t,dx:a*pg(s),dy:a*qs(s),life:.17+Math.random()*.36})}}render(e,t,i){let{w:n,h:s,cam:a,ctx:o}=this;if(o.clearRect(0,0,n,s),this.lite){o.save();try{this.drawActors(e)}catch(u){o.restore(),this.fx.width=this.fx.width;let d=this.fx.width/n;o.setTransform(d,0,0,d,0,0);for(let p of this.actors)p.failed=!0;this.drawActors(e),console.warn("Player image unavailable",u)}o.restore()}else{let u=n/s,d=i.still?0:this.kick;this.kick*=Math.exp(-t*14);let p=u<1.72?(1.72/u-1)*8:0,f=i.still?0:fg(1-pe(e.clock/1.45,0,1),3);a.position.set(0,4.41+p*.36+f*.75,21.24+p+f*2.6-d),a.rotation.x=-.207-f*.046,a.fov=36+Math.max(0,1.25-u)*18,a.updateProjectionMatrix(),a.updateMatrixWorld();let g=this.project(0,0,-16)[1];if(this.sky.style.height=g+1+"px",this.p.pose(e.p,e,e.opt.hand),this.cpu.pose(e.cpu,e,1),this.feet[0].position.set(e.p.x,.008,e.p.z),this.feet[1].position.set(e.cpu.x,.008,e.cpu.z),this.surround.pulse(this.index,e.phase==="point"&&e.winner===1?Math.max(0,qs(e.t*5)):0),this.renderer.render(this.scene,a),!this.blankChecked&&(this.blankFrames=(this.blankFrames||0)+1,this.blankFrames>=30)){this.blankChecked=!0;try{let m=this.renderer.getContext(),v=new Uint8Array(4),_=0;for(let x=1;x<=4;x++)m.readPixels(Math.floor(m.drawingBufferWidth*x/5),Math.floor(m.drawingBufferHeight*.25),1,1,m.RGBA,m.UNSIGNED_BYTE,v),v[3]>8&&_++;!_&&window.__rallyGraphicsBlank&&window.__rallyGraphicsBlank()}catch(m){}}}let c=s/780,l=this.project(0,0,-16)[1],h=e.phase==="point"&&e.winner===1;if(!i.still){let u=e.clock;for(let d of this.motes){let p=(d.x+.028*qs(u+d.a)+.055*u*d.speed)%1,f=(d.y+u*d.speed)%1;!h&&p>.165&&p<.835&&f>.26||(o.save(),o.translate(p*n,f*s),o.rotate(d.a+u*2),o.globalAlpha=(.3+.23*qs(d.a+u*2))*(h?1:.76),o.fillStyle=this.theme.spark,o.beginPath(),o.ellipse(0,0,d.r*c*(this.index===2?2.2:1),d.r*c*.65,0,0,ai),o.fill(),o.restore())}if(h){let d=e.t/1.72,p=o.createLinearGradient(0,0,0,l),f=parseInt(this.theme.spark.slice(1),16),g="rgba("+(f>>16)+","+(f>>8&255)+","+(f&255)+",";p.addColorStop(0,g+".416)"),p.addColorStop(1,g+"0)"),o.globalAlpha=Math.max(0,qs(Gr*d)),o.fillStyle=p,o.fillRect(0,0,n,l),o.globalAlpha=1}}if(e.target!=null&&!["point","end"].includes(e.phase)){let u=e.target*Wi.x;this.mark(u,Wi.z,Wi.rx,Wi.rz,"#deff4c",.42)}if(i.guide&&e.incoming&&e.f&&e.t<e.f.time&&this.mark(e.f.x,e.f.z,.28+.34*(1-e.t/e.f.time),.42,"#fbff91",.22),e.ball&&!["point","end","fault"].includes(e.phase)&&this.drawBall(e,t,i),i.still?(this.cancelTransition(),this.pulses.length=0,this.flares.length=0):this.paintTransition(t),!i.still){this.pulses=this.pulses.filter(u=>(u.age+=t)<.36);for(let u of this.pulses){let{x:d,y:p,z:f}=u.position,g=u.age/.36;o.globalAlpha=1-g;let[m,v]=this.project(d,p,f),_=(u.hit?(6+39*g)*(.58+.82*u.strength):5+47*g)*c*18/(a.position.z-f);kr(o,m,v,_,_*(u.hit?1:.36),u.hit?u.strength>.8?"#e4ff3f":"#ffffdb":u.good?"#c8ff64":"#ff7861",2.1*c)}this.flares=this.flares.filter(u=>(u.age+=t)<u.life);for(let u of this.flares){let{x:d,y:p,z:f}=u.position,[g,m]=this.project(d,p,f),v=u.age/u.life,_=s*u.age*13/(a.position.z-f);o.globalAlpha=1-v,o.strokeStyle=u.color,o.lineWidth=2.6*c,o.beginPath(),o.moveTo(g+u.dx*_,m+u.dy*_+v*v*18),o.lineTo(g+u.dx*_*.76,m+u.dy*_*.76+v*v*18),o.stroke()}o.globalAlpha=1}}mark(e,t,i,n,s,a){let[o,c]=this.project(e,0,t),l=this.ctx,h=this.project(e+i,0,t)[0]-o,u=this.project(e,0,t+n)[1]-c;l.globalAlpha=a,l.fillStyle=s,l.beginPath(),l.ellipse(o,c,h,u,0,0,ai),l.fill(),l.globalAlpha=1,kr(l,o,c,h,u,s,1.6),kr(l,o,c,h*.48,u*.48,"#ffffff90",1)}drawBall(e,t,i){let{x:n,y:s,z:a}=e.ball,[o,c]=this.project(n,s,a),[l,h]=this.project(n,.02,a),u=this.ctx,d=this.h/780,p=pe(this.project(n+.105,s,a)[0]-o,6*d,15*d);if(u.fillStyle="rgba(3,9,33,"+pe(.55-s*.12,.12,.5)+")",u.beginPath(),u.ellipse(l,h,p*1.13,p*.41,0,0,ai),u.fill(),this.trail=this.trail.filter(g=>e.clock-g.t<.107),!i.still)for(let g of this.trail){let m=pe(1-(e.clock-g.t)/.107,0,1);u.lineWidth=p*1.25*m,u.strokeStyle="rgba(239,255,94,"+.16*m+")",u.beginPath(),u.moveTo(g.x,g.y),u.lineTo(o,c),u.stroke()}t>0&&this.trail.push({t:e.clock,x:o,y:c}),u.save(),u.translate(o,c),u.shadowColor="#ebff55",u.shadowBlur=p*1.36;let f=u.createRadialGradient(-p*.34,-p*.4,0,0,0,p);if(f.addColorStop(0,"#ffffbf"),f.addColorStop(.5,"#f2ff15"),f.addColorStop(1,"#bad60a"),u.fillStyle=f,u.beginPath(),u.arc(0,0,p,0,ai),u.fill(),u.shadowBlur=0,u.lineWidth=1,u.strokeStyle="#47420a94",u.stroke(),u.rotate(e.clock*8),u.strokeStyle="#ffffed",u.lineWidth=p*.124,u.beginPath(),u.moveTo(-.87*p,.4*p),u.bezierCurveTo(.2*p,1.1*p,-.2*p,-1.1*p,.87*p,-.4*p),u.stroke(),u.restore(),i.guide&&e.left<.69&&!e.missed&&!(e.phase==="toss"&&e.server===-1)){let g=pe(Math.abs(e.left-.065)/.64,0,1);kr(u,o,c,p+(8+g*36)*d,p+(8+g*36)*d,e.timing?e.left<-.01?"#ff9866":Math.abs(e.left-.065)<.058?"#fff":"#e6ff36":"#ffffffbd",3*d)}}};var nl=r=>{var e;return r&&Number.isFinite(r.x+r.y)&&((e=r.visibility)!==null&&e!==void 0?e:1)>.44&&r.x>0&&r.x<1&&r.y>0&&r.y<1},rl=class{constructor(){this.reset()}reset(e=-1e3){this.point=null,this.target=null,this.committed=null,this.ready=e+450,this.time=-1/0,this.since=0}move(e,t){let i=pe(.5+e.x/e.width*.69,.024,.976),n=pe(.5-e.y/e.width*.63,.024,.976);if(t-this.time>260||!this.point)this.point={x:i,y:n},this.target=null,this.since=t;else{let s=this.point,a=Math.hypot(i-s.x,n-s.y),o=1-Math.exp(-(t-this.time)/(a>.08?42:98));s.x+=(i-s.x)*o,s.y+=(n-s.y)*o}return this.time=t,this.point}dwell(e,t){if(this.target!==e&&(this.target=e,this.since=t),this.committed!==e&&(this.committed=null),!e||this.committed||t<this.ready)return 0;let i=pe((t-Math.max(this.since,this.ready))/1050,0,1);return i===1&&(this.committed=e),i}};function Rh(r,e=1,t=4/3){if(!r||!nl(r[11])||!nl(r[12]))return null;let i=e===1?16:15,n=r[i],s=r[i-2],a=r[11],o=r[12];if(!nl(n))return null;let c=(a.x+o.x)/2,l=(a.y+o.y)/2,h=Math.hypot(o.x-a.x,(o.y-a.y)/t);return h<.048||h>.7?null:{width:h,cx:c,cy:l,x:c-n.x,y:(l-n.y)/t,z:((a.z||0)+(o.z||0))/2-(n.z||0),elbow:nl(s)?c-s.x:0,px:1-n.x,py:n.y,raise:(l-n.y)/t/h}}function Ph(r,e){let t=r[0],i=r[r.length-1],n=i.x-t.x,s=i.y-t.y,a=s>=e&&s>Math.abs(n)*2.25,o=Math.hypot(n,s),c=0;if(!a&&Math.abs(n)>=e)for(let h of r){let u=(h.x-t.x)/n;u>.12&&u<.88&&(c=Math.max(c,Math.abs(h.y-t.y-u*s)*Math.abs(n)/o))}let l=c>Math.max(e*.28,o*.16);return{lift:a,cross:l,dir:a&&Math.abs(n)<s*.55?0:Math.sign(n)}}function xp(r,e,t,i,n,s=!1){return r.pending={gesture:e,path:t,min:i,frame:s,until:n+210},Ih(r,null,n),e}function Ih(r,e,t){let i=r.pending;if(!i||t>i.until){r.pending=null;return}let{path:n,min:s,frame:a,gesture:o}=i;e&&n.push(e);let c=n[0],l=n[n.length-1],h=a?.1:s/.46,u=0,d=0,p=0,f=0,g=0,m=0;for(let T=1;T<n.length;T++){let w=n[T],I=n[T-1];u=Math.max(u,Math.abs(w.x-c.x)),d=Math.max(d,w.y-c.y),p+=Math.max(0,I.y-w.y),w.y-I.y>.09*h&&m++;let D=k=>Math.hypot(w.x-k.x,w.y-k.y,a?0:(w.z-k.z)*.45);f=Math.max(f,D(c));let P=T-1;for(;P>0&&w.t-n[P].t<65;)P--;g=Math.max(g,D(n[P])*1e3/Math.max(a?45:60,w.t-n[P].t))}let v=pe(f/h/(a?3.15:2.05),0,1),_=pe(g/h/(a?22:12),0,1);o.power=pe(.09+.49*v+.42*_,.16,1);let x=l.y-c.y,y=l.x-c.x;o.range=f,a&&Math.abs(y)>.065&&Math.abs(y)>Math.abs(x)*.52&&(o.side=-Math.sign(y)),o.lift=m>=2&&l.t-c.t>=80&&x>h*(a?1.45:.92)&&u<x*.36&&p<x*.16&&d-x<x*.1,o.cross=!o.lift&&Math.abs(y)>Math.max(s*1.6,Math.abs(x)*1.2)&&Ph(n,s).cross,o.dir=o.lift?0:Math.abs(y)>Math.max((a?.18:.25)*h,Math.abs(x)*.42)?Math.sign(y):0}var sl=class{constructor(){this.scale=0,this.gain=1,this.reset()}reset(){this.queue=[],this.pending=null,this.idle=!0,this.overhead=!1,this.last=-1e5,this.previous=null,this.slowAt=0}rearm(){this.idle=!0,this.pending=null,this.queue=this.previous?[this.previous]:[]}read(e,t,i=!1){if(!e){this.queue=[],this.pending=null,this.previous=null;return}(!this.previous||t-this.previous.t>340)&&(this.queue=[],this.pending=null,this.previous=null,this.scale=e.width),this.scale=.95*this.scale+.05*pe(e.width,this.scale*.73,this.scale*1.22);let n=this.scale,s=this.previous,a={t,x:e.x/n,y:e.y/n,z:e.z/n,e:e.elbow/n};if(s){if(t<=s.t)return;let y=pe((t-s.t)/54,.45,.93);for(let T of["x","y","z","e"])a[T]=s[T]+y*(a[T]-s[T])}for(this.previous=a,this.queue.push(a);this.queue.length>2&&t-this.queue[0].t>205;)this.queue.shift();if(!s)return;let o=Math.hypot(a.x-s.x,a.y-s.y)*1e3/Math.max(t-s.t,20);if(!this.idle){Ih(this,a,t),o>1.85&&(this.slowAt=t),t-this.last>450&&t-this.slowAt>85&&(this.idle=!0,this.queue=[a]);return}let c=this.queue[0],l=(t-c.t)/1e3;if(l<.055||a.y<-1.42||a.y>1.75)return;let h=a.x-c.x,u=a.y-c.y,d=a.z-c.z,p=a.e-c.e,f=(i?.3:.46)/this.gain,g=Math.abs(h)>f&&Math.abs(h)/l>(i?1.84:2.42),m=d>.34&&u>f*.58&&u/l>1.36,v=u>f*1.25&&u/l>2.75,_=this.overhead&&c.y>.38&&-u>f&&-u/l>2.2;if(!(g||m||v||_)||Math.abs(h)>(l>.14&&Math.abs(p)>.24?3.65:2.65)||Math.abs(u)>2.55||Math.abs(p)<.025&&Math.abs(h)<f*1.42&&!m&&!v&&!_)return;this.idle=!1,this.last=this.slowAt=t;let x=Math.abs(h)>Math.max(.27,Math.abs(u)*.59)?Math.sign(h):0;return xp(this,{dir:x,side:Math.abs(c.x)>.31?Math.sign(c.x):-x},this.queue.slice(),f,t)}},Ys=class{constructor(e=96,t=72){this.w=e,this.h=t,this.prev=new Uint8Array(e*t),this.curr=new Uint8Array(e*t),this.changes=new Int8Array(e*t),this.candidate=null,this.time=-1/0,this.last=-1/0,this.first=null,this.activity=0}takeFallback(e){let t=this.candidate;if(!(!t||e-t.time<(this.path&&this.path.length>1?165:88))&&(this.candidate=null,!(e-t.time>360||e-this.last<420)))return this.first=null,this.last=e,t.gesture}rearm(){this.candidate=null,this.last=-1/0,this.first=null,this.pending=null}read(e,t,i=!1){let{prev:n,curr:s,w:a,h:o}=this,c=0,l=0,h=0,u=0;for(let V=0;V<s.length;V++){let z=V*4;s[V]=e[z]+e[z+1]*2+e[z+2]>>2,u+=s[V]-n[V]}u/=s.length;let d=this.changes,p=Math.max(11,Math.abs(u)*.55);for(let V=0;V<s.length;V++){let z=s[V]-n[V],X=z-u;d[V]=Math.abs(z)<p?0:X>p?1:X<-p?-1:0}let f=0,g=0,m=0,v=0,_=0;for(let V=2;V<o*.94;V++)for(let z=2;z<a-2;z++){let X=V*a+z,Y=d[X];if(!Y)continue;let ne=(d[X-1]===Y)+(d[X+1]===Y)+(d[X-a]===Y)+(d[X+a]===Y);if(ne<2)continue;let $=ne+(d[X-a-1]===Y)+(d[X-a+1]===Y)+(d[X+a-1]===Y)+(d[X+a+1]===Y);$<5||($===8&&_++,Y>0&&(f++,g+=z,m+=V),c++,l+=z,h+=V,v+=Math.abs(s[X]-n[X]-u))}let x=t-this.time;_<2&&v<c*28&&(c=0);let y=i?10:14;(c>=y||x>=155)&&(this.curr=n,this.prev=s,this.time=t);let T=c/(a*o);if(this.activity=Math.min(1,T/.055),x>460||T>.39){this.candidate=null,this.pending=null,this.first=null,this.activity=0;return}let w=c-f;if(f>=7&&w>=7&&Math.min(f,w)>=c*.14&&T<.24&&t-this.last>=420&&v/c>=13){let V=((l-g)/w-g/f)/a,z=((h-m)/w-m/f)/o,X=Math.hypot(V,z);X>.054&&X<.83&&(!this.candidate||t-this.candidate.time>360)&&(this.candidate={time:t,gesture:{dir:0,side:0,range:X,power:pe(.34+X*.9+Math.min(.2,T*5),.38,.89),singlePair:!0}})}if(c<y){this.first&&t-this.first.t>130&&(this.first=null);return}let I=1-l/(c*a),D=h/(c*o),P={x:I,y:-D,t};if(Ih(this,P,t),!this.first||t-this.first.t>450){this.path=[P],this.first={x:I,y:D,t};return}this.path.push(P);let k=I-this.first.x,H=D-this.first.y;if(t-this.first.t<32||t-this.last<420||Math.hypot(k,H)<.019&&T<(i?.01:.016))return;let F=this.first.x-.5;return this.first=null,this.last=t,this.candidate=null,xp(this,{side:Math.abs(F)>.085?Math.sign(F):-Math.sign(k)},this.path.slice(),.055,t,!0)}};function vg(r){if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)return navigator.mediaDevices.getUserMedia(r);let e=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia;if(e)return new Promise((i,n)=>e.call(navigator,r,i,n));let t=new Error("mediaDevices \u4E0D\u5B58\u5728");return t.name="NotSupportedError",Promise.reject(t)}function _g(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia)}var al=class{constructor(e,t,i){this.video=e,this.onFrame=t,this.onError=i,this.reader=new sl,this.hand=1,this.id=0,this.active=!1}stop(){var e,t;this.id++,this.opening=!1,clearTimeout(this.hint),clearTimeout(this.playCheck),this.cancelWait&&this.cancelWait(),this.cancelWait=null,this.reader.reset(),this.active=!1,this.busy=!1,(e=this.stream)===null||e===void 0||e.getTracks().forEach(i=>i.stop()),this.stream=null,this.video.srcObject=null,(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.simple=!1,this.flow=null,this.surface=null,this.lastPixels=null,this.blocked=!1,clearTimeout(this.loop),clearTimeout(this.timeout),clearTimeout(this.frameWatch)}suspend(e){var t;this.reader.reset(),(t=this.stream)===null||t===void 0||t.getVideoTracks().forEach(i=>{i.enabled=!e}),e||(this.lastPixels=null,this.blockedAt=null,this.frameAt=performance.now(),this.stream&&this.video.paused&&this.playVideo())}useSimple(){var e,t;if(!((e=this.stream)!==null&&e!==void 0&&e.active)||this.video.readyState<2)return!1;this.id++,clearTimeout(this.timeout),clearTimeout(this.loop),(t=this.worker)===null||t===void 0||t.terminate(),this.worker=null,this.busy=!1,this.flow=new Ys,this.lastPixels=null,this.blocked=!1,this.blockedAt=null,this.readFailures=0;let i=document.createElement("canvas");i.width=this.flow.w,i.height=this.flow.h,this.surface=i.getContext("2d",{willReadFrequently:!0}),this.opening=!1,this.cancelWait&&this.cancelWait(),this.cancelWait=null,clearTimeout(this.playCheck),this.requestedSimple=this.simple=this.active=!0,this.previousFrame=-1,this.latency=0;let n=this.id;this.stream.getVideoTracks()[0].onended=()=>{n===this.id&&this.onError("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")};let s=this.id;return clearTimeout(this.frameWatch),this.frameWatch=setTimeout(()=>{s===this.id&&this.simple&&(this.stop(),this.onError("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762\uFF08\u9996\u5E27\u8D85\u65F6\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"))},1e4),this.capture(this.id),!0}playVideo(){let e=this.video;e.muted=!0,e.playsInline=!0;let t=e.play();t&&t.catch&&t.catch(()=>{})}async start(e=!1,t=!1){this.stop(),this.requestedSimple=e,this.requestedBasic=t,this.opening=!0;let i=this.id,n=o=>{i===this.id&&this.onStatus&&this.onStatus(o)},s=o=>{i===this.id&&(this.stop(),this.onError(o))};if(window.isSecureContext===!1)return s("\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7684 HTTPS \u7F51\u5740\uFF0C\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u7533\u8BF7\u6444\u50CF\u5934\u3002");let a=document.permissionsPolicy||document.featurePolicy;if(a&&a.allowsFeature&&!a.allowsFeature("camera"))return s("\u5F53\u524D\u9875\u9762\u7981\u6B62\u8C03\u7528\u6444\u50CF\u5934\u3002\u8BF7\u5728 Chrome \u72EC\u7ACB\u6807\u7B7E\u9875\u6253\u5F00\u6E38\u620F\u3002");if(!_g())return s("\u6B64\u6D4F\u89C8\u5668\u6CA1\u6709\u63D0\u4F9B\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u7528 Chrome \u6253\u5F00\u6E38\u620F\u7F51\u5740\u3002");try{n("\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934 \xB7 \u8BF7\u5728\u5F39\u7A97\u4E2D\u5141\u8BB8");let o=async d=>{let f=await vg({audio:!1,video:d});return i!==this.id?(f.getTracks().forEach(g=>g.stop()),null):f},c=()=>{i!==this.id||this.stream||(n("\u4ECD\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u54CD\u5E94 \xB7 \u672A\u5F39\u7A97\u53EF\u8BD5\u9ED8\u8BA4\u955C\u5934"),this.onPrompt&&this.onPrompt("pending"),navigator.permissions&&navigator.permissions.query&&navigator.permissions.query({name:"camera"}).then(d=>{if(!(i!==this.id||this.stream)){if(d.state==="denied")return s("\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u5B89\u5353\u5E94\u7528\u6743\u9650\u548C\u6D4F\u89C8\u5668\u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u76F8\u673A\u3002");d.state==="granted"&&n("\u7F51\u7AD9\u6743\u9650\u5DF2\u5141\u8BB8 \xB7 \u7B49\u5F85\u7CFB\u7EDF\u6253\u5F00\u955C\u5934")}}).catch(()=>{}))};this.hint=setTimeout(c,4500);let l;try{l=await o(t?!0:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}})}catch(d){if(i!==this.id)return;if(!t&&["OverconstrainedError","ConstraintNotSatisfiedError","NotFoundError","TypeError","NotReadableError","AbortError"].includes(d.name))n("\u524D\u7F6E\u955C\u5934\u6CA1\u6709\u5C31\u7EEA \xB7 \u6B63\u5728\u5C1D\u8BD5\u9ED8\u8BA4\u955C\u5934"),l=await o(!0);else throw d}if(!l)return;if(i===this.id&&clearTimeout(this.hint),i!==this.id){l.getTracks().forEach(d=>d.stop());return}this.stream=l,this.onPrompt&&this.onPrompt("stream"),n("\u5DF2\u62FF\u5230\u6444\u50CF\u5934\uFF0C\u6B63\u5728\u6253\u5F00\u753B\u9762\u2026");try{this.video.srcObject=l}catch(d){}if(this.video.srcObject!==l)try{this.video.src=URL.createObjectURL(l)}catch(d){}if(document.hidden&&this.suspend(!0),l.getVideoTracks()[0].onended=()=>s("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"),this.playVideo(),await new Promise((d,p)=>{this.cancelWait=d;let f=0,g=()=>{if(i!==this.id)return d();if(!document.hidden){if(this.video.readyState>=2&&this.video.videoWidth>0&&!this.video.paused)return d();if(f+=150,f===3e3&&this.onPrompt&&this.onPrompt("play"),f>=15e3)return p(new Error("\u955C\u5934\u5DF2\u6388\u6743\uFF0C\u4F46\u6CA1\u6709\u9001\u6765\u753B\u9762\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u76F8\u673A\u7684\u5E94\u7528\uFF0C\u518D\u8BD5\u9ED8\u8BA4\u955C\u5934\u3002"))}this.playCheck=setTimeout(g,150)};g()}),i!==this.id)return;if(this.cancelWait=null,this.opening=!1,e||typeof createImageBitmap!="function")return this.useSimple()?void 0:s("\u6444\u50CF\u5934\u753B\u9762\u672A\u5C31\u7EEA\uFF0C\u514D\u6821\u51C6\u6A21\u5F0F\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002");n("\u6B63\u5728\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026"),this.timeout=setTimeout(()=>s("\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u8D85\u65F6\uFF08worker \u672A\u5C31\u7EEA\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),15e3);let h=globalThis.rallyVision?globalThis.rallyVision():void 0,u=this.worker=new Worker(h&&h.worker||"src/pose-worker.js");u.onerror=d=>s("\u52A8\u4F5C\u8BC6\u522B\u542F\u52A8\u5931\u8D25"+(d&&d.message?"\uFF08"+d.message+"\uFF09":"")+"\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002"),u.onmessage=({data:d})=>{if(i!==this.id)return;if(d.error){console.error(d.error),s("\u59FF\u6001\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF08"+String(d.error).slice(0,120)+"\uFF09\u3002\u8BF7\u6539\u7528\u514D\u6821\u51C6\u5F00\u6253\u6216\u89E6\u5C4F\u6E38\u73A9\u3002");return}if(d.ready){clearTimeout(this.timeout),this.active=!0,this.latency=0,this.fps=0,this.frameAt=performance.now(),this.previousFrame=-1,this.capture(i);return}if(this.busy=!1,document.hidden)return;let p=performance.now();this.latency=this.latency*.8+(p-d.stamp)*.2,this.fps=.85*this.fps+.15*(1e3/Math.max(p-this.frameAt,16)),this.frameAt=p;let f=this.video.videoWidth/this.video.videoHeight,g=Rh(d.lm,this.hand,f),m=Rh(d.lm,-this.hand,f),v=this.reader.read(g,d.stamp,this.compact);this.onFrame({lm:d.lm,a:g,other:m,swing:v,stamp:d.stamp,now:p})},u.postMessage({init:!0,assets:h})}catch(o){let c={NotAllowedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",PermissionDeniedError:"\u672A\u83B7\u5F97\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5\uFF0C\u6216\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",DevicesNotFoundError:"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotReadableError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",TrackStartError:"\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\uFF0C\u53EF\u80FD\u88AB\u5176\u4ED6\u7A0B\u5E8F\u5360\u7528\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\u3002",NotSupportedError:"\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u63A5\u53E3\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002"}[o.name];s(c||"\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\uFF1A"+(o.step?o.step+"\u8D85\u65F6":o.message||"\u672A\u77E5\u9519\u8BEF")+"\uFF08"+(o.name||"Error")+"\uFF09\u3002\u8BF7\u6539\u7528\u89E6\u5C4F\u6E38\u73A9\uFF0C\u6216\u6362 Chrome \u6253\u5F00\u3002")}}async capture(e){if(e!==this.id)return;this.loop=setTimeout(()=>this.capture(e),16);let t=this.video;if(document.hidden||this.busy||t.readyState<2||this.previousFrame===t.currentTime)return;this.previousFrame=t.currentTime,this.busy=!0;let i=performance.now();try{if(this.simple){let{w:s,h:a}=this.flow;this.surface.drawImage(t,0,0,s,a);let o=this.surface.getImageData(0,0,s,a).data;this.readFailures=0;let c=this.stream.getVideoTracks()[0],l=0,h=!this.lastPixels;for(let f=0;f<o.length;f+=4)o[f]+o[f+1]+o[f+2]>54&&l++,!h&&(o[f]!==this.lastPixels[f]||o[f+1]!==this.lastPixels[f+1]||o[f+2]!==this.lastPixels[f+2])&&(h=!0);h&&(this.changedAt=i),this.lastPixels=o;let u=l<s*a*.01,d=i-this.changedAt>6e3;if(c.muted||!c.enabled||u||d){this.busy=!1,this.blocked=!0,this.blockedAt==null&&(this.blockedAt=i),i-this.blockedAt>1100&&this.onError((d?"\u6444\u50CF\u5934\u753B\u9762\u5DF2\u51BB\u7ED3\u3002":"\u6444\u50CF\u5934\u5173\u95ED\u6216\u753B\u9762\u8FC7\u6697\u3002")+"\u8BF7\u6253\u5F00\u6444\u50CF\u5934\u5F00\u5173\u3001\u79FB\u5F00\u906E\u6321\uFF0C\u518D\u91CD\u8BD5\u8FDE\u63A5\u3002");return}this.blocked&&(this.flow=new Ys(s,a)),this.blocked=!1,this.blockedAt=null;let p=this.flow.read(o,i,this.compact);clearTimeout(this.frameWatch),this.busy=!1,this.onFrame({simple:!0,swing:p,activity:this.flow.activity,now:i});return}let n=await createImageBitmap(t);if(e!==this.id){n.close();return}if(document.hidden){n.close(),this.busy=!1;return}this.worker.postMessage({frame:n,stamp:i},[n])}catch(n){e===this.id&&(this.busy=!1,this.simple&&++this.readFailures>=5&&this.onError("\u65E0\u6CD5\u8BFB\u53D6\u6444\u50CF\u5934\u753B\u9762\uFF0C\u8BF7\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173\u540E\u91CD\u8BD5\u3002"))}}};var ol=class{constructor(){this.enabled=!0,this.court=0}unlock(){if(!(!this.enabled||!window.AudioContext)){if(!this.ctx){let e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=this.master=e.createGain();t.gain.value=.58;let i=e.createDynamicsCompressor();t.connect(i),i.connect(e.destination);let s=(this.noise=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate)).getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}mute(e){this.enabled=!e,this.master&&this.master.gain.setTargetAtTime(e?0:.58,this.ctx.currentTime,.022)}tick(e,t,i,n,s=0,a=0,o=!1){if(!this.ctx||!this.enabled)return;let c=this.ctx,l=c.currentTime+s,h=c.createStereoPanner(),u=c.createGain();h.pan.value=Math.max(-.8,Math.min(.8,a*.14)),u.connect(h),h.connect(this.master),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(n,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+i);let d=o?c.createBufferSource():c.createOscillator(),p=d.frequency;if(o){d.buffer=this.noise;let f=c.createBiquadFilter();f.type="bandpass",f.Q.value=.75,d.connect(f),f.connect(u),p=f.frequency}else d.connect(u);p.setValueAtTime(e,l),p.exponentialRampToValueAtTime(t,l+i),d.start(l),d.stop(l+i+.01)}play(e,t={}){if(!(!this.enabled||!this.ctx)){if(e==="hit"){let i=t.position.x,n=(t.side===1?1:.6)*(.24+.88*t.q);if(this.tick(195+t.q*212,81,.143,.7*n,0,i),this.tick(1220+1050*t.q,343,.085,.73*n,0,i,!0),this.tick(658,310,.076,.18*n,.005,i),t.side===1&&(this.tick(246+58*t.q,138,.098,.39*n,0,i),this.tick(2900,740,.027,.53*n,0,i,!0)),t.side===1&&t.q>.5){let s=(t.q-.5)*2;this.tick(172,68,.105,.46*s,0,i),this.tick(3380,950,.042,.34*s,.002,i,!0)}this.court!==1&&this.tick(1050,120,.32,.113*n,this.court===0?.127:.071,-i,!0)}e==="bounce"&&(this.tick(412,117,.131,.29,0,t.x),this.tick(1290,510,.06,.23,0,t.x,!0)),e==="early"&&this.tick(564,2730,.155,.12,0,0,!0),e==="armed"&&this.tick(480,1460,.085,.058,0,0,!0),e==="toss"&&this.tick(218,652,.16,.09),e==="click"&&this.tick(920,530,.078,.16),e==="swap"&&(this.tick(469,2300,.23,.16,0,0,!0),this.tick(681,421,.123,.18,.04)),(e==="fault"||e==="point"&&t.winner===-1)&&this.tick(191,71,.36,.25),e==="point"&&t.winner===1&&(this.tick(540,1610,.41,.21),this.tick(1700,530,.96,.22,0,0,!0),this.court===1&&this.tick(197,414,1.28,.17,.096),this.court===2&&this.tick(1898,1878,.9,.095,.13))}}};async function yp(r,e){let t=document.createElement("canvas");t.width=1600,t.height=1e3;let i=t.getContext("2d"),n=(v,_,x,y,T="white",w="800",I=!1)=>{i.fillStyle=T,i.font=(I?"italic ":"")+w+" "+y+'px "Segoe UI","Microsoft YaHei",sans-serif',i.fillText(v,_,x)},s=[...r].sort((v,_)=>_.stats.best-v.stats.best)[0],a=s.court,o=Wt[a],c=document.querySelectorAll("#covers img")[a];c.decode&&await c.decode().catch(()=>{}),i.fillStyle="#091833",i.fillRect(0,0,1600,1e3),c.naturalWidth&&i.drawImage(c,0,0,1600,900);let l=i.createLinearGradient(0,0,1100,0);l.addColorStop(0,"rgba(4,19,45,.93)"),l.addColorStop(1,"rgba(3,21,57,0)"),i.fillStyle=l,i.fillRect(0,0,1600,900),l=i.createLinearGradient(0,420,0,850),l.addColorStop(0,"rgba(6,21,50,0)"),l.addColorStop(1,"#091833"),i.fillStyle=l,i.fillRect(0,420,1600,480);let h="#dcff40",u="#c5dbef";n("RALLY TRIP    /    \u6325\u62CD\u53BB\u65C5\u884C",80,96,34,h,"900",!0),n(e==="warp"?"\u4E00\u7403\u7A7F\u8D8A":e==="tour"?"\u73AF\u7403\u8D5B\u7EAA\u5FF5":o.name,72,275,106,"white","900",!0),n(e==="tour"?r.map(v=>Wt[v.court].name).join("   /   "):o.en+"    \xB7    "+o.tag,80,349,32);let d=v=>r.reduce((_,x)=>_+x.stats[v],0),p=Math.round(d("hits")*100/Math.max(1,d("tries"))),f=e==="warp"?s.stats.points+"":e==="practice"?s.stats.legalReturns+" / 10":e==="tour"?r.filter(v=>v.won).length+" / "+r.length:s.scores.join(" : ");n(f,75,590,142,h,"900",!0),n(e==="warp"?"\u603B\u5206 \xB7 "+s.stats.streak+" \u8FDE\u51FB \xB7 \u7A7F\u8D8A "+s.stats.portals+" \u6B21":e==="practice"?"\u56DE\u5230\u754C\u5185":e==="tour"?"\u83B7\u80DC\u7AD9\u6570":"\u6700\u7EC8\u6BD4\u5206",84,655,34),(e==="quick"||e==="tour")&&r.filter(v=>v.won).reverse().forEach((v,_)=>{i.save(),i.translate(1440-_*151,609+_%2*21),i.rotate(.24-_*.21),i.shadowBlur=20,i.shadowColor="rgba(0,0,0,.6)",i.shadowOffsetY=10,i.drawImage(Il(v.court),-94,-94,188,188),i.restore()});let g=[e==="practice"?["\u76EE\u6807\u547D\u4E2D",s.stats.targets+" / 6"]:["\u6700\u957F\u76F8\u6301",s.stats.best+" \u62CD"],[e==="practice"?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387",p+"%"],["\u5B8C\u7F8E\u51FB\u7403",d("perfect")+" \u6B21"],["\u6700\u5FEB\u51FA\u7403",Math.max(...r.map(v=>v.stats.fast))+" km/h"]];i.fillStyle="rgba(255,255,255,.33)",i.fillRect(80,740,1440,2),g.forEach(([v,_],x)=>{n(v,84+x*376,816,30,u),n(_,78+x*376,891,58)}),n("TENNIS   /   TRAVEL LOG                                         "+new Date().toLocaleDateString("zh-CN"),80,959,23,u);let m=document.createElement("a");m.download="\u6325\u62CD\u53BB\u65C5\u884C-"+o.name+".png",m.href=t.toDataURL("image/png"),m.click()}function xg(r){let{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o}=r;return{clock:e,t,phase:i,rally:n,winner:s,hitter:a,missed:o,server:r.server,portals:r.stats.portals,ball:r.ball?at({},r.ball):null,p:at({},r.p),cpu:at({},r.cpu),opt:{hand:r.opt.hand},left:99,target:null,incoming:!1}}var ll=class{constructor(){this.reset()}reset(){this.best=null,this.rating=-1,this.pending=[],this.nextTick=0,this.speed=.65,this.paused=!1,this.position=0,this.frames=null}sample(e,t=!1){if(!(!t&&e.clock<this.nextTick))for(this.nextTick=e.clock+1/70,this.pending.push(xg(e));this.pending[0].clock<e.clock-8.8;)this.pending.shift()}event(e,t){if(e==="setup"||e==="fault"){this.pending=[],this.nextTick=0;return}if((e==="hit"||e==="bounce")&&this.sample(t,!0),e==="point"&&t.rally>0&&this.pending.length>1){this.sample(t,!0);let i=t.rally+(t.winner===1?8:0)+(t.reason==="\u5236\u80DC\u5206"?3:0);i>=this.rating&&(this.rating=i,this.best=this.pending.slice())}}play(){var e;return(e=this.best)!==null&&e!==void 0&&e.length?(this.frames=this.best,this.start=this.frames[0].clock,this.duration=this.frames[this.frames.length-1].clock-this.start+.75,this.position=0,this.paused=!1,this.speed=.65,!0):!1}seek(e){this.position=this.duration*pe(e,0,1)}advance(e){this.paused||(this.position+=e*this.speed),this.position>=this.duration&&(this.position=this.duration,this.paused=!0);let t=this.start+this.position,i=0,n=this.frames.length-1;for(;i<n;){let h=i+n+1>>1;this.frames[h].clock<=t?i=h:n=h-1}let s=this.frames[i],a=this.frames[i+1];if(!a)return Ai(at({},s),{t:t-s.clock,clock:t});if(s.phase!==a.phase||s.hitter!==a.hitter)return s;let o=pe((t-s.clock)/Math.max(1e-4,a.clock-s.clock),0,1),c=(h,u)=>h+(u-h)*o,l=(h,u)=>{if(!h||!u)return null;let d=at({},h);for(let p of["x","y","z","dx","dz","wind","step","hitAge","drive"])Number.isFinite(u[p])&&Number.isFinite(h[p])&&(d[p]=c(h[p],u[p]));return d};return Ai(at({},s),{clock:t,t:c(s.t,a.t),p:l(s.p,a.p),cpu:l(s.cpu,a.cpu),ball:l(s.ball,a.ball)})}};var yg={book:"M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",gear:"M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",full:"M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5",moon:"M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z",go:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",check:"M5 12l5 5L20 7",play:"M6 4v16l14-8Z",pause:"M6 5h3v14H6zM15 5h3v14h-3z",close:"M6 6l12 12m0-12L6 18",camera:"M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3",key:"M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8",rotate:"M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z",download:"M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5",retry:"M4 10a8 8 0 1 1 1 7M4 4v6h6",home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"},Zs=r=>'<svg viewBox="0 0 24 24" fill="'+(["pause","play"].includes(r)?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(r==="check"?3:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+yg[r]+'"/></svg>',Qn=r=>"<i>"+Zs(r)+"</i>",K=r=>document.getElementById(r),$e=(r,e,t="secondary",i="")=>'<button class="'+t+'" data-act="'+r+'">'+(i?Qn(i):"")+e+"</button>";function Xe(r,e){let t=K(r);t.textContent!==String(e)&&(t.textContent=e)}function oi(r,e){let t=K(r);t.dataset.html!==e&&(t.innerHTML=e,t.dataset.html=e)}function Lh(r,e){try{var t;return(t=JSON.parse(localStorage.getItem("rt."+r)))!==null&&t!==void 0?t:e}catch(i){return e}}function Dh(r,e){try{localStorage.setItem("rt."+r,JSON.stringify(e))}catch(t){}}var Mp;function Xt(r){K("toast").hidden=!1,Xe("toast",r),clearTimeout(Mp),Mp=setTimeout(()=>K("toast").hidden=!0,2600)}function cl(r,e,t="calview",i={}){let n=K(t);if(!n)return;let s=n.clientWidth,a=n.clientHeight;(n.width!==s*2||n.height!==a*2)&&(n.width=s*2,n.height=a*2);let o=n.getContext("2d"),c=n.width,l=n.height;o.clearRect(0,0,c,l),o.strokeStyle="#ffffff24",o.lineWidth=2;for(let g=-6;t==="calview"&&g<=6;g++)o.beginPath(),o.moveTo(c/2+l*g*.18,0),o.lineTo(c/2+l*g*.18,l),o.stroke(),o.beginPath(),o.moveTo(0,l/2+g*.18*l),o.lineTo(c,l/2+g*.18*l),o.stroke();let h=[[.5,.24],[.4,.44],[.6,.44],[.27,.53],[.72,.53],[.25,.28],[.76,.28],[.425,.89],[.575,.89]],u=[0,11,12,13,14,15,16,23,24].map((g,m)=>{var v;let _=r==null?void 0:r[g];if(!_&&r)return null;let x=_?1-_.x:h[m][0],y=_?_.y:h[m][1];return[c/2+(x-.5)*Math.min(c,l*1.45),l*y,(v=_==null?void 0:_.visibility)!==null&&v!==void 0?v:1]}),d=i.step,p=i.now||performance.now();if(t==="calview"&&(d===1||d===2)){let g=d===1?-1:1;o.save(),o.translate(c/2,l*.5),o.scale(g,1);let m=-c*.3,v=c*.315;if(o.strokeStyle="#dfff6277",o.lineWidth=l*.014,o.lineCap="round",o.setLineDash([l*.026,l*.033]),o.beginPath(),o.moveTo(m,0),o.quadraticCurveTo(0,-l*.23,v,0),o.stroke(),o.setLineDash([]),o.strokeStyle="#e2ff54",o.lineWidth=l*.019,o.beginPath(),o.moveTo(v-l*.059,-l*.071),o.lineTo(v,0),o.lineTo(v-l*.092,l*.037),o.stroke(),!i.still){let _=Math.min(1,p%1570/1170);o.fillStyle="#deff40",o.shadowBlur=13,o.shadowColor="#e5ff65",o.beginPath(),o.arc((1-_)*m+_*v,-.46*l*_*(1-_),.025*l,0,2*Math.PI),o.fill()}o.restore()}let f=u[e===1?6:5];if(r&&f&&f[2]>=.44){let[g,m]=f;if(!i.still){let v=n.trail=(n.trail||[]).filter(_=>p-_.t<240);v.push({x:g,y:m,t:p}),o.save(),o.strokeStyle="#deff54",o.lineCap="round";for(let _=1;_<v.length;_++){let x=v[_-1],y=v[_],T=1-(p-x.t)/240;o.globalAlpha=T*.82,o.lineWidth=l*(.015+.05*T),o.beginPath(),o.moveTo(x.x,x.y),o.lineTo(y.x,y.y),o.stroke()}o.restore()}d===0&&i.hold>0&&(o.lineWidth=l*.017,o.strokeStyle="#e6ff39",o.beginPath(),o.arc(g,m,l*.076,-Math.PI/2,2*Math.PI*i.hold-Math.PI/2),o.stroke())}else n.trail=[];o.lineWidth=.026*l,o.lineCap="round";for(let[g,m]of[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])!u[g]||!u[m]||(o.strokeStyle=r?Math.min(u[g][2],u[m][2])<.44?"#ff955ca8":"#d7f9ff":"#aaccef77",o.beginPath(),o.moveTo(...u[g].slice(0,2)),o.lineTo(...u[m].slice(0,2)),o.stroke());for(let g=0;g<u.length;g++){if(!u[g])continue;let[m,v,_]=u[g];o.fillStyle=r?_<.44?"#ff9267":g===(e===1?6:5)?"#dcff40":"#52dfed":"#bdd4faba",o.beginPath(),o.arc(m,v,l*(g===0?.076:g===5||g===6?.047:.025),0,Math.PI*2),o.fill()}}var be=at({hand:1,hard:!1,guide:!0,slow:!1,compact:!1,lite:!1,still:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0},Lh("options",{}));function Mg(){try{let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"});if(!r)return!0;let e=r.getExtension("WEBGL_debug_renderer_info"),t=e&&/SwiftShader|llvmpipe|software|basic render/i.test(r.getParameter(e.UNMASKED_RENDERER_WEBGL)),i=r.getExtension("WEBGL_lose_context");return i&&i.loseContext(),!!t}catch(r){return!0}}var ki=!1,bp=!1;function zh(){return bp||(bp=!0,ki=Mg()),ki}var hl=Lh("passport",{}),Ct=hl&&typeof hl=="object"&&!Array.isArray(hl)?hl:{};for(let r of["0","1","2"]){if(!(r in Ct))continue;let e=Ct[r];if(!e||typeof e!="object"||Array.isArray(e)){delete Ct[r];continue}for(let t of["plays","wins","best"])Number.isFinite(e[t])||(e[t]=0)}Number.isFinite(Ct.warpBest)||(Ct.warpBest=0);be.hand=be.hand===-1?-1:1;var on=new ol,gl={quick:"\u5FEB\u901F\u8D5B",practice:"\u7EC3\u4E60\u573A",tour:"\u73AF\u7403\u8D5B",warp:"\u4E00\u7403\u7A7F\u8D8A"},st=0,yt="quick",Re="",Ue="home",ze="",J,Te,Ti=[],ea=0,tr=0,Hr=0,Qt=0,li=0,er=!1,ir=!1,Nh="",ln=!1,zt=0,jt=0,sn=null,Gi=!1,Fh=new rl,Js=0,ul=0,Nt=null,ce=new al(K("camera"),Ag,Hh);window.__rallyAssetError=r=>Xt(r);window.__rallyGraphicsBlank=()=>{if(ki||Ue!=="play")return;ki=!0;let r=Te?Te.index:st;_l(),ml(r),Xt("3D\u753B\u9762\u672A\u6E32\u67D3\uFF0C\u5DF2\u5207\u6362\u7B80\u6613\u6A21\u5F0F")};ce.onStatus=r=>{let e=K("calinfo");e&&(e.textContent=r)};ce.onPrompt=r=>{let e=K("cameraHelp");e&&(e.hidden=r==="stream",e.hidden||(e.innerHTML=r==="play"?Ft($e("playVideo","\u70B9\u51FB\u5F00\u542F\u6444\u50CF\u5934\u753B\u9762","primary","camera")):"<p>\u6CA1\u6709\u5F39\u7A97\uFF1F\u8BF7\u68C0\u67E5\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\u3001\u7CFB\u7EDF\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u5730\u5740\u680F\u91CC\u672C\u7AD9\u7684\u6444\u50CF\u5934\u6743\u9650\u3002\u8FD4\u56DE\u540E\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002</p>"+Ft($e("basicCamera","\u8BD5\u7528\u9ED8\u8BA4\u955C\u5934","primary","camera"))))};var ta=()=>matchMedia("(pointer:coarse)").matches?"touch":"keys",ia=()=>ta()==="touch"?"\u6539\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6539\u7528\u6309\u952E",nt=new ll,Ks=!1,rn=0,pl=[],Sp=0;ce.hand=be.hand;ce.compact=be.compact;on.mute(!be.sound);var jr=()=>Wt[st].name,bg=()=>yt==="warp"?"12 \u7403\u6311\u6218 \xB7 \u6BCF\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A\u4E00\u6B21\uFF0C\u5B8C\u7F8E\u51FB\u7403\u989D\u5916\u52A0 80 \u5206":yt==="quick"?"\u5148\u5F97 5 \u5206\u83B7\u80DC \xB7 \u9010\u5206\u8F6E\u6362\u53D1\u7403":yt==="tour"?"\u73AF\u6E38\u4E09\u5EA7\u7403\u573A \xB7 \u6BCF\u7AD9\u5148\u5F97 2 \u5206\u83B7\u80DC":"\u5341\u7403\u7EC3\u4E60 \xB7 \u5148\u63A5\u56DB\u7403\uFF0C\u518D\u7784\u51C6\u516D\u6B21",Sg=()=>Re==="motion"?"\u4F53\u611F":Re==="touch"?"\u89E6\u63A7":"\u6309\u952E",Ft=(...r)=>'<div class="footer">'+r.join("")+"</div>",hi=(r,e)=>'<div class="kicker">'+r+'</div><h2 id="panelTitle">'+e+"</h2>",Tg='<button class="close" data-act="back" aria-label="\u5173\u95ED">'+Qn("close")+"</button>",Vr=(r,e,t,i,n=!1)=>'<button class="option '+(n?"best":"")+'" data-act="'+r+'">'+Qn(e)+"<div><strong>"+t+"</strong><small>"+i+"</small></div>"+Qn("right")+"</button>",$s=r=>Array.from(document.querySelectorAll(r));$s("[data-icon]").forEach(r=>r.innerHTML=Zs(r.dataset.icon));K("venues").innerHTML=Wt.map((r,e)=>'<button data-court="'+e+'" class="venue"><img alt="" src="'+$n("sky"+e+".png")+'">'+Qn("check")+"<b>"+r.name+"</b></button>").join("");function an(r,e=!0){st=(r+3)%3;let t=Wt[st];on.court=st,e&&on.play("swap"),$s("#covers img").forEach((i,n)=>i.classList.toggle("selected",n===st)),$s(".venue").forEach((i,n)=>{i.classList.toggle("selected",n===st),i.setAttribute("aria-pressed",n===st)}),Xe("courtNo","0"+(st+1)),Xe("courtEn",t.en),Xe("courtName",t.name),Xe("place",t.tag),Xe("time",t.time+"  "+t.zone),K("sun").innerHTML=Zs(st===1?"moon":"sun"),K("heroText").classList.remove("arrive"),K("heroText").offsetWidth,K("heroText").classList.add("arrive")}function kh(r){yt=r,$s("[data-mode]").forEach(e=>{e.classList.toggle("selected",e.dataset.mode===r),e.setAttribute("aria-pressed",e.dataset.mode===r)}),K("start").querySelector("strong").textContent=r==="warp"?"\u5F00\u542F\u7A7F\u8D8A":r==="tour"?"\u51FA\u53D1\u73AF\u6E38":r==="practice"?"\u5F00\u59CB\u7EC3\u4E60":"\u5F00\u59CB\u6BD4\u8D5B"}function Qs(){Dh("options",be),ce.hand=be.hand,ce.compact=be.compact,on.mute(!be.sound),document.querySelector('[data-icon="sound"]').innerHTML=Zs(be.sound?"sound":"mute"),K("game").classList.toggle("still",be.still)}an(0,!1);kh("quick");Qs();window.__rallyReady&&window.__rallyReady();function ui(r,e,t=!1,i=!0){var n;Yr(),K("mirror")&&(K("mirror").srcObject=null);let s=K("dialog");ze=r,K("veil").hidden=!1,K("home").inert=!0,K("stage").inert=!0,s.innerHTML=(i?Tg:"")+e,s.classList.toggle("wide",t),s.setAttribute("aria-labelledby","panelTitle"),s.scrollTop=0,(n=s.querySelector(".primary,.option"))===null||n===void 0||n.focus({preventScroll:!0})}function qr(){Yr(),K("mirror")&&(K("mirror").srcObject=null),ze="",K("veil").hidden=!0,K("dialog").innerHTML="",K("home").inert=!1,K("stage").inert=!1,K("cursor").hidden=!0}function fl(){zh();let r=matchMedia("(pointer:coarse)").matches;ui("input",hi(gl[yt]+"   /   "+Wt[st].en,"\u9009\u62E9\u64CD\u4F5C\u65B9\u5F0F")+"<p>"+jr()+"\u3000\xB7\u3000"+bg()+"</p>"+Vr("simple","camera","\u514D\u6821\u51C6\u5F00\u6253","\u6444\u50CF\u5934\u611F\u5E94\u52A8\u4F5C \xB7 \u7EFF\u5708\u4EAE\u65F6\u6325\u624B\uFF0C\u4E0D\u7528\u4E3E\u624B\u6216\u8BD5\u6325",!0)+Vr("motion","camera","\u7CBE\u51C6\u4F53\u611F","\u8BC6\u522B\u4EBA\u4F53\u9AA8\u67B6 \xB7 \u652F\u6301\u5DE6\u53F3\u624B\u548C\u9694\u7A7A\u64CD\u4F5C",!1)+Vr("direct","key",r?"\u89E6\u5C4F\u6E38\u73A9":"\u952E\u76D8 / \u9F20\u6807",r?"\u8F7B\u89E6\u629B\u7403\uFF0C\u70B9\u51FB\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u9009\u62E9\u51FB\u7403\u65B9\u5411":"\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u51FB\u5411\u5DE6\u3001\u4E2D\u3001\u53F3")+'<div class="line"><span>\u60EF\u7528\u624B</span>'+Tp("hand","\u5DE6\u624B","\u53F3\u624B")+"</div>"+(yt==="warp"?'<div class="line">\u4E2A\u4EBA\u6700\u9AD8\u5206 <strong>'+Number(Ct.warpBest||0)+"</strong></div>":yt==="practice"?"":'<div class="line"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+Tp("hard","\u8F7B\u677E","\u7ADE\u6280")+"</div>")+'<button class="link" data-act="help">\u67E5\u770B\u73A9\u6CD5 '+Qn("right")+"</button>")}function Tp(r,e,t){let i=r==="hand"?be.hand===1:be[r];return'<div class="pick"><button data-opt="'+r+'" data-value="0" class="'+(i?"":"selected")+'">'+e+'</button><button data-opt="'+r+'" data-value="1" class="'+(i?"selected":"")+'">'+t+"</button></div>"}function Ep(){zh();let r=(e,t,i)=>'<div class="line"><div>'+t+"<small>"+i+'</small></div><button class="toggle '+(be[e]?"on":"")+'" aria-label="'+t+'" aria-pressed="'+be[e]+'" data-opt="'+e+'"></button></div>';ui("settings",hi("SETTINGS","\u504F\u597D\u8BBE\u7F6E")+r("sound","\u6E38\u620F\u97F3\u6548","\u51FB\u7403\u3001\u843D\u5730\u4E0E\u5F97\u5206\u53CD\u9988")+r("guide","\u8F85\u52A9\u63D0\u793A","\u663E\u793A\u843D\u70B9\u3001\u65F6\u673A\u5708\u548C\u8282\u594F\u6761")+r("slow","\u6162\u901F\u6765\u7403","\u964D\u4F4E\u98DE\u884C\u901F\u5EA6\uFF0C\u7559\u51FA\u66F4\u591A\u53CD\u5E94\u65F6\u95F4")+r("compact","\u5C0F\u5E45\u6325\u62CD","\u63D0\u9AD8\u77ED\u8DDD\u79BB\u6325\u62CD\u7684\u7075\u654F\u5EA6")+r("still","\u51CF\u5C11\u52A8\u6001\u6548\u679C","\u5173\u95ED\u955C\u5934\u63A8\u8FDB\u3001\u73AF\u5883\u7C92\u5B50\u548C\u51FB\u7403\u95EA\u5149")+(Ue==="home"&&!ki?r("lite","\u6D41\u7545\u4F18\u5148","\u4F7F\u7528\u9884\u6E32\u67D3\u52A8\u4F5C\uFF0C\u7ED9\u4F53\u611F\u8BC6\u522B\u7559\u51FA\u66F4\u591A\u6027\u80FD"):"")+Ft($e("back","\u5B8C\u6210","primary","check")))}function wg(){Nh=ze,ui("help",hi("HOW TO PLAY","\u7B2C\u4E00\u62CD\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB")+'<div class="guide"><i>1</i><div><b>\u539F\u5730\u7AD9\u597D\uFF0C\u89D2\u8272\u81EA\u52A8\u8FFD\u7403</b><p>\u6B63\u5BF9\u955C\u5934\uFF0C\u7559\u8DB3\u6325\u81C2\u7A7A\u95F4\u3002\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u76F4\u63A5\u611F\u5E94\u753B\u9762\u91CC\u7684\u8FD0\u52A8\uFF0C\u8BF7\u56FA\u5B9A\u955C\u5934\u3001\u907F\u5F00\u8D70\u52A8\u7684\u4EBA\u3002\u300C\u7CBE\u51C6\u4F53\u611F\u300D\u4E3E\u60EF\u7528\u624B\uFF0C\u5411\u5DE6\u3001\u5411\u53F3\u5404\u8BD5\u6325\u4E00\u6B21\u3002</p></div><i>2</i><div><b>\u770B\u7403\u4E0A\u7684\u5706\u5708\uFF0C\u53D8\u7EFF\u65F6\u6325\u62CD</b><p>\u4F53\u611F\u6A21\u5F0F\u81EA\u52A8\u629B\u7403\u3002\u7528\u60EF\u7528\u624B\u4ECE\u4E00\u4FA7\u5411\u53E6\u4E00\u4FA7\u6325\u8FC7\u8EAB\u524D\uFF0C\u53F3\u624B\u6301\u62CD\u65F6\uFF0C\u4ECE\u53F3\u5F80\u5DE6\u662F\u6B63\u624B\uFF0C\u4ECE\u5DE6\u5F80\u53F3\u662F\u53CD\u624B\u3002\u5DE6\u624B\u6301\u62CD\u65F6\u76F8\u53CD\u3002\u53D1\u7403\u7B49\u629B\u7403\u540E\u518D\u6325\u3002\u5FEB\u6325\u6253\u6DF1\uFF0C\u8F7B\u6321\u653E\u77ED\u3002\u659C\u5411\u4E0A\u6325\u6253\u6B63\u5E38\u56DE\u7403\uFF0C\u6301\u7EED\u7AD6\u76F4\u4E0A\u6311\u6253\u9AD8\u7403\uFF0C\u6A2A\u5411\u753B\u5F27\u6253\u5BF9\u89D2\uFF0C\u89E6\u5C4F\u4E5F\u80FD\u4E0A\u5212\u3001\u753B\u5F27\u3002\u767D\u5708\u65F6\u51FB\u7403\u6700\u4F73\uFF0C\u6A59\u5708\u504F\u665A\u3002\u952E\u76D8\u6309\u4F4F Shift \u51FB\u7403\u653E\u77ED\uFF0C\u2191 \u6311\u9AD8\u3002</p></div><i>3</i><div><b>\u63A7\u5236\u7EBF\u8DEF\uFF0C\u8C03\u52A8\u5BF9\u624B</b><p>\u952E\u76D8\u6309\u7A7A\u683C\u629B\u7403\uFF0C\u6309 \u2190\u3001\u7A7A\u683C\u3001\u2192 \u76F4\u63A5\u56DE\u7403\u3002\u9F20\u6807\u6216\u89E6\u5C4F\u53EF\u70B9\u753B\u9762\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u3002\u63D0\u524D\u592A\u591A\u4F1A\u51FA\u754C\uFF0C\u9519\u8FC7\u4E24\u6B21\u53D1\u7403\u4E22\u4E00\u5206\u3002</p></div><i>4</i><div><b>\u56DB\u79CD\u73A9\u6CD5</b><p>\u5FEB\u901F\u8D5B\u62A2 5 \u5206\u3002\u73AF\u7403\u8D5B\u6BCF\u7AD9\u62A2 2 \u5206\uFF0C\u4E09\u7AD9\u8D62\u4E24\u7AD9\u593A\u51A0\u3002\u7EC3\u4E60\u573A\u540E\u516D\u7403\u7784\u51C6\u53D1\u5149\u5706\u3002\u4E00\u7403\u7A7F\u8D8A\u5171 12 \u7403\uFF0C\u6BCF\u8FDE\u56DE 2 \u7403\u6362\u666F\u3002\u6309 Esc \u6216\u53F3\u4E0A\u89D2\u6309\u94AE\u6682\u505C\uFF0C\u7CBE\u51C6\u4F53\u611F\u8FD8\u53EF\u53CC\u624B\u4E3E\u8FC7\u80A9\u4E00\u79D2\u6682\u505C\u3002</p></div></div>'+Ft($e("back","\u77E5\u9053\u4E86","primary","check")))}function Eg(){let r=Wt.map((t,i)=>{let n=Ct[i];return'<div class="stamp '+(n?n.wins?"done":"":"dim")+'"><div class="stampView"><img class="stampSky" src="'+$n("sky"+i+".png")+'" alt="">'+(n!=null&&n.wins?Ll(i):"")+"</div><b>"+t.name+"</b><small>"+(n?(n.wins?"\u5DF2\u96C6\u7AE0 \xB7 "+n.wins+" \u80DC":"\u5DF2\u5230\u8BBF")+(n.best?"<br>\u6700\u957F "+n.best+" \u62CD":""):"\u5C1A\u672A\u5230\u8BBF")+"</small></div>"}).join(""),e=Wt.filter((t,i)=>{var n;return(n=Ct[i])===null||n===void 0?void 0:n.wins}).length;ui("passport",hi("RALLY TRIP   /   PASSPORT","\u65C5\u884C\u62A4\u7167")+"<p>\u6536\u96C6\u8FDB\u5EA6 "+e+" / 3\u3000\xB7\u3000"+(e===3?"\u4E09\u5EA7\u7403\u573A\u7684\u7EAA\u5FF5\u7AE0\u90FD\u6536\u9F50\u4E86\uFF01":"\u8D62\u4E0B\u5FEB\u901F\u8D5B\u6216\u73AF\u7403\u8D5B\u4E2D\u7684\u4E00\u7AD9\uFF0C\u6536\u96C6\u5BF9\u5E94\u5370\u7AE0\u3002")+'</p><div class="stamps">'+r+'</div><p class="logNote">\u4E00\u7403\u7A7F\u8D8A\u6700\u9AD8\u5206\u3000<b>'+Number(Ct.warpBest||0)+"</b>\u3000 \xB7\u3000\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>"+Ft($e("back","\u8FD4\u56DE"),$e("goTour","\u53C2\u52A0\u73AF\u7403\u8D5B","primary","go")),!0)}function vl(r){let e=K("hands"),t=r?"\u5173\u95ED\u4F53\u611F":"\u4F53\u611F\u9009\u573A";e.classList.toggle("active",r),e.querySelector("b").innerText=t,e.title=r?"\u5173\u95ED\u6444\u50CF\u5934":"\u7528\u6444\u50CF\u5934\u9694\u7A7A\u9009\u573A",e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",r),K("motionHint").hidden=!r}function zi(r=!1){K("hud").hidden=!1,K("replayHud").hidden=!0,nt.reset(),Ks=!1,qr(),Ue="home",ln=!1,ir=!1,K("portal").hidden=!0,Gi=!1,K("tracker").trail=[],K("tracker").getContext("2d").clearRect(0,0,K("tracker").width,K("tracker").height),r&&ce.active?(Re="motion",li=performance.now(),ce.reader.reset()):(ce.stop(),Re=""),vl(Re==="motion"),K("home").hidden=!1,K("stage").hidden=!0,K("rotate").hidden=!0,J=null,Ti=[],an(st,!1),K("start").focus({preventScroll:!0})}function Gh(){if(ze==="lost"){zi();return}if(ze==="help"){Nh==="input"?fl():Nh==="pause"?ci():qr();return}if(ze==="settings"&&Ue==="play"){ci();return}if(ze==="pause"){Xr();return}if(ze==="cal"||ze==="cameraError"){if(ce.stop(),Gi){zi();return}ln?ci():fl();return}if(ze==="finish"||ze==="error"){zi();return}qr()}function Hh(r){if(ce.stop(),ir=!1,ln=Ue==="play",Ue==="home"&&Re==="motion"&&(Re="",vl(!1),Gi=!0),(J==null?void 0:J.phase)==="end"||Ue==="clip"){Re=ta(),Yr(),ze==="finish"&&na(),Xt(Re==="touch"?"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u89E6\u5C4F\u6E38\u73A9":"\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u53EF\u7EE7\u7EED\u7528\u6309\u952E\u6E38\u73A9");return}let e=ce.requestedSimple,t=e?$e("basicCamera","\u9ED8\u8BA4\u955C\u5934\u91CD\u8BD5","primary","camera"):$e("motion","\u91CD\u65B0\u8FDE\u63A5\u6444\u50CF\u5934","secondary","camera"),i=e?$e("simple","\u91CD\u8BD5\u524D\u7F6E\u955C\u5934","secondary","retry"):$e("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera");ui("cameraError",hi("CAMERA",r.includes("\u6743\u9650")?"\u9700\u8981\u76F8\u673A\u6743\u9650":"\u6444\u50CF\u5934\u672A\u8FDE\u63A5")+'<p id="deviceError"></p>'+Ft(t,i)+Ft(Gi?$e("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):$e("direct",ia(),"secondary","key"))),Xe("deviceError",r.includes("\u6743\u9650")?"\u8BF7\u6253\u5F00\u8BBE\u5907\u6444\u50CF\u5934\u5F00\u5173\uFF0C\u5E76\u5728\u7CFB\u7EDF\u9690\u79C1\u8BBE\u7F6E\u548C\u6D4F\u89C8\u5668\u5730\u5740\u680F\u7684\u7F51\u7AD9\u6743\u9650\u4E2D\u5141\u8BB8\u4F7F\u7528\u6444\u50CF\u5934\u3002":r)}function dl(r=!1){Gi=r,ln=Ue==="play",zt=0,jt=0,er=!1,li=performance.now(),pl=[],ce.reader.gain=1,ui("cal",hi("MOTION   /   "+(be.hand===1?"\u53F3\u624B":"\u5DE6\u624B"),"\u7A7A\u624B\u8BD5\u6325")+'<div class="cal-steps"><b></b><b></b><b></b></div><div class="captureBox"><canvas id="calview"></canvas><video hidden muted autoplay playsinline id="mirror"></video><button class="previewBtn" data-act="preview">\u663E\u793A\u53D6\u666F</button></div><h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p id="calhint">\u8BA9\u80A9\u8180\u548C\u624B\u8155\u5165\u955C\u3002\u770B\u4E0D\u5230\u52A8\u4F5C\u65F6\u53EF\u76F4\u63A5\u514D\u6821\u51C6\u5F00\u6253\u3002</p>'+Ft($e("simple","\u514D\u6821\u51C6\u5F00\u6253","primary","camera"))+Ft(r?$e("home","\u8FD4\u56DE\u9009\u573A","secondary","home"):$e("direct",ia(),"secondary","key"),$e("switchHand","\u5207\u6362\u60EF\u7528\u624B","secondary","retry"))+'<p id="latency" class="sub" style="text-align:center;margin-top:.62em;font-size:.77em">\u4EC5\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u5F55\u5236\u3001\u4E0D\u4E0A\u4F20</p>'),cl(null,be.hand),ce.hand=be.hand,ce.start()}function Oh(r=!1){ln=Ue==="play",Gi=!1,ui("cal",hi("MOTION","\u514D\u6821\u51C6\u5F00\u6253")+'<h3 id="calinfo">\u6B63\u5728\u8FDE\u63A5\u6444\u50CF\u5934\u2026</h3><p>\u5141\u8BB8\u6444\u50CF\u5934\u540E\u76F4\u63A5\u5F00\u59CB\u3002\u4FDD\u6301\u955C\u5934\u7A33\u5B9A\uFF0C\u7EFF\u5708\u4EAE\u65F6\u5728\u80F8\u524D\u6A2A\u5411\u6325\u624B\u3002\u4EC5\u672C\u673A\u5904\u7406\u3002</p><div id="cameraHelp" hidden></div>'+Ft($e("direct",ia(),"secondary","key"))),(r||!ce.useSimple())&&ce.start(!0,r)}function Ag({lm:r,a:e,other:t,swing:i,now:n,simple:s,activity:a}){if(s){if(li=n,ze==="cal"||ze==="lost"){Re="motion",ln||J&&Ue==="play"?(J.opt.motion=!0,Xr(!0)):Wr();return}if(Ue!=="play"||ze||!J||!K("rotate").hidden)return;let p=K("live"),f=Math.max(Math.sqrt(a),(p.level||0)*Math.exp(-(n-(p.last||0))/240));if(p.last=n,p.level=f,p.style.setProperty("--motion",Math.round(f*100)+"%"),!K("tracker").hidden&&ce.surface){let g=K("tracker"),m=g.getContext("2d");m.setTransform(-1,0,0,1,g.width,0),m.drawImage(ce.surface.canvas,0,0,g.width,g.height),m.setTransform(1,0,0,1,0,0)}Bh(i,ce.flow);return}if(ze==="cal"){var o,c;let p=zt===0&&((o=t==null?void 0:t.raise)!==null&&o!==void 0?o:-2)>((c=e==null?void 0:e.raise)!==null&&c!==void 0?c:-2)?-be.hand:be.hand;if(cl(r,p,"calview",{step:zt,now:n,still:be.still,hold:jt?Math.min(1,(n-jt)/480):0}),$s(".cal-steps b").forEach((g,m)=>g.classList.toggle("done",m<zt)),Xe("latency","\u672C\u673A\u8BC6\u522B\u3000\xB7\u3000"+Math.round(ce.fps)+" \u5E27/\u79D2\u3000\xB7\u3000\u5904\u7406 "+Math.round(ce.latency)+" ms"),zt===3)return;if(!e&&!(zt===0&&(t==null?void 0:t.raise)>.18)){zt===0&&(jt=0),Xe("calinfo",r?"\u8BF7\u8BA9\u60EF\u7528\u624B\u548C\u53CC\u80A9\u5B8C\u6574\u5165\u955C":"\u8BF7\u7AD9\u5230\u53D6\u666F\u6846\u4E2D\u592E"),Xe("calhint","\u53EF\u70B9\u300C\u663E\u793A\u53D6\u666F\u300D\u68C0\u67E5\u7AD9\u4F4D\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u514D\u6821\u51C6\u5F00\u6253\u300D\u3002");return}if(zt===0){var l,h;if(Xe("calinfo","\u60EF\u7528\u624B\u4E3E\u5230\u80A9\u8180\u4E0A\u65B9\uFF0C\u4FDD\u6301\u534A\u79D2"),((l=e==null?void 0:e.raise)!==null&&l!==void 0?l:-2)>.18||((h=t==null?void 0:t.raise)!==null&&h!==void 0?h:-2)>.18){if(jt||(jt=n),n-jt>480){var u,d;((u=t==null?void 0:t.raise)!==null&&u!==void 0?u:-2)>((d=e==null?void 0:e.raise)!==null&&d!==void 0?d:-2)&&(be.hand*=-1),Qs(),zt=1,ce.reader.reset(),jt=n,K("dialog").querySelector(".kicker").textContent="MOTION   /   "+(be.hand===1?"\u53F3\u624B":"\u5DE6\u624B")}}else jt=0;return}let f=zt===1?-1:1;if(Xe("calinfo",zt===1?"01 / 02\u3000\u5411\u5DE6\u6325\u62CD \u2190":"02 / 02\u3000\u5411\u53F3\u6325\u62CD \u2192"),Xe("calhint",jt&&n-jt>6100?"\u8BD5\u7740\u52A0\u5FEB\u624B\u8155\u79FB\u52A8\uFF0C\u6CBF\u7BAD\u5934\u6325\u8FC7\u80F8\u524D\u3002":"\u7528"+(be.hand===1?"\u53F3\u624B":"\u5DE6\u624B")+"\u6CBF\u7BAD\u5934\u6325\u8FC7\u8EAB\u524D\uFF0C\u6325\u5B8C\u7A0D\u505C\u3002"),i&&i.dir===f&&n-jt>180&&(pl.push(i.range),zt++,jt=n,on.play("hit",{position:{x:0},side:1,q:.83}),zt===3)){ce.reader.gain=pe(.67/Math.min(...pl),.97,1.34),Xe("calinfo","\u8BD5\u6325\u6210\u529F\uFF01"),Xe("calhint",Gi?"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u6307\u5411\u7403\u573A\u6216\u6309\u94AE\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4\u3002":"\u7EFF\u5708\u4EAE\u8D77\u5C31\u6325\u62CD\u3002\u53CC\u624B\u4E3E\u8FC7\u80A9\u5E76\u4FDD\u6301\u4E00\u79D2\u53EF\u6682\u505C\u3002");let g=ce.id;setTimeout(()=>{ze!=="cal"||zt!==3||g!==ce.id||(Re="motion",li=performance.now(),Gi?zi(!0):ln?(J.opt.motion=!0,J.opt.hand=be.hand,Xr(!0)):Wr())},1270)}return}if(Re==="motion"){if(e?li=n:n-li>260&&!K("cursor").hidden&&Yr(),ze){ze==="lost"?e?(er||(er=n),n-er>840&&(er=!1,Xr(!0))):er=!1:e&&["finish","pause","settings","help","passport"].includes(ze)&&Uh(e,n);return}if(Ue==="home"){e&&Uh(e,n);return}if(Ue==="play"&&n-Sp>40)if(cl(r,be.hand,"tracker",{now:n,still:be.still}),Sp=n,(e==null?void 0:e.raise)>.42&&(t==null?void 0:t.raise)>.42&&Qt<=0){if(rn||(rn=n),n-rn>1e3){rn=0,ci();return}}else rn=0;Ue==="clip"&&e&&Uh(e,n),Ue==="play"&&e&&!rn&&Bh(i,ce.reader)}}var Ap=0;function Bh(r,e){if(!r||!J||J.queued||!K("rotate").hidden)return;if(Qt>0||J.missed||J.left>J.inputLimit||!(J.incoming||J.phase==="toss"&&J.server===1)){e.rearm();return}let t=J.swing(r.dir,r.power,r);ce.simple&&t==="armed"&&(Ap=performance.now()+500)}function Yr(){sn==null||sn.classList.remove("aimed"),sn=null,Fh.reset(performance.now()),K("cursor").hidden=!0}function Uh(r,e){var t;if(document.hidden)return;let i=Fh.move(r,e),n=i.x*innerWidth,s=i.y*innerHeight,a=K("cursor");a.hidden=!1,a.style.left=n+"px",a.style.top=s+"px";let o=(t=document.elementFromPoint(n,s))===null||t===void 0?void 0:t.closest("button");sn!==o&&(sn==null||sn.classList.remove("aimed"),sn=o,o==null||o.classList.add("aimed"));let c=Fh.dwell(o,e);a.style.setProperty("--f",c*100+"%"),c===1&&o.click()}function _l(){var r,e,t;let i=Te,n=K("gl");Te=null,i==null||i.cancelTransition(),n.removeEventListener("webglcontextlost",Cp),n.replaceWith(n.cloneNode()),i==null||(r=i.renderer)===null||r===void 0||r.dispose(),i!=null&&(e=i.renderer)!==null&&e!==void 0&&e.getContext().isContextLost()||i==null||(t=i.renderer)===null||t===void 0||t.forceContextLoss()}function ml(r){Te&&!!Te.lite!==(ki||be.lite)&&_l(),Te||(Te=new il(K("gl"),K("fx"),K("sky"),ki||be.lite),Te.lite||K("gl").addEventListener("webglcontextlost",Cp)),Te.cancelTransition(),K("portal").hidden=!0,Te.setCourt(r),Te.resize(),yt==="warp"&&Te.warm()}function Cp(r){if(r.currentTarget!==K("gl")||!Te||Te.lite)return;r.preventDefault();let e=Te.index;ki=!0,_l(),Ue!=="home"&&(ml(e),Ue==="clip"?(nt.paused=!0,Te.render(nt.advance(0),0,Ai(at({},be),{guide:!1}))):J&&(!ze&&["setup","toss","flight"].includes(J.phase)&&(Qt=Math.max(2,Qt)),Te.render(J,0,be)),tr=performance.now(),Xt("\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F\uFF0C\u6BD4\u8D5B\u8FDB\u5EA6\u5DF2\u4FDD\u7559"))}function Wr(r=!1){zh(),qr(),Ue="play",ln=!1,ir=!1,vl(!1),Gi=!1,nt.reset(),rn=0,Ks=!1,K("tracker").hidden=Re!=="motion"||ce.simple,r||(Ti=[],ea=st),K("home").hidden=!0,K("stage").hidden=!1;try{try{ml(st)}catch(e){if(ki||be.lite)throw e;ki=!0,_l(),ml(st),Xt("\u5DF2\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F")}K("warpTag").hidden=!0}catch(e){console.error(e),ce.stop(),ui("error",hi("GRAPHICS","\u65E0\u6CD5\u5EFA\u7ACB 3D \u753B\u9762")+"<p>\u8BF7\u5728 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u662F\u5426\u5F00\u542F\u3002</p>"+Ft($e("back","\u8FD4\u56DE\u9009\u573A","primary")));return}J=new ca({practice:yt==="practice",warp:yt==="warp",hard:be.hard&&!["practice","warp"].includes(yt),to:yt==="tour"?2:5,hand:be.hand,slow:be.slow,simple:Re==="motion"&&ce.simple,motion:Re==="motion"},Rg),Qt=Re==="motion"?3:1.65,tr=performance.now(),li=tr,Hr=0,K("grade").textContent="",K("grade").dataset.html="",oi("callout",""),K("live").hidden=Re!=="motion",K("touchzones").hidden=Re!=="touch",ce.reader.reset(),ra(),Xh(),Te.render(J,0,be)}function ci(){Ue!=="play"||!J||J.phase==="end"||(ir=!1,ui("pause",hi("PAUSED   /   "+jr(),"\u6BD4\u8D5B\u6682\u505C")+"<p>"+gl[yt]+"\u3000\xB7\u3000"+Sg()+"\u3000\xB7\u3000"+(J.warp?J.stats.points+" \u5206":J.practice?"\u7B2C "+(J.index+1)+" \u7403":J.scores.join(" : "))+"</p>"+Vr("resume","play","\u7EE7\u7EED\u6BD4\u8D5B","\u5012\u6570\u7ED3\u675F\u540E\u6062\u590D\u5F53\u524D\u753B\u9762",!0)+Vr("settings","gear","\u8C03\u6574\u8F85\u52A9","\u97F3\u6548\u3001\u6162\u901F\u7403\u3001\u63D0\u793A\u548C\u7075\u654F\u5EA6")+Vr("change",Re==="motion"?"key":"camera",Re==="motion"?ia():"\u5207\u6362\u5230\u4F53\u611F","\u4FDD\u7559\u5DF2\u6709\u6BD4\u5206\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206")+Ft($e("home","\u9000\u51FA\u6BD4\u8D5B","secondary","home"),$e("help","\u73A9\u6CD5\u8BF4\u660E","secondary","help")),!1,!1))}function Xr(r=!1){if(Re==="motion"&&!ce.active){ce.requestedSimple?Oh(ce.requestedBasic):dl();return}qr(),J.opt.simple=Re==="motion"&&ce.simple,ce.simple&&ce.flow&&ce.flow.rearm(),r&&J.replay(),J.phase!=="end"&&(Qt=["point","fault"].includes(J.phase)?0:3,ir=!1,ln=!1,li=tr=performance.now(),ce.reader.reset(),K("live").hidden=Re!=="motion",K("touchzones").hidden=Re!=="touch",K("tracker").hidden=Re!=="motion"||ce.simple,Ks=!1,rn=0,ra(),Xh(),Te.render(J,0,be))}function Cg(){if(ce.simple){Hh("\u6444\u50CF\u5934\u753B\u9762\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u5F53\u524D\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u8FDE\u955C\u5934\u6216\u5207\u6362\u5230\u89E6\u5C4F\u7EE7\u7EED\u3002");return}ir=!0,er=!1,ui("lost",hi("TRACKING PAUSED","\u6682\u65F6\u770B\u4E0D\u5230\u6325\u62CD\u624B")+"<p>\u6BD4\u5206\u5DF2\u4FDD\u7559\u3002\u8BA9\u80A9\u3001\u8098\u548C\u60EF\u7528\u624B\u91CD\u65B0\u5165\u955C\uFF0C\u7AD9\u7A33\u540E\u81EA\u52A8\u5012\u6570\uFF0C\u91CD\u53D1\u5F53\u524D\u4E00\u5206\u3002</p>"+Ft($e("simple","\u514D\u6821\u51C6\u7EE7\u7EED","primary","camera"))+Ft($e("direct",ia(),"secondary","key"),$e("motion","\u91CD\u65B0\u6821\u51C6","primary","camera"))+$e("home","\u8FD4\u56DE\u9009\u573A","link"),!1,!1)}function wp(){ce.stop(),Re=ta(),Ue==="play"&&J?(J.opt.motion=!1,Xr(!0)):Wr()}function Rg(r,e){if(nt.event(r,J),r==="setup"){Te==null||Te.clear(),Hr=0;return}if(Re==="motion"&&(r==="toss"||r==="hit")&&(ce.reader.overhead=r==="toss"?J.server===1:e.side===-1&&J.p.overhead,(r==="toss"||e.side===-1)&&(ce.reader.rearm(),ce.flow&&ce.flow.rearm())),on.play(r,e),Te.event(r,e,J),r==="end"){Pg();return}if(r==="warp"&&(e.swap&&(an(st+1),Te.transition(st,J,be)),oi("grade","<strong>+"+e.award+"</strong><small>"+(e.swap?"\u7A7F\u8D8A \xB7 "+jr():"\u518D\u56DE\u4E00\u7403\u7A7F\u8D8A")+"</small>"),Hr=J.clock+1.07),r==="reach"&&(oi("grade","<strong>\u5DEE\u4E00\u6B65</strong><small>\u6765\u7403\u8D85\u51FA\u63A5\u7403\u8303\u56F4</small>"),Hr=J.clock+.7),r==="grade"||r==="early"){let t=r==="early"?"\u518D\u7B49\u4E00\u4E0B":{perfect:"\u5B8C\u7F8E\u51FB\u7403",good:"\u597D\u7403",soon:"\u6325\u65E9\u4E86",late:"\u6325\u665A\u4E86"}[e.result],i=r==="early"?"\u7B49\u7403\u9760\u8FD1\u518D\u6325":(e.dir<0?"\u5DE6\u8DEF":e.dir>0?"\u53F3\u8DEF":"\u4E2D\u8DEF")+"\u3000"+J.speed+" km/h",n=r==="early"?"":e.stroke+" \xB7 "+t,s=r==="early"?"":'<span class="pace"><i style="width:'+Math.round(e.power*100)+'%"></i></span><small>'+(Math.abs(e.offset)<25?"\u6B63\u4E2D\u751C\u533A":(e.offset>0?"\u65E9 ":"\u665A ")+Math.abs(e.offset)+" ms")+"\u3000\u529B\u5EA6 "+Math.round(e.power*100)+"%</small>";oi("grade","<strong>"+(n||t)+"</strong><small>"+i+"</small>"+s),Hr=J.clock+.89}if(r==="fault"&&oi("callout",(J.assisted&&e.reason==="\u9519\u8FC7\u629B\u7403"?"\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u6B21\u53EF\u70B9\u7403\u573A":e.reason)+"<small>"+(e.letBall?"\u672C\u6B21\u53D1\u7403\u91CD\u6765":"\u8FD8\u6709\u4E00\u6B21\u53D1\u7403\u673A\u4F1A")+"</small>"),r==="point"){let t=e.winner===1,i=J.warp?t?"\u6311\u6218\u5B8C\u6210":"\u8FDE\u51FB\u4E2D\u65AD":J.practice?e.reason:t?"\u6211\u65B9\u5F97\u5206":"\u5BF9\u624B\u5F97\u5206",n=J.warp?J.stats.points+" \u5206 \xB7 "+J.stats.tries+" / 12":J.practice?J.index+1+" / 10":e.reason+"\u3000\xB7\u3000"+J.scores.join(" : ");e.reason==="\u672A\u63A5\u5230\u7403"&&!J.duel&&(n=J.failures>=2?"\u7403\u843D\u5730\u65F6\u5F00\u59CB\u5F15\u62CD":"\u7B49\u5706\u5708\u53D8\u7EFF\u518D\u6325\u62CD"),oi("callout",(t?"<strong>"+i+"</strong>":i)+"<small>"+n+"</small>")}}function Pg(){var r,e;let t=J.stats,i={court:st,stats:at({},t),scores:[...J.scores],won:J.scores[0]>J.scores[1]};Ti.push(i);let n=(e=Ct[r=st])!==null&&e!==void 0?e:Ct[r]={wins:0,best:0,plays:0};if(n.plays++,n.best=Math.max(n.best,t.best),!J.practice&&!J.warp&&i.won&&n.wins++,J.warp){i.record=t.points>(Ct.warpBest||0),Ct.warpBest=Math.max(t.points,Ct.warpBest||0);for(let a=0;a<=Math.min(2,t.portals);a++){var s;let o=(ea+a)%3;(s=Ct[o])!==null&&s!==void 0||(Ct[o]={wins:0,best:0,plays:0})}}Dh("passport",Ct),na()}function Ig(){let r={ok:"\u6210\u529F",wide:"\u504F\u79BB\u76EE\u6807",out:"\u51FA\u754C\u6216\u4E0B\u7F51",miss:"\u672A\u63A5\u5230"};return'<ol class="drills" aria-label="\u524D\u56DB\u7403\u81EA\u7531\u56DE\u7403\uFF0C\u540E\u516D\u7403\u76EE\u6807\u533A\u7ED3\u679C">'+J.drills.map((t,i)=>{let n=t.target==null?"\u81EA\u7531":["\u5DE6\u8DEF","\u4E2D\u8DEF","\u53F3\u8DEF"][1+t.target],s=t.success?"\u2713":t.outcome==="wide"?"\u504F":t.outcome==="out"?"\u51FA":"\xD7";return'<li class="'+t.outcome+'" aria-label="\u7B2C '+(i+1)+" \u7403\uFF0C"+n+"\uFF0C"+r[t.outcome]+'"><small>'+(i<4?i+1:["\u5DE6","\u4E2D","\u53F3"][1+t.target])+"</small><b>"+s+"</b></li>"}).join("")+'</ol><p class="tip">'+uu(J.drills,Re==="motion")+"</p>"}function na(){let r=Ti[Ti.length-1],e=r.stats,t=yt==="tour",i=t&&Ti.length<3,n=Ti.filter(g=>g.won).length,s=i?[r]:Ti,a=g=>s.reduce((m,v)=>m+v.stats[g],0),o=g=>Math.max(...s.map(m=>m.stats[g])),c=Math.round(a("hits")*100/Math.max(1,a("tries"))),l=J.practice?"\u5341\u7403\u7EC3\u4E60\u5B8C\u6210":r.won?"\u6BD4\u8D5B\u80DC\u5229\uFF01":"\u60DC\u8D25\uFF0C\u518D\u6765\u4E00\u5C40",h=J.practice?e.legalReturns+" / 10":r.scores.join(" : "),u=J.practice?"\u56DE\u5230\u754C\u5185\u3000\xB7\u3000\u5B8C\u7F8E\u51FB\u7403 "+e.perfect+" \u6B21":r.won?"\u5DF2\u6536\u96C6\u300C"+jr()+"\u300D\u5370\u7AE0":"\u5C1D\u8BD5\u628A\u7403\u6253\u5411\u5BF9\u624B\u7684\u53E6\u4E00\u4FA7";t&&!i&&(l=n>=2?"\u73AF\u7403\u51A0\u519B\uFF01":"\u73AF\u7403\u8D5B\u5B8C\u6210",h=n+" : "+(3-n),u=Ti.map(g=>Wt[g.court].name+" "+g.scores.join("\u2013")).join("\u3000")),J.warp&&(l=r.record?"\u7A7F\u8D8A\u65B0\u7EAA\u5F55\uFF01":"\u7A7F\u8D8A\u6311\u6218\u5B8C\u6210",h=e.points+" \u5206",u="\u56DE\u7403\u6210\u529F "+e.legalReturns+" / 12\u3000\xB7\u3000\u7A7F\u8D8A "+e.portals+" \u6B21");let d=(g,m)=>"<div><b>"+g+"</b><span>"+m+"</span></div>",p=!J.warp&&!J.practice?s.filter(g=>g.won):[],f=p.length?'<div class="trophies">'+p.map(g=>Ll(g.court)).join("")+"</div>":"";ui("finish",hi(gl[yt]+"   /   "+jr(),l)+f+'<div class="result"><span>'+h+"</span><p>"+u+'</p></div><div class="stats">'+d(J.warp?e.streak:J.practice?e.targets+"/6":o("best"),J.warp?"\u6700\u9AD8\u8FDE\u51FB":J.practice?"\u76EE\u6807\u547D\u4E2D":"\u6700\u957F\u76F8\u6301")+d(c+"%",J.practice?"\u89E6\u7403\u7387":"\u51FB\u7403\u7387")+d(o("fast"),"\u6700\u5FEB km/h")+"</div>"+(J.practice?Ig():"<p>\u5B8C\u7F8E\u51FB\u7403 "+a("perfect")+" \u6B21"+(i?"\u3000\xB7\u3000\u4E0B\u4E00\u7AD9 "+Wt[(st+1)%3].name:"")+"</p>")+Ft(Re==="motion"&&!ce.simple?$e("lobby","\u4F53\u611F\u9009\u573A","secondary","camera"):$e("home","\u6362\u7403\u573A","secondary","home"),$e(i?"continue":"replay",i?"\u524D\u5F80\u4E0B\u4E00\u7AD9":"\u518D\u6765\u4E00\u5C40","primary",i?"go":"retry"))+'<div class="links">'+(nt.best?$e("watch","\u7CBE\u5F69\u56DE\u653E","link","play"):"")+(Re==="motion"?$e("home","\u5173\u95ED\u4F53\u611F","link","close"):"")+$e("card","\u4FDD\u5B58\u65C5\u884C\u660E\u4FE1\u7247","link","download")+"</div>"+(Re==="motion"&&!ce.simple?'<p class="ghost">\u79FB\u52A8\u60EF\u7528\u624B\u9009\u62E9\uFF0C\u505C\u7559\u4E00\u79D2\u786E\u8BA4</p>':""),!1,!1)}function Lg(){nt.play()&&(qr(),Ue="clip",K("hud").hidden=!0,K("replayHud").hidden=!1,Te.clear(),ra(),Vh(),Xe("speedBtn","0.65\xD7"))}function Vh(){if(Te.cancelTransition(),Te.clear(),yt!=="warp")return;let r=(ea+nt.advance(0).portals)%3;Te.index!==r&&Te.setCourt(r)}function Wh(){Te.index!==st&&Te.setCourt(st),Te.cancelTransition(),Ue="play",K("hud").hidden=!1,K("replayHud").hidden=!0,K("rotate").hidden=!0,Te.clear(),na()}function Rp(){if(nt.position>=nt.duration){nt.seek(0),Vh(),nt.paused=!1;return}nt.paused=!nt.paused}K("scrub").addEventListener("input",r=>{nt.seek(+r.target.value/1e3),Vh()});function Xh(){let r=J,e=r.practice,t=Re==="motion",i=Re==="touch";if(Xe("boardLabel",e?"\u7EC3\u4E60\u573A \xB7 "+Math.min(10,r.index+1)+"/10":(yt==="tour"?"\u7B2C "+(Ti.length+1)+" \u7AD9":"\u5FEB\u901F\u8D5B")+" \xB7 \u62A2 "+r.opt.to+" \u5206"),Xe("name1",e?"\u754C\u5185":"\u6211\u65B9"),Xe("name2",e?"\u76EE\u6807":"\u5BF9\u624B"),Xe("score1",e?r.stats.legalReturns:r.scores[0]),Xe("score2",e?r.stats.targets:r.scores[1]),K("serve1").hidden=e||r.server!==1,K("serve2").hidden=e||r.server!==-1,Xe("statusTop",jr()),Xe("statusBot",e?r.target==null?"\u81EA\u7531\u56DE\u7403":["\u7784\u51C6\u5DE6\u4FA7","\u7784\u51C6\u4E2D\u8DEF","\u7784\u51C6\u53F3\u4FA7"][r.target+1]:r.scores.every(l=>l===r.opt.to-1)?"\u51B3\u80DC\u5206":r.rally>0?"\u76F8\u6301 "+r.rally+" \u62CD":r.server===1?r.fault?"\u4E8C\u53D1":"\u6211\u65B9\u53D1\u7403":"\u5BF9\u624B\u53D1\u7403"),t){let l=performance.now()-li>430;K("live").classList.toggle("flow",!!ce.simple),K("live").classList.toggle("warn",l),Xe("live",l?"\u8BF7\u4FDD\u6301\u5165\u955C":ce.simple?performance.now()<Ap?"\u25CF \u52A8\u4F5C\u611F\u5E94 \xB7 \u5DF2\u8BC6\u522B":"\u25CF  \u52A8\u4F5C\u611F\u5E94":rn?"\u4FDD\u6301\u4E3E\u624B\u6682\u505C":"\u25CF  \u4F53\u611F\u5728\u7EBF")}if(r.warp){let l=r.stats;Xe("boardLabel","\u4E00\u7403\u7A7F\u8D8A \xB7 "+Math.min(l.tries+(r.hitter===1&&r.phase==="flight"&&r.t<r.f.time||r.phase==="point"?0:1),12)+"/12"),Xe("name1","\u5F97\u5206"),Xe("name2","\u7A7F\u8D8A"),Xe("score1",l.points),Xe("score2",l.portals),K("serve1").hidden=K("serve2").hidden=!0,Xe("statusBot",l.tries>=11?"\u6700\u540E\u51B2\u523A":l.combo%2?"\u518D\u56DE 1 \u7403\u7A7F\u8D8A":"\u8FDE\u56DE 2 \u7403\u7A7F\u8D8A"),K("warpTag").hidden=!l.combo,l.combo&&oi("warpTag","\xD7 "+l.combo+"<b>COMBO</b>")}r.clock>=Hr&&oi("grade",""),["point","fault"].includes(r.phase)||oi("callout","");let n="",s=!1,a=r.phase==="toss"&&r.server===1;if(Qt>0&&!["point","fault"].includes(r.phase))oi("callout","<strong>"+Math.ceil(Qt)+"</strong><small>"+(t?ce.simple?"\u7EFF\u5708\u4EAE\u65F6\u6325\u62CD\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A":"\u7A7A\u624B\u6325\u62CD\u3000\xB7\u3000\u81EA\u52A8\u8DD1\u4F4D":i?"\u70B9\u51FB\u5DE6\u3001\u4E2D\u3001\u53F3\u533A\u57DF\u51FB\u7403":"\u2190\u3000\u7A7A\u683C\u3000\u2192\u3000\u63A7\u5236\u7EBF\u8DEF")+"</small>");else if(r.phase==="point"||r.phase==="fault"){let l=Math.max(1,Math.ceil((r.practice?1.12:1.72)-r.t));n=(r.phase==="fault"?"\u91CD\u65B0\u53D1\u7403":"\u81EA\u52A8\u7EE7\u7EED")+" \xB7 "+l+" \u79D2"+(i?"\u3000\u8F7B\u89E6\u8DF3\u8FC7":"")}else if(r.ready)n=t?"\u51C6\u5907\u81EA\u52A8\u629B\u7403":i?"\u8F6E\u5230\u4F60\u53D1\u7403 \xB7 \u8F7B\u89E6\u5C4F\u5E55\u629B\u7403":"\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u629B\u7403",i&&r.t>1.2&&oi("callout","<strong>\u8F6E\u5230\u4F60\u53D1\u7403</strong><small>\u8F7B\u89E6\u7403\u573A\u4EFB\u610F\u4F4D\u7F6E\u629B\u7403</small>");else if((r.incoming||a)&&!r.missed){var o,c;r.queued?n=a?"\u5DF2\u63A5\u6536 \xB7 \u53D1\u7403":r.p.sideHit===r.opt.hand?"\u6B63\u624B \xB7 \u8FCE\u7403":"\u53CD\u624B \xB7 \u8FCE\u7403":r.left<-r.grace?n="\u9519\u8FC7\u51FB\u7403\u70B9":r.timing?(s=!0,n=t?"\u6325\u62CD\uFF01":i?"\u51FB\u7403\uFF01":"\u51FB\u7403\uFF01\u3000\u2190\u3000\u7A7A\u683C\u3000\u2192"):a?n=r.t<.36?r.opt.hand===1?"\u5DE6\u624B\u629B\u7403":"\u53F3\u624B\u629B\u7403":r.opt.hand===1?"\u53F3\u624B\u51C6\u5907\u6263\u51FB":"\u5DE6\u624B\u51C6\u5907\u6263\u51FB":r.left<.89&&be.guide&&(n=(o=r.f)!==null&&o!==void 0&&o.volley?r.intercept.y>1.68?"\u9AD8\u7403 \xB7 \u51C6\u5907\u6263\u6740":"\u7F51\u524D \xB7 \u51C6\u5907\u622A\u51FB":(c=r.f)!==null&&c!==void 0&&c.drop?"\u77ED\u7403 \xB7 \u5411\u524D\u8FFD":r.p.sideHit===r.opt.hand?"\u6B63\u624B\u51C6\u5907":"\u53CD\u624B\u51C6\u5907")}if(t&&ce.simple&&r.missed&&(a||r.incoming)&&(n="\u672A\u63A5\u5230\u6325\u62CD \xB7 \u4E0B\u4E00\u7403\u53EF\u6309\u7A7A\u683C\u6216\u70B9\u7403\u573A"),Xe("instruction",n),K("instruction").classList.toggle("hot",s),K("meter").hidden=!(be.guide&&Qt<=0&&(r.incoming||a)&&!r.missed&&!r.queued&&r.left<.93),!K("meter").hidden){let l=u=>100*pe((.93-u)/1.15,0,1)+"%",h=K("meter").firstElementChild;h.style.left=l(r.window),h.style.width=(r.window+r.grace)/1.15*100+"%",K("meter").lastElementChild.style.left=l(r.left)}}function ra(){Nt=null;let r=innerHeight>innerWidth;K("rotate").hidden=!((Ue==="play"||Ue==="clip")&&!ze&&r),Ue!=="home"&&Te&&(Te.resize(),Ue==="play"&&ze&&J&&Te.render(J,0,be))}function Pp(r){requestAnimationFrame(Pp);try{Dg(r)}catch(e){if(console.error(e),Ue==="clip"){Wh(),Xt("\u56DE\u653E\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5DF2\u8FD4\u56DE\u6210\u7EE9\u9875");return}if(Ue==="play"&&J&&Te&&!ze){if(J.phase==="end"){ui("finish",hi(gl[yt],"\u6BD4\u8D5B\u7ED3\u675F")+"<p>"+J.scores.join(" : ")+"</p>"+Ft($e("home","\u6362\u7403\u573A","secondary","home"),$e("replay","\u518D\u6765\u4E00\u5C40","primary","retry")),!1,!1);return}be.still?(ci(),Xt("\u753B\u9762\u4E2D\u65AD\uFF0C\u7EE7\u7EED\u6BD4\u8D5B\u53EF\u6062\u590D")):(be.still=!0,Te.clear(),Xt("\u5DF2\u5173\u95ED\u7279\u6548\uFF0C\u6BD4\u8D5B\u7EE7\u7EED"))}}}function Dg(r){let e=pe((r-tr)/1e3,0,.1);if(tr=r,Re==="motion"&&ce.active&&ze!=="cal"){let t=r-li;Ue==="home"&&Xe("motionHint",t>700?"\u8BF7\u4FDD\u6301\u5165\u955C\uFF0C\u79BB\u5F00 30 \u79D2\u5C06\u5173\u95ED\u6444\u50CF\u5934":"\u79FB\u52A8\u60EF\u7528\u624B\uFF0C\u505C\u7559\u4E00\u79D2\u9009\u62E9"),t>3e4&&(Ue==="home"||Ue==="clip"||ze)&&(ce.stop(),Re=ta(),vl(!1),Yr(),Ue==="play"&&J&&(J.opt.motion=!1,ze==="finish"?na():ci()),Xt("\u957F\u65F6\u95F4\u672A\u5165\u955C\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"))}if(Ue==="clip"&&K("rotate").hidden){let t=nt.advance(e),i=(ea+t.portals)%3;yt==="warp"&&i!==Te.index&&Te.transition(i,t,be),Te.render(t,nt.paused?0:e*nt.speed,Ai(at({},be),{guide:!1})),K("scrub").value=Math.round(1e3*nt.position/nt.duration),Xe("clipBtn",nt.paused?nt.position>=nt.duration?"\u91CD\u64AD":"\u64AD\u653E":"\u6682\u505C")}if(Ue==="play"&&Te&&J&&!ze&&K("rotate").hidden){if(Re==="motion"&&!ir&&r-li>(ce.simple?3e3:1450)&&J.phase!=="point"){Cg();return}if(Re==="motion"&&ce.simple&&ce.blocked){Xe("live","\u68C0\u67E5\u6444\u50CF\u5934\u5F00\u5173");return}if(Ks=Re==="motion"&&r-li>480&&["toss","flight"].includes(J.phase),Ks){Xe("live",ce.simple?"\u7B49\u5F85\u6444\u50CF\u5934\u753B\u9762":"\u8BF7\u4FDD\u6301\u5165\u955C");return}if(Qt>0)Qt-=e;else{if(Re==="motion"&&J.ready&&J.t>.84&&J.toss(),Re==="motion"&&ce.simple&&ce.flow){let t=ce.flow.takeFallback(performance.now());t&&Bh(t,ce.flow)}J.opt.lag=Re==="motion"?ce.latency:0,J.update(e),(J.phase==="flight"||J.phase==="toss")&&nt.sample(J)}J.phase!=="end"&&(Xh(),Te.render(J,e,be),e>.044?(Js++,ul=0):(Js=Math.max(0,Js-1),ul++),!Te.lite&&Js>19&&Te.quality>.61&&(Te.resize(Te.quality-.2),Js=0),!Te.lite&&ul>360&&Te.quality<.99&&(Te.resize(Math.min(1,Te.quality+.2)),ul=0))}}requestAnimationFrame(Pp);function jh(r){var e,t,i;switch(r){case"viewCamera":ce.simple&&(K("tracker").hidden=!K("tracker").hidden,K("tracker").hidden&&K("tracker").getContext("2d").clearRect(0,0,260,170));break;case"start":Re==="motion"&&ce.active?Wr():fl();break;case"hands":Re==="motion"?zi():dl(!0);break;case"lobby":zi(!0);break;case"home":zi();break;case"prev":an(st-1);break;case"next":an(st+1);break;case"sound":be.sound=!be.sound,Qs(),on.unlock(),Xt(be.sound?"\u97F3\u6548\u5DF2\u5F00\u542F":"\u97F3\u6548\u5DF2\u5173\u95ED");break;case"full":(e=document.fullscreenElement?document.exitFullscreen():(t=(i=document.documentElement).requestFullscreen)===null||t===void 0?void 0:t.call(i))===null||e===void 0||e.catch(()=>Xt("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break;case"settings":Ep();break;case"help":wg();break;case"back":Gh();break;case"passport":Eg();break;case"goTour":kh("tour"),jh("start");break;case"switchHand":be.hand*=-1,Qs(),zt=0,jt=0,pl=[],ce.reader.reset(),Xe("calhint","\u624B\u8155\u3001\u80A9\u8180\u548C\u624B\u8098\u8BF7\u4FDD\u6301\u5728\u753B\u9762\u4E2D\u3002"),K("dialog").querySelector(".kicker").textContent="MOTION   /   "+(be.hand===1?"\u53F3\u624B":"\u5DE6\u624B");break;case"motion":dl(ze==="cameraError"&&Gi);break;case"basicCamera":Oh(!0);break;case"playVideo":ce.playVideo();break;case"simple":Oh();break;case"preview":{let n=K("mirror");if(!n||!ce.stream){Xt("\u8BF7\u5148\u5141\u8BB8\u6444\u50CF\u5934\u8BBF\u95EE");break}n.hidden=!n.hidden,n.srcObject=n.hidden?null:ce.stream,document.querySelector(".previewBtn").textContent=n.hidden?"\u663E\u793A\u53D6\u666F":"\u9690\u85CF\u53D6\u666F";break}case"direct":wp();break;case"change":Re==="motion"?wp():dl();break;case"pause":ci();break;case"resume":Xr();break;case"continue":an(st+1),Wr(!0);break;case"replay":an(ea),Wr();break;case"watch":Lg();break;case"exitClip":Wh();break;case"toggleClip":Rp();break;case"speed":nt.speed=nt.speed===.65?1:nt.speed===1?.35:.65,Xe("speedBtn",nt.speed+"\xD7");break;case"card":yp(Ti,yt).catch(()=>Xt("\u672A\u80FD\u751F\u6210\u660E\u4FE1\u7247\uFF0C\u8BF7\u91CD\u8BD5"));break}}document.addEventListener("click",r=>{let e=r.target.closest("button");if(!e||e.disabled)return;on.unlock(),on.play("click");let t=e.dataset;if(t.court!=null&&an(+t.court),t.mode&&kh(t.mode),t.act&&jh(t.act),t.opt){let i=t.opt;be[i]=t.value!=null?i==="hand"?+t.value?1:-1:!!+t.value:!be[i],J&&(J.opt.slow=be.slow),Qs(),ze==="input"?fl():Ep()}});function Ip(r,e=1,t=!1,i=!1){if(!(!J||Ue!=="play"||ze||!K("rotate").hidden)){if(Qt>0){Qt=0;return}if(["point","fault"].includes(J.phase)){J.t>.43&&J.advance();return}J.swing(r,e,{lift:t,cross:i})}}window.addEventListener("keydown",r=>{if(r.repeat||r.altKey||r.ctrlKey||r.metaKey)return;let e=r.code;if(Ue==="clip"){e==="Escape"&&Wh(),e==="Space"&&(r.preventDefault(),Rp());return}if(e==="Escape"){ze?Gh():Ue==="play"?ci():Re==="motion"&&zi();return}if(ze)return;if(Ue==="home"){(e==="ArrowLeft"||e==="ArrowRight")&&(r.preventDefault(),an(st+(e==="ArrowLeft"?-1:1))),e==="Enter"&&document.activeElement===document.body&&jh("start");return}let t={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:0,ArrowUp:0,KeyS:0}[e];t!=null&&(r.preventDefault(),Ip(t,r.shiftKey?.26:1,e==="ArrowUp")),e==="KeyP"&&ci()});K("stage").addEventListener("pointerdown",r=>{var e;ze||r.isPrimary===!1||r.target.closest("[data-act]")||(Nt={path:[{x:r.clientX,y:-r.clientY}],started:performance.now(),x:r.clientX,y:r.clientY,dir:(e=r.target.closest("button"))===null||e===void 0?void 0:e.dataset.dir})});function qh(r){Nt&&r.isPrimary!==!1&&Nt.path.push({x:r.clientX,y:-r.clientY})}K("stage").addEventListener("pointermove",qh);K("stage").addEventListener("pointerup",r=>{if(qh(r),!Nt||r.isPrimary===!1)return;if(ze||Ue!=="play"||!K("rotate").hidden){Nt=null;return}let e=r.clientX,t=e-Nt.x,{lift:i,cross:n,dir:s}=Ph(Nt.path,Math.max(32,innerHeight*.055)),a=i||n?s:Math.abs(t)>30?Math.sign(t):Nt.dir!=null?Number(Nt.dir):e<innerWidth*.38?-1:e>innerWidth*.62?1:0,o=Math.hypot(t,r.clientY-Nt.y)/innerHeight,c=Math.max(65,performance.now()-Nt.started),l=o<.045?1:.12+.45*pe(o/.34,0,1)+.43*pe(o*600/c,0,1);Nt=null,Ip(a,l,i,n)});K("stage").addEventListener("pointercancel",()=>Nt=null);if(!window.PointerEvent){let r=e=>({isPrimary:!0,clientX:e.clientX,clientY:e.clientY});K("stage").addEventListener("touchstart",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerdown",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),K("stage").addEventListener("touchmove",e=>{e.changedTouches[0]&&qh(e.changedTouches[0])},{passive:!0}),K("stage").addEventListener("touchend",e=>{e.changedTouches[0]&&e.target.dispatchEvent(Object.assign(new Event("pointerup",{bubbles:!0}),r(e.changedTouches[0])))},{passive:!0}),K("stage").addEventListener("touchcancel",()=>Nt=null)}document.addEventListener("visibilitychange",()=>{if(ce.suspend(document.hidden),!!document.hidden){if(Yr(),ze==="cal"){if(ce.opening)return;Gh();return}Ue==="play"&&!ze&&ci(),Ue==="clip"&&(nt.paused=!0),Ue==="home"&&Re==="motion"&&zi()}});window.addEventListener("pagehide",()=>{Nt=null,Ue==="play"&&!ze&&ci(),ce.stop()});window.addEventListener("pageshow",r=>{r.persisted&&(tr=performance.now(),ze==="cal"&&!ce.active?Hh("\u5DF2\u79BB\u5F00\u6444\u50CF\u5934\u9875\u9762\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002"):Re==="motion"&&!ce.active&&(Ue==="home"?zi():J&&J.phase==="end"?(Re=ta(),ze==="finish"&&na()):(!ze||ze==="lost")&&ci()),ra())});window.addEventListener("resize",ra);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
