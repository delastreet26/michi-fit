import sys
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: sys.exit('count %d for: %s'%(n,a[:80]))
    s=s.replace(a,b)

# ---------- name ----------
rep('<title>Torre de Baldosas</title>','<title>Thingestruz!</title>')
rep("return `Torre de Baldosas · Planta","return `Thingestruz! · Planta")

# ---------- CSS ----------
rep('#tower{flex:1;min-height:0;overflow-y:auto;','.towerBox{position:relative;flex:1;min-height:0}\n#bgCv{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated;pointer-events:none}\n#tower{position:absolute;inset:0;overflow-y:auto;')
rep('.bandLbl{font-family:var(--pix);font-size:9px;letter-spacing:.1em;color:var(--muted);text-align:center;padding:10px 0 36px}',
'''.bandLbl{text-align:center;padding:10px 0 34px;display:flex;flex-direction:column;align-items:center;gap:6px}
.zpill{font-family:var(--pix);font-size:10px;letter-spacing:.08em;color:var(--fg);background:rgba(11,8,23,.72);border:3px solid var(--line);border-radius:999px;padding:8px 14px;box-shadow:0 3px 0 var(--line)}
.bandLbl small{font-family:var(--pix);font-size:8px;color:var(--muted);background:rgba(11,8,23,.55);border-radius:6px;padding:3px 6px}
.band.lockedZone .zpill{color:var(--muted)}''')
rep('.logo{display:flex;align-items:center;gap:12px}','.logo{display:flex;align-items:center;gap:10px}')
rep('.logo h1{font-family:var(--pix);font-weight:400;font-size:18px;line-height:1.35;margin:0;color:var(--fg);text-shadow:3px 3px 0 var(--coral-d)}',
'''.logo h1{flex:1;min-width:0;text-align:center;font-family:var(--pix);font-weight:400;font-size:clamp(13px,4.3vw,20px);line-height:1.35;margin:0;color:var(--fg);text-shadow:3px 3px 0 var(--coral-d);white-space:nowrap}
.skinBtn{position:relative;flex:none;width:68px;height:76px;padding:4px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:linear-gradient(180deg,#463a78,#2a2150)}
.logo .skinBtn canvas{width:46px;height:46px;animation:idle 1.4s ease-in-out infinite}
.skinTag{font-family:var(--pix);font-size:7px;font-weight:400;color:#2a1a00;background:var(--gold);border-radius:4px;padding:3px 5px;letter-spacing:.04em}
.newDot{position:absolute;top:-9px;right:-12px;font-family:var(--pix);font-size:7px;font-weight:400;background:var(--danger);color:#fff;border:2px solid var(--line);border-radius:6px;padding:3px 4px;animation:pulse 1s ease-in-out infinite}
.rankBtn{flex:none;width:60px;height:76px;padding:4px 0;font-size:26px;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(180deg,#463a78,#2a2150)}
.rankBtn small{font-family:var(--pix);font-size:7px;color:var(--gold);font-weight:400}
@keyframes idle{50%{transform:translateY(-3px)}}
button.cta{position:relative;overflow:hidden;width:100%;font-family:var(--pix);font-weight:400;font-size:14px;letter-spacing:.04em;padding:17px 10px;color:#2a1a00;
  background:linear-gradient(180deg,#ffe892 0%,#ffc43b 55%,#ff9f2e 100%);border-color:var(--line);box-shadow:0 5px 0 var(--line);animation:ctaPulse 1.6s ease-in-out infinite}
button.cta::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);animation:shine 2.4s ease-in-out infinite;pointer-events:none}
button.cta .arr{display:inline-block;animation:bob .8s ease-in-out infinite}
button.cta small{display:block;font-family:var(--body);font-size:12px;font-weight:700;letter-spacing:0;margin-top:6px;color:#6b3a00}
button.cta:active{animation:none;transform:translateY(3px);box-shadow:0 2px 0 var(--line)}
@keyframes ctaPulse{0%,100%{transform:scale(1);box-shadow:0 5px 0 var(--line),0 0 0 0 rgba(255,215,94,.6)}50%{transform:scale(1.03);box-shadow:0 5px 0 var(--line),0 0 0 12px rgba(255,215,94,0)}}
@keyframes shine{0%{left:-60%}55%,100%{left:130%}}
@keyframes bob{50%{transform:translateY(3px)}}
.newZone{font-family:var(--pix);font-size:9px;line-height:1.6;color:var(--mint)}
.scream{font-family:var(--pix);font-weight:400;font-size:15px;line-height:1.6;margin:0;word-break:break-word}
.scream span{display:inline-block}
.s-elec{color:#7df9ff;text-shadow:2px 2px 0 #2a6cff}.s-elec span{animation:zzt .12s steps(2) infinite}
.s-fire{color:#ffb03b;text-shadow:2px 2px 0 #c2261b}.s-fire span{animation:flick .5s ease-in-out infinite alternate}
.s-fall{color:var(--fg);text-shadow:2px 2px 0 #3a2f63}.s-fall span{animation:drop 1.4s ease-in forwards}
.s-cart{color:var(--gold);text-shadow:2px 2px 0 #7d4f25}.s-cart span{animation:clonk .35s ease-in-out 3 alternate}
@keyframes zzt{0%{transform:translate(-1px,1px)}100%{transform:translate(1px,-1px)}}
@keyframes flick{0%{transform:translateY(0)}100%{transform:translateY(-4px);color:#ff6a2a}}
@keyframes drop{0%{transform:translateY(-8px);opacity:0}30%{opacity:1}100%{transform:translateY(3px)}}
@keyframes clonk{0%{transform:rotate(-8deg)}100%{transform:rotate(8deg)}}
.dkind{font-size:13px;color:var(--muted);font-weight:700;margin-top:-6px}
.rkList{display:flex;flex-direction:column;gap:4px;max-height:46vh;overflow-y:auto;touch-action:pan-y;text-align:left}
.rkRow{display:grid;grid-template-columns:30px 22px 26px 1fr auto;gap:6px;align-items:center;background:#1a1433;border:2px solid var(--line);border-radius:8px;padding:5px 8px;font-size:14px}
.rkRow.me{background:#3a2f63;border-color:var(--gold)}
.rkRow .pos{font-family:var(--pix);font-size:9px;color:var(--muted)}
.rkRow .nk{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
.rkRow .sc{font-family:var(--pix);font-size:9px;color:var(--gold);text-align:right;line-height:1.5}
.rkRow canvas{width:22px;height:22px;image-rendering:pixelated}
.rkForm{display:flex;flex-direction:column;gap:8px;text-align:left}
.rkForm input,.rkForm select{font:inherit;font-size:15px;color:var(--fg);background:#120d24;border:3px solid var(--line);border-radius:8px;padding:9px 10px;user-select:text;-webkit-user-select:text;width:100%;box-sizing:border-box}
.rkForm label{font-size:12px;color:var(--muted);font-weight:700}''')
rep('@media (prefers-reduced-motion:reduce){.node.cur,.timer.low{animation:none}}',
    '@media (prefers-reduced-motion:reduce){.node.cur,.timer.low,button.cta,button.cta::after,button.cta .arr,.newDot,.logo .skinBtn canvas,.scream span{animation:none}}')
