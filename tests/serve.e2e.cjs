const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const path=require('node:path');
const fs=require('node:fs');
const {createInterface}=require('node:readline');
const root=path.join(__dirname,'..');
const proc=spawn(process.execPath,['serve.mjs'],{cwd:root,windowsHide:true,stdio:['ignore','pipe','inherit'],env:{...process.env,RALLY_PORT:'0'}});
(async()=>{
  try{
    const lines=createInterface({input:proc.stdout});
    const [line]=await once(lines,'line');
    const site=/http:\/\/127\.0\.0\.1:\d+\//.exec(line)[0];
    const home=await fetch(site);assert.equal(home.status,200);
    assert.equal(home.headers.get('permissions-policy'),'camera=(self), microphone=()');
    assert.match(await home.text(),/RALLY TRIP/);
    for(const folder of ['src','assets','vendor','vendor/wasm']){
      for(const name of fs.readdirSync(path.join(root,folder))){
        const f=folder+'/'+name, file=fs.statSync(path.join(root,f));
        if(file.isDirectory()||name.endsWith('.txt'))continue;
        const r=await fetch(site+f,{method:'HEAD'});
        assert.equal(r.status,200,f);assert.equal(+r.headers.get('content-length'),file.size);
      }
    }
    for(const name of ['tests/poses.png','package.json','docs/home.jpg']){
      assert.equal((await fetch(site+name)).status,404);
    }
    const test=spawn(process.execPath,['tests/motion.e2e.cjs','--left'],{cwd:root,stdio:'inherit',windowsHide:true,env:{...process.env,RALLY_SITE:site}});
    const [code]=await once(test,'exit');assert.equal(code,0);
    console.log('Local server and motion test passed');
  }finally{proc.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
