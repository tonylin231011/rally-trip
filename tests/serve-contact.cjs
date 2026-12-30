const launch=require('./browser.cjs'),{attach}=require('./motion.e2e.cjs');
const assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
  process.env.RALLY_SITE=require('node:url').pathToFileURL(path.resolve(__dirname,'../tablet.html')).href;
  const {page,browser,click,act,until,errors}=await launch({width:1080,height:720,touch:true});
  try{
    await attach(page);
    await page.evaluate(()=>window.pose(1));
    await click('[data-mode=quick]');await click('#start');await act('simple');
    await until('左手抛球');await until('右手准备扣击');await until('挥拍！');
    const swing=async(seq)=>{
      await page.evaluate(seq=>window.sequence(seq,65),seq);
      await page.waitForFunction(()=>document.getElementById('grade').textContent.includes('km/h'),null,{timeout:1600});
      const feedback=await page.locator('#grade').innerText();console.log(feedback);return feedback;
    };
    assert.match(await swing([2,3,4,5]),/发球/);
    await until('挥拍！',12000);
    assert.match(await swing([4,3,2,1]),/反手/);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
