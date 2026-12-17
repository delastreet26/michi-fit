
/* =====================================================================
   Taller: a simple level editor. Paint a grid with pieces, try it with
   the real engine, ask the solver, and copy it as text to add to the tower.
   ===================================================================== */
let TEST=null, TEST_BIOME=0;
const ED_STORE='torre-taller-v1';
const ED_TOOLS=[
  {c:'.',n:'Suelo',e:''},{c:'2',n:'Doble',e:'2'},{c:'#',n:'Agujero',e:''},{c:'S',n:'Inicio',e:'🙂'},{c:'E',n:'Meta',e:'🚪'},
  {c:'X',n:'Pilar',e:'🗿'},{c:'$',n:'Gema',e:'💎'},{c:'I',n:'Hielo',e:'🧊'},{c:'=',n:'Pista',e:'❄️'},{c:'F',n:'Fuego',e:'🔥'},
  {c:'~',n:'Agua',e:'🌊'},{c:'C',n:'Cofre',e:'🗝️'},{c:'L',n:'Candado',e:'🔒'},{c:'o',n:'Botón',e:'🔴'},{c:'G',n:'Compuerta',e:'🚧'},
  {c:'K',n:'Palanca',e:'🕹️'},{c:'Z',n:'Rayo',e:'⚡',dir:1,grp:[['0','A'],['1','B'],['2','Siempre']]},
  {c:'V',n:'Ventilador',e:'🌀',dir:1,grp:[['0','A'],['1','B'],['2','Siempre'],['B','Con rayo']],rot:1},
  {c:'A',n:'Flecha',e:'',dir:1},{c:'P',n:'Portal 1',e:'🟣'},{c:'Q',n:'Portal 2',e:'🟠'},{c:'T',n:'Escotilla',e:'🕳️'},{c:'-',n:'Piso ↓',e:'➖'},
];
const ED_BG={'.':'#d9c3a0','2':'#ffb84d','#':'#0b0817','$':'#2a2148','=':'#bfe9ff','~':'#4f8fe0','X':'#6c6687','T':'#8a8f99','-':'#231b40'};
const ARW='↑→↓←', ARCH='^>v<', GRPL={'0':'A','1':'B','2':'∞','B':'⚡'};
let ED={w:5,h:5,cells:null,tool:'.',grp:'2',rot:false,name:'',tip:'',biome:0};
const edCell=c=>({c,d:1,g:'2',rot:false});
function edBlank(w,h){ const a=[]; for(let y=0;y<h;y++){a.push([]);for(let x=0;x<w;x++)a[y].push(edCell('.'));} return a; }
try{ const raw=localStorage.getItem(ED_STORE); if(raw) Object.assign(ED,JSON.parse(raw)); }catch(e){}
if(!ED.cells) ED.cells=edBlank(ED.w,ED.h);
function edSave(){ try{localStorage.setItem(ED_STORE,JSON.stringify(ED));}catch(e){} }
function edMsg(t,cls){ const m=$('edMsg'); m.textContent=t; m.className='edMsg'+(cls?' '+cls:''); }

