const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const server=spawn(process.execPath,['serve.mjs'],{env:{...process.env,RALLY_PORT:'43987'}});
(async()=>{
 const url=await new Promise(resolve=>server.stdout.once('data',s=>resolve(s.toString().match(/http:\/\/[^ ]+/)[0])));
 const browser=await chromium.launch({headless:true,executablePath:process.env.RALLY_BROWSER,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const scenario of ['tablet','inline','missing','desktop']){
 const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:scenario!=='desktop',deviceScaleFactor:2});
 const errors=[],assets=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>assets.push(r.url().slice(url.length)));
 if(scenario==='inline'){
   await p.route('**/*',r=>r.request().resourceType()==='document'?r.continue():r.abort());
   await p.addInitScript(()=>{window.PointerEvent=undefined});
 }
 if(scenario==='missing')await p.route(/athlete|court\d/,route=>route.abort());
 await p.addInitScript(()=>{
   window.counts=[0,0];window.probes=0;const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(t,...args){if(t.includes('webgl'))window.probes++;return get.call(this,t,...args)};
   const draw=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(img,...args){let m=/athlete(\d)/.exec(img.src||'');if(m)window.counts[+m[1]]++;return draw.call(this,img,...args)};
 });
 await p.goto(scenario==='inline'?url+'tablet.html':url);await p.waitForSelector('.venue',{timeout:6000});
 await p.click('[data-mode=practice]');await p.click('#start');await p.click('[data-act=direct]');
 await p.waitForTimeout(2650);
 const info=await p.evaluate(()=>({counts:window.counts,probes:window.probes,tip:document.querySelector('#instruction').textContent,actors:[.2,.72].map((y,i)=>{
 const c=document.querySelector('#fx'),ctx=c.getContext('2d'),pixels=ctx.getImageData(c.width*.25,c.height*y,c.width*.5,c.height*.19).data;let opaque=0;
 for(let j=3;j<pixels.length;j+=4)if(pixels[j]>220)opaque++;return opaque})}));
 console.log(scenario,info,errors,assets.filter(u=>u.includes('.js?')));
 if(process.env.RALLY_SHOTS)await p.screenshot({path:process.env.RALLY_SHOTS+'/'+scenario+'.jpg'});
 assert.deepEqual(errors,[]);if(scenario!=='desktop'){assert.equal(info.probes,0);assert.ok(info.actors.every(n=>n>300))}
 if(scenario==='inline'){
   assert.equal(assets.length,1);
   await p.touchscreen.tap(512,450);
   await p.setViewportSize({width:800,height:1280});
   await p.setViewportSize({width:1280,height:800});
   await p.waitForTimeout(350);
   assert.deepEqual(errors,[]);
 }
 if(scenario==='tablet')assert.ok(info.counts.every(n=>n>3));
 await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