rep('.mapfoot{font-size:13px;color:var(--muted);text-align:center;padding:10px 0;border-top:3px solid var(--line)}',
    '.mapfoot{font-size:13px;color:var(--muted);text-align:center;padding:10px 0;border-top:3px solid var(--line);display:flex;flex-direction:column;gap:8px}')

# ---------- HTML ----------
rep('''        <canvas id="logoSprite" width="16" height="16" aria-hidden="true"></canvas>
        <h1 id="logoTitle">TORRE DE<br><span>BALDOSAS</span></h1>''',
'''        <button type="button" class="skinBtn" id="bSkin" aria-label="Cambiar tu personaje">
          <canvas id="logoSprite" width="16" height="16" aria-hidden="true"></canvas>
          <span class="skinTag">🎨 LOOK</span><span class="newDot" id="skinNew" hidden>¡NUEVO!</span>
        </button>
        <h1 id="logoTitle">THINGES<span>TRUZ!</span></h1>
        <button type="button" class="rankBtn" id="bRank" aria-label="Ranking mundial">🏆<small>RANKING</small></button>''')
rep('''        <button class="chip" id="bSkin" type="button" aria-label="Tu personaje">🎨</button>\n''','')
rep('''    <div id="tower"><div class="towerIn" id="towerIn"><svg id="pathSvg" aria-hidden="true"></svg></div></div>
    <div class="mapfoot" id="mapFoot"></div>''',
'''    <div class="towerBox"><canvas id="bgCv" aria-hidden="true"></canvas>
      <div id="tower"><div class="towerIn" id="towerIn"><svg id="pathSvg" aria-hidden="true"></svg></div></div></div>
    <div class="mapfoot"><button type="button" class="cta" id="bGo" hidden></button><div id="mapFoot"></div></div>''')

