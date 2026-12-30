// Tiny, low-contrast hand motion at a low frame rate. Exactly one change
// per shot. No simulated keyboard, pointer or game-state calls after start.
const launch=require('./browser.cjs'),assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 process.env.RALLY_SITE=require('node:url').pathToFileURL(path.resolve(__dirname,'../tablet.html')).href;
 const {page,browser,click,act,until,errors}=await launch({width:1080,height:720,touch:true});
 try{
   await page.evaluate(()=>{
     const canvas=document.createElement('canvas');canvas.width=384;canvas.height=288;
     const ctx=canvas.getContext('2d');
     let phase=0,x=88;
     const draw=()=>{
       ctx.fillStyle='#555';ctx.fillRect(0,0,384,288);
       ctx.fillStyle='#696969';ctx.fillRect(x,108,20,20);
       ctx.fillStyle=phase++%2?'white':'black';ctx.fillRect(0,0,1,1)
     };
     draw();setInterval(draw,125);
     const stream=canvas.captureStream(8);
     navigator.mediaDevices.getUserMedia=async()=>stream;
     window.sweep=()=>{x=384-20-x;draw()};
   });
   await click('[data-mode=quick]');await click('#start');await act('simple');
   await until('右手准备扣击');
   await page.evaluate(()=>window.sweep());
   const grade=async()=>{
     await page.waitForFunction(()=>document.querySelector('#grade').innerText.includes('km/h'),null,{timeout:2500});
     const text=await page.innerText('#grade');console.log(text);return text;
   };
   assert.match(await grade(),/发球/);
   await until('挥拍！',14000);
   await page.waitForTimeout(370);
   await page.evaluate(()=>window.sweep());
   assert.match(await grade(),/正手|反手|扣杀/);
   assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
