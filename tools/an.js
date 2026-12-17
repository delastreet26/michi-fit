// node an.js '<json>'  -> solution, key events, and whether each special element is essential
require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=400000){let L;try{L=parseLevel(def);}catch(e){return null;}let fr=[[L.init,'']];const seen=new Set([key(L.init)]);let n=0,sol=null;
 while(fr.length&&!sol){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;if(r.s.win){if(!sol)sol=p+'URDL'[d];n++;continue;}if(r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);nx.push([r.s,p+'URDL'[d]]);if(seen.size>cap)return 'cap';}fr=nx;}
 bfs.n=n; return sol;}
const def=JSON.parse(process.argv[2]);const sol=bfs(def);if(!sol||sol==="cap"){console.log("SIN SOLUCION",sol);process.exit();}const L=parseLevel(def);let s=L.init,ev=[];
for(const [i,ch] of [...sol].entries()){const r=tryMove(L,s,'URDL'.indexOf(ch));s=r.s;for(const e of r.ev){if(e.k==='step'&&e.cart)ev.push((i+1)+'ride');else if(['cartsend','lever','rotate','carry','gust','mirror','melt','slide','key','unlock','gate','switch'].includes(e.k))ev.push((i+1)+e.k+(e.lost?'LOST':''));}}
console.log(sol.length,"n"+bfs.n,sol,ev.join(' '));
const chars=new Set(def.map.join('').replace(/[.#SE2ru]/g,''));
for(const c of chars){ // remove every instance of c
 const m=def.map.map(r=>r.split(c).join(c==='U'?'u':c==='I'?'.':c==='K'?'.':'#'));
 const d2=Object.assign({},def,{map:m}); if(c==='Z')delete d2.em; if(c==='V')delete d2.fan;
 const s2=bfs(d2); console.log('  sin',c,':',s2===null?'imposible':s2==='cap'?'cap':(s2.length+(s2.length<sol.length?' MÁS CORTO':s2===sol?' igual':'')));}
