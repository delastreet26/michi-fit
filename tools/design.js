const {analyze,parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function allSols(map,limit=6){const L=parseLevel(Array.isArray(map)?{map}:map);const out=[];
  const on=new Set();(function rec(s,p){ if(out.length>=limit) return; const k=key(s); if(on.has(k)) return; on.add(k); for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; const q=p+'URDL'[d]; if(r.s.win){out.push(q+(r.s.gems?' +'+r.s.gems+'gem':''));continue;} rec(r.s,q);} on.delete(k); })(L.init,'');
  return out;}
function firstMoves(map){const L=parseLevel(Array.isArray(map)?{map}:map);const res=[];
  for(let d=0;d<4;d++){const r=tryMove(L,L.init,d); if(!r) continue; let win=false; const vis=new Set();
    (function rec(s){ if(win) return; const k=key(s); if(vis.has(k)) return; vis.add(k); for(let e=0;e<4;e++){const q=tryMove(L,s,e); if(!q) continue; if(q.s.win){win=true;return;} rec(q.s);} })(r.s);
    res.push('URDL'[d]+(win?'✓':'✗'));}
  return res.join(' ');}
const lv=eval(require('fs').readFileSync(process.argv[2],'utf8'));
const only=process.argv[3]?+process.argv[3]:null;
lv.forEach((l,i)=>{ if(only&&i+1!==only) return;
  const a=analyze(l,2e6);
  console.log(`\n${i+1}. ${l.name}  ${a.sols>0?'OK':'SIN SOLUCIÓN'}  soluciones=${a.sols} conGemas=${a.solsAll} pasos=${a.shortest} trampas=${(a.dead/(a.states+1)).toFixed(2)} estados=${a.states}`);
  console.log('   primer paso: '+firstMoves(l));
  l.map.forEach(r=>console.log('   '+r));
  if(a.sols<=6) allSols(l).forEach(s=>console.log('   → '+s));
});
