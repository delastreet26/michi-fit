// node fixlever.js N  -> prueba mover el inicio (S) o la palanca (K) del nivel N y lista variantes con camino mínimo único
// y la primera pulsación de palanca lo más tarde posible
const fs=require('fs');const {parseLevel,tryMove}=require('./core.js');const {nshort,rnd}=require('./genr.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfsPath(def,cap=150000){const L=parseLevel(def);let fr=[[L.init,[]]];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    if(r.s.win)return {L,p:p.concat(d)};nx.push([r.s,p.concat(d)]);if(seen.size>cap)return null;}fr=nx;}return null;}
function firstLever(L,p){let s=L.init;for(let i=0;i<p.length;i++){const r=tryMove(L,s,p[i]);if(r.ev.some(e=>e.k==='lever'))return i+1;s=r.s;}return 99;}
const n=+process.argv[2]; const def=LEVELS[n-1]; const H=def.map.length, W=def.map[0].length;
const set=(m,x,y,c)=>{const a=m.map(r=>r.split(''));a[y][x]=c;return a.map(r=>r.join(''));};
const find=c=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(def.map[y][x]===c)return [x,y];};
const base=bfsPath(def); const baseLen=base&&base.p.length; console.log(n,def.name,'original: pasos',baseLen,'primera palanca',base&&firstLever(base.L,base.p));
const REF=(nshort(def,150000)||{count:1}).count; console.log('caminos mínimos originales',REF);
const [sx,sy]=find('S'), [kx,ky]=find('K'); const out=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){ if(def.map[y][x]!=='.') continue;
  for(const mode of ['S','K']){ let m=def.map;
    if(mode==='S'){ m=set(set(m,sx,sy,'.'),x,y,'S'); } else { m=set(set(m,kx,ky,'.'),x,y,'K'); }
    const d2=Object.assign({},def,{map:m}); let ns; try{ns=nshort(d2,80000);}catch(e){continue;} if(!ns||ns.count>REF) continue;
    const b=bfsPath(d2); if(!b) continue; const fl=firstLever(b.L,b.p); out.push({mode,x,y,len:ns.len,fl,map:m}); } }
out.sort((a,b)=>b.fl-a.fl||b.len-a.len);
for(const o of out.slice(0,5)){ console.log(o.mode,'->',o.x+','+o.y,'pasos',o.len,'primera palanca en el paso',o.fl,'azar%',(rnd(Object.assign({},def,{map:o.map}),600)*100).toFixed(2)); console.log(o.map.join('\n')); }
