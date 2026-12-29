// Measures local timing in a synthetic motion challenge without screen recording.
// Set RALLY_GPU=1 to allow Chromium to choose the actual graphics device.
const {attach,calibrate}=require('./motion.e2e.cjs');
const launch=require('./browser.cjs');
const fs=require('node:fs');
(async()=>{
  const width=Number(process.env.RALLY_WIDTH||1280),height=Math.round(width*9/16);
  const t=await launch({width,height}),{browser,page,click,until,wait}=t;
  try{
    await attach(page);
    await page.evaluate(()=>{
      window.metrics={render:[],pose:[],latency:[],cuts:[]};
      let rafId,tracking=false,lastCourt='';
      function render(t){
        if(!tracking)return;
        const name=document.getElementById('statusTop').textContent;
        if(lastCourt&&name!==lastCourt)metrics.cuts.push(t);
        lastCourt=name;metrics.render.push(t);
        rafId=requestAnimationFrame(render);
      }
      window.begin=()=>{tracking=true;rafId=requestAnimationFrame(render)};
      window.end=()=>{tracking=false;cancelAnimationFrame(rafId);return metrics};
      const Base=window.Worker;
      window.Worker=class extends Base{
        constructor(...args){
          super(...args);
          this.addEventListener('message',e=>{
            if(!tracking||!Number.isFinite(e.data.stamp))return;
            const t=performance.now();metrics.pose.push(t);metrics.latency.push(t-e.data.stamp);
          });
        }
      };
    });
    await click('[data-mode=warp]');await click('#start');
    const swing=await calibrate({...t,shot:async()=>{}},false);
    const graphics=await page.evaluate(()=>{
      const gl=document.getElementById('gl').getContext('webgl2');
      if(!gl)return 'lite';
      const dbg=gl.getExtension('WEBGL_debug_renderer_info');
      return dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'webgl';
    });
    console.log(graphics);await wait(950);
    await page.evaluate(()=>window.begin());
    for(let i=0;i<12;i++){
      await until('挥拍！',15000);
      await swing(i%2?1:-1);await wait(165);
    }
    await wait(1240);
    const m=await page.evaluate(()=>window.end());
    await page.waitForSelector('#dialog [data-act=replay]');
    const result=await page.locator('#dialog .result').innerText();
    const intervals=a=>a.slice(1).map((v,i)=>v-a[i]);
    const calc=list=>{
      const s=[...list].sort((a,b)=>a-b);
      const round=n=>Math.round(n*10)/10;
      return {n:s.length,mean:round(s.reduce((t,v)=>t+v,0)/s.length),
        median:round(s[Math.floor(s.length*.5)]),p95:round(s[Math.floor(s.length*.95)]),
        worst:round(s.at(-1)),above50:s.filter(t=>t>50).length};
    };
    const fps=a=>Math.round(10000*(a.length-1)/(a.at(-1)-a[0]))/10;
    const data={
      chromium:browser.version(),graphics,viewport:width+'x'+height,result,
      seconds:Math.round((m.render.at(-1)-m.render[0])/100)/10,
      framesPerSecond:fps(m.render),frameMs:calc(intervals(m.render)),
      posePerSecond:fps(m.pose),workerMs:calc(m.latency),
      transitionFrameMs:calc(intervals(m.render).filter((_,i)=>m.cuts.some(t=>Math.abs(m.render[i+1]-t)<300))),
      errors:t.errors,remoteRequests:t.remote
    };
    console.log(JSON.stringify(data,null,2));
    if(process.env.RALLY_REPORT)fs.writeFileSync(process.env.RALLY_REPORT,JSON.stringify(data,null,2)+'\n');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
