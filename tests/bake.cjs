/** Render original rig and arenas into transparent fallback atlases. Run after serve.mjs. */
const launch=require('./browser.cjs'),fs=require('fs'),path=require('path');
(async()=>{
 process.env.RALLY_SITE ||= 'http://127.0.0.1:43971/'; const {page,browser}=await launch();
 try{
 const dir=path.resolve(__dirname,'../assets');
 const save=(name,b64)=>{const b=Buffer.from(b64.split(',')[1],'base64');console.log(name,b.length);fs.writeFileSync(path.join(dir,name+'.webp'),b)};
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
 for(let i=0;i<3;i++)save('court'+i,await page.evaluate(i=>{
   const v=venue;v.setCourt(i);v.renderer.render(v.scene,v.cam);
   return v.canvas.toDataURL('image/webp',.95)
 },i));
 }finally{await browser.close()}
 require('./actors.cjs');
})().catch(e=>{console.error(e);process.exit(1)});
