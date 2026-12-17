/* =====================================================================
   Ranking mundial — opcional. Se juega igual sin registrarse.
   NET es la única puerta al servidor. Hoy usa la base de datos del
   propio artefacto (una ficha por jugador). Para abrir el juego a mucha
   gente basta con poner API_URL: un servidor propio con dos rutas
     GET  {API_URL}/top?n=50          -> [{id,nick,cc,floor,stars,skin}]
     POST {API_URL}/score  (JSON)     -> {nick,cc,floor,stars,skin,pid}
   Reglas para aguantar mucho tráfico (valen para los dos backends):
   - solo se escribe al mejorar la marca, nunca en bucle ni en cada paso;
   - el top se lee una vez y se guarda 60 s en memoria; sin escuchas en vivo;
   - una ficha por jugador (se sobrescribe), así la base no crece sin fin;
   - todo lo que llega del servidor se pinta como texto, nunca como HTML.
   ===================================================================== */
const COUNTRIES=('ES España|MX México|AR Argentina|CO Colombia|CL Chile|PE Perú|VE Venezuela|EC Ecuador|UY Uruguay|PY Paraguay|BO Bolivia|CR Costa Rica|PA Panamá|DO Rep. Dominicana|CU Cuba|GT Guatemala|HN Honduras|SV El Salvador|NI Nicaragua|PR Puerto Rico|GQ Guinea Ecuatorial|AD Andorra|US Estados Unidos|CA Canadá|BR Brasil|PT Portugal|FR Francia|IT Italia|DE Alemania|GB Reino Unido|IE Irlanda|NL Países Bajos|BE Bélgica|CH Suiza|AT Austria|PL Polonia|CZ Chequia|SE Suecia|NO Noruega|DK Dinamarca|FI Finlandia|GR Grecia|TR Turquía|RU Rusia|UA Ucrania|RO Rumanía|BG Bulgaria|HU Hungría|MA Marruecos|DZ Argelia|TN Túnez|EG Egipto|NG Nigeria|SN Senegal|ZA Sudáfrica|IN India|PK Pakistán|CN China|JP Japón|KR Corea del Sur|PH Filipinas|ID Indonesia|TH Tailandia|VN Vietnam|MY Malasia|SA Arabia Saudí|AE Emiratos Árabes|IL Israel|AU Australia|NZ Nueva Zelanda')
  .split('|').map(x=>[x.slice(0,2),x.slice(3)]);
