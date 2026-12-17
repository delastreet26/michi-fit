// rides.js file.txt -> for each "F d st json" line: rides in the unique solution
require('./core.js');
const key=s=>s.p+'|'+s.ice.join(',')+'|'+s.ph+'|'+s.sw+'|'+s.keys+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function sol(def){const L=parseLevel(def);let fr=[[L.init,'']],seen=new Set([key(L.init)]);for(let d=0;d<200&&fr.length;d++){const nx=[];for(const [s,p] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win)return p+'URDL'[m];if(r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);nx.push([r.s,p+'URDL'[m]]);}fr=nx;}return null;}
const lines=require('fs').readFileSync(process.argv[2],'utf8').split('\n').filter(l=>l.startsWith('F '));
const extra=JSON.parse(process.argv[3]||'{}');const res=[];
for(const l of lines){const m=JSON.parse(l.slice(l.indexOf('['))),def=Object.assign({map:m},extra);const p=sol(def);const L=parseLevel(def);let s=L.init,rides=0;for(const c of p){const r=tryMove(L,s,'URDL'.indexOf(c));if(r.ev.some(e=>e.lift||e.cart))rides++;s=r.s;}
 res.push([rides,p.length,l.split(' ')[2],JSON.stringify(m)]);}
res.sort((a,b)=>b[0]-a[0]||b[1]-a[1]);res.slice(0,+process.argv[4]||15).forEach(r=>console.log(r.join(' ')));
