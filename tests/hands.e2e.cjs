// Input routing test. A virtual worker emits controlled landmarks to target precise UI locations.
// For the actual MediaPipe model and synthetic video, run motion.e2e.cjs instead.
const launch=require('./browser.cjs'),assert=require('node:assert/strict');
(async()=>{
  const t=await launch(),{browser,page,click,until,wait,shot,errors,remote}=t;
  try{
    await page.evaluate(()=>{
      const canvas=document.createElement('canvas');canvas.width=640;canvas.height=480;
      setInterval(()=>canvas.getContext('2d').fillRect(0,0,20,20),32);
      const stream=window.stream=canvas.captureStream(30);
      navigator.mediaDevices.getUserMedia=async()=>stream;
      window.wrist={x:.93,y:.06};
      window.Worker=class{
        postMessage(data){
          if(data.init){setTimeout(()=>this.onmessage({data:{ready:true}}),30);return}
          data.frame.close();
          const p=(x,y)=>({x,y,visibility:.97,z:0}), {x,y}=window.wrist;
          const lm=[],dx=(x-.5)*.24/.69,dy=(.5-y)*.24/.63*4/3;
          lm[0]=p(.5,.19);lm[11]=p(.62,.45);lm[12]=p(.38,.45);
          lm[13]=p(.65,.55);lm[14]=p(.39-dx*.39,.5-dy*.45);
          lm[15]=p(.68,.78);lm[16]=p(.5-dx,.45-dy);lm[23]=p(.57,.85);lm[24]=p(.43,.85);
          setTimeout(()=>this.onmessage({data:{lm,stamp:data.stamp}}),15);
        }
        terminate(){}
      };
    });
    await wait(350);await shot('lobbyHome');
    await click('#hands');await until('向左挥拍');await wait(650);
    const move=async(x,y,ms=100)=>{await page.evaluate(q=>window.wrist=q,{x,y});await wait(ms)};
    for(const x of [.65,.27,.10])await move(x,.36,66);
    await until('向右挥拍');await wait(770);await shot('pointerCal');
    for(const x of [.38,.70,.89])await move(x,.36,66);
    await until('试挥成功');await move(.46,.53);
    await until('移动惯用手，停留一秒选择');
    const aim=async(sel,ms=1500)=>{
      const box=await page.locator(sel).first().boundingBox();
      assert.ok(box,sel);
      await move((box.x+box.width/2)/1280,(box.y+box.height/2)/720,ms);
    };
    await aim('[data-court="1"]',670);await shot('pointerAim');
    await page.waitForFunction(()=>document.getElementById('courtName').textContent==='霓虹鲸湾',null,{timeout:2400});
    await aim('[data-act=next]',2800);assert.equal(await page.locator('#courtName').textContent(),'金阙秋庭');
    await aim('[data-mode="warp"]');assert.equal(await page.locator('[data-mode="warp"]').getAttribute('aria-pressed'),'true');
    await aim('#start');await until('体感在线');await shot('pointerPlay');
    const visibility=hidden=>page.evaluate(hidden=>{
      Object.defineProperty(document,'hidden',{value:hidden,configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
      return window.stream.getVideoTracks()[0].enabled;
    },hidden);
    assert.equal(await visibility(true),false);await until('比赛暂停');
    assert.equal(await visibility(false),true);
    await click('[data-act=resume]');await until('体感在线');await wait(400);
    await page.keyboard.press('Escape');await until('比赛暂停');
    await move(.1,.5,680);await aim('#dialog [data-act=home]');
    assert.equal(await page.evaluate(()=>window.stream.active),false);
    await page.setViewportSize({width:360,height:740});await wait(350);await shot('handsPhone');
    await page.setViewportSize({width:700,height:380});await wait(350);await shot('handsSmall');
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Verified dwell hover, court, next, mode, start, suspend, resume and camera exit');
  }catch(e){console.log(await page.locator('body').innerText());await shot('pointerFail');throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
