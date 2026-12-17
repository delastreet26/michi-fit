const fs=require('fs');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
eval(html.slice(html.indexOf('// LOGIC CORE'),html.indexOf('// LOGIC END'))+';global.parseLevel=parseLevel;global.tryMove=tryMove;');
const key=s=>s.p+'|'+s.keys+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
let seed=+process.argv[3]||1; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
const ri=n=>Math.floor(rnd()*n);
function analyze(map,cap=300000){
  const L=parseLevel({map}); const memo=new Map(); let dead=0, aborted=false;
  function rec(s){ const k=key(s); if(memo.has(k)) return memo.get(k); if(memo.size>cap){aborted=true;return 0;}
    let c=0, any=false;
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; any=true; if(r.s.win){c++;continue;} c+=rec(r.s); if(aborted) return 0;}
    if(!any) dead++; memo.set(k,c); return c;}
  const sols=rec(L.init);
  return {sols,dead,states:memo.size,aborted};
}
const spec=JSON.parse(process.argv[2]);
const {W,H,fill=.8,dbl=0,ice=0,chest=0,gates=0,tries=400,maxSols=4}=spec;
function walk(){
  const N=[[0,-1],[1,0],[0,1],[-1,0]];
  let x=ri(W),y=ri(H); const visits=new Map(); const path=[[x,y]]; visits.set(y*W+x,1);
  let dleft=dbl;
  for(let step=0;step<W*H*3;step++){
    const opts=[];
    for(const [dx,dy] of N){const nx=x+dx,ny=y+dy; if(nx<0||ny<0||nx>=W||ny>=H) continue; const i=ny*W+nx; const v=visits.get(i)||0;
      if(v===0) opts.push([nx,ny,0]); else if(v===1&&dleft>0&&path.length>2&&i!==path[path.length-2][1]*W+path[path.length-2][0]&&i!==path[0][1]*W+path[0][0]) opts.push([nx,ny,1]);}
    if(!opts.length) break;
    // prefer fresh cells, warnsdorff-ish with randomness
    let fresh=opts.filter(o=>!o[2]);
    let pick;
    if(fresh.length&&(rnd()>.12||opts.length===fresh.length)){
      fresh.sort((a,b)=>deg(a)-deg(b)+ (rnd()-.5)*1.5); pick=fresh[0];
    } else pick=opts.filter(o=>o[2])[0]||fresh[0];
    function deg(o){let c=0;for(const [dx,dy] of N){const nx=o[0]+dx,ny=o[1]+dy;if(nx>=0&&ny>=0&&nx<W&&ny<H&&!visits.get(ny*W+nx))c++;}return c;}
    [x,y]=pick; const i=y*W+x; visits.set(i,(visits.get(i)||0)+1); if(pick[2]) dleft--; path.push([x,y]);
    if(visits.size>=W*H*fill && dleft===0 && rnd()<.3) break;
  }
  return {path,visits};
}
let out=[];
for(let t=0;t<tries;t++){
  const {path,visits}=walk();
  if(visits.size<W*H*fill*0.95) continue;
  const last=path[path.length-1], first=path[0];
  if((visits.get(last[1]*W+last[0]))>1) continue;
  const g=Array.from({length:H},()=>Array(W).fill('#'));
  for(const [i,v] of visits){g[(i/W)|0][i%W]=v>1?'2':'.';}
  if(dbl && [...visits.values()].filter(v=>v>1).length<dbl) continue;
  g[first[1]][first[0]]='S'; g[last[1]][last[0]]='E';
  // the actual cell of the exit must be fresh, and is placed at path end; the cell before is a tile.
  // order of first visits along the path
  const order=[]; const seen=new Set();
  for(const [x,y] of path){const i=y*W+x; if(!seen.has(i)){seen.add(i);order.push(i);}}
  const plain=order.filter(i=>g[(i/W)|0][i%W]==='.');
  const set=(i,ch)=>{g[(i/W)|0][i%W]=ch;};
  // mechanics that follow order: chest before lock, switch before gates
  let ok=true; const used=new Set();
  const pickAfter=(minIdx)=>{const c=plain.filter(i=>!used.has(i)&&order.indexOf(i)>minIdx); if(!c.length){ok=false;return -1;} const i=c[ri(c.length)]; used.add(i); return i;};
  for(let c=0;c<chest;c++){const a=pickAfter(0); if(!ok)break; const b=pickAfter(order.indexOf(a)); if(!ok)break; set(a,'C'); set(b,'L');}
  if(gates&&ok){const lim=order.length-gates-2; const cand=plain.filter(i=>!used.has(i)&&order.indexOf(i)<lim&&order.indexOf(i)>1); if(!cand.length) ok=false; else {const sw=cand[ri(cand.length)]; used.add(sw); set(sw,'o'); for(let k=0;k<gates;k++){const gi=pickAfter(order.indexOf(sw)); if(!ok)break; set(gi,'G');}}}
  if(!ok) continue;
  // ice/fire: random tries over remaining plain cells, verified by solver
  const base=g.map(r=>r.slice());
  for(let attempt=0;attempt<(ice?40:1);attempt++){
    const gg=base.map(r=>r.slice()); const free=plain.filter(i=>!used.has(i));
    let good=true; const u=new Set();
    for(let k=0;k<ice;k++){
      const c=free.filter(i=>!u.has(i)); if(c.length<2){good=false;break;}
      const a=c[ri(c.length)]; u.add(a); const c2=c.filter(i=>i!==a); const b=c2[ri(c2.length)]; u.add(b);
      gg[(a/W)|0][a%W]='I'; gg[(b/W)|0][b%W]='F';
    }
    if(!good) break;
    const map=gg.map(r=>r.join(''));
    const a=analyze(map);
    if(a.aborted||a.sols<1||a.sols>maxSols) continue;
    const score=a.dead/(a.states+1)*100 - a.sols*3 + Math.log(a.states)*6;
    out.push({map,score,...a}); break;
  }
}
out.sort((a,b)=>b.score-a.score);
for(const b of out.slice(0,4)) console.log(JSON.stringify(b.map),'sols',b.sols,'dead',b.dead,'states',b.states,'score',b.score.toFixed(1));
console.log('found',out.length);
