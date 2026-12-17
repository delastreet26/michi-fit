p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html'); s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:90])
    s=s.replace(a,b)
# helpers + portal sprite, next to drawExit
rep("function drawExit(x,y,t,open){","""// path helpers: a move may jump through a portal (via=[in,out]); positions are in grid units
function pdist(f,t2,via){ const m=(a,b)=>{const [ax,ay]=cxy(a),[bx,by]=cxy(b);return Math.abs(ax-bx)+Math.abs(ay-by);}; return via?m(f,via[0])+m(via[1],t2):m(f,t2); }
function ppos(A,e){ const [ax,ay]=cxy(A.from),[bx,by]=cxy(A.to);
  if(!A.via) return [ax+(bx-ax)*e, ay+(by-ay)*e];
  const [px,py]=cxy(A.via[0]),[qx,qy]=cxy(A.via[1]), d1=Math.abs(ax-px)+Math.abs(ay-py), d2=Math.abs(qx-bx)+Math.abs(qy-by), k=d1/(d1+d2||1);
  return e<k? [ax+(px-ax)*(e/k), ay+(py-ay)*(e/k)] : [qx+(bx-qx)*((e-k)/(1-k||1)), qy+(by-qy)*((e-k)/(1-k||1))]; }
const PORTAL_COL=[['#b06cff','#e2c6ff','#5a2a9a'],['#2fd8a0','#c4ffe9','#137a58']];
function drawPortal(x,y,t,k){
  const [c,hi,dk]=PORTAL_COL[k||0];
  slab(x,y,'#2a2340','#3a3158','#1c1730','#100c1c');
  const cx=x+8, cy=y+7;
  P(cx-5,cy-4,10,8,dk); P(cx-4,cy-5,8,10,dk);
  for(let a=0;a<10;a++){ const ang=t/260+a*Math.PI/5, rr=4+((a%2)?0:1); P(Math.round(cx+Math.cos(ang)*rr)-1,Math.round(cy+Math.sin(ang)*rr*.8),2,1,a%3?c:hi); }
  const pu=(Math.sin(t/180+k)+1)/2; P(cx-1,cy-1,2,2,pu>.5?hi:c);
}
function drawExit(x,y,t,open){""")
rep("      if(ty===T.EMIT||ty===T.FAN) continue;","      if(ty===T.EMIT||ty===T.FAN) continue;\n      if(ty===T.PORTAL){drawPortal(X,Y,t,L.ppair[i]);continue;}")
# step anim
rep("""      const [fx,fy]=cxy(e.from),[tx2,ty2]=cxy(e.to), dist=Math.abs(fx-tx2)+Math.abs(fy-ty2);
      anim={from:e.from,to:e.to,t0:t,dur:dist>1?120+dist*85:115,slide:dist>1};""","""      const dist=pdist(e.from,e.to,e.via), slid=dist>1&&!(e.via&&dist===2);
      anim={from:e.from,to:e.to,via:e.via,t0:t,dur:slid?120+dist*85:(e.via?260:115),slide:slid};
      if(e.via) portalFx(e.via,t,anim.dur*pdist(e.from,e.via[0])/dist);""")
rep("""      if(dist>1){ sfx('ice');""","""      if(slid){ sfx('ice');""")
# carry anim
rep("""    if(e.k==='carry'){ const [fx,fy]=cxy(e.from),[tx2,ty2]=cxy(e.to), dist=Math.abs(fx-tx2)+Math.abs(fy-ty2);
      const t0=anim?anim.t0+anim.dur:t; anim={from:e.from,to:e.to,t0:t0,dur:110+dist*80,slide:true,from0:anim?anim.from:null,pre:anim};""","""    if(e.k==='carry'){ const dist=pdist(e.from,e.to,e.via);
      const t0=anim?anim.t0+anim.dur:t; anim={from:e.from,to:e.to,via:e.via,t0:t0,dur:110+dist*80,slide:true,from0:anim?anim.from:null,pre:anim};
      if(e.via) portalFx(e.via,t,(t0-t)+anim.dur*pdist(e.from,e.via[0])/dist);""")
# ice anim
rep("""      const [ax,ay]=cxy(e.from),[bx,by]=cxy(e.to), dur=70+(Math.abs(ax-bx)+Math.abs(ay-by))*55;
      iceAnim[e.ice]={from:e.from,to:e.to,t0:t,dur,end:e.k};""","""      const dist=pdist(e.from,e.to,e.via), dur=70+dist*55;
      iceAnim[e.ice]={from:e.from,to:e.to,via:e.via,t0:t,dur,end:e.k};
      if(e.via) portalFx(e.via,t,dur*pdist(e.from,e.via[0])/dist);""")
rep("""function burst(i,cols,n,steam){""","""function portalFx(via,t,delay){ setTimeout(()=>{ for(let k=0;k<2;k++){ const i=via[k], c=PORTAL_COL[L.ppair[i]||0]; burst(i,[c[0],c[1],'#ffffff'],12); } sfx('portal'); },Math.max(0,delay)); }
function burst(i,cols,n,steam){""")
# draw ice through portal
rep("""      const u=ease((t-a.t0)/a.dur), [ax,ay]=cxy(a.from),[bx2,by2]=cxy(a.to);
      if(t-a.t0<a.dur){drawIce(Math.round((ax+(bx2-ax)*u)*CELL),Math.round((ay+(by2-ay)*u)*CELL));return;}""","""      const u=ease((t-a.t0)/a.dur), [bx2,by2]=cxy(a.to);
      if(t-a.t0<a.dur){const [qx,qy]=ppos(a,u); drawIce(Math.round(qx*CELL),Math.round(qy*CELL));return;}""")
# draw player
rep("""      px=(ax+(bx2-ax)*e)*CELL; py=(ay+(by2-ay)*e)*CELL; hop=0;""","""      {const [qx,qy]=ppos(A,e); px=qx*CELL; py=qy*CELL;} hop=0;""")
rep("""      const e=ease(u); px=(ax+(bx2-ax)*e)*CELL; py=(ay+(by2-ay)*e)*CELL; hop=Math.round(Math.sin(u*Math.PI)*3);""","""      const e=ease(u); {const [qx,qy]=ppos(A,e); px=qx*CELL; py=qy*CELL;} hop=Math.round(Math.sin(u*Math.PI)*3);""")
# sfx, why, emoji, intro
rep("""    case 'zap':""","""    case 'portal': tone(520,.18,'triangle',.05,1400); tone(1040,.12,'sine',.03,null,.06); break;
    case 'zap':""")
rep("""const WHY={""","""const WHY={portal:'Ese portal te dejaría en una palanca o un ventilador.',""")
rep("""ty===T.FAN?'🌀':""","""ty===T.FAN?'🌀': ty===T.PORTAL?'🌌':""")
rep("""  {k:'V*',""","""  {k:'P',test:m=>/[PQ]/.test(m),title:'Portales',text:'Al pisar un portal sales por su gemelo del mismo color y sigues un paso más en la misma dirección. No se rompen y puedes usarlos cuantas veces quieras. Los bloques de hielo, los rayos y el viento también los atraviesan.',icon:()=>drawPortal(0,0,0,0)},
  {k:'V*',""")
open(p,'w').write(s); print('ok')
