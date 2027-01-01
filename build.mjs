/** Dependency-free offline build. Run "node build.mjs" inside or outside the project. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=fileURLToPath(new URL('.',import.meta.url));
const input=f=>fs.readFileSync(path.join(dir,f));
const str=f=>input(f).toString('utf8');
const script=(data)=>'<script>'+data.replace(/<\/script/gi,'<\\/script')+'</script>';
const json=s=>JSON.stringify(s);
const packed=(file,type)=>'blobOf('+json(input(file).toString('base64'))+','+json(type)+')';
const modules=['vendor/three.core.min.js','vendor/three.module.min.js','src/match.mjs','src/drill.mjs','src/slams.mjs','src/surround.mjs','src/athlete.mjs','src/arena.mjs','src/ui.mjs','src/sfx.mjs','src/motion.mjs','src/camera.mjs','src/seals.mjs','src/card.mjs','src/replay.mjs','src/main.mjs'];
const code=modules.map(file=>{
  let src=json(str(file));
  for(const dep of modules){
    if(dep===file)break;
    const name=path.posix.relative(path.posix.dirname(file),dep);
    const link=name.startsWith('.')?name:'./'+name;
    src=src.split(link).join('"+modules['+json(dep)+']+"');
  }
  return 'modules['+json(file)+']=URL.createObjectURL(new Blob(['+src+'],{type:"text/javascript"}));';
}).join('\n');
const media=fs.readdirSync(path.join(dir,'assets')).map(f=>{
  if(f==='mobile')return '';
  const type={'.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'}[path.extname(f)];
  if(!type)throw Error(f);
  return 'rallyFiles['+json(f)+']='+packed('assets/'+f,type)+';';
}).join('\n');
const local=(name,mime)=>packed(name,mime).replace('blobOf(','asBlob(');
const assetSet=(base)=>'{wasmLoaderPath:'+local('vendor/wasm/'+base+'.js','text/javascript')+',wasmBinaryPath:'+local('vendor/wasm/'+base+'.wasm','application/wasm')+'}';
const start=`
(()=>{
 const asBlob=(s,type)=>{
   const pieces=[];
   for(let i=0;i<s.length;i+=131072){
     const part=atob(s.slice(i,i+131072)),a=new Uint8Array(part.length);
     for(let j=0;j<a.length;j++)a[j]=part.charCodeAt(j);
     pieces.push(a);
   }
   return new Blob(pieces,{type});
 };
 const blobOf=(s,type)=>URL.createObjectURL(asBlob(s,type));
 const modules={},rallyFiles=globalThis.rallyFiles={};
 ${media}
 document.querySelectorAll('[data-file]').forEach(img=>{
  img[img.tagName==='IMG'?'src':'href']=rallyFiles[img.dataset.file];
 });
 let cache;
 globalThis.rallyVision=()=>cache??={
   worker:${packed('src/pose-worker.js','text/javascript')},
   bundle:${local('vendor/vision_bundle.mjs','text/javascript')},
   model:${local('vendor/pose.task','application/octet-stream')},
   fast:${assetSet('vision_wasm_internal')},basic:${assetSet('vision_wasm_nosimd_internal')}
 };
 ${code}
 import(modules['src/main.mjs']).catch(e=>{console.error(e);document.body.textContent='加载失败，请使用新版 Edge 或 Chrome 打开。'});
})();`;
const html=str('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+str('style.css')+'</style>')
 .replace(/<link rel="preload".*?>/g,'').replace(/(?:href|src)="assets\/(.*?)"/g,'data-file="$1"')
 .replace(/data-cover="(\d)"/g,'data-file="hero$1.png"')
 .replace(/<script>\s*\(function\(\)\{\s*var q=location.search[\s\S]*?<\/script>/,()=>script(start))
 .replace('</body>',()=>'<template id="notices">'+['vendor/three-LICENSE.txt','vendor/Apache-2.0.txt'].map(str).join('\n').replace(/</g,'&lt;')+'</template></body>');
fs.writeFileSync(path.join(dir,'../挥拍去旅行.html'),html);
console.log('Built',Buffer.byteLength(html),'bytes');
