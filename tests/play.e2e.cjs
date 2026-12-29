const launch=require('./browser.cjs'),assert=require('assert/strict'),path=require('path');
(async()=>{
 const {page,browser,click,shot,wait,remote}=await launch();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const act=k=>click('#dialog [data-act="'+k+'"]');
 const show=async()=>console.log((await page.locator('#dialog').innerText()).replaceAll('\n',' '));
 const mode=async name=>{
   await click('[data-mode="'+name+'"]');await click('#start');await act('direct')
 };
 const finish=async()=>page.waitForSelector('#dialog [data-act="replay"],#dialog [data-act="continue"]',{timeout:260000});
 try{
 await page.setViewportSize({width:1280,height:720});
 await click('[data-act=help]');await act('back');await click('[data-act=settings]');
 await click('[data-opt=compact]');await act('back');
 await mode('practice');await wait(2350);
 await page.keyboard.press('Escape');await act('settings');await click('[data-opt=slow]');await act('back');await act('resume');
 await page.evaluate(()=>{
   window.log=[];let armed=false,thrown=false,last=0,dir=1;
   window.pilot=setInterval(()=>{
     if(!document.getElementById('veil').hidden||document.getElementById('stage').hidden||!document.getElementById('replayHud').hidden)return;
     const input=document.getElementById('instruction'),label=document.getElementById('statusBot').innerText;
     const tap=code=>window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));
     if(input.innerText.includes('抛球')&&!thrown){tap('Space');thrown=true}
     if(!input.innerText.includes('抛球'))thrown=false;
     if(input.classList.contains('hot')){
       if(!armed){armed=true;last=performance.now()}
       if(performance.now()-last>245&&last!==Infinity){
          dir*=-1;
          const key=label.includes('左侧')?'ArrowLeft':label.includes('右侧')?'ArrowRight':label.includes('中路')?'Space':dir>0?'ArrowLeft':'ArrowRight';
          window.log.push(key);tap(key);last=Infinity;
       }
     }else armed=false;
   },12);
 });
 await wait(5500);await shot('rally');
 await finish();await wait(340);await shot('practice');assert.equal(await page.locator('.drills .ok').count(),10);await show();
 assert.match(await page.locator('#dialog').innerText(),/回到界内/);
 assert.match(await page.locator('#dialog').innerText(),/6\/6/);
 await act('watch');await wait(1700);await shot('replay');
 await click('#speedBtn');await click('#clipBtn');await page.locator('#scrub').fill('750');await click('#replayHud [data-act=exitClip]');await show();
 const [dl]=await Promise.all([page.waitForEvent('download'),act('card')]);await dl.saveAs(path.join(process.env.RALLY_SHOTS||require('os').tmpdir(),'rally-practice.png'));
 await act('home');await click('[data-act=settings]');await click('[data-opt=slow]');await act('back');
 await mode('tour');
 for(let i=0;i<3;i++){
   await wait(4100);await shot('tour'+i);await finish();await wait(300);await show();await shot('tourresult'+i);
   if(i!==2)await act('continue');else {const [mem]=await Promise.all([page.waitForEvent('download'),act('card')]);await mem.saveAs(path.join(process.env.RALLY_SHOTS||require('os').tmpdir(),'rally-tour.png'))}
 }
 await act('home');await click('[data-act=passport]');await wait(420);await shot('logbook');assert.equal(await page.locator('.stamp .badge').count(),3);await show();await act('back');
 await mode('quick');await finish();await wait(300);await show();await shot('winner');await act('replay');await wait(2700);await page.keyboard.press('Escape');await act('home');
 console.log('User-style shots:',await page.evaluate(()=>window.log.length));assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
 console.log('Browser run complete');
 }catch(e){console.log(await page.locator('body').innerText());await shot('failed');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
