// BFS over states: shortest length, number of shortest paths, reachable states; plus
// DFS count of all simple winning paths (no state repeated), capped.
require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const L=parseLevel(JSON.parse(process.argv[2]));
let fr=new Map([[key(L.init),[L.init,1]]]);const seen=new Set(fr.keys());let depth=0,win=0,short=-1,states=1,deadS=0;
while(fr.size&&short<0){const nx=new Map();depth++;
 for(const [k,[s,c]] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const kk=key(r.s);
  if(r.s.win){win+=c;short=depth;continue;} if(r.s.dead){continue;}
  if(seen.has(kk)){ if(nx.has(kk)) nx.get(kk)[1]+=c; continue;} seen.add(kk);states++;nx.set(kk,[r.s,c]);}
 fr=nx;}
let all=0,cap=2e6,nodes=0;const onp=new Set();
(function dfs(s){ if(nodes++>cap) return; for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;if(r.s.win){all++;continue;}if(r.s.dead)continue;const k=key(r.s);if(onp.has(k))continue;onp.add(k);dfs(r.s);onp.delete(k);} })(L.init);
console.log('short',short,'nShort',win,'allSimple',all+(nodes>cap?'+':''),'states<=short',states);
