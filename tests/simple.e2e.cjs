const launch=require('./browser.cjs'),{attach}=require('./motion.e2e.cjs'),assert=require('node:assert/strict');
(async()=>{
  const t=await launch(),{page,click,act,wait,until,shot,browser,errors,remote}=t;
  try{
    await attach(page);
    await page.evaluate(()=>{
      window.pose(-1);window.opens=0;
      const get=navigator.mediaDevices.getUserMedia;
      navigator.mediaDevices.getUserMedia=()=>{window.opens++;return get()};
    });
    await click('[data-mode=warp]');await click('#start');await wait(370);await shot('newInput');
    if(!process.argv.includes('--direct')){
      await act('motion');await until('请站到取景框中央');await shot('newCal');
      await act('preview');await wait(170);
      assert.equal(await page.locator('#mirror').isVisible(),true);
      await act('preview');
    }else await page.evaluate(()=>{window.Worker=class{constructor(){throw Error('No model available')}}});
    await act('simple');await until('动作感应');
    assert.equal(await page.evaluate(()=>window.opens),1);
    await page.evaluate(()=>window.pose(1));await wait(1100);await shot('newGame');
    for(let i=0;i<4;i++){
      await until('挥拍！',14000);
      await page.evaluate(i=>window.sequence(i%2?[4,3,2,1]:[2,3,4,5],75),i);
      await page.waitForFunction(()=>document.querySelector('#grade').innerText.includes('km/h'),null,{timeout:1800});
      console.log('Shot',i+1,await page.locator('#grade').innerText());
      if(!i)await shot('newHit');
    }
    await page.waitForFunction(()=>document.querySelector('#score2').innerText==='2');
    await page.keyboard.press('Escape');await act('home');
    assert.equal(await page.evaluate(()=>window.testStream.active),false);
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Simple camera passed');
  }catch(e){console.log((await page.locator('body').innerText()).slice(-300));await shot('newFail');throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
