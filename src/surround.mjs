import * as T from '../vendor/three.module.min.js';
import {seeded} from './match.mjs';
// All trim is instanced. Each venue shares the balcony geometry and lighting rails.
export function surround(scene){
  const paints={base:0x1a3851,trim:0xaa6d43,shine:0xffdc99,seat:0x855436,leaves:0x23754f,bloom:0xf95b67,pot:0x554439};
  const mats={},sets={},styling=[
    [0x163348,0x835438,0xffefc8,0xa86a3e,0x105940,0xf53e5d,0x88553b],
    [0x11122d,0x342566,0x60ffff,0x472094,0x462959,0xfe5acd,0x191833],
    [0x77382c,0xce8c41,0xffc04e,0x973726,0x9d6b15,0xffb612,0x8c3827]
  ];
  const cube=new T.BoxGeometry(),leaf=new T.IcosahedronGeometry(1,0),r=seeded(244);
  for(const key of Object.keys(paints)){
    mats[key]=key==='shine'?new T.MeshBasicMaterial():new T.MeshPhongMaterial({shininess:21});
    sets[key]=[];
  }
  const add=(key,x,y,z,w,h,d,roll=0)=>{
    const obj=new T.Object3D();obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.z=roll;obj.updateMatrix();sets[key].push(obj.matrix);
  };
  for(const s of [-1,1]){
    const x=s*8.75;
    add('base',x,.105,0,.26,.21,32);
    add('trim',x,1.03,0,.15,.089,32);
    add('shine',x-s*.08,1.03,0,.018,.027,32);
    add('shine',x-s*.133,.16,0,.015,.044,32);
    for(let i=0;i<16;i++){
      const z=2*i-15;
      add('base',x,.56,z,.12,1.13,.12);
      add('trim',x,1.125,z,.16,.09,.16);
      add('base',x,.49,z,.039,.04,2.1);
    }
    for(const z of [-11,-4,4,11]){
      const bx=s*7.98;
      for(let i=0;i<4;i++)add('seat',bx+s*(i*.129-.2),.48,z,.12,.082,2.7);
      for(let i=0;i<3;i++)add('seat',bx+s*.283,.67+i*.126,z,.08,.11,2.7);
      for(const f of [-.93,.93]){
        add('base',bx+s*.24,.46,z+f,.089,.91,.092);add('base',bx-s*.17,.217,z+f,.089,.434,.092);
        add('base',bx,.396,z+f,.63,.068,.092);
      }
    }
    for(const z of [-14,-7.6,0,7.6,14]){
      const bx=s*8;
      add('pot',bx,.263,z,.89,.526,1.93);add('trim',bx,.522,z,.966,.12,1.995);
      for(let j=0;j<76;j++){
        const h=.17+r()*.23;
        add(j%4===0?'bloom':'leaves',bx+.75*(r()-.5),.54+r()*.27+(j%4===0?.18:0),z+(r()-.5)*1.78,.069+r()*.113,j%4===0?.11:h,.175,r()*1.6-.8);
      }
      add('base',x,1.25,z,.302,.43,.302);add('shine',x,1.51,z,.255,.34,.255);
      add('trim',x,1.735,z,.428,.11,.428);
    }
  }
  for(const key of Object.keys(sets)){
    const mesh=new T.InstancedMesh(key==='leaves'||key==='bloom'?leaf:cube,mats[key],sets[key].length);
    sets[key].forEach((m,i)=>mesh.setMatrixAt(i,m));
    mesh.receiveShadow=true;mesh.castShadow=key!=='bloom'&&key!=='leaves';scene.add(mesh);
  }
  const glass=new T.MeshPhongMaterial({color:0x7393ba,transparent:true,opacity:.27,side:T.DoubleSide,depthWrite:false});
  for(const s of [-1,1]){
    const panel=new T.Mesh(new T.PlaneGeometry(32,.846),glass);panel.position.set(s*8.75,.619,0);panel.rotation.y=Math.PI/2;scene.add(panel);
  }
  let palette=styling[0];
  const apply=p=>Object.keys(mats).forEach((k,i)=>mats[k].color.setHex(p[i]));
  return {
    set(index){palette=styling[index];apply(palette)},
    setPalette(array){palette=array||styling[0];apply(palette)},
    pulse(index,t){const lit=index>=0&&styling[index]?styling[index][2]:palette[2];mats.shine.color.setHex(lit).lerp(new T.Color(0xfaff72),t)}
  };
}
