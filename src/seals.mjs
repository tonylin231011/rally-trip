// A single original ink design for each stamp. Use the same artwork in the passport and PNG.
const colors=['#b2ecff','#79fcf6','#ffe197'];
const inks=['#0b3970','#343075','#8b3521'];
const names=['ALPINE GLOW','NEON BAY','GOLDEN COURT'];
const artwork=[
  [
    'M30 -3L36 -11L52 12 M-37 15L-11 -23L1 -9L15 -38L48 15Z',
    'M-22 -6L-12 -10L-5 -6L2 -12 M5 -20L14 -16L20 -23L29 -12',
    'M-28 23H31 M-20 30H20 M-33 5L-36 10 M-36 -23A8 8 0 1 0-20 -23A8 8 0 1 0-36 -23'
  ],
  [
    'M-42 -4C-36 -29 -4 -31 14 -13Q26 -2 33 -7Q25 -17 34 -28Q39 -15 46 -16Q54 -18 56 -13Q47 -5 38 -4Q20 23 -13 18Q-40 16 -42 -4Z',
    'M-39 1Q-23 6 -12 -1Q-11 12 -2 21Q2 26 11 24Q6 19 5 10 M-29 -7h1',
    'M-35 27Q-29 23 -23 27T-11 27 M-16 34Q-10 30 -4 34T8 34 M-22 -29L-27 -35 M-17 -30V-39 M-12 -29L-6 -35'
  ],
  [
    'M-26 -13Q-8 -17 0 -29Q8 -17 26 -13L20 -10H-20Z M0 -34V-28',
    'M-16 -10V-4Q-25 5 -41 1L-32 10H32L41 1Q25 5 16 -4V-10 M-16 -3H16 M-25 5H25',
    'M-28 11V27M-18 11V27M-7 11V27M7 11V27M18 11V27M28 11V27M-35 27H35 M-28 34H28'
  ]
];
const cache=[];
export function seal(index){
  if(cache[index])return cache[index];
  const el=document.createElement('canvas');el.width=el.height=360;
  const c=el.getContext('2d'),ink=inks[index],paper=colors[index];
  c.scale(2,2);c.translate(90,90);
  const circle=(radius,fill,stroke,width=1)=>{
    c.beginPath();c.arc(0,0,radius,0,2*Math.PI);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  };
  circle(87,paper,ink,2);circle(81,null,ink,4);circle(57,null,ink,2.5);
  c.strokeStyle=ink;c.fillStyle=ink;c.lineJoin='round';c.lineCap='round';
  c.save();c.beginPath();c.arc(0,0,53,0,2*Math.PI);c.clip();
  try{
    artwork[index].forEach((line,i)=>{c.lineWidth=i===0?4.7:3.7;c.stroke(new Path2D(line))});
  }catch(_){
    c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('0'+(index+1),0,14);
  }
  c.restore();
  c.font='900 15px "Bahnschrift", "Arial", sans-serif';c.textAlign='center';c.textBaseline='middle';
  function arc(str,s){
    const spacing=.182;
    for(let i=0;i<str.length;i++){
      c.save();c.rotate(s*(i-(str.length-1)*.5)*spacing);c.fillText(str[i],0,-s*68);c.restore();
    }
  }
  arc(names[index],1);arc('RALLY  /  0'+(index+1),-1);
  for(const s of [-1,1]){
    c.save();c.translate(s*68,0);c.beginPath();c.moveTo(0,-8);
    for(const [x,y] of [[2,-2],[8,0],[2,2],[0,8],[-2,2],[-8,0],[-2,-2]])c.lineTo(x,y);
    c.closePath();c.fill();c.restore();
  }
  cache[index]=el;return el;
}
export function stampImage(i){
  try{return '<img class="badge" alt="'+names[i]+' 纪念章" src="'+seal(i).toDataURL('image/png')+'">'}
  catch(_){return '<span class="badge">'+names[i]+' ✓</span>'}
}
