import {courts} from './arena.mjs';
import {seal} from './seals.mjs';
export async function postcard(rows,mode){
  const el=document.createElement('canvas');el.width=1600;el.height=1000;
  const c=el.getContext('2d');
  const text=(s,x,y,size,color='white',weight='800',italic=false)=>{
    c.fillStyle=color;c.font=(italic?'italic ':'')+weight+' '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';c.fillText(s,x,y);
  };
  const best=[...rows].sort((a,b)=>b.stats.best-a.stats.best)[0];
  const i=best.court,t=courts[i],hero=document.querySelectorAll('#covers img')[i];if(hero.decode)await hero.decode().catch(()=>{});
  c.fillStyle='#091833';c.fillRect(0,0,1600,1000);
  if(hero.naturalWidth)c.drawImage(hero,0,0,1600,900);
  let g=c.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(4,19,45,.93)');g.addColorStop(1,'rgba(3,21,57,0)');c.fillStyle=g;c.fillRect(0,0,1600,900);
  g=c.createLinearGradient(0,420,0,850);g.addColorStop(0,'rgba(6,21,50,0)');g.addColorStop(1,'#091833');c.fillStyle=g;c.fillRect(0,420,1600,480);
  const lime='#dcff40',light='#c5dbef';
  text('RALLY TRIP    /    挥拍去旅行',80,96,34,lime,'900',true);
  text(mode==='warp'?'一球穿越':(mode==='tour'||mode==='slam')?(mode==='slam'?'四大公开赛':'环球赛纪念'):t.name,72,275,106,'white','900',true);
  text((mode==='tour'||mode==='slam')?rows.map(r=>r.major||courts[r.court].name).join('   /   '):t.en+'    ·    '+t.tag,80,349,32);
  const total=k=>rows.reduce((n,r)=>n+r.stats[k],0);
  const rate=Math.round(total('hits')*100/Math.max(1,total('tries')));
  const score=mode==='warp'?best.stats.points+'':mode==='practice'?best.stats.legalReturns+' / 10':(mode==='tour'||mode==='slam')?rows.filter(r=>r.won).length+' / '+rows.length:best.scores.join(' : ');
  text(score,75,590,142,lime,'900',true);
  text(mode==='warp'?'总分 · '+best.stats.streak+' 连击 · 穿越 '+best.stats.portals+' 次':mode==='practice'?'回到界内':(mode==='tour'||mode==='slam')?'获胜站数':'最终比分',84,655,34);
  if(mode==='quick'||mode==='tour'){
    rows.filter(r=>r.won).reverse().forEach((row,n)=>{
      c.save();c.translate(1440-n*151,609+(n%2)*21);c.rotate(.24-n*.21);
      c.shadowBlur=20;c.shadowColor='rgba(0,0,0,.6)';c.shadowOffsetY=10;
      c.drawImage(seal(row.court),-94,-94,188,188);c.restore();
    });
  }
  const values=[mode==='practice'?['目标命中',best.stats.targets+' / 6']:['最长相持',best.stats.best+' 拍'],[mode==='practice'?'触球率':'击球率',rate+'%'],['完美击球',total('perfect')+' 次'],['最快出球',Math.max(...rows.map(r=>r.stats.fast))+' km/h']];
  c.fillStyle='rgba(255,255,255,.33)';c.fillRect(80,740,1440,2);
  values.forEach(([k,v],j)=>{text(k,84+j*376,816,30,light);text(v,78+j*376,891,58)});
  text('TENNIS   /   TRAVEL LOG                                         '+new Date().toLocaleDateString('zh-CN'),80,959,23,light);
  const a=document.createElement('a');a.download='挥拍去旅行-'+t.name+'.png';a.href=el.toDataURL('image/png');a.click();
}
