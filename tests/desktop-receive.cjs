// Test a serve, let the point end, then return the opponent's serve.
const launch=require('./browser.cjs'),assert=require('node:assert/strict');
(async()=>{
 const {page,browser,click,act,until,errors}=await launch();
 try{
  await page.evaluate(()=>{
   const canvas=document.createElement('canvas');canvas.width=384;canvas.height=288;
   const ctx=canvas.getContext('2d');
   let x=128,n=0,step=0;
   function draw(){
    if(step){x+=Math.sign(step)*4;step-=Math.sign(step)}
    ctx.fillStyle='#555';ctx.fillRect(0,0,384,288);
    ctx.fillStyle='#888';ctx.fillRect(x,96,28,44);
    ctx.fillStyle=n++%2?'white':'black';ctx.fillRect(0,0,1,1);
   }
   draw();setInterval(draw,33);
   const stream=canvas.captureStream(30);
   navigator.mediaDevices.getUserMedia=async()=>stream;
   window.drive=d=>{step=d*10};
  });
  await click('[data-mode=quick]');await click('#start');await act('simple');
  for(const d of [1,-1]){
   if(d<0)await until('对手发球',20000);
   await until('挥拍！',12000);
   await page.waitForTimeout(170);
   await page.evaluate(d=>window.drive(d),d);
   await page.waitForFunction(()=>document.querySelector('#grade').textContent.includes('km/h'),null,{timeout:2500});
   const grade=await page.innerText('#grade');console.log(grade);
   assert.match(grade,d===1?/发球/:/反手|正手/);
  }
  assert.deepEqual(errors,[]);
 }catch(e){console.log((await page.innerText('body')).slice(-200));throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
