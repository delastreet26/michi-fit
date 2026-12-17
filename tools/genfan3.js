// node genfan.js W H '{fans:[g..], em:[g..], lever, blocks, fire, voids, pillars, ice:[len], gems, minCarry, minBlow, minGust, minTog, maxSols, budget}'
const {analyze,parseLevel,tryMove}=require('./core.js');
const W=+process.argv[2],H=+process.argv[3],sp=JSON.parse(process.argv[4]);
const t0=Date.now(); const R=n=>Math.floor(Math.random()*n);
const key=s=>s.p+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def){const L=parseLevel(def);let fr=[[L.init,'',{c:0,b:0,g:0,t:0,k:0,m:0,o:0}]];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p,st] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    const s2={c:st.c+r.ev.filter(e=>e.k==='carry').length,b:st.b+r.ev.filter(e=>e.wind).length,g:st.g+r.ev.filter(e=>e.k==='gust').length,t:st.t+r.ev.filter(e=>e.k==='lever').length,k:st.k+r.ev.filter(e=>e.k==='sink').length,m:st.m+r.ev.filter(e=>e.k==='melt').length,o:st.o+r.ev.filter(e=>e.k==='rotate').length};
    if(r.s.win){if(r.s.gems===L.gemsTotal)return {p:p+'URDL'[d],...s2};continue;} if(r.s.dead) continue; nx.push([r.s,p+'URDL'[d],s2]);}fr=nx; if(seen.size>4e5) return null;}return null;}
const out=[];
while((Date.now()-t0)/1000<sp.budget){
  const g=Array.from({length:H},()=>Array(W).fill('.'));
  const free=()=>{for(let k=0;k<200;k++){const x=R(W),y=R(H);if(g[y][x]==='.')return [x,y];}return null;};
  const put=(c,n)=>{for(let k=0;k<n;k++){const f=free();if(f)g[f[1]][f[0]]=c;}};
  const edge=(ch,list,grp)=>{for(let k=0;k<50;k++){const side=R(4);let x,y,d;
      if(side===0){x=R(W);y=0;d='D';}else if(side===1){x=W-1;y=R(H);d='L';}else if(side===2){x=R(W);y=H-1;d='U';}else{x=0;y=R(H);d='R';}
      if(g[y][x]!=='.')continue; g[y][x]=ch; list.push({x,y,c:d+grp}); return;}};
  const fans=[],ems=[]; (sp.fans||[]).forEach(gr=>edge('V',fans,gr)); (sp.em||[]).forEach(gr=>edge('Z',ems,gr));
  for(const len of (sp.ice||[])){const hz=R(2);const x0=R(hz?Math.max(1,W-len+1):W),y0=R(hz?H:Math.max(1,H-len+1));for(let k=0;k<len;k++){const x=x0+(hz?k:0),y=y0+(hz?0:k);if(x<W&&y<H&&g[y][x]==='.')g[y][x]='=';}}
  put('#',sp.voids||0); put('~',sp.water||0); if(sp.key){put('C',1);put('L',1);} if(sp.gate){put('o',1);put('G',sp.gate);} put('2',sp.dbl||0); put('X',sp.pillars||0); if(sp.lever) put('K',1); put('I',sp.blocks||0); put('F',sp.fire||0);
  for(let k=0;k<(sp.gems||0);k++){const f=free();if(!f)break;const [x,y]=f;const [dx,dy]=[[1,0],[0,1]][R(2)];if(x+dx<W&&y+dy<H&&g[y+dy][x+dx]==='.'){g[y][x]='$';g[y+dy][x+dx]='$';}}
  put('S',1); put('E',1);
  const map=g.map(r=>r.join('')); const j=map.join(''); if(!j.includes('S')||!j.includes('E')) continue; if(sp.gems&&!j.includes('$')) continue;
  const ord=a=>a.sort((p,q)=>p.y-q.y||p.x-q.x).map(e=>e.c);
  const def={map,fan:ord(fans)}; if(ems.length) def.em=ord(ems);
  let L0; try{L0=parseLevel(def);}catch(e){continue;}
  // start state must be calm: player not carried away / not in beam, and every fan's current must matter (>=2 cells when on)
  if(L0.init.p!==L0.start||L0.init.dead) continue;
  {const raw=[];map.join('').split('').forEach((c,i)=>{if(c==='I')raw.push(i);}); if(L0.init.ice.slice().sort((a,b)=>a-b).join()!==raw.join()) continue;}
  if(L0.init.type.filter(t=>t===T.FIRE).length!==(map.join('').split('F').length-1)) continue; // nothing may happen before the first step
  if(global.winds(L0,L0.init,true).some(w=>w.cells.length<2)) continue;
  if(ems.length&&global.beams(L0,L0.init,true).some(b=>b.cells.length<1||(b.on&&b.cells.includes(L0.start)))) continue;
  const a=analyze(def,2e5); if(a.aborted||a.sols<1||a.sols>(sp.maxSols||3)) continue;
  if(a.gems&&!(a.solsAll>=1&&a.sols>a.solsAll)) continue;
  const b=bfs(def); if(!b||b.c<(sp.minCarry||0)||b.b<(sp.minBlow||0)||b.g<(sp.minGust||0)||b.t<(sp.minTog||0)||b.k<(sp.minSink||0)||b.m<(sp.minMelt||0)||b.o<(sp.minRot||0)||a.states<(sp.minStates||0)) continue;
  const trap=a.dead/(a.states+1);
  out.push({def,sols:a.sols,solsAll:a.solsAll,steps:b.p.length,carry:b.c,blow:b.b,gust:b.g,tog:b.t,rot:b.o,trap:+trap.toFixed(2),states:a.states,score:+(Math.log10(a.states)*.15+trap+b.c*.04+b.b*.08+b.g*.06+b.t*.03-(a.sols-1)*.04).toFixed(3),sol:b.p});
}
out.sort((a,b)=>b.score-a.score);
const seen=new Set();let n=0;for(const o of out){const k=o.def.map.join('/');if(seen.has(k))continue;seen.add(k);console.log(JSON.stringify(o));if(++n>=6)break;}
console.log('found',out.length);
