require('./core.js');const fs=require('fs');const sp=JSON.parse(fs.readFileSync(process.argv[2]));
const lines=[...new Set(process.argv.slice(3).flatMap(f=>fs.readFileSync(f,'utf8').trim().split('\n')))];
const out=[];
for(const l of lines){const p=l.split(' ');const map=JSON.parse(p[3]);const sol=p[4];const L=parseLevel({map,em:sp.em,fan:sp.fan});let s=L.init;const ev={};const t=[];
 for(const [i,ch] of [...sol].entries()){const q=tryMove(L,s,'URDL'.indexOf(ch));s=q.s;for(const e of q.ev)if(['mirror','carry','gust','lever','ride','cartsend','slide','sink','melt'].includes(e.k)){ev[e.k]=(ev[e.k]||0)+1;t.push((i+1)+e.k);}}
 const sc=sol.length+5*(ev.mirror||0)+6*(ev.carry||0)+3*(ev.gust||0)+4*(ev.sink||0)+2*(ev.slide||0);out.push([sc,sol.length,t.join(' '),JSON.stringify(map)]);}
out.sort((a,b)=>b[0]-a[0]);const seen=new Set();let k=0;for(const o of out){if(seen.has(o[2]))continue;seen.add(o[2]);console.log(o.join(' | '));if(++k>=12)break;}