function edResize(w,h){
  w=Math.max(2,Math.min(9,w)); h=Math.max(2,Math.min(16,h));
  const a=edBlank(w,h);
  for(let y=0;y<Math.min(h,ED.h);y++)for(let x=0;x<Math.min(w,ED.w);x++) a[y][x]=ED.cells[y][x];
  for(let y=0;y<h;y++) if(a[y].some(c=>c.c==='-')&&a[y].some(c=>c.c!=='-')) a[y]=a[y].map(()=>edCell('-'));
  ED.w=w; ED.h=h; ED.cells=a; edSave(); edDraw();
}
function edToDef(){
  const map=[], em=[], fan=[];
  for(let y=0;y<ED.h;y++){ let r='';
    for(let x=0;x<ED.w;x++){ const k=ED.cells[y][x];
      if(k.c==='A') r+=ARCH[k.d];
      else{ r+=k.c; if(k.c==='Z') em.push('URDL'[k.d]+k.g); if(k.c==='V') fan.push('URDL'[k.d]+k.g+(k.rot?'*':'')); } }
    map.push(r); }
  const def={name:(ED.name||'').trim()||'Mi nivel',tip:(ED.tip||'').trim(),map};
  if(em.length) def.em=em; if(fan.length) def.fan=fan; def.par=30;
  return def;
}
function edFromDef(def){
  const map=def.map, h=map.length, w=Math.max(...map.map(r=>r.length)); let ei=0, fi=0;
  ED.w=w; ED.h=h; ED.cells=edBlank(w,h); ED.name=def.name||''; ED.tip=def.tip||'';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){ let ch=map[y][x]||'#'; const k=edCell(ch);
    const ai=ARCH.indexOf(ch); if(ai>=0){k.c='A';k.d=ai;}
    if(ch==='Z'){ const s=(def.em||[])[ei++]||'R2'; k.d='URDL'.indexOf(s[0]); k.g=s[1]||'2'; }
    if(ch==='V'){ const s=(def.fan||[])[fi++]||'R2'; k.d='URDL'.indexOf(s[0]); k.g=s[1]||'2'; k.rot=s[2]==='*'; }
    ED.cells[y][x]=k; }
  edSave(); edDraw();
}
function edCheck(){
  const def=edToDef(), all=def.map.join('');
  const n=ch=>all.split(ch).length-1;
  if(n('S')!==1) return 'Pon exactamente un 🙂 inicio.';
  if(n('E')!==1) return 'Pon exactamente una 🚪 meta.';
  if(n('P')&&n('P')!==2) return 'Los portales van de dos en dos (🟣 tiene '+n('P')+').';
  if(n('Q')&&n('Q')!==2) return 'Los portales van de dos en dos (🟠 tiene '+n('Q')+').';
  if(n('T')&&!n('-')) return 'Las escotillas necesitan un piso debajo: añade una fila ➖.';
  return null;
}
function edPaint(x,y,tap){
  const k=ED.cells[y][x], t=ED_TOOLS.find(t=>t.c===ED.tool);
  if(ED.tool==='-'){ if(!tap) return; const isSep=ED.cells[y].every(c=>c.c==='-'); ED.cells[y]=ED.cells[y].map(()=>edCell(isSep?'.':'-')); edSave(); edDraw(); return; }
  if(k.c==='-') ED.cells[y]=ED.cells[y].map(()=>edCell('.'));
  const c=ED.cells[y][x];
  if(c.c===ED.tool&&t.dir){ if(!tap) return;
    const same=(!t.grp||c.g===ED.grp)&&(!t.rot||c.rot===ED.rot);
    if(same) c.d=(c.d+1)%4; else{ c.g=ED.grp; c.rot=ED.rot; } }
  else{ if(c.c===ED.tool) return;
    // only one start and one exit: moving it is easier than hunting the old one
    if(ED.tool==='S'||ED.tool==='E') for(const row of ED.cells) for(const o of row) if(o.c===ED.tool) o.c='.';
    c.c=ED.tool; c.d=1; c.g=t.grp?(t.grp.some(g=>g[0]===ED.grp)?ED.grp:'2'):'2'; c.rot=!!(t.rot&&ED.rot); }
  edSave(); edDraw();
}
function edDraw(){
  $('edW').textContent=ED.w; $('edH').textContent=ED.h;
  const g=$('edGrid'), avail=Math.min(520,(g.parentElement.clientWidth||340)-6);
  const sz=Math.max(26,Math.min(48,Math.floor((avail-ED.w*2)/ED.w)));
  g.style.gridTemplateColumns=`repeat(${ED.w},${sz}px)`; g.style.width='max-content';
  g.innerHTML='';
  for(let y=0;y<ED.h;y++)for(let x=0;x<ED.w;x++){ const k=ED.cells[y][x], t=ED_TOOLS.find(t=>t.c===k.c)||ED_TOOLS[0];
    const d=document.createElement('div'); d.className='edCell'+(k.c==='-'?' sep':''); d.style.width=d.style.height=sz+'px';
    d.style.fontSize=Math.round(sz*.5)+'px'; d.dataset.x=x; d.dataset.y=y;
    d.style.background=k.c==='-'?'':(ED_BG[k.c]||'#d9c3a0');
    if(k.c==='A'){ d.textContent=ARW[k.d]; d.style.fontWeight='700'; d.style.color='#a84a2e'; }
    else d.textContent=t.e;
    if(k.c==='Z'||k.c==='V'){ const a=document.createElement('span'); a.className='dir'; a.textContent=ARW[k.d]; d.appendChild(a);
      const b=document.createElement('span'); b.className='grp'; b.textContent=(GRPL[k.g]||'')+(k.rot?'⟳':''); d.appendChild(b); }
    g.appendChild(d); }
  const pal=$('edPal'); if(!pal.childElementCount){
    for(const t of ED_TOOLS){ const b=document.createElement('button'); b.type='button'; b.dataset.c=t.c;
      b.innerHTML=`<span>${t.c==='A'?'→':t.c==='.'?'⬜':t.c==='#'?'⬛':t.e}</span><small>${t.n}</small>`;
      b.onclick=()=>{ED.tool=t.c; edSave(); edDraw();}; pal.appendChild(b); } }
  pal.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===ED.tool));
  const t=ED_TOOLS.find(t=>t.c===ED.tool), o=$('edOpts'); o.innerHTML='';
  if(t&&t.grp){ o.append('Se enciende:');
    for(const [v,l] of t.grp){ const b=document.createElement('button'); b.type='button'; b.textContent=l; b.classList.toggle('on',ED.grp===v);
      b.onclick=()=>{ED.grp=v; edSave(); edDraw();}; o.appendChild(b); }
    if(t.rot){ const b=document.createElement('button'); b.type='button'; b.textContent='⟳ Giratorio'; b.classList.toggle('on',ED.rot);
      b.onclick=()=>{ED.rot=!ED.rot; edSave(); edDraw();}; o.appendChild(b); } }
  if(t&&t.dir&&!t.grp) o.append('Toca otra vez la flecha para girarla.');
  $('edName').value=ED.name||''; $('edTip').value=ED.tip||'';
}
function openEditor(){ closeModal(); playing=false; show('edit'); requestAnimationFrame(edDraw); }

