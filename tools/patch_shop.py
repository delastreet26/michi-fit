import sys
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: sys.exit('count %d for: %s'%(n,a[:90]))
    s=s.replace(a,b)

# ---------------- editor: gem tools ----------------
rep("{c:'$',n:'Gema',e:'💎'}","{c:'$',n:'Escondida',e:'💎'},{c:'g',n:'En el aire',e:'💎'},{c:'h',n:'En hielo',e:'💎'},{c:'R',n:'En la vía',e:'💎'}")
rep("const ED_CATS=[['base','Básico','.2#SEX$A'],","const ED_CATS=[['base','Básico','.2#SEXA'],['gemas','Gemas','$ghR'],")
rep("'$':'Gema escondida (opcional): da la tercera estrella.',",
    "'$':'Gema escondida en un hueco (opcional): se coge pisándola.','g':'Gema flotando sobre el vacío: solo se coge pasando por encima con el viento.','h':'Gema sobre el suelo de hielo: se coge al resbalar por encima.','R':'Gema sobre la vía: se coge pasando en vagoneta.',")
rep("const ED_BG={'.':'#d9c3a0',","const ED_BG={'g':'#0b0817','h':'#bfe9ff','R':'#3a2a1c','.':'#d9c3a0',")
rep("if(/[UuJrB]/.test(all)){","if(/[UuJrBR]/.test(all)){")
# analysis: uniqueness without gems + a gem line
rep("const all=def.map.join(''), chars=[...new Set(all.replace(/[.#SE\\-ruy$]/g,'')","const all=def.map.join(''), chars=[...new Set(all.replace(/[.#SE\\-ruy$ghR]/g,'')")
rep("""function edBfs(def,cap){ let L; try{ L=parseLevel(def); }catch(e){ return 'err'; } const k=s0=>stKey(s0);""",
    """function edBfs(def,cap,allGems){ let L; try{ L=parseLevel(def); }catch(e){ return 'err'; } const k=s0=>stKey(s0);""")
rep("""for(let d=0;d<4;d++){ const r=tryMove(L,st,d); if(!r||r.s.dead) continue; if(r.s.win) return n+1;
      const kk=k(r.s);""","""for(let d=0;d<4;d++){ const r=tryMove(L,st,d); if(!r||r.s.dead) continue; if(r.s.win){ if(!allGems||r.s.gems===L.gemsTotal) return n+1; continue; }
      const kk=k(r.s);""")
rep("""  setTimeout(()=>{ const def=edToDef(); let r;
    try{ r=edAnalyze(def,250000); }""","""  setTimeout(()=>{ const defG=edToDef(), def=JSON.parse(JSON.stringify(defG)); def.map=def.map.map(r=>r.replace(/g/g,'#').replace(/h/g,'=').replace(/R/g,'r')); let r;
    try{ r=edAnalyze(def,250000); }""")
rep("""    rows.push(`<div>👣 Solución más corta: <b>${r.path.length} pasos</b> · par para las estrellas: ${def2.par}</div>`);""",
"""    rows.push(`<div>👣 Solución más corta: <b>${r.path.length} pasos</b> · par para las estrellas: ${def2.par}</div>`);
    const nGem=(defG.map.join('').match(/[$ghR]/g)||[]).length;
    if(nGem){ const gL=edBfs(defG,250000,true); let free=0;
      try{ const L2=parseLevel(defG); let st=L2.init; for(const ch of r.path){ const q=tryMove(L2,st,ARW.indexOf(ch)); if(!q) break; st=q.s; } free=st.gems; }catch(e){}
      if(gL==='cap') rows.push('<div class="warn">💎 Demasiado grande para comprobar las gemas aquí.</div>');
      else if(typeof gL!=='number') rows.push('<div class="bad">✗ 💎 No se pueden coger todas las gemas y además superar la planta.</div>');
      else rows.push(`<div class="${free?'warn':'ok'}">💎 Con ${nGem===1?'la gema':'las '+nGem+' gemas'}: ${gL} pasos (+${gL-r.path.length}).${free?' Ojo: el camino normal ya coge '+free+', sale gratis.':' Hay que buscarla: ¡bien!'}</div>`); }""")
