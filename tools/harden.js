// node harden.js N [iteraciones]  -> busca una variante MÁS DIFÍCIL del nivel N con las mismas piezas (mutando posiciones)
// criterio: camino mínimo único, >= pasos mínimos, el juego al azar casi nunca gana, muchas trampas en la solución
const fs=require('fs');const {parseLevel}=require('./core.js');const {nshort,rnd,solveInfo}=require('./genr.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const n=+process.argv[2], IT=+process.argv[3]||800; const def0=LEVELS[n-1]; const def=JSON.parse(JSON.stringify(def0));
if(process.env.GROW){ const f=def.map.join('').includes('=')?'=':'.'; if(def.map.some(r=>/^-+$/.test(r))){ def.map=def.map.map(r=>r+(/^-+$/.test(r)?'-':f)); } else { def.map=def.map.map(r=>r+(/^~+$/.test(r)?'~':f)); def.map.push(f.repeat(def.map[0].length)); } } const H=def.map.length, W=def.map[0].length;
const fixedRow=y=>/^-+$/.test(def.map[y]);
const cells=[]; for(let y=0;y<H;y++) if(!fixedRow(y)) for(let x=0;x<W;x++) cells.push([x,y]);
const get=(m,x,y)=>m[y][x]; const set=(m,x,y,c)=>{const a=m.map(r=>r.split(''));a[y][x]=c;return a.map(r=>r.join(''));};
const FILL=def.map.join('').includes('=')?'=':'.';
function score(map){ const d=Object.assign({},def,{map}); let L; try{L=parseLevel(d);}catch(e){return null;} if(L.start<0||L.exit<0) return null;
  const ns=nshort(d,60000); if(!ns||ns.count>(+process.env.MAXC||1)) return null; const rw=rnd(d,500); const inf=solveInfo(d,60000); if(!inf||inf.n<1) return null;
  return {len:ns.len,rw,trap:inf.trap,dec:inf.dec,val:-(rw*100)+inf.trap*0.8+Math.min(ns.len,26)*0.3}; }
let cur=def.map, cs=score(cur); console.log(n,def.name,'original',cs&&JSON.stringify({len:cs.len,rw:+(cs.rw*100).toFixed(2),trap:cs.trap})); let best=cs?{map:cur,s:cs}:null;
const protectedCh=new Set(['S','E','C','L','P','Q','T','Y','y','K','Z','V','U','u','r','J','B','M','N','o','G','I','F','~','b']);
for(let it=0;it<IT;it++){ let m=best?best.map:cur; const r=Math.random();
  const [x1,y1]=cells[Math.random()*cells.length|0],[x2,y2]=cells[Math.random()*cells.length|0];
  if(r<.5){ const a=get(m,x1,y1),b=get(m,x2,y2); if(a===b) continue; if(process.env.RESTRICT&&!("\.=X#".includes(a)&&"\.=X#".includes(b))) continue; m=set(set(m,x1,y1,b),x2,y2,a); }
  else if(r<.8){ const a=get(m,x1,y1); if(a===FILL) m=set(m,x1,y1,'X'); else if(a==='X') m=set(m,x1,y1,FILL); else continue; }
  else { const a=get(m,x1,y1); if(a===FILL) m=set(m,x1,y1,'.'); else if(a==='.') m=set(m,x1,y1,FILL); else continue; }
  const s=score(m); if(!s) continue; if(s.len<(+process.env.MINLEN||Math.max(14,(cs?cs.len:12)))) continue;
  if(!best||s.val>best.s.val){ best={map:m,s}; console.log('mejora',it,JSON.stringify({len:s.len,rw:+(s.rw*100).toFixed(2),trap:s.trap,dec:s.dec})); console.log(m.join('\n')); } }
console.log('FINAL'); if(best){ console.log(JSON.stringify(best.map)); }
