// fingerprint every level: BFS over all states (cap), shortest path, #shortest, #states, #dead
const fs=require('fs');require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(','):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
const from=+(process.env.FROM||1);
LEVELS.forEach((l,li)=>{ if(li+1<from) return; const L=parseLevel(l);
  let fr=new Map([[key(L.init),[L.init,1,'']]]);const seen=new Set(fr.keys());let short=null,nS=0,dead=0,d=0;
  while(fr.size&&seen.size<60000){d++;const nx=new Map();for(const [k,[s,c,p]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;const pp=p+'URDL'[m];
    if(r.s.win){ if(!short){short=pp;} if(pp.length===short.length) nS+=c; continue;} if(r.s.dead){dead++;continue;}
    const kk=key(r.s);if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c,pp]);}
    fr=nx;}
  console.log(li+1,l.name,short,nS,seen.size,dead);
});
