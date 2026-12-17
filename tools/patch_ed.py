import sys
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
def rep(a,b):
    global s
    n=s.count(a)
    if n!=1: sys.exit('count %d for: %s'%(n,a[:90]))
    s=s.replace(a,b)

# ---------- HTML ----------
rep('''    <div class="edHead"><button type="button" id="edBack">‹ Mapa</button><h2>TALLER</h2></div>''',
'''    <div class="edHead"><button type="button" id="edBack">‹ Mapa</button><h2>TALLER</h2><button type="button" id="edUndo" aria-label="Deshacer">↶</button><button type="button" id="edRedo" aria-label="Rehacer">↷</button></div>''')
rep('''    <div class="edTools"><div class="edPal" id="edPal"></div><div class="edOpts" id="edOpts"></div></div>''',
'''    <div class="edTools"><div class="edCats" id="edCats"></div><div class="edPal" id="edPal"></div><div class="edOpts" id="edOpts"></div></div>''')
rep('''    <div class="edFields"><input id="edName" maxlength="40" placeholder="Nombre del nivel"><input id="edTip" maxlength="120" placeholder="Pista (opcional)"></div>''',
'''    <div class="edFields"><input id="edName" maxlength="40" placeholder="Nombre del nivel"><input id="edTip" maxlength="120" placeholder="Pista (opcional)">
      <select id="edBiome" aria-label="Aspecto de la zona"></select></div>
    <div class="edReport" id="edReport" hidden></div>''')
rep('''      <button type="button" id="edSolve">🧠 ¿Tiene solución?</button>''',
'''      <button type="button" id="edSolve">🔬 Analizar</button>
      <button type="button" id="edWatch">👀 Ver solución</button>
      <button type="button" id="edFill">🧱 Rellenar / vaciar</button>''')

# ---------- CSS ----------
rep('.edMsg{font-size:13px;color:var(--muted);text-align:center;min-height:18px;line-height:1.4}',
'''.edMsg{font-size:13px;color:var(--muted);text-align:center;min-height:18px;line-height:1.4}
.edCats{display:flex;gap:6px;overflow-x:auto;touch-action:pan-x;padding:2px 2px 4px;scrollbar-width:none}
.edCats button{flex:none;padding:6px 10px;font-size:12px;box-shadow:0 2px 0 var(--line);border-radius:999px}
.edCats button.on{background:var(--coral);color:#1b0d06}
.edFields select{font:inherit;font-size:15px;color:var(--fg);background:#120d24;border:3px solid var(--line);border-radius:8px;padding:9px 10px}
.edReport{background:#120d24;border:3px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.4}
.edReport h3{margin:0;font-family:var(--pix);font-weight:400;font-size:11px;color:var(--gold)}
.edReport .ok{color:var(--mint)} .edReport .bad{color:var(--danger)} .edReport .warn{color:var(--gold)}
.edReport .meter{height:10px;border-radius:5px;background:#2a2148;overflow:hidden;border:2px solid var(--line)}
.edReport .meter i{display:block;height:100%;background:linear-gradient(90deg,#5ef2c5,#ffd75e,#ff5a6a)}''')

# ---------- tools: categories, clearer names ----------
rep('''{c:'o',n:'Botón',e:'🔴'},{c:'G',n:'Compuerta',e:'🚧'},''',
    '''{c:'o',n:'Interruptor',e:'🔘'},{c:'G',n:'Compuerta',e:'🚧'},''')
