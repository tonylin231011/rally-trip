// Synthetic camera integration: only the source frames are replaced.
// All gesture inference, transitions, scoring and cleanup use the shipped code.
const launch=require('./browser.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
async function attach(page,mirror=false){
  const url='data:image/png;base64,'+fs.readFileSync(__dirname+'/poses.png').toString('base64');
  await page.evaluate(async ({url,mirror})=>{
    const image=new Image();image.src=url;await image.decode();
    const el=document.createElement('canvas');el.width=592;el.height=444;
    const ctx=el.getContext('2d');
    if(mirror){ctx.translate(el.width,0);ctx.scale(-1,1)}
    window.pose=n=>{
      if(n<0){ctx.fillStyle='#707070';ctx.fillRect(0,0,592,444);return}
      ctx.drawImage(image,n%3*591,Math.floor(n/3)*443,591,443,0,0,592,444);
    };
    window.pose(0);
    setInterval(()=>{ctx.fillStyle='white';ctx.fillRect(0,0,1,1)},33);
    const stream=window.testStream=el.captureStream(30);
    navigator.mediaDevices.getUserMedia=async()=>stream;
    window.sequence=async (poses,delay)=>{
      for(const n of poses){
        window.pose(n);await new Promise(resolve=>setTimeout(resolve,delay));
      }
    }
  },{url,mirror});
}
async function calibrate(t,mirror){
  const {page,act,until,shot,wait}=t;
  await act('motion');await until('向左挥拍');
  const title=await page.locator('#dialog .kicker').textContent();
  assert.ok(title.includes(mirror?'左手':'右手'),title);
  await shot('cameraCalibration');
  const left=mirror?[4,3,2,1]:[2,3,4,5],right=mirror?[2,3,4,5]:[4,3,2,1];
  const sequence=(poses,delay=80)=>page.evaluate(([p,d])=>window.sequence(p,d),[poses,delay]);
  await sequence([mirror?5:1],950);
  await sequence(left);
  await until('向右挥拍');await wait(780);
  console.log('Camera:',title,await page.locator('#latency').innerText());
  await sequence(right);await until('试挥成功');
  await until('体感在线');
  return (dir,delay=74)=>sequence(dir<0?left:right,delay);
}
async function run(){
  const mirror=process.argv.includes('--left');
  const t=await launch({width:1152,height:648});
  const {page,browser,click,act,until,wait,shot,errors,remote}=t;
  try{
    await attach(page,mirror);
    if(process.env.RALLY_TRACE)await page.evaluate(mirror=>{
      // Diagnostics for the *synthetic* stream only. Record relative motion, not pictures.
      const Base=window.Worker,frames=window.syntheticFrames=[];
      window.Worker=class extends Base{
        constructor(...args){
          super(...args);
          this.addEventListener('message',({data})=>{
            if(!Number.isFinite(data.stamp))return;
            const a=data.lm?.[11],b=data.lm?.[12],w=data.lm?.[mirror?15:16],e=data.lm?.[mirror?13:14];
            const width=a&&b?Math.hypot(a.x-b.x,(a.y-b.y)*.75):0;
            const visible=p=>p&&p.visibility>.44&&p.x>0&&p.x<1&&p.y>0&&p.y<1;
            frames.push({stamp:data.stamp,now:performance.now(),hot:document.getElementById('instruction').classList.contains('hot'),
              m:[a,b,e,w].every(visible)?{width,x:(a.x+b.x)/2-w.x,y:((a.y+b.y)/2-w.y)*.75,z:(a.z+b.z)*.5-w.z,elbow:(a.x+b.x)/2-e.x}:null});
          });
        }
      };
    },mirror);
    await click('[data-mode=warp]');await click('#start');
    await calibrate(t,mirror);
    // Each rising edge can launch exactly one pose sequence. Remain on the same
    // shot until a grade, a miss, or a new cue appears. No match API is used.
    await page.evaluate(mirror=>{
      const instruction=document.getElementById('instruction'),grade=document.getElementById('grade');
      const shots=window.challenge=[],left=mirror?[4,3,2,1]:[2,3,4,5],right=mirror?[2,3,4,5]:[4,3,2,1];
      let hot=false;
      const observe=()=>{
        const active=instruction.classList.contains('hot');
        if(active&&!hot&&shots.length<12){
          const i=shots.length;
          const entry={index:i+1,venue:document.getElementById('statusTop').textContent,
            cue:Math.round(performance.now()),grade:'',direction:0};
          shots.push(entry);
          window.sequence(i%2?right:left,74).then(()=>{entry.duration=Math.round(performance.now())-entry.cue});
        }
        hot=active;
        const row=shots.at(-1),text=grade.textContent;
        if(row&&!row.grade&&text.includes('km/h')){
          row.grade=text;row.direction=text.includes('左路')?-1:text.includes('右路')?1:0;
          row.feedback=Math.round(performance.now())-row.cue;
        }
      };
      const observer=window.cueWatcher=new MutationObserver(observe);
      observer.observe(instruction,{attributes:true,attributeFilter:['class']});
      observer.observe(grade,{subtree:true,childList:true,characterData:true});
      observe();
    },mirror);
    for(const i of [0,2,4]){
      await page.waitForFunction(i=>window.challenge[i]?.grade||window.challenge.length>i+1,i,{timeout:32000});
      await wait(185);await shot('cameraPlay'+i);
    }
    await page.waitForSelector('#dialog [data-act="replay"]',{timeout:105000});await wait(300);
    const shots=await page.evaluate(()=>{window.cueWatcher.disconnect();return window.challenge});
    if(process.env.RALLY_TRACE)fs.writeFileSync(process.env.RALLY_TRACE,JSON.stringify({shots,frames:await page.evaluate(()=>window.syntheticFrames)}));
    const directions=shots.map(s=>s.direction),places=shots.map(s=>s.venue).filter((v,i,a)=>v!==a[i-1]);
    console.table(shots);
    assert.equal(shots.length,12);
    const result=await page.locator('#dialog').innerText();console.log(result.replaceAll('\n',' '));await shot('cameraResult');
    assert.match(result,/回球成功 12 \/ 12/);assert.match(result,/穿越 5 次/);
    assert.deepEqual(directions,Array.from({length:12},(_,i)=>i%2?1:-1));
    assert.equal(places.length,6);
    await act('replay');await until('挥拍！',20000);
    await page.evaluate(()=>window.pose(-1));await until('暂时看不到');await shot('cameraLost');
    await page.evaluate(()=>window.pose(0));await until('体感在线');await wait(330);
    assert.equal(await page.locator('#score1').textContent(),'0');
    await page.keyboard.press('Escape');await act('home');
    assert.equal(await page.evaluate(()=>window.testStream.active),false);
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Verified motion, tracking recovery, stream release and offline operation.');
  }catch(e){console.log((await page.locator('body').innerText()).slice(-350));await shot('motionFailed');throw e}
  finally{await browser.close()}
}
module.exports={attach,calibrate};
if(require.main===module)run().catch(e=>{console.error(e);process.exit(1)});