# ---------- skins ----------
rep('''    {name:'Gorro de fiesta',lock:{text:'Supera la planta -50',ok:()=>!!doneOf(49)},draw:(x,y)=>{ P(x+7,y,2,1,'#ffd75e'); P(x+6,y+1,4,1,'#4be3ff'); P(x+5,y+2,6,1,'#ff4d6a'); P(x+4,y+3,8,1,'#4be3ff'); }},
  ],''',
'''    {name:'Gorro de fiesta',lock:{text:'Supera la planta -50',ok:()=>!!doneOf(49)},draw:(x,y)=>{ P(x+7,y,2,1,'#ffd75e'); P(x+6,y+1,4,1,'#4be3ff'); P(x+5,y+2,6,1,'#ff4d6a'); P(x+4,y+3,8,1,'#4be3ff'); }},
    {name:'Hoja',draw:(x,y)=>{ P(x+8,y+2,1,2,'#3f7a34'); P(x+8,y,3,2,'#5fbf5a'); P(x+9,y,1,1,'#9be68f'); }},
    {name:'Gorro de lana',lock:{text:'Supera la planta -20',ok:()=>!!doneOf(19)},draw:(x,y)=>{ P(x+4,y+2,8,2,'#4be3ff'); P(x+4,y+3,8,1,'#eef2fa'); P(x+7,y,2,2,'#eef2fa'); }},
    {name:'Hélice',lock:{text:'Supera la planta -30',ok:()=>!!doneOf(29)},draw:(x,y,t)=>{ P(x+8,y+2,1,2,'#7a3a22'); P(x+7,y+3,3,1,'#ff4d6a'); if(Math.floor(t/120)%2) P(x+4,y+1,9,1,'#4be3ff'); else P(x+7,y+1,3,1,'#4be3ff'); }},
    {name:'Cresta punk',lock:{text:'Supera la planta -60',ok:()=>!!doneOf(59)},draw:(x,y)=>{ P(x+7,y,2,4,'#ff3fa4'); P(x+6,y+1,1,3,'#ff3fa4'); P(x+9,y+1,1,3,'#ff3fa4'); P(x+7,y,1,1,'#ffa3d8'); }},
    {name:'Sombrero de copa',lock:{text:'Supera la planta -80',ok:()=>!!doneOf(79)},draw:(x,y)=>{ P(x+5,y,6,3,'#2b2233'); P(x+5,y+2,6,1,'#e23b3b'); P(x+3,y+3,10,1,'#2b2233'); }},
    {name:'Auriculares',lock:{text:'Supera la planta -120',ok:()=>!!doneOf(119)},draw:(x,y)=>{ P(x+4,y+2,8,1,'#2b2233'); P(x+3,y+3,1,2,'#2b2233'); P(x+12,y+3,1,2,'#2b2233'); P(x+2,y+5,1,3,'#4be3ff'); P(x+13,y+5,1,3,'#4be3ff'); }},
    {name:'Casco de minero',lock:{text:'Supera la planta -140',ok:()=>!!doneOf(139)},draw:(x,y,t)=>{ P(x+4,y+2,8,2,'#ffd23f'); P(x+3,y+3,10,1,'#c99a14'); P(x+7,y+1,2,2,Math.floor(t/400)%3?'#fff6c0':'#ffffff'); }},
    {name:'Corona',lock:{text:'Supera la planta -150',ok:()=>!!doneOf(149)},draw:(x,y)=>{ P(x+4,y+3,8,1,'#ffd75e'); P(x+4,y+1,1,2,'#ffd75e'); P(x+7,y,2,3,'#ffd75e'); P(x+11,y+1,1,2,'#ffd75e'); P(x+5,y+2,6,1,'#c99a14'); P(x+7,y+1,2,1,'#ff4d6a'); }},
    {name:'Rayo',lock:{text:'Supera la planta -170',ok:()=>!!doneOf(169)},draw:(x,y,t)=>{ const c=Math.floor(t/200)%2?'#ffd75e':'#7df9ff'; P(x+9,y,2,1,c); P(x+8,y+1,2,1,c); P(x+7,y+2,3,1,c); P(x+8,y+3,1,1,c); }},
    {name:'Halo',lock:{text:'3 estrellas en 60 plantas',ok:()=>stars3()>=60},draw:(x,y,t)=>{ const b=Math.floor(t/500)%2; P(x+5,y+b,6,1,'#fff3b0'); P(x+4,y+1+b,1,1,'#ffd75e'); P(x+11,y+1+b,1,1,'#ffd75e'); P(x+5,y+2+b,6,1,'#ffd75e'); }},
  ],''')
