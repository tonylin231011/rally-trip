import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('.',import.meta.url));
const types={'.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.svg':'image/svg+xml','.task':'application/octet-stream','.wasm':'application/wasm','.woff2':'font/woff2'};
types['.jpg']='image/jpeg';
types['.webp']='image/webp';
const srv=http.createServer((req,res)=>{
  let name;
  try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end();return}
  if(name==='/')name='/index.html';
  if(!/^\/(?:tablet\.html|lab\.html|index\.html|style\.css|(?:vendor|assets|src)\/[\w./-]+)$/.test(name)||name.includes('..')||!['GET','HEAD'].includes(req.method)){res.writeHead(404).end();return}
  const file=path.join(root,name),ext=path.extname(file);
  fs.stat(file,(e,s)=>{
    if(e||!s.isFile()||!types[ext]){res.writeHead(404).end();return}
    res.writeHead(200,{'Content-Type':types[ext],'Content-Length':s.size,'X-Content-Type-Options':'nosniff','Permissions-Policy':'camera=(self), microphone=()','Cache-Control':/^\/(vendor|assets)/.test(name)?'private,max-age=3600':'no-store'});
    if(req.method==='HEAD')res.end();else fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  });
});
let port=Number(process.env.RALLY_PORT||43971);
srv.on('error',e=>{if(e.code==='EADDRINUSE'&&port<44010){srv.listen(++port,'127.0.0.1');return}throw e});
srv.on('listening',()=>{
  const address='http://127.0.0.1:'+srv.address().port+'/';
  console.log('🎾  挥拍去旅行   '+address+'    关闭此窗口可结束服务。');
  if(process.argv.includes('--open')&&process.platform==='win32')
    spawn('rundll32.exe',['url.dll,FileProtocolHandler',address],{detached:true,stdio:'ignore'}).unref();
});
srv.listen(port,'127.0.0.1');
