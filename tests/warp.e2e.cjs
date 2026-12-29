const launch=require('./browser.cjs'),assert=require('assert/strict'),path=require('path');
(async()=>{
 const {page,browser,click,shot,wait,remote}=await launch();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const act=k=>click('#dialog [data-act="'+k+'"]');
 try{
 await wait(710);await shot('startScreen');
 await click('[data-court="1"]');await wait(760);await shot('nightMenu');
 await click('[data-court="2"]');await wait(820);await shot('palaceMenu');
 await click('[data-court="0"]');
 await click('[data-mode="warp"]');await click('#start');await act('direct');
 await page.evaluate(()=>{
   window.log=[];window.swaps=[];let armed=false,last=0,dir=1,venue="";
   window.pilot=setInterval(()=>{
     if(!document.getElementById('veil').hidden||document.getElementById('stage').hidden||!document.getElementById('replayHud').hidden)return;
     const input=document.getElementById('instruction'),label=document.getElementById('statusTop').innerText;
     if(label!==venue){venue=label;window.swaps.push(label)}
     const tap=code=>window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));
     if(input.classList.contains('hot')){
       if(!armed){armed=true;last=performance.now()}
       if(performance.now()-last>222&&last!==Infinity){
          dir*=-1;
          const key=dir>0?'ArrowLeft':'ArrowRight';
          window.log.push(key);tap(key);last=Infinity;
       }
     }else armed=false;
   },10);
 });
 await page.waitForSelector('#portal:not([hidden])',{timeout:20000});await wait(100);await shot('warp');
 await wait(700);await shot('warpAfter');
 await wait(5000);await shot('warpMid');
 await page.waitForSelector('#dialog [data-act="replay"]',{timeout:110000});
 await wait(360);await shot('warpEnd');
 const final=await page.locator('#dialog').innerText();
 console.log(final);console.log(await page.evaluate(()=>[window.log,window.swaps]));
 assert.match(final,/12 \/ 12/);assert.match(final,/穿越 5 次/);
 const [dl]=await Promise.all([page.waitForEvent('download'),act('card')]);await dl.saveAs(path.join(process.env.RALLY_SHOTS||require('os').tmpdir(),'rally-warp.png'));
 await act('watch');await wait(1600);await shot('warpClip');
 await click('#clipBtn');await page.locator('#scrub').fill('630');await wait(450);await shot('warpPause');assert.equal(await page.locator('#portal').isVisible(),false);
 await click('#clipBtn');await wait(1700);await shot('warpPlay');
 await click('#replayHud [data-act=exitClip]');await act('home');
 await click('#start');console.log(await page.locator('#dialog').innerText());await act('back');
 await page.setViewportSize({width:390,height:844});await wait(330);await shot('phone2');
 await page.setViewportSize({width:844,height:390});await wait(330);await shot('narrow');
 assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
 console.log('Warp browser test complete');
 }catch(e){console.log(await page.locator('body').innerText());await shot('failedWarp');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
