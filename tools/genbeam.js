// node genbeam.js W H '{"em":[[g,...]],"lever":1,"ice":0,"fire":0,"water":0,"pillars":0,"voids":2,"dbl":0,"gems":0,"tries":4000,"minTog":1,"maxSols":3,"budget":200}'
const {analyze,parseLevel,tryMove}=require('./core.js');
const W=+process.argv[2],H=+process.argv[3],sp=JSON.parse(process.argv[4]);
const t0=Date.now(); const R=n=>Math.floor(Math.random()*n);
const key=s=>s.p+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def){const L=parseLevel(def);let fr=[[L.init,'',0]];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p,tg] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    const t2=tg+(r.ev.some(e=>e.k==='lever')?1:0); if(r.s.win){if(r.s.gems===L.gemsTotal)return {p:p+'URDL'[d],tg:t2};continue;}nx.push([r.s,p+'URDL'[d],t2]);}fr=nx; if(seen.size>4e5) return null;}return null;}
const out=[];
for(let it=0;it<sp.tries&&(Date.now()-t0)/1000<sp.budget;it++){
  const g=Array.from({length:H},()=>Array(W).fill('.'));
  const free=()=>{for(let k=0;k<200;k++){const x=R(W),y=R(H);if(g[y][x]==='.')return [x,y];}return null;};
  const put=(c,n)=>{for(let k=0;k<n;k++){const f=free();if(f)g[f[1]][f[0]]=c;}};
  // emitters on the border, pointing inward
  const em=[];
  for(const grp of sp.em){ let ok=false;
    for(let k=0;k<50&&!ok;k++){const side=R(4); let x,y,d;
      if(side===0){x=R(W);y=0;d='D';} else if(side===1){x=W-1;y=R(H);d='L';} else if(side===2){x=R(W);y=H-1;d='U';} else {x=0;y=R(H);d='R';}
      if(g[y][x]!=='.') continue; g[y][x]='Z'; em.push({x,y,c:d+grp}); ok=true;} }
  put('#',sp.voids||0); put('X',sp.pillars||0); if(sp.lever) put('K',1); put('I',sp.ice||0); put('F',sp.fire||0); put('~',sp.water||0); put('2',sp.dbl||0);
  for(let k=0;k<(sp.gems||0);k++){ // 2-cell passage on border-ish void pair
    const f=free(); if(!f) break; const [x,y]=f; const dirs=[[1,0],[0,1]]; const [dx,dy]=dirs[R(2)]; if(x+dx<W&&y+dy<H&&g[y+dy][x+dx]==='.'){g[y][x]='$';g[y+dy][x+dx]='$';} }
  put('S',1); put('E',1);
  const map=g.map(r=>r.join('')); if(!map.join('').includes('S')||!map.join('').includes('E')) continue;
  // em order = reading order of Z
  const ems=em.sort((a,b)=>a.y-b.y||a.x-b.x).map(e=>e.c);
  const def={map,em:ems};
  { const L0=parseLevel(def); const bs0=global.beams(L0,L0.init,true); if(bs0.some(b=>b.cells.length<2)||bs0.some(b=>b.on&&b.cells.includes(L0.start))) continue; }
  const a=analyze(def,2e5); if(a.aborted||a.sols<1||a.sols>(sp.maxSols||3)) continue;
  if(a.gems&&!(a.solsAll>=1&&a.sols>a.solsAll)) continue;
  const b=bfs(def); if(!b||b.tg<(sp.minTog||0)) continue;
  // the beam must cover cells at start (otherwise trivial)
  const L=parseLevel(def); const {beams}=global; 
  const score=a.dead/(a.states+1)+b.tg*0.05+b.p.length*0.005-(a.sols-1)*0.03;
  out.push({def,sols:a.sols,solsAll:a.solsAll,steps:b.p.length,tg:b.tg,trap:+(a.dead/(a.states+1)).toFixed(2),score,sol:b.p});
}
out.sort((a,b)=>b.score-a.score);
out.slice(0,4).forEach(o=>console.log(JSON.stringify(o)));
console.log('found',out.length);
