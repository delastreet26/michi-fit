const fs=require('fs');const {parseLevel,tryMove}=require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);const S=require('./sols.json');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
// count reachable states, winning-capable states, and "decision points" on solution where a non-fatal wrong move leads to an unwinnable state
for(let i=0;i<+(process.argv[2]||30);i++){const L=parseLevel(LEVELS[i]);
  // full graph
  const id=new Map(),st=[],adj=[];const q=[L.init];id.set(key(L.init),0);st.push(L.init);
  for(let h=0;h<st.length&&st.length<200000;h++){adj[h]=[];for(let d=0;d<4;d++){const r=tryMove(L,st[h],d);if(!r||r.s.dead)continue;if(r.s.win){adj[h].push(-1);continue;}const k=key(r.s);if(!id.has(k)){id.set(k,st.length);st.push(r.s);}adj[h].push(id.get(k));}}
  // good = can reach win (reverse fixpoint)
  const good=new Uint8Array(st.length);let ch=true;while(ch){ch=false;for(let h=0;h<st.length;h++)if(!good[h]&&adj[h]&&adj[h].some(x=>x===-1||good[x])){good[h]=1;ch=true;}}
  // trap moves along solution
  const sol=S[LEVELS[i].name];let s=L.init,traps=0,choices=0;
  for(const c of sol){const h=id.get(key(s));const opts=adj[h].filter(x=>x!==-1);const bad=opts.filter(x=>!good[x]).length;if(opts.length>1)choices++;traps+=bad;s=tryMove(L,s,'URDL'.indexOf(c)).s;}
  // random success
  let win=0;for(let t=0;t<3000;t++){let h=0,n=0;while(n++<300){const o=adj[h];if(!o.length)break;const x=o[Math.random()*o.length|0];if(x===-1){win++;break;}h=x;}}
  console.log(String(i+1).padStart(3),LEVELS[i].name.padEnd(22),'mov',String(sol.length).padStart(3),'estados',String(st.length).padStart(6),'buenos%',String(Math.round(100*good.reduce((a,b)=>a+b,0)/st.length)).padStart(3),'trampas',String(traps).padStart(3),'azar%',(100*win/3000).toFixed(1));}
