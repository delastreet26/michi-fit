const {analyze}=require('./core.js');
let seed=+process.argv[3]||1; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
const ri=n=>Math.floor(rnd()*n);
const spec=JSON.parse(process.argv[2]);
const {W,H,fill=.8,dbl=0,ice=0,water=0,chest=0,gates=0,elec=0,gems=0,pillars=0,tries=300,minSols=1,maxSols=4,cap=300000,mode='hard'}=spec;
const N=[[0,-1],[1,0],[0,1],[-1,0]];
function walk(){
  let x=ri(W),y=ri(H); const visits=new Map(); const path=[[x,y]]; visits.set(y*W+x,1); let dleft=dbl;
  const deg=o=>{let c=0;for(const [dx,dy] of N){const nx=o[0]+dx,ny=o[1]+dy;if(nx>=0&&ny>=0&&nx<W&&ny<H&&!visits.get(ny*W+nx))c++;}return c;};
  for(let step=0;step<W*H*3;step++){
    const opts=[];
    for(const [dx,dy] of N){const nx=x+dx,ny=y+dy; if(nx<0||ny<0||nx>=W||ny>=H) continue; const i=ny*W+nx; const v=visits.get(i)||0;
      const prev=path.length>1?path[path.length-2][1]*W+path[path.length-2][0]:-1;
      if(v===0) opts.push([nx,ny,0]); else if(v===1&&dleft>0&&path.length>2&&i!==prev&&i!==path[0][1]*W+path[0][0]) opts.push([nx,ny,1]);}
    if(!opts.length) break;
    const fresh=opts.filter(o=>!o[2]); let pick;
    if(fresh.length&&(rnd()>.15||opts.length===fresh.length)){fresh.sort((a,b)=>deg(a)-deg(b)+(rnd()-.5)*1.6);pick=fresh[0];}
    else pick=opts.filter(o=>o[2])[0]||fresh[0];
    [x,y]=pick; const i=y*W+x; visits.set(i,(visits.get(i)||0)+1); if(pick[2]) dleft--; path.push([x,y]);
    if(visits.size>=W*H*fill&&dleft===0&&rnd()<.3) break;
  }
  return {path,visits};
}
const out=[]; const T0=Date.now(); const budget=(spec.budget||420)*1000;
for(let t=0;t<tries&&Date.now()-T0<budget;t++){
  const {path,visits}=walk();
  if(visits.size<W*H*fill*0.95) continue;
  const first=path[0], last=path[path.length-1];
  if(visits.get(last[1]*W+last[0])>1) continue;
  if(dbl&&[...visits.values()].filter(v=>v>1).length<dbl) continue;
  const g=Array.from({length:H},()=>Array(W).fill('#'));
  for(const [i,v] of visits) g[(i/W)|0][i%W]=v>1?'2':'.';
  g[first[1]][first[0]]='S'; g[last[1]][last[0]]='E';
  const order=[]; const seen=new Set();
  for(const [x,y] of path){const i=y*W+x; if(!seen.has(i)){seen.add(i);order.push(i);}}
  const at=i=>g[(i/W)|0][i%W], set=(i,ch)=>{g[(i/W)|0][i%W]=ch;};
  const plain=order.filter(i=>at(i)==='.'); const used=new Set(); let ok=true;
  const pickAfter=(minIdx)=>{const c=plain.filter(i=>!used.has(i)&&order.indexOf(i)>minIdx); if(!c.length){ok=false;return -1;} const i=c[ri(c.length)]; used.add(i); return i;};
  for(let c=0;c<chest&&ok;c++){const a=pickAfter(0); if(!ok)break; const b=pickAfter(order.indexOf(a)); if(!ok)break; set(a,'C'); set(b,'L');}
  if(gates&&ok){const lim=order.length-gates-2; const cand=plain.filter(i=>!used.has(i)&&order.indexOf(i)<lim&&order.indexOf(i)>1);
    if(!cand.length) ok=false; else {const sw=cand[ri(cand.length)]; used.add(sw); set(sw,'o'); for(let k=0;k<gates&&ok;k++){const gi=pickAfter(order.indexOf(sw)); if(ok) set(gi,'G');}}}
  if(!ok) continue;
  const voidAdj=()=>{const res=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y][x]!=='#')continue;let n=0;for(const [dx,dy] of N){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<W&&ny<H&&g[ny][nx]!=='#'&&g[ny][nx]!=='X'&&g[ny][nx]!=='K')n++;}if(n)res.push([y*W+x,n]);}return res;};
  const base=g.map(r=>r.slice());
  const attempts=(ice||water||elec)?40:1;
  for(let at2=0;at2<attempts;at2++){
    const gg=base.map(r=>r.slice()); const u=new Set(used); let good=true;
    const free=()=>plain.filter(i=>!u.has(i));
    const put=(ch)=>{const c=free(); if(!c.length){good=false;return;} const i=c[ri(c.length)]; u.add(i); gg[(i/W)|0][i%W]=ch;};
    for(let k=0;k<ice&&good;k++){put('I');put('F');}
    for(let k=0;k<water&&good;k++){put('I');put('~');}
    if(elec&&good){ for(let k=0;k<elec&&good;k++) put(rnd()<.5?'a':'b');
      const va=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(gg[y][x]==='#'){for(const [dx,dy] of N){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<W&&ny<H&&gg[ny][nx]!=='#'){va.push(y*W+x);break;}}}
      if(!va.length) good=false; else {const i=va[ri(va.length)]; gg[(i/W)|0][i%W]='K';}
      const m=gg.flat().join(''); if(!m.includes('a')||!m.includes('b')) good=false; }
    if(!good) continue;
    // pillars: decorative obstacles on void cells touching the floor
    if(pillars){const va=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(gg[y][x]==='#'){let n=0;for(const [dx,dy] of N){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<W&&ny<H&&!'#XK'.includes(gg[ny][nx]))n++;}if(n>=2)va.push(y*W+x);}
      for(let k=0;k<pillars&&va.length;k++){const j=ri(va.length);const i=va.splice(j,1)[0];gg[(i/W)|0][i%W]='X';}}
    let map=gg.map(r=>r.join('')), a=null;
    if(gems){
      let placed=false;
      for(let gt=0;gt<14&&!placed;gt++){
        const g2=gg.map(r=>r.slice());
        // a secret passage = two adjacent hidden cells, each touching the floor
        const flo=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!'#XK~$'.includes(g2[y][x]);
        const touch=(x,y)=>N.some(([dx,dy])=>flo(x+dx,y+dy));
        const pairs=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g2[y][x]==='#'&&touch(x,y))for(const [dx,dy] of [[1,0],[0,1]]){const x2=x+dx,y2=y+dy;if(x2<W&&y2<H&&g2[y2][x2]==='#'&&touch(x2,y2))pairs.push([y*W+x,y2*W+x2]);}
        if(pairs.length<gems) break;
        let fail=false;
        for(let k=0;k<gems;k++){const c=pairs.filter(([a,b])=>g2[(a/W)|0][a%W]==='#'&&g2[(b/W)|0][b%W]==='#'); if(!c.length){fail=true;break;} const [a,b]=c[ri(c.length)]; g2[(a/W)|0][a%W]='$'; g2[(b/W)|0][b%W]='$';}
        if(fail) break;
        const m2=g2.map(r=>r.join('')); const a2=analyze(m2,cap);
        if(!a2.aborted&&a2.solsAll>=1&&a2.sols>a2.solsAll){map=m2;a=a2;placed=true;}
      }
      if(!placed) continue;
    } else a=analyze(map,cap);
    if(a.aborted||a.sols<minSols||a.sols>maxSols) continue;
    const dr=a.dead/(a.states+1);
    let score;
    if(mode==='easy') score= -a.states/50 + Math.min(a.sols,20) - (a.shortest<6?20:0) + (gems&&a.solsAll<a.sols?15:0);
    else score= dr*100 - a.sols*3 + Math.log(a.states+1)*6 + (gems?Math.min(10,(a.sols-a.solsAll)):0) + (gems&&a.solsAll<=2?6:0);
    out.push({map,score,...a}); break;
  }
}
out.sort((a,b)=>b.score-a.score);
const seenM=new Set();
for(const b of out){const k=b.map.join('/'); if(seenM.has(k))continue; seenM.add(k); if(seenM.size>4)break;
  console.log(JSON.stringify(b.map),`sols=${b.sols} all=${b.solsAll} len=${b.shortest}/${b.shortestAll} states=${b.states} dead=${(b.dead/(b.states+1)).toFixed(2)} score=${b.score.toFixed(1)}`);}
console.log('found',out.length);