const CC_OK=new Set(COUNTRIES.map(c=>c[0]));
const flagOf=cc=>CC_OK.has(cc)?String.fromCodePoint(...[...cc].map(ch=>0x1F1E6+ch.charCodeAt(0)-65)):'🏳️';
const cleanNick=v=>String(v||'').replace(/[^\p{L}\p{N} _.\-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);
function myScore(){ let floor=0,stars=0; LEVELS.forEach((_,i)=>{ const d=doneOf(i); if(d){ floor=Math.max(floor,i+1); stars+=d.stars||0; } }); return {floor,stars}; }
const NET={
  API_URL:'', TOP:50, CACHE_MS:60000,
  db:null, uid:null, cache:null, cacheAt:0, sending:false, inited:null,
  init(){ if(!this.inited) this.inited=(async()=>{ try{ if(!window.claude||typeof window.claude.use!=='function') return;
      const [db,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]); this.db=db; if(u) this.uid=await u.id(); }catch(e){} })(); return this.inited; },
  online(){ return !!(this.API_URL||(this.db&&this.uid)); },
  pid(){ if(!save.pid){ save.pid=Math.random().toString(36).slice(2,12)+Date.now().toString(36); persist(); } return save.pid; },
  entry(){ const sc=myScore(), sk=save.skin||{};
    return {nick:cleanNick(save.nick),cc:CC_OK.has(save.cc)?save.cc:'',floor:sc.floor,stars:sc.stars,pts:sc.floor*1000+sc.stars,
      skin:{top:sk.top|0,mid:sk.mid|0,bot:sk.bot|0},t:Date.now()}; },
  async top(force){
    if(!force&&this.cache&&Date.now()-this.cacheAt<this.CACHE_MS) return this.cache;
    await this.init(); let rows=[];
    if(this.API_URL){ const r=await fetch(this.API_URL+'/top?n='+this.TOP,{cache:'no-store'}); if(!r.ok) throw new Error('http'); rows=await r.json(); }
    else if(this.db){ const q=await this.db.collection('ranking').orderBy('pts','desc').limit(this.TOP).get(); rows=q.docs.map(d=>Object.assign({},d.data(),{id:d.id})); }
    else throw new Error('offline');
    this.cache=Array.isArray(rows)?rows:[]; this.cacheAt=Date.now(); return this.cache; },
  // only writes when the player has a nickname AND the score went up (or the profile changed)
  async submit(profileChanged){
    if(!save.nick||this.sending) return false;
    const e=this.entry(), sig=e.nick+'|'+e.cc+'|'+e.pts+'|'+e.skin.top+'.'+e.skin.mid+'.'+e.skin.bot;
    if(!profileChanged&&save.rankSig===sig) return true;
    if(!profileChanged&&save.rankSig&&(save.rankPts||0)>=e.pts) return true;
    this.sending=true;
    try{ await this.init();
      if(this.API_URL){ const r=await fetch(this.API_URL+'/score',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({pid:this.pid()},e))}); if(!r.ok) throw new Error('http'); }
      else if(this.db&&this.uid){ await this.db.doc('ranking/'+this.uid).set(e); }
      else return false;
      save.rankSig=sig; save.rankPts=e.pts; persist(); this.cache=null; return true;
    }catch(err){ return false; } finally{ this.sending=false; } }
};
NET.init();

function openRank(){
  const sc=myScore();
  modal(`<h2>🏆 Ranking mundial</h2>
    <p class="sub">Puedes jugar sin registrarte. Si quieres salir aquí, ponte un apodo y tu bandera.</p>
    <div class="rkList" id="rkList"><p class="sub">Cargando…</p></div>
    <div class="rkForm">
      <label for="rkNick">Apodo (opcional)</label><input id="rkNick" maxlength="14" autocomplete="off" placeholder="Tu apodo">
      <label for="rkCc">País</label><select id="rkCc"><option value="">Elige tu bandera</option>${COUNTRIES.map(([c,n])=>`<option value="${c}">${flagOf(c)} ${n}</option>`).join('')}</select>
      <p class="sub" style="font-size:12px">Tu marca: planta ${sc.floor?'-'+sc.floor:'—'} · ⭐ ${sc.stars}. Solo se guarda tu apodo, tu bandera, tu marca y tu personaje.</p>
    </div>
    <div class="btnrow"><button type="button" data-a="close">Cerrar</button><button type="button" class="primary" data-a="join" id="rkJoin">${save.nick?'Guardar':'¡Apuntarme!'}</button></div>`,
    {close:()=>{}, join:()=>{}});
  const card=$('card'), nick=$('rkNick'), cc=$('rkCc');
  nick.value=save.nick||''; cc.value=save.cc||'';
  // the modal helper closes on any data-a button: the join button keeps it open itself
  const join=$('rkJoin'); join.onclick=async()=>{
    const n=cleanNick(nick.value); if(!n){ toast('Escribe un apodo (letras y números)'); nick.focus(); return; }
    if(!cc.value){ toast('Elige tu bandera'); cc.focus(); return; }
    save.nick=n; save.cc=cc.value; persist(); join.disabled=true; join.textContent='Guardando…';
    const ok=await NET.submit(true); join.disabled=false; join.textContent='Guardar';
    toast(ok?'¡Ya estás en el ranking!':'Guardado en este móvil. El ranking no está disponible ahora mismo.');
    fill(true); };
  const fill=async(force)=>{ const box=document.getElementById('rkList'); if(!box) return;
    let rows;
    try{ rows=await NET.top(force); }catch(e){ box.innerHTML='<p class="sub">El ranking mundial no está disponible desde aquí. Tu progreso sigue guardado en este dispositivo.</p>'; return; }
    box.textContent='';
    if(!rows.length){ const p=document.createElement('p'); p.className='sub'; p.textContent='Todavía no hay nadie. ¡Sé el primero!'; box.appendChild(p); return; }
    rows.forEach((r,k)=>{ const row=document.createElement('div'); row.className='rkRow'+(NET.uid&&r.id===NET.uid?' me':'');
      const pos=document.createElement('span'); pos.className='pos'; pos.textContent=k<3?['🥇','🥈','🥉'][k]:'#'+(k+1);
      const fl=document.createElement('span'); fl.textContent=flagOf(String(r.cc||''));
      const cv=document.createElement('canvas'); cv.width=cv.height=16; const s0=r.skin||{};
      const sk={top:Math.min(SKIN.top.length-1,Math.max(0,s0.top|0)),mid:Math.min(SKIN.mid.length-1,Math.max(0,s0.mid|0)),bot:Math.min(SKIN.bot.length-1,Math.max(0,s0.bot|0))};
      miniSprite(cv,()=>drawPlayer(0,0,2,0,false,sk));
      const nk=document.createElement('span'); nk.className='nk'; nk.textContent=cleanNick(r.nick)||'Anónimo';
      const scx=document.createElement('span'); scx.className='sc'; scx.textContent=(r.floor?'-'+(r.floor|0):'—')+'\n⭐'+(r.stars|0); scx.style.whiteSpace='pre';
      row.append(pos,fl,cv,nk,scx); box.appendChild(row); }); };
  fill(false);
}
$('bRank').addEventListener('click',openRank);

