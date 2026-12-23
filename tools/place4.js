const {analyze}=require('./core.js'); const {measure}=require('./depth.js');
const sks=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')); const extra=JSON.parse(process.argv[3]||"{}");
const MAXS=+process.env.MAXS||2;
for(const sk of sks){ const seps=sk.map((r,i)=>r[0]==='-'?i:-1).filter(i=>i>=0); const firstEnd=seps[0]??sk.length, lastStart=(seps[seps.length-1]??-1)+1;
 const out=[];
 for(let y=0;y<firstEnd;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.')
 for(let v=lastStart;v<sk.length;v++)for(let u=0;u<sk[0].length;u++)if(sk[v][u]==='.'&&!(u===x&&v===y)){
  const m=sk.map(r=>r.split(''));m[y][x]='S';m[v][u]='E';const map=m.map(r=>r.join(''));
  const a=analyze({map,...extra},2e6); if(a.sols<1||a.sols>MAXS) continue;
  const d=measure({map,...extra}); out.push([a.sols,a.shortest,d.maxTrap,d.deepTraps,d.forks,JSON.stringify(map)]);}
 out.sort((a,b)=>a[0]-b[0]||b[2]-a[2]||b[3]-a[3]); console.log('##',JSON.stringify(sk),'total',out.length); out.slice(0,+process.env.TOP||4).forEach(r=>console.log(r.join('  ')));}
