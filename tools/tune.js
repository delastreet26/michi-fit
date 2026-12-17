// node tune.js '<def>' [maxVoids=2] : add up to N holes on '.' cells; keep unique full solution, no start-up events; rank by states
const {analyze,parseLevel}=require('./core.js');
const base=JSON.parse(process.argv[2]); const maxV=+(process.argv[3]||2);
const flat=base.map.join(''), W=base.map[0].length, H=base.map.length;
const cells=[...flat].map((c,i)=>c==='.'?i:-1).filter(i=>i>=0);
const sets=[[]]; cells.forEach(a=>sets.push([a])); if(maxV>=2) for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++) sets.push([cells[i],cells[j]]);
const out=[];
for(const vs of sets){ const m=[...flat]; vs.forEach(i=>m[i]='#'); const map=[];for(let y=0;y<H;y++)map.push(m.slice(y*W,y*W+W).join(''));
  const def={...base,map}; let L; try{L=parseLevel(def);}catch(e){continue;}
  if(L.init.p!==L.start||L.init.type.filter(t=>t===T.FIRE).length!==map.join('').split('F').length-1) continue;
  const a=analyze(def,1e6); if(a.aborted||a.solsAll!==1||a.sols>(+process.env.MAXS||2)) continue;
  out.push({map,sols:a.sols,states:a.states,trap:+(a.dead/a.states).toFixed(2),len:a.shortestAll}); }
out.sort((a,b)=>b.states-a.states); out.slice(0,6).forEach(o=>console.log(JSON.stringify(o))); console.log('n',out.length);
