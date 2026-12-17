const {parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const def=JSON.parse(process.argv[2]);const L=parseLevel(def);let fr=[[L.init,'',[]]];const seen=new Set([key(L.init)]);const sols=[];
while(fr.length&&!sols.length){const nx=[];for(const [s,p,e] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||(r.s.dead&&!r.s.win))continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);const ev=e.concat(r.ev.filter(x=>x.k!=='step').map(x=>x.k+'@'+(p.length+1)));if(r.s.win){sols.push(p+'URDL'[d]+'  '+ev.join(' '));continue;}if(!r.s.dead)nx.push([r.s,p+'URDL'[d],ev]);}fr=nx;}
sols.forEach(s=>console.log(s));
