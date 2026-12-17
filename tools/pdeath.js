// counts reachable states (before win) by kind of death available, and portal jumps in the shortest solution
require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.sw+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const def=JSON.parse(process.argv[2]); const L=parseLevel(def);
let fr=[[L.init,'']],seen=new Set([key(L.init)]),deaths={},sol=null;
for(let d=0;d<80&&fr.length&&!sol;d++){const nx=[];for(const [s,p] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;
 if(r.s.win){sol=sol||p+'URDL'[m];continue;}
 if(r.s.dead){const e=r.ev.find(e=>e.k==='fall'||e.k==='burn'||e.k==='shock');const st=r.ev.find(e=>e.k==='step');const k=e.k+(st&&st.via?'-portal':'')+(e.wind?'-wind':'');deaths[k]=(deaths[k]||0)+1;continue;}
 const kk=key(r.s);if(seen.has(kk))continue;seen.add(kk);nx.push([r.s,p+'URDL'[m]]);}fr=nx;}
let s=L.init,j=0,dr=0;for(const c of sol||''){const r=tryMove(L,s,'URDL'.indexOf(c));if(r.ev.some(e=>e.drop))dr++;if(r.ev.some(e=>(e.k==='step'||e.k==='carry')&&e.via))j++;s=r.s;}
console.log('sol',sol&&sol.length,sol,'jumps',j,'drops',dr,JSON.stringify(deaths));