rep('''    {name:'Panda',lock:{text:'Consigue 10 gemas',ok:()=>gemsTotal()>=10},c:{oc:'#f4f1ea',h:'#ffffff',d:'#9a958c',cheek:'#ffb3c0'},extra:(x,y,face)=>{ const ex=[0,1,0,-1][face], ey=face===2?1:0; P(x+4+ex,y+6+ey,4,4,'#2b2233'); P(x+8+ex,y+6+ey,4,4,'#2b2233'); }},
  ],''',
'''    {name:'Panda',lock:{text:'Consigue 10 gemas',ok:()=>gemsTotal()>=10},c:{oc:'#f4f1ea',h:'#ffffff',d:'#9a958c',cheek:'#ffb3c0'},extra:(x,y,face)=>{ const ex=[0,1,0,-1][face], ey=face===2?1:0; P(x+4+ex,y+6+ey,4,4,'#2b2233'); P(x+8+ex,y+6+ey,4,4,'#2b2233'); }},
    {name:'Sandía',lock:{text:'Racha de 3 días',ok:()=>streakNow()>=3||(save.best||0)>=3},c:{oc:'#ff5a6a',h:'#ff9aa4',d:'#3fa34d',cheek:'#ffd0d6'},extra:(x,y)=>{ P(x+6,y+10,1,1,'#2b2233'); P(x+9,y+11,1,1,'#2b2233'); P(x+7,y+5,1,1,'#2b2233'); }},
    {name:'Pingüino',lock:{text:'Supera la planta -20',ok:()=>!!doneOf(19)},c:{oc:'#2b3550',h:'#4a5a80',d:'#141a2a',cheek:'#ff8f9c'},extra:(x,y,face)=>{ const ex=[0,1,0,-1][face]; P(x+5,y+6,6,6,'#f4f1ea'); P(x+7+ex,y+10,2,1,'#ff8a1f'); }},
    {name:'Abeja',lock:{text:'Consigue 30 gemas',ok:()=>gemsTotal()>=30},c:{oc:'#ffd23f',h:'#fff09a',d:'#c99a14',cheek:'#ff9a5c'},extra:(x,y)=>{ P(x+3,y+10,10,1,'#2b2233'); P(x+4,y+12,8,1,'#2b2233'); P(x+3,y+5,2,1,'#2b2233'); P(x+11,y+5,2,1,'#2b2233'); }},
    {name:'Fantasma',lock:{text:'Supera la planta -40',ok:()=>!!doneOf(39)},c:{oc:'#c9b8ff',h:'#efe8ff',d:'#8a74d6',cheek:'#ff9ad0'}},
    {name:'Escarcha',lock:{text:'Supera la planta -90',ok:()=>!!doneOf(89)},c:{oc:'#9fd7ff',h:'#e6f6ff',d:'#4f8fc0',cheek:'#ffb3d0'},extra:(x,y)=>{ P(x+10,y+5,1,1,'#ffffff'); P(x+6,y+11,1,1,'#ffffff'); }},
    {name:'Robot',lock:{text:'Supera la planta -100',ok:()=>!!doneOf(99)},c:{oc:'#9aa6b8',h:'#d7dee8',d:'#5c6678',cheek:'#4be3ff'},extra:(x,y)=>{ P(x+6,y+11,4,1,'#5c6678'); P(x+3,y+8,1,1,'#ff4d6a'); P(x+12,y+8,1,1,'#ff4d6a'); }},
    {name:'Lava',lock:{text:'Supera la planta -130',ok:()=>!!doneOf(129)},c:{oc:'#ff6a2a',h:'#ffb070',d:'#a8321a',cheek:'#ffd75e'},extra:(x,y)=>{ P(x+6,y+5,1,2,'#ffd75e'); P(x+10,y+10,1,2,'#ffd75e'); P(x+5,y+11,2,1,'#ffd75e'); }},
    {name:'Noche',lock:{text:'Supera la planta -160',ok:()=>!!doneOf(159)},c:{oc:'#2a2f6a',h:'#4a52a8',d:'#141838',cheek:'#ff8fd0'},extra:(x,y)=>{ P(x+10,y+5,1,1,'#ffd75e'); P(x+4,y+11,1,1,'#ffffff'); P(x+8,y+12,1,1,'#ffd75e'); }},
    {name:'Oro',lock:{text:'3 estrellas en 100 plantas',ok:()=>stars3()>=100},c:{oc:'#ffcf3a',h:'#fff3a8',d:'#b8860b',cheek:'#ff9a5c'},extra:(x,y)=>{ P(x+5,y+5,1,1,'#ffffff'); }},
  ],''')
