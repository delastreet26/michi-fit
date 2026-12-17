// node variants.js '<json base map with ? for optional void cells>' maxVoids
const {analyze}=require('./core.js');
const base=JSON.parse(process.argv[2]); const maxV=+(process.argv[3]||1);
const H=base.length,W=base[0].length; const cells=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(base[y][x]==='.') cells.push([x,y]);
const set=(m,x,y,c)=>{m[y]=m[y].slice(0,x)+c+m[y].slice(x+1);};
const res=[]; const seen=new Set();
function tryMap(m){const k=m.join('/'); if(seen.has(k))return; seen.add(k);
  const a=analyze(process.env.EM?{map:m,em:JSON.parse(process.env.EM)}:m,3e5); if(a.aborted||a.sols<1||a.sols>(+process.env.MAXS||4)) return; if(a.gems&&!(a.solsAll>=1&&a.sols>a.solsAll)) return;
  res.push({m,a,score:(a.dead/(a.states+1))});}
const voidsets=[[]]; if(maxV>=1) cells.forEach(c=>voidsets.push([c]));
if(maxV>=2) for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++) voidsets.push([cells[i],cells[j]]);
for(const vs of voidsets) for(const s of cells) for(const e of cells){ if(s===e||vs.includes(s)||vs.includes(e)) continue;
  const m=base.slice(); vs.forEach(([x,y])=>set(m,x,y,'#')); set(m,s[0],s[1],'S'); set(m,e[0],e[1],'E'); tryMap(m);}
res.sort((a,b)=>a.a.sols-b.a.sols||b.score-a.score);
res.slice(0,+(process.argv[4]||8)).forEach(r=>console.log(r.a.sols,r.a.solsAll,r.a.shortest,r.score.toFixed(2),JSON.stringify(r.m)));
console.log('total',res.length);
