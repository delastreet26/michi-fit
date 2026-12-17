// audit every level: unique solution, nothing happens before step 1, elements that the shortest solution never uses
const fs=require('fs');const {analyze,parseLevel,tryMove}=require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
LEVELS.forEach((l,li)=>{ const L=parseLevel(l); const raw=l.map.join(''); const iss=[];
  if(L.init.p!==L.start) iss.push('arrastrado al empezar');
  if(L.init.type.filter(t=>t===T.FIRE).length!==raw.split('F').length-1) iss.push('fuego apagado al empezar');
  let fr=[[L.init,[]]],seen=new Set([key(L.init)]),sol=null;
  while(fr.length&&!sol){const nx=[];for(const [s,h] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);const h2=h.concat(r.ev);
    if(r.s.win){if(r.s.gems===L.gemsTotal){sol=h2;break;}continue;} if(r.s.dead)continue; nx.push([r.s,h2]);} fr=nx;}
  const has=k=>sol.some(e=>e.k===k);
  const blocks=(raw.match(/I/g)||[]).length, moved=new Set(sol.filter(e=>e.ice!==undefined&&(e.k==='slide'||e.k==='melt'||e.k==='sink')).map(e=>e.ice));
  if(blocks&&moved.size<blocks) iss.push(`bloques sin mover ${blocks-moved.size}/${blocks}`);
  if(raw.includes('K')&&!has('lever')) iss.push('palanca sin usar');
  const fires=(raw.match(/F/g)||[]).length, putout=sol.filter(e=>e.k==='gust'||e.k==='melt').length; if(fires>putout) iss.push(`fuego sin tocar ${fires-putout}/${fires}`);
  if(raw.includes('~')&&!has('sink')) iss.push('agua sin usar');
  if(L.fans.length&&!has('carry')&&!sol.some(e=>e.wind)&&!has('gust')) iss.push('viento sin efecto');
  if(L.fans.some(f=>f.rot)&&!has('rotate')) iss.push('giratorio sin girar');
  const a=analyze(l,2e6); if(a.solsAll!==1) iss.push('soluciones con todo: '+a.solsAll);
  console.log(String(li+1).padStart(2),l.name.padEnd(20),'estados',String(a.states).padStart(6),'trampa',(a.dead/a.states).toFixed(2),'pasos',a.shortestAll, iss.length?'⚠ '+iss.join('; '):'');
});
