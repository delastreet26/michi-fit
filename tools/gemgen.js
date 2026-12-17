const fs=require('fs');const {parseLevel,tryMove}=require('./core.js');const T=global.T;
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function passed(L,ev){ const out=new Set(), W=L.W; const line=(a,b)=>{ const ax=a%W,ay=(a/W)|0,bx=b%W,by=(b/W)|0; if(ax!==bx&&ay!==by){out.add(b);return;} const sx=Math.sign(bx-ax),sy=Math.sign(by-ay); let x=ax,y=ay; for(let g=0;g<200&&(x!==bx||y!==by);g++){x+=sx;y+=sy;out.add(y*W+x);} };
  for(const e of ev){ if(e.k!=='step'&&e.k!=='carry') continue; if(e.cart){e.cart.forEach(c=>out.add(c));continue;} if(e.lift) continue;
    if(e.via&&e.via.length>=2&&!e.drop){ line(e.from,e.via[0]); out.add(e.via[1]); line(e.via[1],e.to);} else line(e.from,e.to); } return out; }
function bfs(def,allGems,cap){ const L=parseLevel(def); const seen=new Set([key(L.init)]); let fr=[[L.init,'']];
  while(fr.length){ const nx=[]; for(const [s,p] of fr) for(let d=0;d<4;d++){ const r=tryMove(L,s,d); if(!r||r.s.dead) continue;
      if(r.s.win){ if(!allGems||r.s.gems===L.gemsTotal) return p+'URDL'[d]; continue; } const k=key(r.s); if(seen.has(k)) continue; seen.add(k); if(seen.size>cap) return 'cap'; nx.push([r.s,p+'URDL'[d]]); } fr=nx; } return null; }
const FROM=+(process.argv[2]||51), TO=+(process.argv[3]||177); const res=[];
for(let i=FROM-1;i<TO;i++){ const def=LEVELS[i]; if(/\$/.test(def.map.join(''))) continue; const L=parseLevel(def);
  // reachable graph, cells passed over
  const seen=new Set([key(L.init)]); let fr=[L.init]; const cand=new Set();
  while(fr.length&&seen.size<300000){ const nx=[]; for(const s of fr) for(let d=0;d<4;d++){ const r=tryMove(L,s,d); if(!r||r.s.dead) continue;
      for(const c of passed(L,r.ev)){ const t=L.init.type[c]; if(t===T.VOID||t===T.ICEFLOOR||t===T.RAIL) cand.add(c); }
      if(r.s.win) continue; const k=key(r.s); if(seen.has(k)) continue; seen.add(k); nx.push(r.s);} fr=nx; }
  const base=bfs(def,false,400000); if(!base||base==='cap') continue;
  // cells the base solution passes over
  let s=L.init; const onBase=new Set(); for(const ch of base){ const r=tryMove(L,s,'URDL'.indexOf(ch)); passed(L,r.ev).forEach(c=>onBase.add(c)); s=r.s; }
  const opts=[];
  for(const c of cand){ if(onBase.has(c)) continue; const x=c%L.W,y=(c/L.W)|0, t=L.init.type[c], ch=t===T.VOID?'g':t===T.ICEFLOOR?'h':'R';
    const m=def.map.map(r=>r.split('')); m[y][x]=ch; const d2=Object.assign({},def,{map:m.map(r=>r.join(''))});
    const g=bfs(d2,true,400000); if(!g||g==='cap') continue; opts.push({x,y,ch,len:g.length,delta:g.length-base.length}); }
  opts.sort((a,b)=>b.delta-a.delta);
  res.push({lv:i+1,name:def.name,base:base.length,opts});
  console.log(String(i+1).padStart(3),def.name.padEnd(24),'base',base.length,'cands',opts.length,opts.slice(0,6).map(o=>o.ch+'('+o.x+','+o.y+')+'+o.delta).join(' '));
}
fs.writeFileSync('gemcands_'+FROM+'.json',JSON.stringify(res));