/* =====================================================================
   Fondos animados del mapa: cada zona tiene el suyo y cambia con un
   fundido al bajar por la torre. Se pinta a baja resolución (pixel art)
   y solo mientras el mapa está a la vista.
   ===================================================================== */
const BG_FX=[
  {g:['#1d1636','#2e2250'],p:'paper',c:['#f8f0e3','#c9c0e6'],n:16},
  {g:['#0f2234','#1f4060'],p:'snow',c:['#eef2fa','#bfe9ff'],n:45},
  {g:['#1b1a12','#302a18'],p:'dust',c:['#d9cfa8','#8f7f4e'],n:34},
  {g:['#1e1030','#3c1f62'],p:'orb',c:['#a98cff','#ff6bd6','#d8c8ff'],n:18},
  {g:['#0d1f22','#163c40'],p:'steam',c:['#b8d8d2','#5f8f8a'],n:18},
  {g:['#05041a','#1b1440'],p:'stars',c:['#ffffff','#ffd75e','#9fd7ff'],n:70},
  {g:['#1c140e','#2c1f14'],p:'drip',c:['#7fb3d5','#4f7d94'],n:18},
  {g:['#0b1a26','#103250'],p:'bubble',c:['#a9c9d8','#4f9fd0'],n:28},
  {g:['#0a1428','#14304a'],p:'aurora',c:['#5ef2c5','#4be3ff','#eef2fa'],n:30},
  {g:['#1a1414','#2c2020'],p:'gear',c:['#3a302a','#4f4238'],n:6},
  {g:['#0f1226','#1a2050'],p:'spark',c:['#ffd23b','#4be3ff','#ffffff'],n:26},
  {g:['#151022','#251a3a'],p:'firefly',c:['#d6ff7a','#ffe27a'],n:24},
  {g:['#1f100c','#40180c'],p:'ember',c:['#ffcf4d','#ff6a2a','#ff3b1f'],n:40},
  {g:['#14110d','#241d14'],p:'lamp',c:['#ffb84d','#8f7a52'],n:26},
  {g:['#101a1c','#1c2e30'],p:'sawdust',c:['#e8c99a','#c9d6cf'],n:30},
  {g:['#170f12','#2c171c'],p:'smoke',c:['#6b5a60','#9a8088'],n:12},
  {g:['#0d1018','#171e30'],p:'arc',c:['#7df9ff','#ffd45a'],n:3},
  {g:['#0b0f22','#16204a'],p:'beam',c:['#fff4d2','#ffffff'],n:45},
];
const BG={cv:null,cx:null,w:0,h:0,z:0,prevZ:-1,fade:1,parts:{},running:false,lastT:0,still:matchMedia('(prefers-reduced-motion: reduce)').matches};
const rnd=(a,b)=>a+Math.random()*(b-a);
function bgSpawn(fx,init){ const W=BG.w,H=BG.h, c=fx.c[Math.random()*fx.c.length|0];
  const q={x:rnd(0,W),y:init?rnd(0,H):0,c,a:1,s:1,ph:rnd(0,6.28),life:rnd(0,1),vx:0,vy:0};
  switch(fx.p){
    case 'paper': q.vy=rnd(4,9); q.s=2; if(!init) q.y=-3; break;
    case 'snow': q.vy=rnd(5,13); q.s=Math.random()<.3?2:1; if(!init) q.y=-2; break;
    case 'dust': case 'lamp': q.vx=rnd(-1.5,1.5); q.vy=rnd(-1,1.5); q.a=rnd(.3,.8); break;
    case 'orb': q.vy=-rnd(2,5); q.s=rnd(1,3)|0; if(!init) q.y=H+3; break;
    case 'steam': q.vy=-rnd(3,7); q.s=3; if(!init) q.y=H+3; break;
    case 'stars': q.s=Math.random()<.15?2:1; break;
    case 'drip': q.vy=rnd(25,45); q.y=init?rnd(0,H):rnd(-H*.6,0); break;
    case 'bubble': q.vy=-rnd(6,14); q.s=Math.random()<.3?2:1; if(!init) q.y=H+2; break;
    case 'aurora': q.vy=rnd(3,7); if(!init) q.y=-2; break;
    case 'gear': q.s=rnd(10,22)|0; q.x=rnd(-5,W+5); q.y=rnd(0,H); q.vx=(Math.random()<.5?-1:1)*rnd(.2,.5); break;
    case 'spark': q.life=rnd(0,1); break;
    case 'firefly': q.vx=rnd(-3,3); q.vy=rnd(-3,3); break;
    case 'ember': q.vy=-rnd(6,16); q.vx=rnd(-2,2); if(!init) q.y=H+2; break;
    case 'sawdust': q.vy=rnd(3,7); q.vx=rnd(1,4); if(!init) q.y=-2; break;
    case 'smoke': q.vy=-rnd(2,4); q.s=rnd(5,9)|0; if(!init) q.y=H+8; break;
    case 'arc': q.life=rnd(0,3); break;
    case 'beam': q.s=Math.random()<.1?2:1; break;
  }
  return q; }
