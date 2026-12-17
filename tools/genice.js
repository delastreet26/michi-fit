// node genice.js W H '{spec}'  spec: lines:[len..], cross:0/1, blocks, fire, water, pillars, voids, dbl, gems, minSlides, minHits, minMelts, fallTrap, maxSols, budget
const {analyze,parseLevel,tryMove}=require('./core.js');
const W=+process.argv[2],H=+process.argv[3],sp=JSON.parse(process.argv[4]);
const t0=Date.now(); const R=n=>Math.floor(Math.random()*n);
const key=s=>s.p+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function dist(L,a,b){return Math.abs(a%L.W-b%L.W)+Math.abs(((a/L.W)|0)-((b/L.W)|0));}
function bfs(def){const L=parseLevel(def);let fr=[[L.init,'',0,0,0]];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p,sl,hi,me] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    const st=r.ev.find(e=>e.k==='step'); const sl2=sl+(st&&dist(L,st.from,st.to)>1?1:0);
    const ice=r.ev.filter(e=>e.k==='slide'||e.k==='melt'||e.k==='sink'); const hi2=hi+((ice.length>=2||(ice.length===1&&!st))?1:0); const me2=me+r.ev.filter(e=>e.k==='melt').length;
    if(r.s.win){if(r.s.gems===L.gemsTotal)return {p:p+'URDL'[d],sl:sl2,hi:hi2,me:me2};continue;} if(r.s.dead) continue; nx.push([r.s,p+'URDL'[d],sl2,hi2,me2]);}fr=nx; if(seen.size>4e5) return null;}return null;}
function fallsEarly(def){const L=parseLevel(def);let fr=[L.init];for(let dep=0;dep<4;dep++){const nx=[];for(const s of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;if(r.s.dead)return true;nx.push(r.s);}fr=nx;}return false;}
const out=[];
for(let it=0;(Date.now()-t0)/1000<sp.budget;it++){
  const g=Array.from({length:H},()=>Array(W).fill('.'));
  const free=()=>{for(let k=0;k<200;k++){const x=R(W),y=R(H);if(g[y][x]==='.')return [x,y];}return null;};
  const put=(c,n)=>{for(let k=0;k<n;k++){const f=free();if(f)g[f[1]][f[0]]=c;}};
  if(sp.cross){const cx=1+R(W-2),cy=1+R(H-2);g[cy][cx]='=';for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const L2=1+R(2);for(let k=1;k<=L2;k++){const x=cx+dx*k,y=cy+dy*k;if(x>=0&&y>=0&&x<W&&y<H)g[y][x]='=';}}}
  for(const len of (sp.lines||[])){const hz=R(2);const x0=R(hz?Math.max(1,W-len+1):W),y0=R(hz?H:Math.max(1,H-len+1));for(let k=0;k<len;k++){const x=x0+(hz?k:0),y=y0+(hz?0:k);if(x<W&&y<H)g[y][x]='=';}}
  put('#',sp.voids||0); put('X',sp.pillars||0); put('I',sp.blocks||0); put('F',sp.fire||0); put('~',sp.water||0); put('2',sp.dbl||0);
  for(let k=0;k<(sp.gems||0);k++){const f=free();if(!f)break;const [x,y]=f;const [dx,dy]=[[1,0],[0,1]][R(2)];if(x+dx<W&&y+dy<H&&g[y+dy][x+dx]==='.'){g[y][x]='$';g[y+dy][x+dx]='$';}}
  put('S',1); put('E',1);
  const map=g.map(r=>r.join('')); const j=map.join(''); if(!j.includes('S')||!j.includes('E')) continue;
  if(sp.gems&&!j.includes('$')) continue;
  const def={map};
  const a=analyze(def,2e5); if(a.aborted||a.sols<1||a.sols>(sp.maxSols||3)) continue;
  if(a.gems&&!(a.solsAll>=1&&a.sols>a.solsAll)) continue;
  const b=bfs(def); if(!b||b.sl<(sp.minSlides||0)||b.hi<(sp.minHits||0)||b.me<(sp.minMelts||0)) continue;
  if(sp.fallTrap&&!fallsEarly(def)) continue;
  const trap=a.dead/(a.states+1);
  const score=trap+b.sl*0.03+b.hi*0.08+b.me*0.04-(a.sols-1)*0.04;
  out.push({map,sols:a.sols,solsAll:a.solsAll,steps:b.p.length,sl:b.sl,hi:b.hi,me:b.me,trap:+trap.toFixed(2),score:+score.toFixed(3),sol:b.p});
}
out.sort((a,b)=>b.score-a.score);
const seenM=new Set(); let n=0; for(const o of out){const k=o.map.join('/'); if(seenM.has(k))continue; seenM.add(k); console.log(JSON.stringify(o)); if(++n>=5)break;}
console.log('found',out.length);
