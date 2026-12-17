const fs=require('fs');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
eval(html.slice(html.indexOf('// LOGIC CORE'),html.indexOf('// LOGIC END'))+';global.parseLevel=parseLevel;global.tryMove=tryMove;global.T=T;');
const key=s=>s.p+'|'+s.keys+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
let seed=+process.argv[3]||1; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
function analyze(map,cap=400000){
  const L=parseLevel({map}); const memo=new Map(); let dead=0, aborted=false, minLen=Infinity;
  function rec(s,depth){ const k=key(s); if(memo.has(k)) return memo.get(k); if(memo.size>cap){aborted=true;return 0;}
    let c=0, any=false;
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; any=true; if(r.s.win){c++; minLen=Math.min(minLen,depth+1); continue;} c+=rec(r.s,depth+1);}
    if(!any) dead++; memo.set(k,c); return c;}
  const sols=rec(L.init,0);
  return {sols,dead,states:memo.size,aborted};
}
const spec=JSON.parse(process.argv[2]);
const {W,H,voids=0,dbl=0,ice=0,chest=0,gates=0,tries=3000,maxSols=6}=spec;
let best=[];
for(let t=0;t<tries;t++){
  const g=Array.from({length:H},()=>Array(W).fill('.'));
  const cells=[]; for(let y=0;y<H;y++)for(let x=0;x<W;x++)cells.push([x,y]);
  for(let i=cells.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]];}
  let k=0; const put=(ch,n)=>{for(let i=0;i<n;i++){const [x,y]=cells[k++];g[y][x]=ch;}};
  put('S',1);put('E',1);put('#',voids);put('2',dbl);put('I',ice);put('F',ice);put('C',chest);put('L',chest);
  if(gates){put('o',1);put('G',gates);}
  const map=g.map(r=>r.join(''));
  const a=analyze(map);
  if(a.aborted||a.sols<1||a.sols>maxSols) continue;
  const score=a.dead/(a.states+1)*100 - a.sols*2 + a.states/200;
  best.push({map,score,...a});
}
best.sort((a,b)=>b.score-a.score);
for(const b of best.slice(0,4)) console.log(JSON.stringify(b.map), 'sols',b.sols,'dead',b.dead,'states',b.states,'score',b.score.toFixed(1));
console.log('found',best.length);
