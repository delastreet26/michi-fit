const fs=require('fs');require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
LEVELS.forEach((l,i)=>{ if(!l.em) return; const L=parseLevel(l); const bs=beams(L,L.init,true);
  console.log(i+1,l.name,bs.map(b=>b.cells.length).join(','), bs.some(b=>b.on&&b.cells.includes(L.start))?'<<< EMPIEZA EN EL RAYO':'');});
