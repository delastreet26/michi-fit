import sys,json
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
SOLS=open('/tmp/claude-0/-home-user-michi-fit/fe8493e9-5e8b-5a89-bc63-b9d4b8689994/scratchpad/sols.json').read()
def rep(a,b):
    global s
    n=s.count(a)
    if n!=1: sys.exit('count %d for: %s'%(n,a[:90]))
    s=s.replace(a,b)

rep('''      <button id="bRestart" type="button">⟳ Reiniciar</button>
      <button id="bMap" type="button">Mapa</button>''',
'''      <button id="bRestart" type="button">⟳ Reiniciar</button>
      <button id="bHint" type="button" class="hintBtn" aria-label="Pista">💡 Pista</button>
      <button id="bMap" type="button">Mapa</button>''')
rep('.ctrls{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
'''.ctrls{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ctrls button{padding:12px 2px;font-size:13.5px;white-space:nowrap}
button.hintBtn{background:#3d3466;color:var(--gold)}
button.nudge{animation:nudge 1.1s ease-in-out infinite;background:var(--gold);color:#2a1a00}
@keyframes nudge{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px);box-shadow:0 8px 0 var(--line)}}''')
rep('@media (prefers-reduced-motion:reduce){.node.cur,',"@media (prefers-reduced-motion:reduce){button.nudge,.node.cur,")

# reset per level
rep("  S=cloneState(L.init); hist=[]; moves=0; undos=0;",
    "  S=cloneState(L.init); hist=[]; moves=0; undos=0; hintsUsed=0; hintShow=null; lvT0=performance.now();")

# draw the hint arrow
rep("""        else P(x*CELL+7,y*CELL+7,2,2,last?'#5ef2c5':'#ffd75e'); }); o.globalAlpha=1; } }""",
"""        else P(x*CELL+7,y*CELL+7,2,2,last?'#5ef2c5':'#ffd75e'); }); o.globalAlpha=1; } }
  if(hintShow&&hintShow.p===S.p&&hintShow.k===hist.length&&!anim&&!S.dead&&!S.win){ const [qx,qy]=cxy(S.p), [dx,dy]=DIRS[hintShow.d];
    o.globalAlpha=.65+.35*Math.sin(t/150); drawHintArrow((qx+dx)*CELL,(qy+dy)*CELL+Math.round(Math.sin(t/150)*1.5),hintShow.d); o.globalAlpha=1; }""")

# stars: a hint caps the level at 2 stars
rep("  const stars=1+(s2?1:0)+(s3?1:0);",
    "  const stars=Math.min(hintsUsed?2:3,1+(s2?1:0)+(s3?1:0));")
rep("""    [L.gemsTotal?'Todas las gemas ('+S.gems+'/'+L.gemsTotal+')':'A la primera, sin reiniciar',s3],
  ];""",
"""    [L.gemsTotal?'Todas las gemas ('+S.gems+'/'+L.gemsTotal+')':'A la primera, sin reiniciar',s3],
  ];
  if(hintsUsed) rows.push(['Sin pistas (con pista, máximo 2 ⭐)',false]);""")

