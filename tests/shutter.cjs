const launch=require('./browser.cjs'),assert=require('node:assert/strict');
(async()=>{
 const {page,browser,click,act,until,errors}=await launch();
 try{
  await page.evaluate(()=>{
   const el=document.createElement('canvas');el.width=384;el.height=288;
   const c=el.getContext('2d');
   window.mode='black';let i=0;
   navigator.mediaDevices.getUserMedia=async()=>el.captureStream(30);
   setInterval(()=>{
    c.fillStyle=mode==='black'?'black':'gray';c.fillRect(0,0,384,288);
    if(mode!=='black'){c.fillStyle='white';c.fillRect(mode==='still'?20:20+(i++%10)*14,100,44,50)}
   },33);
  });
  await click('#start');await act('simple');
  await until('画面过暗',8000);console.log('black stream blocked');
  await page.evaluate(()=>window.mode='moving');await act('simple');await until('动作感应');
  await click('#live');
  await page.waitForFunction(()=>!document.querySelector('#tracker').hidden && parseFloat(document.querySelector('#live').style.getPropertyValue('--motion'))>10 && document.querySelector('#tracker').getContext('2d').getImageData(10,10,1,1).data[0]>40);
  await click('#live');assert.ok(await page.locator('#tracker').isHidden());
  console.log('reconnected, meter and preview verified');
  await page.evaluate(()=>window.mode='still');
  await until('画面已冻结',12000);
  assert.deepEqual(errors,[]);console.log('frozen feed blocked');
 }catch(e){console.log((await page.innerText('body')).slice(-225));throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
