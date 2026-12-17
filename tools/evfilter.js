// reads vary output lines "len nX stY [map]" from stdin; keeps those whose shortest solution has a move with >=N events of kind K
require('./core.js');const [,,K,N,extra]=process.argv;const ex=extra?JSON.parse(extra):{};
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function sol(def){const L=parseLevel(def);let fr=[[L.init,[]]];const seen=new Set([key(L.init)]);
 while(fr.length){const nx=[];for(const [s,h] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const h2=h.concat([r.ev.filter(e=>K==='switchice'?(e.k==='switch'&&e.ice):e.k===K).length]);if(r.s.win)return h2;if(r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);nx.push([r.s,h2]);}fr=nx;}return null;}
const lines=require('fs').readFileSync(0,'utf8').split('\n').filter(l=>l.includes('['));
for(const l of lines){const map=JSON.parse(l.slice(l.indexOf('[')));const h=sol(Object.assign({map},ex));if(h&&Math.max(...h)>=+N)console.log(l);}
