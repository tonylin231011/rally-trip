// Optional integration test harness. npm install --no-save playwright
const pw = require('playwright');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const fs = require('node:fs');
async function launch({width=1280,height=720,touch=false,init,record,webgl=false}={}) {
  const browser=await pw.chromium.launch({
    executablePath:process.env.RALLY_BROWSER||undefined,headless:true,
    args:[...(process.env.RALLY_GPU?['--enable-gpu']:['--use-angle=swiftshader','--enable-unsafe-swiftshader']),'--autoplay-policy=no-user-gesture-required','--disable-logging']
  });
  try{
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,
      recordVideo:record?{dir:record,size:{width,height}}:undefined});
    const errors=[],remote=[];
    page.setDefaultTimeout(16000);
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
    page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:'))remote.push(r.url())});
    if(webgl)await page.addInitScript(()=>{
      // Exercise the full 3D code path on headless machines with software GL.
      const get=WebGL2RenderingContext.prototype.getParameter;
      WebGL2RenderingContext.prototype.getParameter=function(k){return k===0x9246?'WebGL test':get.call(this,k)};
    });
    if(init)await init(page);
    const url=process.env.RALLY_SITE||pathToFileURL(path.resolve(__dirname,'../../挥拍去旅行.html')).href;
    if(url.startsWith('file:'))await page.context().setOffline(true);
    await page.goto(url);await page.waitForSelector('.venue');
    const wait=t=>page.waitForTimeout(t);
    const click=s=>page.locator(s).first().click();
    const act=k=>click('#dialog [data-act="'+k+'"]');
    const until=(text,timeout=24000)=>page.waitForFunction(t=>document.body.innerText.includes(t),text,{timeout,polling:20});
    const dir=process.env.RALLY_SHOTS;
    if(dir)fs.mkdirSync(dir,{recursive:true});
    const shot=async n=>dir&&page.screenshot({path:path.join(dir,n+'.jpg'),quality:94,timeout:20000});
    return {page,browser,act,until,wait,click,shot,errors,remote};
  }catch(e){await browser.close();throw e}
}
module.exports=launch;