rep("""    ED.lastPath=r.path; ED.solve={key:edKey(def),sols:r.sols,steps:r.path.length}; edSave();
    const def2=edToDef();""","""    ED.lastPath=r.path; ED.solve={key:edKey(defG),sols:r.sols,steps:r.path.length}; edSave();
    const def2=edToDef();""")
rep("""      const p=edRandom(def,1500), [lbl,pc]=edDifficulty(p);""","""      const p=edRandom(def,1500), [lbl,pc]=edDifficulty(p);""")

# ---------------- intro for floating gems ----------------
rep("""  {k:'$',test:m=>m.includes('$'),""","""  {k:'g',test:m=>/[ghR]/.test(m),title:'Gemas flotantes',text:'Esta gema flota donde no se puede pisar. No hace falta para pasar la planta: para cogerla tienes que pasar por encima resbalando, volando con el viento o en vagoneta. Con las gemas compras ropa para tu Thingestruz.',icon:()=>{drawGem(0,0,0);}},
  {k:'$',test:m=>m.includes('$'),""")

# ---------------- shop: skins paid with gems ----------------
rep("  ],\n  mid:[","""    {name:'Diadema de gemas',shop:6,draw:(x,y,t)=>{ P(x+4,y+3,8,1,'#c9c0e6'); const c=Math.floor(t/300)%2?'#5ef2c5':'#9ffbe0'; P(x+5,y+2,2,1,c); P(x+7,y+1,2,2,'#ff6bd6'); P(x+9,y+2,2,1,c); }},
    {name:'Gorro de mago',shop:8,draw:(x,y,t)=>{ P(x+7,y,2,1,'#3b2a8a'); P(x+6,y+1,4,1,'#3b2a8a'); P(x+5,y+2,6,1,'#3b2a8a'); P(x+3,y+3,10,1,'#3b2a8a'); P(x+7,y+1,1,1,Math.floor(t/250)%2?'#ffd75e':'#fff3b0'); P(x+9,y+2,1,1,'#ffd75e'); }},
    {name:'Cuernos de reno',shop:5,draw:(x,y)=>{ const c='#8a5a2e'; P(x+4,y+1,1,3,c); P(x+3,y,1,2,c); P(x+5,y+1,1,1,c); P(x+11,y+1,1,3,c); P(x+12,y,1,2,c); P(x+10,y+1,1,1,c); }},
  ],\n  mid:[""")
rep("  ],\n  bot:[","""    {name:'Cristal',shop:10,c:{oc:'#7ff0d6',h:'#d8fff4',d:'#2fb592',cheek:'#ff9ad0'},extra:(x,y)=>{ P(x+5,y+5,1,1,'#ffffff'); P(x+9,y+11,2,1,'#d8fff4'); P(x+11,y+6,1,2,'#d8fff4'); }},
    {name:'Arcoíris',shop:12,c:{oc:'#ff5a6a',h:'#ffd0d6',d:'#3b2a8a',cheek:'#ffffff'},extra:(x,y)=>{ const cs=['#ffb03b','#ffd75e','#5fbf5a','#4be3ff','#8a6cff']; cs.forEach((c,k)=>P(x+3,y+7+k,10,1,c)); }},
    {name:'Galaxia',shop:8,c:{oc:'#1c1650',h:'#3b2f8a',d:'#0b0828',cheek:'#ff6bd6'},extra:(x,y)=>{ P(x+10,y+5,1,1,'#ffffff'); P(x+5,y+10,1,1,'#ffd75e'); P(x+8,y+12,1,1,'#9fd7ff'); P(x+12,y+9,1,1,'#ffffff'); }},
    {name:'Camuflaje',shop:5,c:{oc:'#6b7a3e',h:'#9aa860',d:'#3f4a22',cheek:'#c98a6a'},extra:(x,y)=>{ P(x+4,y+5,3,2,'#4a3a22'); P(x+9,y+10,3,2,'#4a3a22'); P(x+10,y+5,2,1,'#3f4a22'); }},
  ],\n  bot:[""")
