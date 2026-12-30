const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const server=spawn(process.execPath,['serve.mjs'],{env:{...process.env,RALLY_PORT:'43990'}});
(async()=>{
 const url=await new Promise(resolve=>server.stdout.once('data',s=>resolve(s.toString().match(/http:\/\/[^ ]+/)[0]+'tablet.html')));
 const browser=await chromium.launch({headless:true,executablePath:process.env.RALLY_BROWSER,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 try{
 const p=await browser.newPage({viewport:{width:960,height:600},hasTouch:true,permissions:['camera']});
 p.on('pageerror',e=>console.log(e.message));
 const act=k=>p.locator('#dialog [data-act="'+k+'"]').first().tap();
 for(const mode of ['basic','delay','denied']){
 await p.goto(url);
 await p.evaluate(mode=>{
 const get=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
 window.attempts=[];
 navigator.mediaDevices.getUserMedia=async config=>{
   attempts.push(config.video);
   if(mode==='denied')throw new DOMException('blocked','NotAllowedError');
   if(mode==='basic'&&config.video!==true)return new Promise(resolve=>window.late=resolve);
   if(mode==='delay')await new Promise(resolve=>setTimeout(resolve,15600));
   return get(config);
 };
 },mode);
 await p.tap('#start');await act('simple');
 if(mode==='basic'){
   await act('basicCamera');
   await p.evaluate(()=>{window.old=document.createElement('canvas').captureStream();window.late(old)});
   assert.equal(await p.evaluate(()=>old.active),false);
 }
 if(mode==='denied'){
   await p.waitForSelector('#deviceError');assert.match(await p.innerText('#deviceError'),/相机/);
 }else{
   await p.waitForFunction(()=>document.body.innerText.includes('动作感应'),null,{timeout:23000}).catch(async e=>{console.log((await p.locator('body').innerText()).slice(-230));throw e});
 }
 console.log(mode,'ok',await p.evaluate(()=>attempts));
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