code = r'''
/* =====================================================================
   Pistas. Cada nivel trae su solución calculada de antemano: si vas por
   ese camino, la pista es instantánea. Si te has desviado, se busca un
   camino desde donde estás; si ya no hay salida, te dice cuántos pasos
   deshacer. Usar pistas deja la planta en 2 estrellas como máximo.
   ===================================================================== */
const SOLS=__SOLS__;
let hintsUsed=0, hintShow=null, hintPath=null, lvT0=0;
const stKey=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+s.sw+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Array.prototype.join.call(s.r,',')+'#'+Array.prototype.join.call(s.type,',');
function solPath(){
  if(hintPath&&hintPath.L===L) return hintPath;
  const sol=cur>=0?SOLS[LEVELS[cur].name]:null, m=new Map();
  if(sol){ let st=L.init; m.set(stKey(st),0);
    for(let k=0;k<sol.length;k++){ const r=tryMove(L,st,'URDL'.indexOf(sol[k])); if(!r) break; st=r.s; const kk=stKey(st); if(!m.has(kk)) m.set(kk,k+1); } }
  return hintPath={L,sol,m}; }
function bfsFrom(s0,allGems,cap){
  const seen=new Set([stKey(s0)]); let fr=[[s0,'']], n=0;
  while(fr.length){ const nx=[];
    for(const [st,pa] of fr) for(let d=0;d<4;d++){ const r=tryMove(L,st,d); if(!r||r.s.dead) continue;
      if(r.s.win){ if(!allGems||r.s.gems===L.gemsTotal) return pa+'URDL'[d]; continue; }
      const k=stKey(r.s); if(seen.has(k)) continue; seen.add(k); if(++n>cap) return 'cap'; nx.push([r.s,pa+'URDL'[d]]); }
    fr=nx; }
  return null; }
function nextHint(st){
  const P0=solPath(), k=P0.sol?P0.m.get(stKey(st)):undefined;
  if(k!==undefined&&k<P0.sol.length) return 'URDL'.indexOf(P0.sol[k]);
  let r=bfsFrom(st,true,150000); if(r===null) r=bfsFrom(st,false,150000);
  if(r&&r!=='cap') return 'URDL'.indexOf(r[0]);
  return r==='cap'?-2:-1; }
const ARROW_UP=['......XX......','.....XXXX.....','....XXXXXX....','...XXXXXXXX...','..XXXXXXXXXX..','.....XXXX.....','.....XXXX.....','.....XXXX.....','.....XXXX.....'];
function drawHintArrow(X,Y,d){
  const put=(x,y,c)=>{ const [a,b]=d===0?[x,y]:d===1?[15-y,x]:d===2?[x,15-y]:[y,x]; P(X+a,Y+b,1,1,c); };
  for(const [ox,oy,c] of [[1,1,'#2a1a00'],[0,0,'#ffd75e']]) ARROW_UP.forEach((row,y)=>[...row].forEach((ch,x)=>{ if(ch==='X') put(x+1+ox,y+3+oy,c); }));
}
function showHint(){
  if(over||!playing||falling||anim) return;
  setTip('💡 Pensando…');
  setTimeout(()=>{
    const d=nextHint(S);
    if(d>=0){ hintsUsed++; hintShow={d,p:S.p,k:hist.length}; setTip('💡 Siguiente paso: '+['⬆️ arriba','➡️ derecha','⬇️ abajo','⬅️ izquierda'][d]); sfx('star0'); $('bHint').classList.remove('nudge'); return; }
    // dead end: how far back is there still a way out?
    const P0=solPath(); let back=-1;
    for(let j=hist.length-1;j>=0&&back<0;j--){ const st=hist[j];
      if(P0.sol&&P0.m.has(stKey(st))) back=hist.length-j;
      else if(hist.length-j<=12){ const r=bfsFrom(st,false,40000); if(r&&r!=='cap') back=hist.length-j; } }
    hintsUsed++;
    if(back>0){ setTip('💡 Desde aquí ya no hay salida. Deshaz '+back+' '+(back===1?'paso':'pasos')+' con «Atrás».',true); $('bUndo').classList.add('nudge'); setTimeout(()=>$('bUndo').classList.remove('nudge'),4000); }
    else { setTip('💡 Por aquí ya no hay salida. Reinicia la planta y prueba otro orden.',true); $('bRestart').classList.add('nudge'); setTimeout(()=>$('bRestart').classList.remove('nudge'),4000); }
  },40); }
$('bHint').onclick=()=>{ audioInit&&audioInit();
  if(over||!playing) return;
  if(hintsUsed||cur<0){ showHint(); return; }
  modal(`<h2>💡 ¿Una pista?</h2><p class="sub">Te enseño el siguiente paso. Si usas pistas, esta planta se queda en <b>2 estrellas</b> como máximo.</p>
    <div class="btnrow"><button type="button" data-a="no">Ahora no</button><button type="button" class="primary" data-a="yes">💡 Ver pista</button></div>`,
    {no:()=>{}, yes:()=>showHint()}); };
setInterval(()=>{ const b=$('bHint'); if(!b||$('gameScreen').hidden||!L) return;
  const stuck=!over&&playing&&!hintsUsed&&cur>=0&&(attempts>=3||performance.now()-lvT0>120000);
  b.classList.toggle('nudge',stuck); },1000);
'''.replace('__SOLS__',SOLS)
a="\n/* =====================================================================\n   Ranking mundial"
rep(a, code+a)
open(p,'w').write(s); print('ok')
