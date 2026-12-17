import sys
p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html')
s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: sys.exit('count %d for: %s'%(n,a[:90]))
    s=s.replace(a,b)

# ---- parse: floating gems ----
rep("""      case '$': type[i]=T.SECRET; r[i]=1; gemsTotal++; break;""",
"""      case '$': type[i]=T.SECRET; r[i]=1; gemsTotal++; break;
      // floating gems: over the void ('g'), on the ice floor ('h') or over a rail ('R'). Nobody walks there, so the
      // level plays exactly the same without them; you only get one by passing over it (wind, sliding, cart).
      // r[i]=1 while the gem is still there.
      case 'g': type[i]=T.VOID; r[i]=1; gemsTotal++; fg.push(i); break;
      case 'h': type[i]=T.ICEFLOOR; r[i]=1; gemsTotal++; fg.push(i); break;
      case 'R': type[i]=T.RAIL; r[i]=1; gemsTotal++; fg.push(i); break;""")
rep("const type=new Uint8Array(W*H), r=new Uint8Array(W*H), grp=new Uint8Array(W*H), adir=new Int8Array(W*H).fill(-1), ice=[], em=[], fn=[], pp=[], pq=[], jn=[];",
    "const type=new Uint8Array(W*H), r=new Uint8Array(W*H), grp=new Uint8Array(W*H), adir=new Int8Array(W*H).fill(-1), ice=[], em=[], fn=[], pp=[], pq=[], jn=[], fg=[];")
rep("const Lv={W,H,start,exit,grp,adir,ems,fans,gemsTotal,def,",
    "const Lv={W,H,start,exit,grp,adir,ems,fans,gemsTotal,fg:fg.length?fg:null,def,")

# ---- carry: a rail with a gem is still a rail (you fall) ----
rep("""  if(t===T.VOID||(n.r[c]===0&&t!==T.ICEFLOOR&&t!==T.EXIT)){ n.p=c; n.dead=true; ev.push({k:'carry',from,to:c,via:viaTo(j)}); ev.push({k:'fall',i:c}); return; }""",
    """  if(t===T.VOID||t===T.RAIL||t===T.JUNC||(n.r[c]===0&&t!==T.ICEFLOOR&&t!==T.EXIT)){ n.p=c; n.dead=true; ev.push({k:'carry',from,to:c,via:viaTo(j)}); ev.push({k:'fall',i:c}); return; }""")
rep("""    if(pt===T.VOID||(n.r[pc]===0&&pt!==T.ICEFLOOR&&pt!==T.TRAP)){""","""    if(pt===T.VOID||pt===T.RAIL||pt===T.JUNC||(n.r[pc]===0&&pt!==T.ICEFLOOR&&pt!==T.TRAP)){""")
rep("""    const tc=n.type[c]; if(tc===T.VOID||(n.r[c]===0&&tc!==T.ICEFLOOR&&tc!==T.TRAP)){""","""    const tc=n.type[c]; if(tc===T.VOID||tc===T.RAIL||tc===T.JUNC||(n.r[c]===0&&tc!==T.ICEFLOOR&&tc!==T.TRAP)){""")
rep("""  if(n.type[c]!==T.ICEFLOOR&&n.r[c]>0){ n.r[c]--; if(n.type[c]===T.SECRET){n.gems++;ev.push({k:'gem',i:c});} }
}""","""  if(n.type[c]!==T.ICEFLOOR&&n.r[c]>0){ n.r[c]--; if(n.type[c]===T.SECRET){n.gems++;ev.push({k:'gem',i:c});} }
}
// floating gems: every tile the player passes over this move (walking, sliding, flying, by cart, through portals)
function collectFloating(L,n,ev){
  const seen=new Set(), take=c=>{ if(c>=0&&!seen.has(c)&&L.fg.indexOf(c)>=0&&n.r[c]>0){ seen.add(c); n.r[c]=0; n.gems++; ev.push({k:'gem',i:c,air:true}); } };
  const line=(a,b)=>{ if(a<0||b<0) return; const W=L.W, ax=a%W, ay=(a/W)|0, bx=b%W, by=(b/W)|0;
    if(ax!==bx&&ay!==by){ take(b); return; } const sx=Math.sign(bx-ax), sy=Math.sign(by-ay); let x=ax, y=ay;
    for(let g=0;g<200&&(x!==bx||y!==by);g++){ x+=sx; y+=sy; take(y*W+x); } };
  for(const e of ev.slice()){
    if(e.k!=='step'&&e.k!=='carry') continue;
    if(e.cart){ e.cart.forEach(take); continue; }
    if(e.lift) continue;
    if(e.via&&e.via.length>=2&&!e.drop){ line(e.from,e.via[0]); take(e.via[1]); line(e.via[1],e.to); }
    else line(e.from,e.to); }
}""")
# hook in the wrapper (after the portal 'via' has been attached to the step)
rep("""  if(r&&tryMove.via&&tryMove.via.length){ const e=r.ev.find(e=>e.k==='step'); if(e) e.via=tryMove.via.slice(0,2); }
  return r;""","""  if(r&&tryMove.via&&tryMove.via.length){ const e=r.ev.find(e=>e.k==='step'); if(e) e.via=tryMove.via.slice(0,2); }
  if(r&&L.fg&&!r.s.dead) collectFloating(L,r.s,r.ev);
  return r;""")

# ---- drawing: a gem floating over its tile ----
rep("""  // next to a cart: dots show where it would take you now (red end = off the track or into a beam)""",
"""  // floating gems: bobbing over the void, the ice or the rails, with a little shadow
  if(L.fg) for(const i of L.fg){ if(!(S.r[i]>0)) continue; const [gx,gy]=cxy(i), X=gx*CELL, Y=gy*CELL, b=Math.round(Math.sin(t/260+i)*1.5);
    o.globalAlpha=.35; P(X+5,Y+13,6,1,'#000'); o.globalAlpha=.18+.12*Math.sin(t/200+i); P(X+3,Y+1+b,10,10,'#5ef2c5'); o.globalAlpha=1;
    drawGem(X,Y-2+b,t); if(Math.floor(t/180+i)%7===0){ P(X+12,Y+1+b,1,1,'#ffffff'); P(X+2,Y+9+b,1,1,'#ffffff'); } }
  // next to a cart: dots show where it would take you now (red end = off the track or into a beam)""")
open(p,'w').write(s); print('ok')
