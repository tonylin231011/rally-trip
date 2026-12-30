const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const server=spawn(process.execPath,['serve.mjs'],{env:{...process.env,RALLY_PORT:'43992'}});
(async()=>{
 const url=await new Promise(resolve=>server.stdout.once('data',s=>resolve(s.toString().match(/http:\/\/[^ ]+/)[0]+'tablet.html')));
 const browser=await chromium.launch({headless:true,executablePath:process.env.RALLY_BROWSER,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 try{
 const p=await browser.newPage({viewport:{width:960,height:600},hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'){errors.push(m.text().slice(0,160));console.log(errors.at(-1))}});
 p.setDefaultTimeout(10000);
 await p.addInitScript(()=>{
   window.Path2D=undefined;
   const add=CanvasGradient.prototype.addColorStop;
   CanvasGradient.prototype.addColorStop=function(x,c){if(/^#[0-9a-f]{8}$/i.test(c))throw Error('unsupported alpha hex');return add.call(this,x,c)};
   const frames=window.requestAnimationFrame;let t=performance.now();
   window.requestAnimationFrame=f=>frames(()=>f(t+=70));
 });
 const act=k=>p.locator('#dialog [data-act="'+k+'"]').first().tap();
 await p.goto(url);
 await p.tap('[data-mode=tour]');await p.tap('#start');await act('direct');
 await p.evaluate(()=>{
   let shots=0;
   const tap=()=>{const el=document.querySelector('#stage');for(let type of ['pointerdown','pointerup'])el.dispatchEvent(new PointerEvent(type,{bubbles:true,isPrimary:true,clientX:shots%2?110:820,clientY:400}));shots++};
   const el=document.querySelector('#instruction');
   let armed=false;
   new MutationObserver(()=>{
     if(el.innerText.includes('抛球'))tap();
     if(el.classList.contains('hot')){if(!armed){armed=true;tap()}}else armed=false;
   }).observe(el,{attributes:true,childList:true,attributeFilter:['class']});
 });
 for(let i=0;i<3;i++){
   await p.waitForSelector('#dialog [data-act=watch]',{timeout:24000});
   console.log('tour',i+1,await p.innerText('#panelTitle'));await act('watch');
   await p.tap('#speedBtn');await p.tap('#clipBtn');
   await p.locator('#scrub').fill('1000');await p.tap('#clipBtn');
   await p.waitForFunction(()=>Number(document.querySelector('#scrub').value)<950);
   await p.tap('#replayHud [data-act=exitClip]');
   if(i<2)await act('continue');
 }
 const download=p.waitForEvent('download');await act('card');console.log('card',(await download).suggestedFilename());
 await act('home');await p.tap('[data-act=passport]');assert.ok(await p.locator('.badge').count()>0);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