rep('''{c:'B',n:'Botón',e:'🔴'},''','''{c:'B',n:'Botón vía',e:'🔴'},''')
rep("const ED_BG={","""const ED_CATS=[['base','Básico','.2#SEX$A'],['hielo','Hielo y agua','I=F~'],['llaves','Llaves','CLoG'],['luz','Electricidad','KZMN'],['viento','Viento','VW'],['vias','Vías','UBurJ'],['saltos','Portales y pisos','PQTYy']];
const ED_TIPS={'.':'Hay que pisarla una vez.','2':'Hay que pisarla dos veces.','#':'Vacío: no se puede pisar.','S':'Donde empieza el personaje.','E':'La trampilla de salida: se abre al pisarlo todo.',
  'X':'No se pisa. Para el hielo, el rayo y el viento.','$':'Gema escondida (opcional): da la tercera estrella.','A':'Solo se cruza en su sentido. Toca otra vez para girarla.',
  'I':'Bloque de hielo: se empuja y resbala. Apaga fuegos y hace puente en el agua.','=':'Suelo de hielo: resbalas hasta salir de él.','F':'Mata al pisarlo. Se apaga con hielo o viento.','~':'Agua: un bloque de hielo dentro la convierte en suelo.',
  'C':'Da una llave.','L':'Se abre con una llave.','o':'Al pisarlo abre todas las compuertas.','G':'Cerrada hasta pisar el interruptor.',
  'K':'Cambia qué rayos (y ventiladores) están encendidos: A o B.','Z':'Lanza un rayo. A/B dependen de la palanca; «Siempre» no se apaga.','M':'Espejo ╱: desvía el rayo. El jugador lo gira empujándolo.','N':'Espejo ╲: desvía el rayo. El jugador lo gira empujándolo.',
  'V':'Sopla en línea recta y te arrastra. «Con rayo»: solo sopla si le da un rayo. «Giratorio»: el jugador lo gira.','W':'Ventilador que el jugador empuja. También empuja vagonetas vacías.',
  'U':'Estación con vagoneta. Camina contra ella para subir.','B':'Pegado a una estación: manda la vagoneta vacía.','u':'Estación vacía: final de vía.','r':'Vía: une estaciones, pasa sobre el vacío.','J':'Aguja: la palanca elige la rama A o B.',
  'P':'Portal morado: van de dos en dos.','Q':'Portal naranja: van de dos en dos.','T':'Escotilla: caes al piso de abajo.','Y':'Ascensor con la cabina en este piso.','y':'Hueco del ascensor: la cabina está en el otro piso.'};
const ED_BG={""")

# ---------- undo / redo ----------
rep("function edResize(w,h){\n","""const ED_HIST={u:[],r:[]};
function edSnap(){ ED_HIST.u.push(JSON.stringify({w:ED.w,h:ED.h,cells:ED.cells})); if(ED_HIST.u.length>80) ED_HIST.u.shift(); ED_HIST.r=[]; }
function edRestore(from,to){ if(!from.length) return false; to.push(JSON.stringify({w:ED.w,h:ED.h,cells:ED.cells})); const o=JSON.parse(from.pop()); ED.w=o.w; ED.h=o.h; ED.cells=o.cells; edSave(); edDraw(); return true; }
function edResize(w,h){
  edSnap();
""")
rep("""function edFloors(dir){
""","""function edFloors(dir){
  edSnap();
""")
rep("""  const k=ED.cells[y][x], t=ED_TOOLS.find(t=>t.c===ED.tool);
  if(k.c==='-'||!t) return;""","""  const k=ED.cells[y][x], t=ED_TOOLS.find(t=>t.c===ED.tool);
  if(k.c==='-'||!t) return;
  if(tap) edSnap();""")

# ---------- palette by category + tool tip ----------
rep("""  const pal=$('edPal'); if(!pal.childElementCount){
    for(const t of ED_TOOLS){ const b=document.createElement('button'); b.type='button'; b.dataset.c=t.c;""",
"""  const cats=$('edCats'); if(!cats.childElementCount){ for(const [id,lbl] of ED_CATS){ const b=document.createElement('button'); b.type='button'; b.dataset.cat=id; b.textContent=lbl;
      b.onclick=()=>{ ED.cat=id; const first=ED_TOOLS.find(t=>ED_CATS.find(c=>c[0]===id)[2].includes(t.c)); if(first) ED.tool=first.c; edSave(); edDraw(); }; cats.appendChild(b); } }
  if(!ED.cat||!ED_CATS.some(c=>c[0]===ED.cat)) ED.cat=(ED_CATS.find(c=>c[2].includes(ED.tool))||ED_CATS[0])[0];
  cats.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.cat===ED.cat));
  const catSet=ED_CATS.find(c=>c[0]===ED.cat)[2];
  const pal=$('edPal'); if(!pal.childElementCount){
    for(const t of ED_TOOLS){ const b=document.createElement('button'); b.type='button'; b.dataset.c=t.c;""")