rep("  ],\n};\nfunction stars3","""    {name:'Cohete',shop:8,draw:(x,y)=>{ const f=Math.floor(performance.now()/90)%2; P(x+3,y+13,4,2,'#c9c0e6'); P(x+9,y+13,4,2,'#c9c0e6'); P(x+4,y+15,2,1,f?'#ffd75e':'#ff6a2a'); P(x+10,y+15,2,1,f?'#ff6a2a':'#ffd75e'); }},
    {name:'Zapatos de oro',shop:6,draw:(x,y)=>{ P(x+3,y+13,4,2,'#ffcf3a'); P(x+9,y+13,4,2,'#ffcf3a'); P(x+3,y+13,4,1,'#fff3a8'); P(x+9,y+13,4,1,'#fff3a8'); }},
  ],\n};\nfunction stars3""")
rep("const skinOK=(part,k)=>{ const p=SKIN[part][k]; return !p.lock||p.lock.ok(); };",
    """const skinOK=(part,k)=>{ const p=SKIN[part][k]; if(!p) return false; if(p.shop) return (save.bought||[]).includes(part+':'+p.name); return !p.lock||p.lock.ok(); };
function gemWallet(){ return Math.max(0,gemsTotal()-(save.spent|0)); }""")
# skin editor: wallet + buy button
rep("""›</button></div>`).join('')}
    <div class="btnrow"><button type="button" class="primary" data-a="ok">Listo</button></div>`,""",
"""›</button></div>`).join('')}
    <p class="sub" id="skinWallet"></p>
    <button type="button" class="gold" id="skinBuy" hidden></button>
    <div class="btnrow"><button type="button" class="primary" data-a="ok">Listo</button></div>`,""")
rep("""      r.querySelector('.skinName').textContent=it.name; r.querySelector('.skinLock').textContent=skinOK(p,skinPreview[p])?'':'🔒 '+it.lock.text; }); };""",
"""      r.querySelector('.skinName').textContent=it.name; r.querySelector('.skinLock').textContent=skinOK(p,skinPreview[p])?'':it.shop?'💎 '+it.shop+' gemas':'🔒 '+it.lock.text; });
    const w=gemWallet(), wl=$('skinWallet'); if(wl) wl.textContent='💎 Tienes '+w+(w===1?' gema':' gemas')+' para gastar';
    const bb=$('skinBuy'); if(bb){ const want=rows.map(([p])=>[p,SKIN[p][skinPreview[p]]]).find(([p,it])=>it.shop&&!skinOK(p,skinPreview[p]));
      if(!want){ bb.hidden=true; } else { const [bp,bit]=want; bb.hidden=false; bb.disabled=w<bit.shop;
        bb.textContent=w<bit.shop?'Te faltan '+(bit.shop-w)+' 💎 para «'+bit.name+'»':'Comprar «'+bit.name+'» por 💎 '+bit.shop;
        bb.onclick=()=>{ if(gemWallet()<bit.shop) return; save.spent=(save.spent|0)+bit.shop; save.bought=[...new Set([...(save.bought||[]),bp+':'+bit.name])]; persist(); sfx('star2'); toast('¡Tuyo! «'+bit.name+'»'); paint(); }; } } };""")
# map chip shows the gems you can spend
rep("$('cStars').textContent=stars; $('cGems').textContent=gems;","$('cStars').textContent=stars; $('cGems').textContent=gemWallet();")
# save code carries purchases
rep("ss:save.skinSeen||[],nk:save.nick||''","ss:save.skinSeen||[],sp:save.spent|0,bo:save.bought||[],nk:save.nick||''")
rep("  if(Array.isArray(o.seen)) save.seen=","  if(Array.isArray(o.bo)){ const had=new Set(save.bought||[]); const add=o.bo.map(String).filter(x=>!had.has(x)); if(add.length){ save.bought=[...had,...add]; save.spent=Math.max(save.spent|0,o.sp|0); } }\n  if(Array.isArray(o.seen)) save.seen=")
open(p,'w').write(s); print('ok')
