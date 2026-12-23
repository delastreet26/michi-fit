// usage: node genr.js template.json [N] [seed]  template: {name, map:[rows with ? wildcards], alpha:"..X#", extra:{...def fields}, minShort, maxShort}
// samples random fillings, keeps those with exactly 1 solution, scores by decisions on the solution path and random-walk win rate
const fs=require('fs');const {parseLevel,tryMove}=require('./core.js');
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function solveInfo(def,cap=30000){ const L=parseLevel(def); const memo=new Map(), on=new Set(); let ab=false;
  // returns {n: number of winning sequences, w: winnable}
  function rec(s){ const k=key(s); if(memo.has(k)) return memo.get(k); if(on.has(k)) return 0; if(memo.size>cap){ab=true;return 0;} on.add(k); let n=0;
    for(let d=0;d<4;d++){ const r=tryMove(L,s,d); if(!r||r.s.dead) continue; if(r.s.win){n++;continue;} n+=rec(r.s); if(ab) break; }
    on.delete(k); memo.set(k,n); return n; }
  const n=rec(L.init); if(ab) return null;
  // shortest solution & decisions: walk a shortest winning line using memo
  let fr=[[L.init,[]]], seen=new Set([key(L.init)]), path=null;
  outer: while(fr.length){ const nx=[]; for(const [s,p] of fr) for(let d=0;d<4;d++){ const r=tryMove(L,s,d); if(!r||r.s.dead) continue; const k=key(r.s); if(seen.has(k)) continue; seen.add(k); if(r.s.win){path=p.concat(d); break outer;} nx.push([r.s,p.concat(d)]); } fr=nx; }
  if(!path) return {n:0};
  let s=L.init, dec=0, trap=0; for(const d of path){ let live=0, tot=0; for(let e=0;e<4;e++){ const r=tryMove(L,s,e); if(!r) continue; tot++; if(r.s.dead) continue; const w=r.s.win?1:(memo.get(key(r.s))||0); if(w>0) live++; } if(tot>1) dec++; if(tot>live) trap++; s=tryMove(L,s,d).s; }
  return {n,len:path.length,dec,trap,path:path.map(d=>'URDL'[d]).join(''),states:memo.size}; }
function nshort(def,cap=60000){const L=parseLevel(def);const dist=new Map([[key(L.init),0]]),ways=new Map([[key(L.init),1]]);let fr=[L.init],d=0,best=null,total=0;
  while(fr.length&&best===null){const nx=[];d++;
    for(const s of fr){const ks=key(s);for(let e=0;e<4;e++){const r=tryMove(L,s,e);if(!r||r.s.dead)continue;if(r.s.win){best=d;total+=ways.get(ks);continue;}const k=key(r.s);if(dist.has(k)&&dist.get(k)<d)continue;if(!dist.has(k)){dist.set(k,d);nx.push(r.s);}ways.set(k,(ways.get(k)||0)+ways.get(ks));}}
    fr=nx; if(dist.size>cap)return null;}
  return best===null?null:{len:best,count:total};}
function rnd(def,n=1500){const L=parseLevel(def);let w=0;for(let t=0;t<n;t++){let s=L.init;for(let k=0;k<300;k++){const o=[];for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(r&&!r.s.dead)o.push(r.s);}if(!o.length)break;s=o[Math.random()*o.length|0];if(s.win){w++;break;}}}return w/n;}
const NEUT={'2':'.',V:'#','~':'#','=':'.',b:'#',K:'.',C:'.',L:'.',o:'.',G:'.',F:'.',I:'.',U:'u',B:'.',Z:'#',M:'.',N:'.',P:'.',Q:'.',T:'.',W:'#','^':'.','>':'.','v':'.','<':'.'};
function essentialOK(def,len){ const used=new Set(def.map.join('')); for(const ch of used){ if(!NEUT[ch]) continue;
    const d=JSON.parse(JSON.stringify(def)); d.map=d.map.map(r=>r.split(ch).join(NEUT[ch])); let L; try{L=parseLevel(d);}catch(e){continue;} if(L.start<0||L.exit<0) continue;
    const ns=nshort(d,40000); if(ns&&ns.len>=len) return ch; } return null; }
function evKinds(def,pathStr){ const L=parseLevel(def); let st=L.init; const c=new Set();
  for(const ch of pathStr){ const r=tryMove(L,st,'URDL'.indexOf(ch)); if(!r) return c; for(const e of r.ev){ c.add(e.k); if(e.sail) c.add('sail'); if(e.raft) c.add('board'); if(e.via&&e.k==='step') c.add('portal'); if(e.cart) c.add('cart'); if(e.lift) c.add('lift'); if(e.drop) c.add('drop'); } st=r.s; } return c; }
module.exports={solveInfo,rnd,nshort,essentialOK,evKinds};
if(require.main===module){
const T=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const N=+process.argv[3]||3000; const out=[];
const alpha=[...(T.alpha||'.X#')];
for(let it=0;it<N;it++){ const map=T.map.map(r=>[...r].map(c=>c==='?'?alpha[Math.random()*alpha.length|0]:c).join(''));
  const def=Object.assign({name:T.name,map},T.extra||{}); let L; try{L=parseLevel(def);}catch(e){continue;}
  if(L.start<0||L.exit<0) continue;
  const ns=nshort(def); if(!ns||ns.count>(T.maxSols||1)) continue; if(T.essential&&essentialOK(def,ns.len)) continue; const inf=solveInfo(def); if(!inf||inf.n<1) continue; inf.n=ns.count; inf.len=ns.len; if(inf.len<(T.minShort||0)||inf.len>(T.maxShort||99)) continue;
  const rw=rnd(def,800); if(T.need){ const ks=evKinds(def,inf.path); if(!T.need.every(k=>ks.has(k))) continue; } out.push({n:inf.n,map,len:inf.len,dec:inf.dec,trap:inf.trap,rw,states:inf.states,path:inf.path}); }
out.sort((a,b)=>(b.dec+b.trap)-(a.dec+a.trap)||a.rw-b.rw);
console.log('unique found',out.length); for(const o of out.slice(0,+process.argv[4]||6)){ console.log(o.map.join('\n')); console.log('sols',o.n,'len',o.len,'decisiones',o.dec,'trampas',o.trap,'azar%',(o.rw*100).toFixed(2),'estados',o.states,o.path,'\n'); } }
