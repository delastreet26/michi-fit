const {parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const def=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));const L=parseLevel(def);
const REQ=new Set([1,2,3,4,5,6,13]);const rem=s=>{let n=0;for(let i=0;i<s.r.length;i++)if(s.r[i]>0&&REQ.has(s.type[i])&&s.ice.indexOf(i)<0)n++;return n;};
const prev=new Map();const k0=key(L.init);prev.set(k0,null);let fr=[[L.init,k0]];const evs={};let best=[1e9,null,null];
while(fr.length&&prev.size<+(process.env.LIM||2e6)){const nx=[];for(const[s,k]of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const kk=key(r.s);if(prev.has(kk))continue;prev.set(kk,[k,'URDL'[d],s]);
 for(const e of r.ev){const tag=e.k+(e.wind?'(w)':'')+'@'+(e.i??e.to);evs[tag]=(evs[tag]||0)+1;}
 if(r.s.dead||r.s.win)continue;const m=rem(r.s);if(m<best[0])best=[m,kk,r.s];nx.push([r.s,kk]);}fr=nx;}
console.log('states',prev.size);const W=L.W;
console.log('events',Object.keys(evs).filter(t=>!/^step|^move/.test(t)).map(t=>{const[a,b]=t.split('@');return a+'('+(b%W)+','+(b/W|0)+')';}).join(' '));
let p='';let k=best[1];while(prev.get(k)){p=prev.get(k)[1]+p;k=prev.get(k)[0];}
console.log('best remaining',best[0],'path',p);
const s=best[2];const rows=[];for(let y=0;y<L.H;y++){let r='';for(let x=0;x<W;x++){const i=y*W+x;r+= i===s.p?'@':s.ice.includes(i)?'I':(s.r[i]>0&&REQ.has(s.type[i]))?'+':'.'+''}rows.push(r);}console.log(rows.join('\n'));
