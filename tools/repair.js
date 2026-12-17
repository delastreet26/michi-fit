// node repair.js '<def json>' : try moving K (and swap the old K cell for '.' or '#') ; report levels that need the lever
const {analyze,parseLevel,tryMove}=require('./core.js');
const base=JSON.parse(process.argv[2]);
const key=s=>s.p+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function stats(def){const L=parseLevel(def);let fr=[[L.init,{t:0,c:0,b:0,g:0,p:''}]];const seen=new Set([key(L.init)]);
 while(fr.length){const nx=[];for(const [s,st] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
  const s2={t:st.t+r.ev.filter(e=>e.k==='lever'||e.k==='rotate').length,c:st.c+r.ev.filter(e=>e.k==='carry').length,b:st.b+r.ev.filter(e=>e.wind).length,g:st.g+r.ev.filter(e=>e.k==='gust').length,p:st.p+'URDL'[d]};
  if(r.s.win){if(r.s.gems===L.gemsTotal)return s2;continue;} if(r.s.dead)continue; nx.push([r.s,s2]);}fr=nx;}return null;}
const H=base.map.length,W=base.map[0].length; const out=[];
const kpos=base.map.join('').indexOf('K');
for(const fill of ['.','#']) for(let i=0;i<W*H;i++){ const m=base.map.join('').split(''); if(m[i]!=='.') continue;
  m[kpos]=fill; m[i]='K'; const map=[];for(let y=0;y<H;y++) map.push(m.slice(y*W,y*W+W).join(''));
  const def={...base,map}; let a; try{a=analyze(def,3e5);}catch(e){continue;}
  if(a.aborted||a.solsAll<1||a.solsAll>1||a.sols>3) continue; const st=stats(def); if(!st||st.t<1) continue;
  out.push({map,sols:a.sols,solsAll:a.solsAll,states:a.states,trap:+(a.dead/a.states).toFixed(2),...st}); }
out.sort((a,b)=>b.states-a.states); out.slice(0,8).forEach(o=>console.log(JSON.stringify(o)));console.log('n',out.length);
