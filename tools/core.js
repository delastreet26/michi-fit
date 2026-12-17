const fs=require('fs');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
eval(html.slice(html.indexOf('// LOGIC CORE'),html.indexOf('// LOGIC END'))+';Object.assign(global,{parseLevel,tryMove,T,remaining,beams,winds,zapped,fanOn});');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function analyze(map,cap=300000){
  const L=parseLevel(Array.isArray(map)?{map}:map); const memo=new Map(), onstack=new Set(); let dead=0, aborted=false;
  function rec(s){ const k=key(s); if(memo.has(k)) return memo.get(k); if(onstack.has(k)) return [0,0]; if(memo.size>cap){aborted=true;return [0,0];}
    onstack.add(k); let a=0,b=0,any=false;
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; any=true;
      if(r.s.win){a++; if(r.s.gems===L.gemsTotal) b++; continue;}
      const [x,y]=rec(r.s); a+=x; b+=y; if(aborted) break;}
    onstack.delete(k); if(!any) dead++; const v=[a,b]; memo.set(k,v); return v;}
  const [sols,solsAll]=rec(L.init);
  // BFS shortest full-gem solution & any solution
  let shortest=-1, shortestAll=-1;
  if(!aborted){ let fr=[L.init], seen=new Set([key(L.init)]), depth=0;
    while(fr.length&&(shortest<0||shortestAll<0)){ const nx=[]; depth++;
      for(const s of fr) for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; const k=key(r.s); if(seen.has(k)) continue; seen.add(k);
        if(r.s.win){ if(shortest<0) shortest=depth; if(r.s.gems===L.gemsTotal&&shortestAll<0) shortestAll=depth; continue;} nx.push(r.s);}
      fr=nx; if(seen.size>2e6) break; } }
  return {sols,solsAll,dead,states:memo.size,aborted,shortest,shortestAll,gems:L.gemsTotal};
}
module.exports={analyze,parseLevel,tryMove};