function bgParts(z){ const fx=BG_FX[z]; if(!BG.parts[z]||BG.parts[z].w!==BG.w){ const a=[]; for(let k=0;k<fx.n;k++) a.push(bgSpawn(fx,true)); a.w=BG.w; BG.parts[z]=a; } return BG.parts[z]; }
function bgStep(z,dt,t){ const fx=BG_FX[z], W=BG.w, H=BG.h, a=bgParts(z);
  for(let k=0;k<a.length;k++){ const q=a[k];
    q.x+=q.vx*dt; q.y+=q.vy*dt;
    if(fx.p==='paper'||fx.p==='snow'||fx.p==='aurora'||fx.p==='bubble'||fx.p==='ember') q.x+=Math.sin(t/900+q.ph)*(fx.p==='paper'?6:3)*dt;
    if(fx.p==='firefly'){ q.vx+=rnd(-8,8)*dt; q.vy+=rnd(-8,8)*dt; q.vx=Math.max(-5,Math.min(5,q.vx)); q.vy=Math.max(-5,Math.min(5,q.vy)); if(q.x<0||q.x>W) q.vx*=-1; if(q.y<0||q.y>H) q.vy*=-1; }
    if(fx.p==='dust'||fx.p==='lamp'){ if(q.x<-2) q.x=W+1; if(q.x>W+2) q.x=-1; if(q.y<-2) q.y=H+1; if(q.y>H+2) q.y=-1; }
    if(fx.p==='gear'){ if(q.x<-q.s-4) q.x=W+q.s; if(q.x>W+q.s+4) q.x=-q.s; }
    if(fx.p==='spark'||fx.p==='arc'){ q.life-=dt*(fx.p==='arc'?1:1.6); if(q.life<0) a[k]=Object.assign(bgSpawn(fx,true),{life:fx.p==='arc'?rnd(1.5,4):1}); }
    if(q.y>H+10||q.y<-12||q.x<-30||q.x>W+30) a[k]=bgSpawn(fx,false);
  } }
