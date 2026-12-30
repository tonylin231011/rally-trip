const fs=require('fs');
const read=p=>fs.readFileSync(p,'utf8');
const files={};
for(const name of [...fs.readdirSync('assets/mobile'),'logo.svg']){
  const logo=name==='logo.svg';
  const mime=logo?'svg+xml':name.endsWith('.jpg')?'jpeg':name.split('.').pop();
  const original=name.replace('.jpg','.png').replace(/^(athlete\d)\.png$/,'$1.webp');
  files[original]='data:image/'+mime+';base64,'+fs.readFileSync((logo?'assets/':'assets/mobile/')+name).toString('base64');
}
const boot='window.rallyFiles='+JSON.stringify(files)+';\n'+
  "document.querySelectorAll('[data-cover]').forEach(function(el){el.src=window.rallyFiles['hero'+el.dataset.cover+'.png']});\n"+
  read('src/tablet.js');
const html=read('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replaceAll('assets/logo.svg',files['logo.svg'])
  .replace(/<script>\s*\(function\(\)\{\s*var q=location.search[\s\S]*?<\/script>/,()=>'<script>'+boot.replace(/<\/script/gi,'<\\/script')+'</script>');
if(!html.includes('window.rallyFiles='))throw Error('No inline game');
fs.writeFileSync(process.argv[2],html);
