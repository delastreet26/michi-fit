const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{ save.seen=MECH.map(m=>m.k); const out=[];
  for(const i of [4,30,60,100,150,175]){ startLevel(i); closeModal(); playing=true;
    const sol=SOLS[LEVELS[i].name]; // walk the solution 3 steps, then wander until stuck
    for(let k=0;k<3;k++){ hist.push(S); S=tryMove(L,S,'URDL'.indexOf(sol[k])).s; }
    let g=0; while(g++<40){ const d=nextHint(S); if(d<0) break; const ds=[0,1,2,3].filter(x=>x!==d&&(()=>{const r=tryMove(L,S,x);return r&&!r.s.dead&&!r.s.win;})()); if(!ds.length) break; hist.push(S); S=tryMove(L,S,ds[0]).s; }
    const d=nextHint(S); out.push([i+1,d,hist.length]);
  }
  return out; });
console.log(JSON.stringify(r));
// UI dead-end message on the last one
await p.evaluate(()=>{ startLevel(30); closeModal(); playing=true; const sol=SOLS[LEVELS[30].name]; for(let k=0;k<2;k++){hist.push(S);S=tryMove(L,S,'URDL'.indexOf(sol[k])).s;}
  let g=0; while(g++<40){ const d=nextHint(S); if(d<0) break; const ds=[0,1,2,3].filter(x=>x!==d&&(()=>{const r=tryMove(L,S,x);return r&&!r.s.dead&&!r.s.win;})()); if(!ds.length) break; hist.push(S); S=tryMove(L,S,ds[0]).s; } hintsUsed=1; showHint(); });
await p.waitForTimeout(2500); console.log(await p.evaluate(()=>document.getElementById('tip').textContent));
await p.screenshot({path:'h_dead.png'});
console.log(errs);await b.close();})();