// painting: tap paints, dragging keeps painting (direction pieces only on tap)
let edDown=null;
$('edGrid').addEventListener('pointerdown',e=>{ const c=e.target.closest('.edCell'); if(!c) return; e.preventDefault();
  edDown={id:e.pointerId,last:c.dataset.x+','+c.dataset.y}; edPaint(+c.dataset.x,+c.dataset.y,true); });
$('edGrid').addEventListener('pointermove',e=>{ if(!edDown||edDown.id!==e.pointerId) return;
  const el=document.elementFromPoint(e.clientX,e.clientY), c=el&&el.closest&&el.closest('.edCell'); if(!c) return;
  const k=c.dataset.x+','+c.dataset.y; if(k===edDown.last) return; edDown.last=k;
  const t=ED_TOOLS.find(t=>t.c===ED.tool); if(t.dir||'SE-PQ'.includes(ED.tool)) return; edPaint(+c.dataset.x,+c.dataset.y,false); });
window.addEventListener('pointerup',()=>{edDown=null;});
document.querySelectorAll('.edSize [data-s]').forEach(b=>b.onclick=()=>{ const s=b.dataset.s;
  edResize(ED.w+(s==='w+'?1:s==='w-'?-1:0),ED.h+(s==='h+'?1:s==='h-'?-1:0)); });
$('edName').oninput=e=>{ED.name=e.target.value;edSave();};
$('edTip').oninput=e=>{ED.tip=e.target.value;edSave();};
$('edBack').onclick=()=>{show('map');renderMap();};
$('bEdit').onclick=openEditor;

$('edPlay').onclick=()=>{ const err=edCheck(); if(err){edMsg(err,'bad');return;}
  TEST=edToDef(); TEST_BIOME=ED.biome||0; startLevel(-1); };