rep('''    {name:'Ruedas',lock:{text:'3 estrellas en 20 plantas',ok:()=>LEVELS.filter((_,i)=>(doneOf(i)||{}).stars===3).length>=20},draw:(x,y)=>{ P(x+3,y+13,3,3,'#2b2233'); P(x+10,y+13,3,3,'#2b2233'); P(x+4,y+14,1,1,'#c9c0e6'); P(x+11,y+14,1,1,'#c9c0e6'); }},
  ],''',
'''    {name:'Ruedas',lock:{text:'3 estrellas en 20 plantas',ok:()=>stars3()>=20},draw:(x,y)=>{ P(x+3,y+13,3,3,'#2b2233'); P(x+10,y+13,3,3,'#2b2233'); P(x+4,y+14,1,1,'#c9c0e6'); P(x+11,y+14,1,1,'#c9c0e6'); }},
    {name:'Zapatillas',draw:(x,y)=>{ P(x+3,y+13,4,2,'#f4f1ea'); P(x+9,y+13,4,2,'#f4f1ea'); P(x+3,y+14,4,1,'#ff4d6a'); P(x+9,y+14,4,1,'#ff4d6a'); }},
    {name:'Patines',lock:{text:'Supera la planta -90',ok:()=>!!doneOf(89)},draw:(x,y)=>{ P(x+3,y+13,4,1,'#4be3ff'); P(x+9,y+13,4,1,'#4be3ff'); P(x+3,y+14,4,1,'#2b3550'); P(x+9,y+14,4,1,'#2b3550'); P(x+2,y+15,6,1,'#eef2fa'); P(x+8,y+15,6,1,'#eef2fa'); }},
    {name:'Aletas',lock:{text:'Supera la planta -80',ok:()=>!!doneOf(79)},draw:(x,y)=>{ P(x+2,y+13,5,2,'#2fd8a0'); P(x+9,y+13,5,2,'#2fd8a0'); P(x+2,y+14,1,1,'#137a58'); P(x+13,y+14,1,1,'#137a58'); }},
    {name:'Muelles',lock:{text:'Supera la planta -110',ok:()=>!!doneOf(109)},draw:(x,y)=>{ for(const bx of [4,10]){ P(x+bx,y+13,2,1,'#c9c0e6'); P(x+bx-1,y+14,2,1,'#8a8f99'); P(x+bx,y+15,2,1,'#c9c0e6'); } }},
    {name:'Pies de fuego',lock:{text:'Supera la planta -170',ok:()=>!!doneOf(169)},draw:(x,y)=>{ const f=Math.floor(performance.now()/160)%2; P(x+3,y+13,4,2,'#ff6a2a'); P(x+9,y+13,4,2,'#ff6a2a'); P(x+4+f,y+15,2,1,'#ffd75e'); P(x+10-f,y+15,2,1,'#ffd75e'); }},
  ],''')