function bgPaint(z,alpha,t){ const o2=BG.cx, fx=BG_FX[z], W=BG.w, H=BG.h, a=bgParts(z);
  o2.globalAlpha=alpha;
  const gr=o2.createLinearGradient(0,0,0,H); gr.addColorStop(0,fx.g[0]); gr.addColorStop(1,fx.g[1]); o2.fillStyle=gr; o2.fillRect(0,0,W,H);
  const R=(x,y,w,h,c,al)=>{ o2.globalAlpha=alpha*(al==null?1:al); o2.fillStyle=c; o2.fillRect(x|0,y|0,w,h); };
  if(fx.p==='aurora'){ for(let band=0;band<3;band++) for(let x=0;x<W;x+=2){ const y=H*.18+band*6+Math.sin(x/14+t/1600+band)*7+Math.sin(x/5+t/900)*2; R(x,y,2,5+band*2,fx.c[band%2],.12); } }
  if(fx.p==='beam'){ const cx=W/2, cy=-4, ang=t/2600; o2.globalAlpha=alpha*.10; o2.fillStyle='#fff4d2';
    for(const off of [0,Math.PI]){ o2.beginPath(); o2.moveTo(cx,cy); o2.lineTo(cx+Math.cos(ang+off-.13)*W*2,cy+Math.abs(Math.sin(ang+off-.13))*H*2+H*.1); o2.lineTo(cx+Math.cos(ang+off+.13)*W*2,cy+Math.abs(Math.sin(ang+off+.13))*H*2+H*.1); o2.closePath(); o2.fill(); } }
  if(fx.p==='lamp'){ for(let k=0;k<3;k++){ const lx=W*(.2+.3*k), ly=H*(.15+.35*((k*7)%3)/2), sw=Math.sin(t/1400+k)*3; R(lx+sw-1,ly-2,2,2,'#8f7a52',.8);
      o2.globalAlpha=alpha*.10; o2.fillStyle='#ffb84d'; o2.beginPath(); o2.arc(lx+sw,ly+2,14,0,6.283); o2.fill(); R(lx+sw-1,ly,3,3,'#ffcf7a',.9); } }
  for(const q of a){
    switch(fx.p){
      case 'paper': { const f=Math.floor((t/300+q.ph))%2; R(q.x,q.y,f?3:2,f?2:3,q.c,.55); break; }
      case 'snow': case 'aurora': case 'sawdust': R(q.x,q.y,q.s,q.s,q.c,.7); break;
      case 'dust': case 'lamp': R(q.x,q.y,1,1,q.c,q.a*.6); break;
      case 'orb': { const pl=.4+.3*Math.sin(t/500+q.ph); R(q.x,q.y,q.s,q.s,q.c,pl); R(q.x-1,q.y-1,q.s+2,q.s+2,q.c,pl*.2); break; }
      case 'steam': R(q.x,q.y,q.s,q.s,q.c,.18*Math.max(0,q.y/BG.h)); break;
      case 'stars': case 'beam': R(q.x,q.y,q.s,q.s,q.c,.35+.45*Math.abs(Math.sin(t/(700+q.ph*120)+q.ph))); break;
      case 'drip': R(q.x,q.y,1,2,q.c,.6); break;
      case 'bubble': R(q.x,q.y,q.s,q.s,q.c,.45); if(q.s>1) R(q.x,q.y,1,1,'#ffffff',.6); break;
      case 'gear': { o2.globalAlpha=alpha*.55; o2.fillStyle=q.c; const r=q.s, rot=t/1000*q.vx*2+q.ph;
        o2.beginPath(); o2.arc(q.x,q.y,r*.8,0,6.283); o2.fill();
        for(let k=0;k<8;k++){ const an=rot+k*Math.PI/4; o2.fillRect((q.x+Math.cos(an)*r-2)|0,(q.y+Math.sin(an)*r-2)|0,4,4); }
        o2.fillStyle=fx.g[1]; o2.beginPath(); o2.arc(q.x,q.y,r*.3,0,6.283); o2.fill(); break; }
      case 'spark': if(q.life>0&&q.life<.25){ R(q.x,q.y,1,1,q.c,1); R(q.x-1,q.y,3,1,q.c,.4); R(q.x,q.y-1,1,3,q.c,.4); } break;
      case 'firefly': R(q.x,q.y,1,1,q.c,.4+.6*Math.max(0,Math.sin(t/400+q.ph))); break;
      case 'ember': R(q.x,q.y,1,1,q.c,Math.min(1,q.y/BG.h+.2)); break;
      case 'smoke': o2.globalAlpha=alpha*.09; o2.fillStyle=q.c; o2.beginPath(); o2.arc(q.x,q.y,q.s,0,6.283); o2.fill(); break;
      case 'arc': if(q.life>0&&q.life<.3){ o2.globalAlpha=alpha*(.5+Math.random()*.5); o2.strokeStyle=q.c; o2.lineWidth=1; o2.beginPath(); let x=q.x,y=q.y; o2.moveTo(x,y);
          for(let k=0;k<7;k++){ x+=rnd(-6,6); y+=rnd(3,8); o2.lineTo(x,y); } o2.stroke(); } break;
    }
  }
  o2.globalAlpha=1; }
