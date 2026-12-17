const {analyze,parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function sol(def){const L=parseLevel(def);let fr=[[L.init,[]]];const seen=new Set([key(L.init)]);
 while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);const q=p.concat([r]);if(r.s.win)return [L,q];nx.push([r.s,q]);}fr=nx;}return null;}
const sk=JSON.parse(process.argv[2]);const out=[];
for(let y=0;y<sk.length;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.')
for(let v=0;v<sk.length;v++)for(let u=0;u<sk[0].length;u++)if(sk[v][u]==='.'&&(u!==x||v!==y)){
 const m=sk.map(r=>r.split(''));m[y][x]='S';m[v][u]='E';const map=m.map(r=>r.join(''));
 const a=analyze({map},3e5); if(a.sols<1||a.sols>2) continue; const [L,rs]=sol({map});
 const pairs=new Set(); let cross=0; for(const r of rs) for(const e of (r.ev||[])) if(e.via){cross++; for(const c of e.via) pairs.add(L.ppair[c]);}
 if(pairs.size===2) out.push([a.sols,a.shortest,cross,(a.dead/(a.states+1)).toFixed(2),JSON.stringify(map)]);}
out.sort((a,b)=>b[2]-a[2]||a[0]-b[0]); out.slice(0,6).forEach(r=>console.log(r.join('  '))); console.log('total',out.length);