rep("function gemsTotal(){","function stars3(){ return LEVELS.filter((_,i)=>(doneOf(i)||{}).stars===3).length; }\nfunction gemsTotal(){")
# "nuevo" badge on the character button
rep("let skinPreview=null;",
"""function skinUnlockedNew(){ const seen=new Set(save.skinSeen||[]), out=[];
  for(const part of ['top','mid','bot']) SKIN[part].forEach((it,k)=>{ if(it.lock&&it.lock.ok()&&!seen.has(part+':'+it.name)) out.push(part+':'+it.name); });
  return out; }
function markSkinsSeen(){ save.skinSeen=[...new Set([...(save.skinSeen||[]),...skinUnlockedNew()])]; persist(); }
let skinPreview=null;""")
rep("function openSkin(){\n","function openSkin(){\n  markSkinsSeen(); const nb=document.getElementById('skinNew'); if(nb) nb.hidden=true;\n")
rep("  modal(`<h2>Tu personaje</h2>","  modal(`<h2>Tu Thingestruz</h2><p class=\"sub\">Hay piezas nuevas escondidas en la torre: cuanto más bajes, más desbloqueas.</p>")

# ---------- map: CTA, zone labels, NUEVO ----------
rep("""      const bl=document.createElement('div');bl.className='bandLbl';
      bl.textContent=biomeOf(i).name+' · '+floorLabel(i)+' A '+floorLabel(Math.min(LEVELS.length,i+10)-1);""",
"""      const bl=document.createElement('div');bl.className='bandLbl'; band.dataset.z=Math.floor(i/10);
      if(!isOpen(i)) band.classList.add('lockedZone');
      const zp=document.createElement('span'); zp.className='zpill'; zp.textContent=(isOpen(i)?'':'🔒 ')+biomeOf(i).name;
      const zs=document.createElement('small'); zs.textContent=floorLabel(i)+' A '+floorLabel(Math.min(LEVELS.length,i+10)-1);
      bl.append(zp,zs);""")
rep("""  requestAnimationFrame(drawPath);
  updateFoot();""",
"""  requestAnimationFrame(drawPath);
  updateFoot();
  const go=$('bGo');
  if(curIdx>=0){ go.hidden=false; const nz=curIdx%10===0&&curIdx>0;
    go.innerHTML=`<span class="arr">▼</span> ${curIdx===0?'¡A JUGAR!':'BAJAR A LA '+floorLabel(curIdx)} <span class="arr">▼</span><small>${nz?'¡Zona nueva: '+biomeOf(curIdx).name+'!':biomeOf(curIdx).name+' · '+escH(LEVELS[curIdx].name)}</small>`;
    go.onclick=()=>startLevel(curIdx); }
  else go.hidden=true;
  const nb=$('skinNew'); if(nb) nb.hidden=!skinUnlockedNew().length;
  bgKick();""")

