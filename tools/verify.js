// node verify.js '<def json>' -> solver stats + the events of the shortest full solution + init sanity
const {analyze,parseLevel,tryMove}=require('./core.js');
const def=JSON.parse(process.argv[2]); const L=parseLevel(def);
const key=s=>s.p+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const raw=def.map.join(''); const issues=[];
if(L.init.type.filter(t=>t===T.FIRE).length!==raw.split('F').length-1) issues.push('fire gone at start');
if(L.init.p!==L.start) issues.push('carried at start');
let fr=[[L.init,[]]],seen=new Set([key(L.init)]),sol=null;
while(fr.length&&!sol){const nx=[];for(const [s,h] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);const h2=h.concat([['URDL'[d],r.ev.map(e=>e.k+(e.wind?'(w)':'')).filter(k=>k!=='step').join(',')]]);
 if(r.s.win){if(r.s.gems===L.gemsTotal){sol=h2;break;}continue;} if(r.s.dead)continue; nx.push([r.s,h2]);} fr=nx;}
const a=analyze(def,2e6);
console.log(JSON.stringify({sols:a.sols,solsAll:a.solsAll,states:a.states,trap:+(a.dead/a.states).toFixed(2),len:sol&&sol.length,issues}));
if(sol) console.log(sol.map(([d,e])=>d+(e?'['+e+']':'')).join(' '));
