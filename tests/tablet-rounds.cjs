const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const server=spawn(process.execPath,['serve.mjs'],{env:{...process.env,RALLY_PORT:'43989'}});
(async()=>{
 const url=await new Promise(resolve=>server.stdout.once('data',s=>resolve(s.toString().match(/http:\/\/[^ ]+/)[0]+'tablet.html')));
 const browser=await chromium.launch({headless:true,executablePath:process.env.RALLY_BROWSER,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 try{
 const p=await browser.newPage({viewport:{width:960,height:600},hasTouch:true,permissions:['camera']});
 const errors=[];p.on('pageerror',e=>{console.log('error',e.stack.slice(0,200));errors.push(e.message)});
 p.setDefaultTimeout(8000);
 await p.addInitScript(()=>{
   const add=CanvasGradient.prototype.addColorStop;
   CanvasGradient.prototype.addColorStop=function(x,c){if(/^#[0-9a-f]{8}$/i.test(c))throw Error('unsupported alpha hex');return add.call(this,x,c)};
   const frames=window.requestAnimationFrame;let t=performance.now();
   window.requestAnimationFrame=f=>frames(now=>f(window.normal?now:(t+=80)));
   window.draws=0;const draw=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(img,...args){if(args.length===8&&[324,168].includes(args[2]))window.draws++;return draw.call(this,img,...args)}
 });
 const act=k=>p.locator('#dialog [data-act="'+k+'"]').first().tap();
 const start=async mode=>{await p.tap('[data-mode='+mode+']');await p.tap('#start');await act('direct')};
 await p.goto(url);await start('practice');
 await p.evaluate(()=>{
   let shots=0;
   window.strokes=[];
   const grade=document.querySelector('#grade');
   new MutationObserver(()=>strokes.push(grade.textContent)).observe(grade,{childList:true});
   const tap=()=>{
     const el=document.querySelector('#stage');
     const path=shots===0?[[470,400],[471,335],[475,260]]:
       shots===1?[[400,400],[465,320],[540,395]]:[[shots%2?110:820,400],[shots%2?110:820,400]];
     path.forEach(([clientX,clientY],i)=>el.dispatchEvent(new PointerEvent(
       i===0?'pointerdown':i===path.length-1?'pointerup':'pointermove',
       {bubbles:true,isPrimary:true,clientX,clientY})));
     shots++;
   };
   window.bot=new MutationObserver(()=>{if(document.querySelector('#instruction').classList.contains('hot'))tap()});
   bot.observe(document.querySelector('#instruction'),{attributes:true,attributeFilter:['class']});
 });
 await p.waitForFunction(()=>document.querySelector('#callout').innerText.includes('回球成功'));
 await p.tap('[data-act=pause]');await act('resume');let n=await p.evaluate(()=>draws);
 await p.waitForFunction(n=>draws>n+16,n);console.log('resumed with actors');
 for(let i=0;i<2;i++){
   await p.waitForSelector('#dialog [data-act=replay]',{timeout:20000});console.log('finished',i+1);
   if(!i)await act('replay');
 }
 const feedback=await p.evaluate(()=>strokes.join(' '));
 assert.match(feedback,/挑高/);assert.match(feedback,/斜线/);
 console.log('touch trajectories verified');
 await act('home');await p.evaluate(()=>{window.normal=true;bot.disconnect()});await p.tap('#start');await act('simple');
 await p.waitForFunction(()=>document.body.innerText.includes('动作感应')).catch(async e=>{console.log((await p.locator('body').innerText()).slice(-280));throw e});
 console.log('camera started');assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