rep("""  pal.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===ED.tool));""",
"""  pal.querySelectorAll('button').forEach(b=>{ b.classList.toggle('on',b.dataset.c===ED.tool); b.hidden=!catSet.includes(b.dataset.c); });""")
rep("""  if(t&&t.dir&&!t.grp) o.append('Toca otra vez la flecha para girarla.');""",
"""  if(t&&t.dir&&!t.grp) o.append('Toca otra vez la flecha para girarla.');
  if(t&&ED_TIPS[t.c]){ const tip=document.createElement('div'); tip.style.cssText='width:100%;text-align:center;color:var(--muted);font-size:12px'; tip.textContent=t.e+' '+ED_TIPS[t.c]; o.appendChild(tip); }
  const bs=$('edBiome'); if(!bs.childElementCount) BIOMES.forEach((b,i)=>{ const op=document.createElement('option'); op.value=i; op.textContent='Aspecto: '+b.name; bs.appendChild(op); });
  bs.value=String(ED.biome||0);
  $('edUndo').disabled=!ED_HIST.u.length; $('edRedo').disabled=!ED_HIST.r.length;""")

# ---------- junctions kept in the bank ----------
rep("""  const row={name:def.name,tip:def.tip||'',map:def.map,em:def.em||[],fan:def.fan||[],updatedAt:now,""",
    """  const row={name:def.name,tip:def.tip||'',map:def.map,em:def.em||[],fan:def.fan||[],jn:def.jn||[],par:def.par,updatedAt:now,""")
rep("""edFromDef({name:v.name,tip:v.tip,map:m,em:v.em,fan:v.fan});""","""edFromDef({name:v.name,tip:v.tip,map:m,em:v.em,fan:v.fan,jn:v.jn});""")
rep("const edKey=d=>JSON.stringify([d.map,d.em||[],d.fan||[]]);","const edKey=d=>JSON.stringify([d.map,d.em||[],d.fan||[],d.jn||[]]);")
# par from the last analysis of this exact level
rep("""  if(em.length) def.em=em; if(fan.length) def.fan=fan; if(jn.length) def.jn=jn; def.par=30;
  return def;""","""  if(em.length) def.em=em; if(fan.length) def.fan=fan; if(jn.length) def.jn=jn; def.par=30;
  if(ED.solve&&ED.solve.key===edKey(def)&&ED.solve.steps) def.par=Math.round(ED.solve.steps*1.25)*2;
  return def;""")
rep("""function edFromDef(def){
""","""function edFromDef(def){
  if(ED.cells) edSnap();
""")

