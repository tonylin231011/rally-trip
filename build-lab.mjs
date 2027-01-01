// Preview with remote art and motion models.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=fileURLToPath(new URL('.',import.meta.url));
const input=f=>fs.readFileSync(path.join(dir,f));
const str=f=>input(f).toString('utf8');
const script=(data)=>'<script>'+data.replace(/<\/script/gi,'<\\/script')+'</script>';
const json=s=>JSON.stringify(s);
const packed=(file,type)=>'blobOf('+json(input(file).toString('base64'))+','+json(type)+')';
const modules=['vendor/three.core.min.js','vendor/three.module.min.js','src/match.mjs','src/surround.mjs','src/athlete.mjs','src/arena.mjs','src/sfx.mjs','src/motion.mjs','src/camera.mjs','src/slams.mjs','src/drill.mjs','src/scoring.mjs','src/pro.mjs','src/lab.mjs'];
const code=modules.map(file=>{
  let src=json(str(file).replaceAll('new Image()', "Object.assign(new Image(),{crossOrigin:'anonymous'})").replace('this.sky = sky;', "this.sky = sky; sky.crossOrigin='anonymous';"));
  for(const dep of modules){
    if(dep===file)break;
    const name=path.posix.relative(path.posix.dirname(file),dep);
    const link=name.startsWith('.')?name:'./'+name;
    src=src.split(link).join('"+modules['+json(dep)+']+"');
  }
  return 'modules['+json(file)+']=URL.createObjectURL(new Blob(['+src+'],{type:"text/javascript"}));';
}).join('\n');
const root='https://tonylin231011.github.io/rally-trip/';
const worker=str('src/pose-worker.js').replace('const pack=data.assets;', 'const pack=null;').replaceAll('../vendor/',root+'vendor/');
const start=`
(()=>{
 const modules={};
 globalThis.rallyVision=()=>({worker:URL.createObjectURL(new Blob([${json(worker)}],{type:'text/javascript'}))});
 const sky='data:image/jpeg;base64,${input('assets/mobile/sky0.jpg').toString('base64')}';
 globalThis.rallyFiles=new Proxy({}, {get:(_,name)=>name==='sky0.png'?sky:'${root}assets/'+name});
 document.querySelectorAll('[data-file]').forEach(img=>{
  img[img.tagName==='IMG'?'src':'href']=rallyFiles[img.dataset.file];
 });
 ${code}
 import(modules['src/lab.mjs']).catch(e=>{console.error(e);document.body.textContent='加载失败，请使用新版 Edge 或 Chrome 打开。'});
})();`;
const html=str('lab.html').replace('<script type="module" src="src/lab.mjs"></script>',()=>script(start)).replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+str('style.css')+'</style>')
 .replace(/<link rel="preload".*?>/g,'').replace(/(?:href|src)="assets\/(.*?)"/g,'data-file="$1"')
 .replace(/data-cover="(\d)"/g,'data-file="hero$1.png"')
 .replace(/<script>\s*\(function\(\)\{\s*var q=location.search[\s\S]*?<\/script>/,()=>script(start))
 .replace('</body>',()=>'<template id="notices">'+['vendor/three-LICENSE.txt','vendor/Apache-2.0.txt'].map(str).join('\n').replace(/</g,'&lt;')+'</template></body>');
fs.writeFileSync(process.argv[2]||'手感实验场.html',html);
console.log('Built',Buffer.byteLength(html),'bytes');
