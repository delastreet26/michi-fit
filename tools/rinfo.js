// rinfo.js file : per level: solution, rides (from->to), lever pulls, allSimple count
require('./core.js');
const key=s=>s.p+'|'+s.ph+'|'+s.sw+'|'+s.keys+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
for(const line of require('fs').readFileSync(process.argv[2],'utf8').trim().split('\n')){ const [n,j]=line.split('|'); const def=JSON.parse(j); const L=parseLevel(def);
 let fr=[[L.init,'']],seen=new Set([key(L.init)]),sol=null;for(let d=0;d<90&&fr.length&&!sol;d++){const nx=[];for(const [s,p] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){sol=sol||p+'URDL'[m];continue;}if(r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);nx.push([r.s,p+'URDL'[m]]);}fr=nx;}
 let s=L.init;const ev=[];const W=L.W,f=i=>(i%W)+','+((i/W)|0);for(const c of sol||''){const r=tryMove(L,s,'URDL'.indexOf(c));for(const e of r.ev){if(e.cart)ev.push('cart '+f(e.cart[0])+'>'+f(e.to));if(e.lift)ev.push('lift');if(e.k==='lever')ev.push('lever');if(e.k==='gate')ev.push('gate');if(e.k==='melt'||e.k==='sink'||e.k==='slide')ev.push(e.k);}s=r.s;}
 let all=0,nodes=0;const on=new Set();(function dfs(s){if(nodes++>3e5)return;for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){all++;continue;}if(r.s.dead)continue;const k=key(r.s);if(on.has(k))continue;on.add(k);dfs(r.s);on.delete(k);}})(L.init);
 console.log(n,(sol||'').length,'all'+all+(nodes>3e5?'+':''),ev.join(' | '));}
