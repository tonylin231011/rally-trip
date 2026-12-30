const launch=require('./browser.cjs');
(async()=>{
 const {page,browser}=await launch({width:1280,height:720,touch:true});
 try{
 const view=await page.evaluate(async()=>{
   const {Arena}=await import('./src/arena.mjs'),{Match,seeded}=await import('./src/match.mjs');
   const canvas=()=>document.createElement('canvas'),fx=canvas();
   window.RALLY_TOUCH=true;
   const v=new Arena(canvas(),fx,new Image(),true);
   await Promise.all(v.actors.map(a=>a.decode()));
   const out=canvas();out.width=1440;out.height=770;const c=out.getContext('2d');
   c.fillStyle='#497d98';c.fillRect(0,0,out.width,out.height);
   let m=new Match({motion:true},()=>{},seeded(123));
   function capture(i){
     v.ctx.clearRect(0,0,v.w,v.h);v.drawActors({...m,cpu:{...m.cpu,x:100}});
     if(m.ball)v.drawBall(m,0,{still:true});
     const [x,y]=v.project(m.p.x,0,m.p.z);
     c.drawImage(fx,x-180,y-350,360,385,i%4*360,Math.floor(i/4)*385,360,385);
   }
   m.toss();capture(0);m.update(.34);capture(1);m.update(.36);capture(2);
   m.swing(0,.82);m.update(.30);capture(3);
   m=new Match({motion:true,practice:true},()=>{},seeded(123));
   while(m.left>.28)m.update(.004);
   m.swing(1,.85,{side:-1});capture(4);
   m.update(.10);capture(5);while(m.queued)m.update(.002);capture(6);
   m.update(.20);capture(7);
   return out.toDataURL();
 });
 require('fs').writeFileSync(process.env.RALLY_CONTACTS||'../contacts.png',Buffer.from(view.split(',')[1],'base64'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
