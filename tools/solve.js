const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
let code=html.slice(html.indexOf('// LOGIC START'),html.indexOf('// LOGIC END'));
if(process.argv[3]) code=code.replace(/const LEVELS = \[[\s\S]*?\n\];/, 'const LEVELS = '+fs.readFileSync(process.argv[3],'utf8')+';');
eval(code+';global.LEVELS=LEVELS;global.parseLevel=parseLevel;global.tryMove=tryMove;global.cloneState=cloneState;global.remaining=remaining;');
const key=s=>s.p+'|'+s.keys+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('hex')+Buffer.from(s.type).toString('hex');
LEVELS.forEach((def,li)=>{
  const L=parseLevel(def);
  // BFS shortest
  let frontier=[L.init], seen=new Set([key(L.init)]), depth=0, found=null, states=0;
  const par=new Map();
  outer: while(frontier.length){
    const next=[];
    for(const s of frontier){
      for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; const k=key(r.s); if(seen.has(k)) continue; seen.add(k); states++;
        par.set(r.s,[s,d]); if(r.s.win){found=r.s;break outer;} next.push(r.s);}
    }
    frontier=next; depth++; if(states>3e6) break;
  }
  // count solutions via DFS (cap)
  let sols=0, deadEnds=0; const memo=new Map();
  function count(s){ const k=key(s); if(memo.has(k)) return memo.get(k); let c=0; let any=false;
    for(let d=0;d<4;d++){const r=tryMove(L,s,d); if(!r) continue; any=true; if(r.s.win){c++;continue;} c+=count(r.s); if(c>1e9)break;}
    if(!any) deadEnds++;
    memo.set(k,c); return c;}
  sols=count(L.init);
  // first-move branching: how many of the first moves lead to a win
  let path=''; if(found){let s=found; const ds=[]; while(par.has(s)){const [p,d]=par.get(s); ds.push('URDL'[d]); s=p;} path=ds.reverse().join('');}
  console.log(`${li+1} ${def.name.padEnd(20)} ${found?'OK ':'NO!'} len=${path.length} sols=${sols} states=${memo.size} dead=${deadEnds} time=${def.time} ${path}`);
});
