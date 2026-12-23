const {parseLevel,tryMove}=require('./core.js');const T=global.T;
const def={map:["Z#M...","......","......","S.V.FE"],em:["R2"],fan:["RB"]}; const L=parseLevel(def);
const key=s=>s.p+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
let fr=[L.init];const seen=new Set([key(L.init)]);let found=0,fanOn=0;
while(fr.length){const nx=[];for(const s of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
  if(r.s.type[3*6+4]!==T.FIRE) found++; nx.push(r.s);}fr=nx;}
console.log('states',seen.size,'fire gone states',found, 'mirror r0',L.init.r[2], 'fans',JSON.stringify(L.fans), 'ems',JSON.stringify(L.ems));
// min remaining tiles over reachable states, show best state
const rem=s=>{let n=0;for(let i=0;i<s.r.length;i++) if(s.r[i]>0&&[1,2,3,4,5,6,13].includes(s.type[i])) n++; return n;};
let best=99,bs=null;fr=[L.init];const seen2=new Set([key(L.init)]);
while(fr.length){const nx=[];for(const s of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen2.has(k))continue;seen2.add(k);const q=rem(r.s);if(q<best){best=q;bs=r.s;}nx.push(r.s);}fr=nx;}
console.log('best remaining',best);let g='';for(let y=0;y<4;y++){for(let x=0;x<6;x++){const i=y*6+x;g+=(bs.p===i?'@':bs.r[i]>0?'o':'.')+(bs.type[i]);g+=' ';}g+='\n';}console.log(g);
