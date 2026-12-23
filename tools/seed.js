// node seed.js '<def with fixed skeleton>' '<json extras: {"#":2,"I":1,"S":1}>' secs [need json: {"rotate":1,"gust":2,"sink":1,...}]
var tried=0;
const {analyze,parseLevel,tryMove}=require('./core.js');
const base=JSON.parse(process.argv[2]), extra=JSON.parse(process.argv[3]), secs=+process.argv[4], need=JSON.parse(process.argv[5]||'{}');
const W=base.map[0].length,H=base.map.length, t0=Date.now(), R=n=>Math.floor(Math.random()*n);
const key=s=>s.p+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function sol(def){const L=parseLevel(def);let fr=[[L.init,{}]],seen=new Set([key(L.init)]);
 while(fr.length){const nx=[];for(const [s,c] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
  const c2={...c};for(const e of r.ev){const n=e.k+(e.wind?'W':'');c2[n]=(c2[n]||0)+1;}
  if(r.s.win){if(r.s.gems===L.gemsTotal)return c2;continue;} if(r.s.dead)continue; nx.push([r.s,c2]);}fr=nx; if(seen.size>1.5e6) return null;}return null;}
const out=[],seenM=new Set();
while((Date.now()-t0)/1000<secs){
  const m=[...base.map.join('')]; const free=[...m.keys()].filter(i=>m[i]==='.');
  let ok=true; for(const [ch,n] of Object.entries(extra)) for(let k=0;k<n;k++){ if(!free.length){ok=false;break;} const j=free.splice(R(free.length),1)[0]; m[j]=ch; }
  if(!ok) continue; const map=[];for(let y=0;y<H;y++)map.push(m.slice(y*W,y*W+W).join('')); const mk=map.join('/'); if(seenM.has(mk)) continue; if(seenM.size>3e6) seenM.clear(); seenM.add(mk); tried=(typeof tried==="undefined"?0:tried)+1;
  const def={...base,map}; let L; try{L=parseLevel(def);}catch(e){continue;}
  if(L.init.p!==L.start||L.init.dead||L.init.type.filter(t=>t===T.FIRE).length!==map.join('').split('F').length-1) continue;
  const raw=[];map.join('').split('').forEach((c,i)=>{if(c==='I')raw.push(i);}); if(L.init.ice.slice().sort((a,b)=>a-b).join()!==raw.join()) continue;
  if(L.ems.length&&global.beams(L,L.init).some(b=>b.cells.includes(L.start))) continue;
  if(L.ems.length&&global.beams(L,L.init,true).some(b=>b.cells.length<2)) continue;
  const a=analyze(def,6e5); if(a.aborted||a.solsAll<1||a.solsAll>(+process.env.MAXALL||1)||a.sols>(+process.env.MAXS||2)||a.states>(+process.env.MAXST||1e9)||a.states<(+process.env.MINST||0)) continue;
  const c=sol(def); if(!c) continue; if(Object.entries(need).some(([k,v])=>(c[k]||0)<v)) continue;
  out.push({map,states:a.states,sols:a.sols,len:a.shortestAll,trap:+(a.dead/a.states).toFixed(2),ev:c});
}
out.sort((a,b)=>b.states-a.states); out.slice(0,+(process.env.TOP||5)).forEach(o=>console.log(JSON.stringify(o))); console.log('tried',typeof tried==='undefined'?0:tried,'found',out.length);
