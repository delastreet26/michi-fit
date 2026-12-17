const fs=require('fs');require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
let c=0;LEVELS.forEach((d,i)=>{const L=parseLevel(d);if(zapped(L,L.init,L.start)){console.log('zapped',i+1,d.name);c++;}});console.log('checked',LEVELS.length,'bad',c);