# ---------- the analyzer ----------
old_solve_start="$('edSolve').onclick=()=>{"
i=s.index(old_solve_start); j=s.index("\n$('edDup').onclick")
s=s[:i]+r'''// the analysis I run on every level: solvable? unique? does every piece matter? how hard?
const ED_NEUTRAL={U:'u',I:'.',K:'.'};
function edStrip(def,ch){ const d=JSON.parse(JSON.stringify(def));
  if(ch==='A') d.map=d.map.map(r=>r.replace(/[\^><v]/g,'#'));
  else d.map=d.map.map(r=>r.split(ch).join(ED_NEUTRAL[ch]||'#'));
  if(ch==='Z') delete d.em; if(ch==='V') delete d.fan; if(ch==='J') delete d.jn;
  return d; }
function edBfs(def,cap){ let L; try{ L=parseLevel(def); }catch(e){ return 'err'; } const k=s0=>stKey(s0);
  const seen=new Set([k(L.init)]); let fr=[[L.init,0]];
  while(fr.length){ const nx=[]; for(const [st,n] of fr) for(let d=0;d<4;d++){ const r=tryMove(L,st,d); if(!r||r.s.dead) continue; if(r.s.win) return n+1;
      const kk=k(r.s); if(seen.has(kk)) continue; seen.add(kk); if(seen.size>cap) return 'cap'; nx.push([r.s,n+1]); } fr=nx; }
  return null; }
function edRandom(def,trials){ const L=parseLevel(def); let win=0;
  for(let t=0;t<trials;t++){ let st=L.init; for(let n=0;n<250;n++){ const opts=[]; for(let d=0;d<4;d++){ const r=tryMove(L,st,d); if(r&&!r.s.dead) opts.push(r.s); }
      if(!opts.length) break; st=opts[Math.random()*opts.length|0]; if(st.win){ win++; break; } } }
  return win/trials; }
function edDifficulty(p){ return p>.2?['Muy fácil',8]:p>.05?['Fácil',25]:p>.01?['Media',45]:p>.002?['Difícil',68]:p>.0003?['Muy difícil',85]:['Brutal',100]; }
const ED_NAMES={X:'🗿 pilares',I:'🧊 bloques de hielo','=':'❄️ suelo de hielo',F:'🔥 fuegos','~':'🌊 agua',C:'🗝️ cofres',L:'🔒 candados',o:'🔘 interruptores',G:'🚧 compuertas',K:'🕹️ palancas',
  Z:'⚡ rayos',M:'╱ espejos',N:'╲ espejos',V:'🌀 ventiladores',U:'🛒 vagonetas',B:'🔴 botones de vía',J:'🔀 agujas',P:'🟣 portales',Q:'🟠 portales',T:'🕳️ escotillas','2':'2 baldosas dobles',A:'➡️ flechas',Y:'🛗 ascensores'};
function edReport(html){ const r=$('edReport'); r.hidden=!html; r.innerHTML=html||''; }
$('edSolve').onclick=()=>{ const err=edCheck(); if(err){edMsg(err,'bad');return;}
  edMsg('Analizando… (en niveles grandes tarda unos segundos)'); edReport('');
  setTimeout(()=>{ const def=edToDef(); let r;
    try{ r=edAnalyze(def,250000); }catch(e){ edMsg('Error al comprobar: '+e.message,'bad'); return; }
    if(r.aborted){ edMsg('Es demasiado grande para analizarlo en el móvil. Guárdalo en el banco y lo analizo yo.'); return; }
    if(!r.sols){ edMsg('No tiene solución. Prueba a cambiar algo.','bad'); edReport('<h3>INFORME</h3><div class="bad">✗ No se puede superar.</div>'); return; }
    ED.lastPath=r.path; ED.solve={key:edKey(def),sols:r.sols,steps:r.path.length}; edSave();
    const def2=edToDef(); const rows=[];
    rows.push(r.sols===1?'<div class="ok">✓ Solución única. ¡Así me gustan!</div>':`<div class="warn">• Tiene ${r.sols>=1000?'más de mil':r.sols} soluciones. Si quieres que sea más ingenioso, cierra los caminos alternativos.</div>`);
    rows.push(`<div>👣 Solución más corta: <b>${r.path.length} pasos</b> · par para las estrellas: ${def2.par}</div>`);
    edReport('<h3>INFORME</h3>'+rows.join('')+'<div id="edMore" class="warn">Comprobando cada pieza…</div>');
    // pieces that are not needed + difficulty, one step at a time so the phone does not freeze
    const all=def.map.join(''), chars=[...new Set(all.replace(/[.#SE\-ruy$]/g,'').replace(/[\^><v]/g,'A').replace(/M|N/g,c=>c))];
    const spare=[]; let k=0;
    const step=()=>{ if(k<chars.length){ const c=chars[k++]; const n=edBfs(edStrip(def,c),150000);
        if(typeof n==='number'){ spare.push(ED_NAMES[c]||c); }
        const m=$('edMore'); if(m) m.textContent='Comprobando cada pieza… '+k+'/'+chars.length; setTimeout(step,10); return; }
      const p=edRandom(def,1500), [lbl,pc]=edDifficulty(p);
      const out=[];
      if(!spare.length) out.push('<div class="ok">✓ Todas las piezas hacen falta.</div>');
      if(spare.length) out.push(`<div class="warn">• Quitando ${spare.join(', ')} también se puede superar: no son imprescindibles. Quítalos o haz que sean necesarios.</div>`);
      out.push(`<div>Dificultad: <b>${lbl}</b></div><div class="meter"><i style="width:${pc}%"></i></div>`);
      out.push('<div style="color:var(--muted);font-size:12px">Para la dificultad juego partidas al azar: cuantas menos aciertan, más difícil.</div>');
      const m=$('edMore'); if(m) m.outerHTML=out.join('');
      edMsg(r.sols===1&&!spare.length?'¡Buen nivel! Pruébalo y guárdalo en el banco.':'Mira el informe de abajo.','ok'); };
    setTimeout(step,10);
  },30); };
// watch the shortest solution played by itself
let edAuto=null;
function autoPlay(path){ clearInterval(edAuto); const moves=[...path].map(ch=>ARW.indexOf(ch)).filter(d=>d>=0); let k=0;
  edAuto=setInterval(()=>{ if(cur>=0||over||$('gameScreen').hidden){ clearInterval(edAuto); return; }
    if(anim||falling||!$('modal').hidden) return; if(k>=moves.length){ clearInterval(edAuto); return; } playing=true; act(moves[k++]); },140); }
$('edWatch').onclick=()=>{ const err=edCheck(); if(err){edMsg(err,'bad');return;}
  const def=edToDef(); const go=path=>{ TEST=def; TEST_BIOME=ED.biome||0; startLevel(-1); setTip('👀 Mirando la solución más corta…'); setTimeout(()=>autoPlay(path),700); };
  if(ED.solve&&ED.solve.key===edKey(def)&&ED.lastPath) return go(ED.lastPath);
  edMsg('Buscando la solución…'); setTimeout(()=>{ let r; try{ r=edAnalyze(def,250000); }catch(e){ edMsg('Error: '+e.message,'bad'); return; }
    if(r.aborted){ edMsg('Demasiado grande para resolverlo en el móvil.'); return; } if(!r.path){ edMsg('No tiene solución.','bad'); return; }
    ED.lastPath=r.path; ED.solve={key:edKey(def),sols:r.sols,steps:r.path.length}; edSave(); go(r.path); },30); };
$('edFill').onclick=()=>modal(`<h2>🧱 Rellenar o vaciar</h2><p class="sub">Afecta a todas las casillas (no a los separadores de piso).</p>
    <div class="btnrow"><button type="button" data-a="floor">⬜ Todo suelo</button><button type="button" data-a="void">⬛ Todo vacío</button></div>
    <div class="btnrow"><button type="button" data-a="holes">Vacío → suelo</button><button type="button" data-a="close">Cancelar</button></div>`,
  {floor:()=>edFillAll(c=>'.'),void:()=>edFillAll(c=>'#'),holes:()=>edFillAll(c=>c==='#'?'.':null),close:()=>{}});
function edFillAll(f){ edSnap(); for(const row of ED.cells) for(const k of row){ if(k.c==='-') continue; const n=f(k.c); if(n!=null){ k.c=n; k.d=1; k.g='2'; k.rot=false; } } edSave(); edDraw(); edMsg('Hecho. Si te arrepientes, pulsa ↶.'); }
$('edUndo').onclick=()=>{ if(!edRestore(ED_HIST.u,ED_HIST.r)) edMsg('Nada que deshacer.'); };
$('edRedo').onclick=()=>{ if(!edRestore(ED_HIST.r,ED_HIST.u)) edMsg('Nada que rehacer.'); };
$('edBiome').onchange=e=>{ ED.biome=+e.target.value; edSave(); };
'''+s[j:]
open(p,'w').write(s); print('ok')
