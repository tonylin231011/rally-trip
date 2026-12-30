/** Render the animated player atlases. Run after serve.mjs. */
const launch=require('./browser.cjs'),fs=require('fs'),path=require('path');
(async()=>{
 process.env.RALLY_SITE ||= 'http://127.0.0.1:43971/'; const {page,browser}=await launch();
 try{
 const dir=path.resolve(__dirname,'../assets');
 await page.evaluate(async()=>{
   const T=window.THREE=await import('./vendor/three.module.min.js');
   const {Arena}=await import('./src/arena.mjs');
   const {Match}=await import('./src/match.mjs');
   const canvas=document.createElement('canvas'),fx=document.createElement('canvas'),sky=new Image();
   const scene=window.venue=new Arena(canvas,fx,sky);
   window.engine=new Match();scene.software=false;scene.sun.shadow.mapSize.set(1536,1536);
   const cam=scene.cam;cam.aspect=2.4;cam.position.set(0,4.41,21.24);cam.rotation.x=-.207;
   cam.fov=36;cam.updateProjectionMatrix();cam.updateMatrixWorld();
   scene.p.root.visible=scene.cpu.root.visible=false;
   scene.feet.forEach(o=>o.visible=false);
   scene.renderer.setPixelRatio(1);scene.renderer.setSize(2592,1080,false);
 });
 await page.evaluate(()=>{
   const v=venue,T=THREE;v.setCourt(0);
   v.renderer.shadowMap.enabled=false;
   v.scene.children.forEach(o=>{if(!o.isLight)o.visible=false});
   v.renderer.setSize(384,320,false);
   window.actorCam=new T.OrthographicCamera(-1.86,1.86,2.84,-.26,.1,90);
   window.sheet=document.createElement('canvas');sheet.width=4608;sheet.height=4800;
   window.drawPose=(index,player)=>{
     const p=player===0?v.p:v.cpu;
     const side=player===0?1:-1;
     const a={x:0,z:0,dx:0,dz:0,step:0,wind:0,hitAge:5,hitHeight:1.04,side,sideHit:side,serve:false};
     const m={clock:.15*index,phase:'setup',ball:null};
     if(index>=8&&index<32){
       a.dx=index<20?-3.55:3.55;
       a.step=(index-8)%12*Math.PI/6;
     }else if(index>=32&&index<92||index>=100){
       const off=index>=100?index-100:index-32,kind=Math.floor(off/20),f=off%20;
       a.lob=index>=100&&index<140;a.volley=index>=140;
       a.serve=index<92&&kind===2;
       if(a.serve)m.phase='toss';
       a.sideHit=kind%2?-side:side;
       a.swingSide=a.sideHit;
       if(f<7){a.wind=Math.min(1,a.serve?f/3:(f+1)/4);a.drive=Math.max(0,(f-3)/4)}
       else a.hitAge=(f-7)*.043;
     }else if(index>=92){
       m.phase='point';m.winner=side;m.t=.18+(index-92)*.06;
     }
     p.pose(a,m,1);
     v.renderer.render(v.scene,actorCam);
     sheet.getContext('2d').drawImage(v.canvas,index%12*384,Math.floor(index/12)*320);
   };
 });
 for(let p=0;p<2;p++){
   await page.evaluate(p=>{
     venue.p.root.visible=!p;venue.cpu.root.visible=!!p;
     actorCam.position.set(0,p?3.2:7,20);actorCam.lookAt(0,0,0);
     sheet.getContext('2d').clearRect(0,0,4608,4800);
   },p);
   for(let i=0;i<180;i+=10)await page.evaluate(([i,p])=>{
     for(let k=i;k<i+10;k++)drawPose(k,p)
   },[i,p]);
   const raw=Buffer.from((await page.evaluate(()=>sheet.toDataURL())).split(',')[1],'base64');
   const sharp=require('sharp'),base=sharp(raw).resize(3888,4050);
   await base.clone().webp({quality:94}).toFile(path.join(dir,'athlete'+p+'.webp'));
   await sharp(raw).resize(p?2016:3888,p?2100:4050).png({palette:true,colours:224,effort:4}).toFile(path.join(dir,'mobile','athlete'+p+'.png'));
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
