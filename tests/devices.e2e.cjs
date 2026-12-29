const launch=require('./browser.cjs'),assert=require('node:assert/strict');
async function devices(){
  const {page,browser,click,act,until,wait,shot,errors,remote}=await launch({width:844,height:390,touch:true});
  try{
    await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('test','NotAllowedError')}});
    await click('#hands');await until('未获得摄像头权限');await shot('blocked');await act('home');
    await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('test','NotFoundError')}});
    await click('#start');await act('motion');await until('没有找到摄像头');
    await act('direct');await until('轻触屏幕');await shot('touchToss');
    await page.touchscreen.tap(420,260);await until('击球！');await wait(185);
    await page.locator('[data-dir="-1"]').tap();await until('左路');await shot('touchShot');
    await page.setViewportSize({width:390,height:844});await until('请横屏游玩');
    const score=await page.locator('#board').innerText();
    await wait(1200);assert.equal(await page.locator('#board').innerText(),score);
    await page.setViewportSize({width:844,height:390});await wait(270);
    await click('[data-act=pause]');await act('change');await until('没有找到摄像头');await act('direct');await until('点击左、中、右区域击球');
    await page.keyboard.press('Escape');await act('home');
    // A late permission resolution after cancellation must release the delayed stream.
    await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=()=>new Promise(resolve=>{
      window.arrive=()=>{const el=document.createElement('canvas');window.lateCamera=el.captureStream(20);resolve(lateCamera)}
    })});
    await click('#start');await act('motion');await until('正在连接摄像头');await act('back');
    await page.evaluate(()=>window.arrive());await wait(120);
    assert.equal(await page.evaluate(()=>window.lateCamera.active),false);
    await act('back');await page.setViewportSize({width:1280,height:720});await wait(330);
    await click('[data-act="settings"]');await click('[data-opt="still"]');await act('back');
    await click('[data-mode="warp"]');await click('#start');await act('direct');
    for(const k of ['ArrowLeft','ArrowRight']){
      await until('击球！');await wait(182);await page.keyboard.press(k);await wait(430);
    }
    await until('霓虹鲸湾');assert.equal(await page.locator('#portal').isVisible(),false);
    await page.keyboard.press('Escape');await act('home');
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Passed denied / missing / late camera, control switch, touch, rotation pause, reduced effects');
  }catch(e){console.log((await page.locator('body').innerText()).slice(-480));await shot('deviceFail');throw e}
  finally{await browser.close()}
}
async function graphics(){
  const {page,browser,click,act,until,wait,shot,errors,remote}=await launch({webgl:true,width:1024,height:576});
  try{
    await click('[data-mode=warp]');await click('#start');await act('direct');
    assert.equal(await page.evaluate(()=>!!document.getElementById('gl').getContext('webgl2')),true);
    // A software WebGL frame can take longer than the whole reaction window.
    // Dispatch on the in-page cue so slow screenshots never delay the next stroke.
    await page.evaluate(()=>{
      const node=document.querySelector('#instruction');
      let n=0,armed=false;
      function hit(){
        if(!node.classList.contains('hot'))armed=false;
        else if(!armed){
          armed=true;
          const code=n++%2?'ArrowLeft':'ArrowRight';
          window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));
        }
      }
      new MutationObserver(hit).observe(node,{attributes:true,attributeFilter:['class']});hit();
    });
    await until('准备挥拍',60000);await shot('webglSnow');
    await until('霓虹鲸湾',75000);await wait(1500);await shot('webglNight');
    await until('金阙秋庭',75000);await wait(1500);await shot('webglGold');
    assert.equal(await page.locator('#score2').textContent(),'2');
    const saved=await page.locator('#score1').textContent();
    await page.evaluate(()=>{
      window.originalSurface=document.getElementById('gl');
      originalSurface.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext();
    });
    await page.waitForFunction(()=>document.getElementById('gl')!==window.originalSurface);
    assert.equal(await page.evaluate(()=>!!document.getElementById('gl').getContext('2d')),true);
    assert.equal(await page.locator('#score1').textContent(),saved);
    assert.equal(await page.locator('#score2').textContent(),'2');
    await wait(510);await shot('gpuRecovery');
    await page.waitForFunction(n=>Number(document.getElementById('score1').textContent)>n,Number(saved),{timeout:15000});
    await page.keyboard.press('Escape');await act('home');
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Passed forced WebGL, mid-rally GPU recovery, retained score and next legal return');
  }catch(e){console.log((await page.locator('body').innerText()).slice(-480));await shot('graphicsFail');throw e}
  finally{await browser.close()}
}
(process.argv.includes('--webgl')?graphics():devices()).catch(e=>{console.error(e);process.exit(1)});
