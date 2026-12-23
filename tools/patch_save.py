import sys
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
def rep(a,b):
    global s
    n=s.count(a)
    if n!=1: sys.exit('count %d for: %s'%(n,a[:90]))
    s=s.replace(a,b)
rep('''        <button class="chip" id="bEdit" type="button" aria-label="Crear niveles">✏️ Crear</button>''',
'''        <button class="chip" id="bSave" type="button" aria-label="Copia de tu partida">💾 Partida</button>
        <button class="chip" id="bEdit" type="button" aria-label="Crear niveles">✏️ Crear</button>''')
code=r'''
/* =====================================================================
   Copia de la partida. El progreso vive en este navegador; algunos
   navegadores (Safari en iPhone) pueden borrarlo si no se usa en días.
   1) se pide al navegador que lo guarde de forma persistente;
   2) el jugador puede sacar un código y pegarlo en otro móvil.
   ===================================================================== */
try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}
const nameHash=n=>{ let h=2166136261; for(const ch of n){ h^=ch.codePointAt(0); h=Math.imul(h,16777619)>>>0; } return h.toString(36).slice(0,5); };
const b64u={ enc:u8=>{ let s=''; for(let i=0;i<u8.length;i+=0x8000) s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); },
  dec:t=>{ const s=atob(t.replace(/-/g,'+').replace(/_/g,'/')); const u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u; } };
async function zip(u8,inflate){ if(typeof CompressionStream==='undefined') return null;
  const st=new Blob([u8]).stream().pipeThrough(inflate?new DecompressionStream('deflate-raw'):new CompressionStream('deflate-raw')); return new Uint8Array(await new Response(st).arrayBuffer()); }
async function exportSave(){
  const d={}; LEVELS.forEach((l,i)=>{ const x=doneOf(i); if(x) d[nameHash(l.name)]=[x.stars|0,x.gems|0,x.best==null?-1:x.best|0]; });
  const o={v:1,d,st:save.streak|0,lw:save.lastWinDay,fd:save.firstDay,sk:save.skin||null,ss:save.skinSeen||[],nk:save.nick||'',cc:save.cc||'',best:save.best|0,seen:save.seen||[]};
  const raw=new TextEncoder().encode(JSON.stringify(o)); let z=null; try{ z=await zip(raw,false); }catch(e){}
  return z?'TZ2.'+b64u.enc(z):'TZ1.'+b64u.enc(raw); }
async function importSave(code){
  code=String(code||'').trim().replace(/\s+/g,''); const m=code.match(/^TZ([12])\.([A-Za-z0-9_-]+)$/); if(!m) throw new Error('fmt');
  let u=b64u.dec(m[2]); if(m[1]==='2'){ u=await zip(u,true); if(!u) throw new Error('zip'); }
  const o=JSON.parse(new TextDecoder().decode(u)); if(!o||o.v!==1||typeof o.d!=='object') throw new Error('fmt');
  let n=0; LEVELS.forEach((l,i)=>{ const x=o.d[nameHash(l.name)]; if(!Array.isArray(x)) return; const prev=doneOf(i);
    const stars=Math.max(prev?prev.stars:0,Math.min(3,Math.max(1,x[0]|0))), gems=Math.max(prev?prev.gems||0:0,Math.max(0,x[1]|0));
    const best=[prev&&prev.best,x[2]>=0?x[2]|0:null].filter(v=>v!=null); save.done[lvKey(i)]={stars,best:best.length?Math.min(...best):null,gems}; n++; });
  if((o.st|0)>(save.streak|0)){ save.streak=o.st|0; save.lastWinDay=o.lw; }
  if(o.fd!=null&&o.fd<save.firstDay) save.firstDay=o.fd;
  if(o.sk&&typeof o.sk==='object') save.skin={top:o.sk.top|0,mid:o.sk.mid|0,bot:o.sk.bot|0};
  if(Array.isArray(o.ss)) save.skinSeen=[...new Set([...(save.skinSeen||[]),...o.ss.map(String)])];
  if(Array.isArray(o.seen)) save.seen=[...new Set([...(save.seen||[]),...o.seen.map(String)])];
  if(o.nk&&!save.nick) save.nick=cleanNick(o.nk); if(o.cc&&!save.cc&&CC_OK.has(o.cc)) save.cc=o.cc;
  save.best=Math.max(save.best|0,o.best|0);
  persist(); return n; }
function openSaveBox(){
  modal(`<h2>💾 Tu partida</h2>
    <p class="sub">Tu progreso se guarda en este móvil. Copia este código y guárdalo (en tus notas o mándatelo por chat): con él recuperas la partida aquí o en otro dispositivo.</p>
    <textarea class="share" id="svCode" readonly style="height:90px">Generando…</textarea>
    <div class="btnrow"><button type="button" class="gold" id="svCopy">📋 Copiar código</button></div>
    <p class="sub" style="margin-top:6px">¿Tienes un código? Pégalo aquí:</p>
    <textarea class="share" id="svIn" style="height:70px;user-select:text;-webkit-user-select:text" placeholder="TZ2.…"></textarea>
    <div class="btnrow"><button type="button" data-a="close">Cerrar</button><button type="button" class="primary" id="svLoad">Recuperar partida</button></div>`,{close:()=>{}});
  exportSave().then(c=>{ const t=document.getElementById('svCode'); if(t) t.value=c; });
  $('svCopy').onclick=()=>{ const t=$('svCode'); try{ navigator.clipboard.writeText(t.value).then(()=>toast('Código copiado. ¡Guárdalo bien!'),()=>{t.select();toast('Selecciona el código y cópialo');}); }catch(e){ t.select(); } };
  $('svLoad').onclick=async()=>{ try{ const n=await importSave($('svIn').value); closeModal(); renderMap(); miniSprite($('logoSprite'),()=>drawPlayer(0,0,2,0,false)); toast('Partida recuperada: '+n+' plantas'); }
    catch(e){ toast('Ese código no es válido. Cópialo entero, empieza por TZ.'); } };
}
$('bSave').addEventListener('click',openSaveBox);
'''
a="\n/* =====================================================================\n   Fondos animados del mapa"
rep(a, code+a)
open(p,'w').write(s); print('ok')
