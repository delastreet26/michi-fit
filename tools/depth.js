// trap depth: along the shortest full solution, for every wrong move, how many steps you can still take before being stuck
const {parseLevel,tryMove,analyze}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function measure(def){ const L=parseLevel(def); const win=new Map(), deep=new Map(), on=new Set();
  function solv(s){const k=key(s); if(win.has(k)) return win.get(k); if(on.has(k)) return false; on.add(k); let w=false;
    for(let d=0;d<4&&!w;d++){const r=tryMove(L,s,d); if(!r) continue; if(r.s.win){w=true;break;} if(!r.s.dead&&solv(r.s)) w=true;} on.delete(k); win.set(k,w); return w;}
  function longest(s){const k=key(s); if(deep.has(k)) return deep.get(k); if(on.has(k)) return 0; on.add(k); let m=0;
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r||r.s.win) continue; m=Math.max(m,1+(r.s.dead?0:longest(r.s)));} on.delete(k); deep.set(k,m); return m;}
  // follow one solution (any), record the doomed moves at each point
  let s=L.init, depths=[], forks=0;
  for(let step=0;step<80;step++){ let next=null; const doomed=[];
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; if(r.s.win){next=r.s;continue;} if(!r.s.dead&&solv(r.s)){ if(!next) next=r.s; } else doomed.push(1+(r.s.dead?0:longest(r.s)));}
    if(doomed.length) forks++; depths.push(...doomed); if(!next||next.win) break; s=next; }
  depths.sort((a,b)=>b-a); const deepTraps=depths.filter(d=>d>=4).length;
  return {maxTrap:depths[0]||0, deepTraps, forks, sumTop3:(depths[0]||0)+(depths[1]||0)+(depths[2]||0)}; }
module.exports={measure};
if(require.main===module){ const fs=require('fs'); const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
  const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
  const [a,b]=(process.argv[2]||'1-50').split('-').map(Number);
  for(let i=a-1;i<b;i++){const m=measure(LEVELS[i]); console.log(String(i+1).padStart(2),LEVELS[i].name.padEnd(20),JSON.stringify(m));} }
