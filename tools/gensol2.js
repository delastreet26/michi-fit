const fs=require('fs');
const {parseLevel,tryMove}=require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function solve(def){const L=parseLevel(def);let fr=[[L.init,'']];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    if(r.s.win){if(!process.env.ANY&&r.s.gems!==L.gemsTotal)continue;return p+'URDL'[d];}nx.push([r.s,p+'URDL'[d]]);}fr=nx;}return null;}
const out={};const t0=Date.now();
LEVELS.forEach((l,i)=>{const t=Date.now();out[l.name]=solve(l);if(Date.now()-t>3000)console.error(i+1,l.name,Date.now()-t,'ms');});
fs.writeFileSync('sols.json',JSON.stringify(out));
console.log('done',Object.values(out).filter(x=>!x).length,'missing',Date.now()-t0,'ms', JSON.stringify(out).length,'bytes');
