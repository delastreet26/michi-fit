// skeleton with S fixed: try every E, keep unique/2-sol ones with REQ events, score with depth
const {analyze,parseLevel,tryMove}=require('./core.js');const {measure}=require('./depth.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function sol(def){const L=parseLevel(def);let fr=[[L.init,[]]];const seen=new Set([key(L.init)]);while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);const q=p.concat([r]);if(r.s.win)return q;nx.push([r.s,q]);}fr=nx;}return null;}
const sk=JSON.parse(process.argv[2]);const extra=JSON.parse(process.argv[3]||'{}');const req=(process.env.REQ||'').split(',').filter(Boolean);
for(let y=0;y<sk.length;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.'){const m=sk.map(r=>r.split(''));m[y][x]='E';const map=m.map(r=>r.join(''));
 const a=analyze({map,...extra},+process.env.LIM||5e5);if(a.sols<1||a.sols>(+process.env.MAXS||2))continue;const rs=sol({map,...extra});const ks=new Set();
 for(const r of rs)for(const e of r.ev)ks.add(e.k+(e.k==='switch'&&e.ice?'_ice':''));if(!req.every(k=>ks.has(k)))continue;
 console.log(a.sols,a.shortest,JSON.stringify(measure({map,...extra})),JSON.stringify(map));}
