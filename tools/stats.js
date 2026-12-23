// usage: node stats.js file.json   (array of level defs)  -> per level: solutions, shortest, states, random win %, needed pieces, solution
const fs=require('fs');const {analyze,parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=2e6){const L=parseLevel(def);let fr=[[L.init,'']];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    if(r.s.win)return p+'URDL'[d];nx.push([r.s,p+'URDL'[d]]);if(seen.size>cap)return 'cap';}fr=nx;}return null;}
function nshort(def){const L=parseLevel(def);const dist=new Map([[key(L.init),0]]),ways=new Map([[key(L.init),1]]);let fr=[L.init],d=0,best=null,total=0;
  while(fr.length&&best===null){const nx=[];d++;const cnt=new Map();
    for(const s of fr){const ks=key(s);for(let e=0;e<4;e++){const r=tryMove(L,s,e);if(!r||r.s.dead)continue;if(r.s.win){best=d;total+=ways.get(ks);continue;}const k=key(r.s);if(dist.has(k)&&dist.get(k)<d)continue;if(!dist.has(k)){dist.set(k,d);nx.push(r.s);}ways.set(k,(ways.get(k)||0)+ways.get(ks));}}
    fr=nx; if(dist.size>2e6)break;}
  return {len:best,count:total};}
function rnd(def,n=3000){const L=parseLevel(def);let w=0;for(let t=0;t<n;t++){let s=L.init;for(let k=0;k<300;k++){const o=[];for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(r&&!r.s.dead)o.push(r.s);}if(!o.length)break;s=o[Math.random()*o.length|0];if(s.win){w++;break;}}}return w/n;}
const NEUT={'2':'.',V:'#','~':'#','=':'.',b:'~',K:'.',C:'.',L:'.',o:'.',G:'.',F:'.',I:'.',U:'u',B:'.',Z:'#',X:'#',M:'.',N:'.'};
function strip(def,ch){const d=JSON.parse(JSON.stringify(def));d.map=d.map.map(r=>r.split(ch).join(NEUT[ch]||'#'));return d;}
const defs=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
for(const def of defs){ const a=analyze(def,400000); const sol=bfs(def);
  const need=[]; const all=def.map.join(''); for(const ch of new Set(all.replace(/[.#SE~]/g,''))){ if(!NEUT[ch]) continue; const b=bfs(strip(def,ch),300000); if(b){ need.push(ch+'(sin él: '+(b==='cap'?'?':b.length)+')'); } }
  console.log('\n'+def.name+'  '+def.map.length+'x'+def.map[0].length);
  console.log(def.map.join('\n'));
  const ns=nshort(def);console.log('caminos mínimos',ns.count,'| sols',a.sols,'shortest',sol&&sol.length,'states',a.states,'dead',a.dead,'aborted',a.aborted,'random%',(rnd(def)*100).toFixed(2),'| NO imprescindible:',need.join(' ')||'—');
  console.log('sol',sol); }
