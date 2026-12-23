// BFS shortest solution with path (same state key as cnt.js)
require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const L=parseLevel(JSON.parse(process.argv[2]));let fr=[[L.init,'']];const seen=new Set([key(L.init)]);
outer: while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;if(r.s.win){console.log(p+'URDL'[d]);break outer;}if(r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);nx.push([r.s,p+'URDL'[d]]);}fr=nx;}
