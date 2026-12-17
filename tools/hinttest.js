const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{ save.seen=MECH.map(m=>m.k); const bad=[]; let dev=0,devOk=0,slow=[];
  for(let i=0;i<LEVELS.length;i++){ startLevel(i); closeModal();
    // follow hints from the start
    let s=S, n=0; while(!s.win&&n<400){ const d=nextHint(s); if(d<0){bad.push([i+1,'start',d]);break;} const r=tryMove(L,s,d); if(!r||r.s.dead){bad.push([i+1,'dead']);break;} s=r.s; n++; }
    if(!s.win&&!bad.length) bad.push([i+1,'nowin']);
    // deviate: 3 random legal non-fatal moves then follow hints
    let t=L.init; for(let k=0;k<3;k++){ const ds=[0,1,2,3].filter(d=>{const r=tryMove(L,t,d);return r&&!r.s.dead&&!r.s.win;}); if(!ds.length)break; t=tryMove(L,t,ds[(i*7+k)%ds.length]).s; }
    const t0=performance.now(); const d=nextHint(t); const ms=performance.now()-t0; if(ms>800) slow.push([i+1,Math.round(ms)]);
    if(d>=0){ dev++; let s2=t,m=0; while(!s2.win&&m<400){ const dd=nextHint(s2); if(dd<0)break; const r=tryMove(L,s2,dd); if(!r||r.s.dead)break; s2=r.s; m++; } if(s2.win) devOk++; }
  }
  return {bad,dev,devOk,slow}; });
console.log(JSON.stringify(r));
await p.evaluate(()=>{startLevel(20);closeModal();});await p.waitForTimeout(300);
await p.click('#bHint');await p.waitForTimeout(300);await p.screenshot({path:'h_ask.png'});
await p.click('[data-a="yes"]');await p.waitForTimeout(500);await p.screenshot({path:'h_show.png'});
console.log(errs);await b.close();})();