# ---------- win modal: big call to action ----------
rep("""  if(hasNext&&nextOpen) nextBtn=`<button type="button" class="primary" data-a="next">Bajar a la ${floorLabel(next)} ▼</button>`;""",
"""  if(hasNext&&nextOpen) nextBtn=`${next%10===0?`<div class="newZone">▼ ZONA NUEVA ▼<br>${biomeOf(next).name}</div>`:''}<button type="button" class="cta" data-a="next"><span class="arr">▼</span> BAJAR A LA ${floorLabel(next)} <span class="arr">▼</span><small>${escH(LEVELS[next].name)}</small></button>`;""")
rep("""    <div class="btnrow"><button type="button" class="gold" data-a="share">Compartir</button>${nextBtn}</div>
    <div class="btnrow"><button type="button" data-a="retry">Repetir</button><button type="button" data-a="map">Mapa</button></div>""",
"""    ${nextBtn}
    <div class="btnrow"><button type="button" class="gold" data-a="share">Compartir</button><button type="button" data-a="retry">Repetir</button><button type="button" data-a="map">Mapa</button></div>""")
rep("""    {share:()=>doShare(share),next:()=>startLevel(next),retry:()=>startLevel(cur),map:()=>{show('map');renderMap();}});""",
"""    {share:()=>doShare(share),next:()=>startLevel(next),retry:()=>startLevel(cur),map:()=>{show('map');renderMap();}});
  NET.submit();""")

# ---------- death: Thingestruuuz ----------
rep("function loseFall(why){",
"""const SCREAM={
  elec:['¡THINGESTRUZZZZT!','¡THIN-GES-TRRRZZZT!','¡BZZZT… THINGESTRUZ!','¡THINGESTRÚÚÚ-ZAP!','¡THINGES-TRU-TRU-TRUZZZ!'],
  fire:['¡THINGESTRUUUSSSHH!','¡FSSSH… THINGESTRUUUZ!','¡THINGESTRUZ A LA BRASA!','¡AUUUCH-THINGESTRUZ!','¡THINGESTRU-CHOF!'],
  fall:['Thingestruuuuuuuu… ¡plof!','Thingestruuuzz… uuuzz… uzz…','¡THINGESTRUUUU-UUUH!','Thinges… truuu… ¡pum!','¡Thingestruuuz! (eco)'],
  cart:['¡THINGESTRUZ-CATACLONC!','¡CLANC-CLANC… THINGESTRUUUZ!','¡THINGESTRUUUUM… CRASH!','¡CATAPLÁN-THINGESTRUZ!']};
const SCREAM_OF={zap:'elec',beam:'elec',windbeam:'elec',slidebeam:'elec',cartbeam:'elec',burn:'fire',slideburn:'fire',fall:'fall',portal:'fall',cart:'cart'};
function screamHTML(kind){ const a=SCREAM[kind]||SCREAM.fall, txt=a[Math.random()*a.length|0];
  return `<h2 class="scream s-${kind}" aria-label="${txt}">${[...txt].map((ch,i)=>`<span aria-hidden="true" style="animation-delay:${(i*0.045).toFixed(3)}s">${ch===' '?'&nbsp;':ch}</span>`).join('')}</h2>`; }
function screamSfx(kind){
  if(kind==='elec'){ for(let k=0;k<6;k++) tone(k%2?140:95,.07,'sawtooth',.045,null,.12+k*.07); }
  else if(kind==='fire'){ tone(620,.55,'triangle',.05,160,.12); tone(900,.25,'square',.02,300,.15); }
  else if(kind==='cart'){ tone(180,.08,'square',.06,null,.1); tone(140,.08,'square',.06,null,.22); tone(220,.5,'square',.04,70,.34); }
  else tone(780,.9,'square',.04,110,.12);
}
function loseFall(why){""")
rep("""  const D=DEATH[why]||DEATH.fall;
  modal(`<h2>${D[0]}</h2><p class="sub">${D[1]}</p>""",
"""  const D=DEATH[why]||DEATH.fall, sk=SCREAM_OF[why]||'fall'; screamSfx(sk);
  modal(`${screamHTML(sk)}<p class="dkind">${D[0]}</p><p class="sub">${D[1]}</p>""")
open(p,'w').write(s)
print('ok')