// solver: counts every way to win (up to a limit) and finds the shortest one
function edAnalyze(def,cap){
  const L=parseLevel(def); const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+String.fromCharCode.apply(null,s.r)+String.fromCharCode.apply(null,s.type);
  const memo=new Map(), on=new Set(); let aborted=false;
  function rec(s){ const k=key(s); if(memo.has(k)) return memo.get(k); if(on.has(k)) return 0; if(memo.size>cap){aborted=true;return 0;}
    on.add(k); let a=0; for(let d=0;d<4&&!aborted;d++){ const r=tryMove(L,s,d); if(!r) continue; if(r.s.win){a++;continue;} if(!r.s.dead) a+=rec(r.s); }
    on.delete(k); memo.set(k,a); return a; }
  const sols=rec(L.init); if(aborted) return {aborted:true};
  let path=null; const prev=new Map([[key(L.init),null]]); let fr=[[L.init,'']];
  while(fr.length&&!path){ const nx=[]; for(const [s,p] of fr) for(let d=0;d<4;d++){ const r=tryMove(L,s,d); if(!r) continue;
      const k=key(r.s); if(prev.has(k)) continue; prev.set(k,1); if(r.s.win){path=p+ARW[d];break;} if(!r.s.dead) nx.push([r.s,p+ARW[d]]); } fr=nx; }
  return {sols,path,states:memo.size};
}
$('edSolve').onclick=()=>{ const err=edCheck(); if(err){edMsg(err,'bad');return;}
  edMsg('Pensando…'); setTimeout(()=>{ let r;
    try{ r=edAnalyze(edToDef(),250000); }catch(e){ edMsg('Error al comprobar: '+e.message,'bad'); return; }
    if(r.aborted){ edMsg('Es demasiado grande para comprobarlo en el móvil. Pásamelo y lo compruebo yo.'); return; }
    if(!r.sols){ edMsg('No tiene solución. Prueba a cambiar algo.','bad'); return; }
    edMsg((r.sols===1?'¡Tiene una única solución!':'Tiene '+(r.sols>=1000?'más de mil':r.sols)+' soluciones.')+' La más corta: '+r.path.length+' pasos.','ok');
    ED.lastPath=r.path; },30); };

$('edCopy').onclick=()=>{ const err=edCheck(); const txt=JSON.stringify(edToDef());
  const done=()=>toast(err?'Copiado (ojo: '+err+')':'Nivel copiado. ¡Pégamelo en el chat!');
  const fb=()=>modal(`<h2>Copia este texto</h2><textarea class="share" readonly>${txt.replace(/</g,'&lt;')}</textarea>
      <div class="btnrow"><button type="button" class="primary" data-a="ok">Listo</button></div>`,{ok:()=>{}});
  try{ navigator.clipboard.writeText(txt).then(done,fb); }catch(e){fb();} };

$('edLoad').onclick=()=>{
  modal(`<h2>Abrir</h2>
    <p class="sub">Escribe el número de una planta para editarla, o pega el texto de un nivel.</p>
    <input id="edLoadIn" style="font:inherit;font-size:15px;color:var(--fg);background:#120d24;border:3px solid var(--line);border-radius:8px;padding:10px;user-select:text;-webkit-user-select:text" placeholder="Ej.: 23  o  {&quot;map&quot;: …}">
    <div class="btnrow"><button type="button" data-a="new">Nivel vacío</button><button type="button" class="primary" data-a="open">Abrir</button></div>`,
    {new:()=>{ ED.cells=edBlank(ED.w,ED.h); ED.name=''; ED.tip=''; edSave(); edDraw(); edMsg('Nivel vacío.'); },
     open:()=>{ const v=(window._edLoadVal||'').trim();
       try{ if(/^-?\d+$/.test(v)){ const i=Math.abs(+v)-1; if(!LEVELS[i]) throw new Error('No existe esa planta'); edFromDef(LEVELS[i]); ED.biome=Math.min(BIOMES.length-1,Math.floor(i/10)); edMsg('Planta -'+(i+1)+' abierta. Los cambios no tocan el juego.'); }
         else{ let d=JSON.parse(v.replace(/,\s*$/,'')); if(Array.isArray(d)) d={map:d}; if(!d.map) throw new Error('Falta el mapa'); edFromDef(d); edMsg('Nivel abierto.'); } }
       catch(e){ edMsg('No he podido abrirlo: '+e.message,'bad'); } }});
  const inp=$('edLoadIn'); window._edLoadVal=''; inp.oninput=()=>{window._edLoadVal=inp.value;}; setTimeout(()=>inp.focus(),50);
};
