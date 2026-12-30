const fs=require('fs'),path=require('path'),esbuild=require('esbuild');
(async()=>{
for(const tablet of [true,false]){
 const file=tablet?'tablet':'bundle';
 const result=await esbuild.build({entryPoints:['src/main.mjs'],bundle:true,format:'iife',target:'es2017',minify:true,write:false,
   define:{'globalThis.RALLY_TOUCH':String(tablet)},
   plugins:[{name:'local',setup(build){
     build.onResolve({filter:/.*/},args=>({path:path.resolve(args.importer?path.dirname(args.importer):__dirname,args.path),namespace:'local',sideEffects:false}));
     build.onLoad({filter:/.*/,namespace:'local'},args=>({contents:fs.readFileSync(args.path,'utf8'),loader:'js'}));
   }}]});
 fs.writeFileSync('src/'+file+'.js',result.outputFiles[0].contents);
 console.log(file,result.outputFiles[0].contents.length)
}
})()
