// node audit.js DESDE HASTA -> una línea JSON por planta: pasos mínimos, azar%, decisiones y trampas en la solución, estados
const fs=require('fs');const {parseLevel}=require('./core.js');const {solveInfo,rnd}=require('./genr.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const A=+process.argv[2]||1,B=+process.argv[3]||LEVELS.length;
for(let i=A-1;i<B;i++){ const l=LEVELS[i]; let inf=null; try{ inf=solveInfo(l,120000); }catch(e){}
  const rw=rnd(l,800); console.log(JSON.stringify({n:i+1,name:l.name,len:inf&&inf.len,dec:inf&&inf.dec,trap:inf&&inf.trap,states:inf&&inf.states,rw:+(rw*100).toFixed(2)})); }