function bgZone(){ const tw=$('tower'), mid=tw.scrollTop+tw.clientHeight*.5; let z=0;
  for(const b of document.querySelectorAll('#towerIn .band')){ if(b.offsetTop<=mid) z=+b.dataset.z; else break; }
  return Math.min(BG_FX.length-1,z); }
function bgSize(){ const box=$('bgCv'), r=box.getBoundingClientRect(); const w=Math.max(1,Math.ceil(r.width/3)), h=Math.max(1,Math.ceil(r.height/3));
  if(w!==BG.w||h!==BG.h){ BG.w=w; BG.h=h; box.width=w; box.height=h; } }
function bgFrame(t){
  if($('mapScreen').hidden){ BG.running=false; return; }
  if(!BG.cx){ BG.cv=$('bgCv'); BG.cx=BG.cv.getContext('2d'); }
  bgSize(); const dt=Math.min(.05,(t-(BG.lastT||t))/1000); BG.lastT=t;
  const z=bgZone(); if(z!==BG.z){ BG.prevZ=BG.z; BG.z=z; BG.fade=0; }
  BG.fade=Math.min(1,BG.fade+dt*1.6);
  if(!BG.still){ bgStep(BG.z,dt,t); if(BG.fade<1&&BG.prevZ>=0) bgStep(BG.prevZ,dt,t); }
  if(BG.fade<1&&BG.prevZ>=0) bgPaint(BG.prevZ,1,t);
  bgPaint(BG.z,BG.fade<1?BG.fade:1,t);
  if(BG.still){ BG.running=false; return; }
  requestAnimationFrame(bgFrame); }
function bgKick(){ if(BG.running) { return; } BG.running=true; BG.lastT=0; requestAnimationFrame(bgFrame); }
$('tower').addEventListener('scroll',()=>{ if(BG.still) bgKick(); },{passive:true});
addEventListener('resize',()=>{ BG.parts={}; if(BG.still) bgKick(); });
