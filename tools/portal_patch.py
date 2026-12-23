p=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','torre','index.html'); s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:80])
    s=s.replace(a,b)
rep("ICEFLOOR:15,FAN:16};","ICEFLOOR:15,FAN:16,PORTAL:17};\n// next cell in direction d; stepping into a portal comes out of its twin and keeps going (via collects [in,out] pairs)\nfunction nxt(L,c,d,via){ const W=L.W; let x=c%W+DIRS[d][0], y=((c/W)|0)+DIRS[d][1]; if(x<0||y<0||x>=W||y>=L.H) return -1; let i=y*W+x;\n  for(let g=0;g<4&&L.twin&&L.twin[i]!==undefined;g++){ const t=L.twin[i]; if(via) via.push(i,t); x=t%W+DIRS[d][0]; y=((t/W)|0)+DIRS[d][1]; if(x<0||y<0||x>=W||y>=L.H) return -1; i=y*W+x; }\n  return (L.twin&&L.twin[i]!==undefined)?-1:i; }\nconst dirOf=(dx,dy)=>dy<0?0:dx>0?1:dy>0?2:3;")
rep("em=[], fn=[];","em=[], fn=[], pp=[], pq=[];")
rep("      case 'V': type[i]=T.FAN; fn.push(i); break;","      case 'V': type[i]=T.FAN; fn.push(i); break;\n      case 'P': case 'Q': type[i]=T.PORTAL; r[i]=0; (ch==='P'?pp:pq).push(i); break;")
rep("  const Lv={W,H,start,exit,grp,adir,ems,fans,gemsTotal,def,init:","  const twin={}, ppair={}; [pp,pq].forEach((a,k)=>{ if(a.length===2){ twin[a[0]]=a[1]; twin[a[1]]=a[0]; ppair[a[0]]=ppair[a[1]]=k; } });\n  const Lv={W,H,start,exit,grp,adir,ems,fans,gemsTotal,def,twin,ppair,init:")
rep("""    const cells=[]; let x=e.i%L.W, y=(e.i/L.W)|0;
    for(;;){x+=DIRS[e.d][0]; y+=DIRS[e.d][1];
      if(x<0||y<0||x>=L.W||y>=L.H) break;
      const i=y*L.W+x; if(BEAM_STOP.has(s.type[i])||s.ice.indexOf(i)>=0) break; cells.push(i);}""",
"""    const cells=[]; let c=e.i;
    for(let g=0;g<64;g++){ const i=nxt(L,c,e.d); if(i<0||i===e.i) break;
      if(BEAM_STOP.has(s.type[i])||s.ice.indexOf(i)>=0||cells.includes(i)) break; cells.push(i); c=i;}""")
rep("""      const x=last%L.W+DIRS[b.d][0], y=((last/L.W)|0)+DIRS[b.d][1]; if(y*L.W+x===f.i&&x>=0&&x<L.W) return true; } return false; }""",
"""      if(nxt(L,last,b.d)===f.i) return true; } return false; }""")
rep("""    const cells=[]; let x=f.i%L.W, y=(f.i/L.W)|0, block=-1;
    for(;;){x+=DIRS[d][0]; y+=DIRS[d][1];
      if(x<0||y<0||x>=L.W||y>=L.H) break;
      const i=y*L.W+x; if(BEAM_STOP.has(s.type[i])) break;
      const k=s.ice.indexOf(i); if(k>=0){block=k;break;} cells.push(i);}
    out.push({i:f.i,d,g:f.g,on,cells,block,rot:f.rot});""",
"""    const cells=[], jumps=[]; let c=f.i, block=-1;
    for(let g=0;g<64;g++){ const via=[]; const i=nxt(L,c,d,via); if(i<0||i===f.i||cells.includes(i)) break;
      if(BEAM_STOP.has(s.type[i])) break;
      const k=s.ice.indexOf(i); if(k>=0){block=k;break;} if(via.length) jumps.push({at:cells.length,a:via[0],b:via[1]}); cells.push(i); c=i;}
    out.push({i:f.i,d,g:f.g,on,cells,jumps,block,rot:f.rot});""")
rep("""  const dx=DIRS[w.d][0], dy=DIRS[w.d][1]; let c=n.p;
  for(;;){ const x=c%L.W+dx, y=((c/L.W)|0)+dy; if(x<0||y<0||x>=L.W||y>=L.H) break; const i=y*L.W+x;
    if(w.cells.indexOf(i)<0||zapped(L,n,i)) break; c=i; }
  if(c===n.p) return;
  const from=n.p, t=n.type[c];
  if(t===T.VOID||(n.r[c]===0&&t!==T.ICEFLOOR&&t!==T.EXIT)){ n.p=c; n.dead=true; ev.push({k:'carry',from,to:c}); ev.push({k:'fall',i:c}); return; }
  if(t===T.EXIT){ if(remaining(n)===0){ n.p=c; n.win=true; ev.push({k:'carry',from,to:c}); ev.push({k:'win',i:c}); } else { /* closed hatch: stop just before */ const pc=c-dx-dy*L.W; if(pc!==from){n.p=pc; ev.push({k:'carry',from,to:pc}); if(n.r[pc]>0&&n.type[pc]!==T.ICEFLOOR) n.r[pc]--;} } return; }
  if(!canEnter(L,n,c)){ const pc=c-dx-dy*L.W; if(pc===from) return; c=pc; }
  n.p=c; ev.push({k:'carry',from,to:c});""",
"""  // the current is a path (it may jump through portals): follow it to its end
  const i0=w.cells.indexOf(n.p); let j=i0;
  while(j+1<w.cells.length&&!zapped(L,n,w.cells[j+1])) j++;
  if(j===i0) return;
  const from=n.p, viaTo=jj=>{ const jp=w.jumps.find(q=>q.at>i0&&q.at<=jj); return jp?[jp.a,jp.b]:null; };
  let c=w.cells[j]; const t=n.type[c];
  if(t===T.VOID||(n.r[c]===0&&t!==T.ICEFLOOR&&t!==T.EXIT)){ n.p=c; n.dead=true; ev.push({k:'carry',from,to:c,via:viaTo(j)}); ev.push({k:'fall',i:c}); return; }
  if(t===T.EXIT){ if(remaining(n)===0){ n.p=c; n.win=true; ev.push({k:'carry',from,to:c,via:viaTo(j)}); ev.push({k:'win',i:c}); } else { /* closed hatch: stop just before */ if(j-1>i0){ const pc=w.cells[j-1]; n.p=pc; ev.push({k:'carry',from,to:pc,via:viaTo(j-1)}); if(n.r[pc]>0&&n.type[pc]!==T.ICEFLOOR) n.r[pc]--;} } return; }
  if(!canEnter(L,n,c)){ if(j-1===i0) return; j--; c=w.cells[j]; }
  n.p=c; ev.push({k:'carry',from,to:c,via:viaTo(j)});""")
rep("""function tryMove(L,s,d){
  tryMove.why='';""","""function tryMove(L,s,d){
  tryMove.via=null; const r=tryMove0(L,s,d);
  if(r&&tryMove.via&&tryMove.via.length){ const e=r.ev.find(e=>e.k==='step'); if(e) e.via=tryMove.via.slice(0,2); }
  return r;
}
function tryMove0(L,s,d){
  tryMove.why='';""")
rep("""  const x=s.p%L.W, y=(s.p/L.W)|0, dx=DIRS[d][0], dy=DIRS[d][1];
  const nx=x+dx, ny=y+dy;
  if(nx<0||ny<0||nx>=L.W||ny>=L.H) return null;
  if(s.type[s.p]===T.ARROW&&L.adir[s.p]!==d){tryMove.why='arrowOut';return null;}
  let ni=ny*L.W+nx; const n=cloneState(s), ev=[];""","""  const dx=DIRS[d][0], dy=DIRS[d][1], via=[];
  let ni=nxt(L,s.p,d,via); if(ni<0||ni===s.p) return null;
  if(s.type[s.p]===T.ARROW&&L.adir[s.p]!==d){tryMove.why='arrowOut';return null;}
  if(via.length&&(s.type[ni]===T.LEVER||s.type[ni]===T.FAN)){tryMove.why='portal';return null;}
  tryMove.via=via; const n=cloneState(s), ev=[];""")
rep("""    let c=ni;
    for(;;){
      const cx=c%L.W+dx, cy=((c/L.W)|0)+dy;
      if(cx<0||cy<0||cx>=L.W||cy>=L.H) break;
      const ti=cy*L.W+cx, tt=n.type[ti];""","""    let c=ni;
    for(let g=0;g<64;g++){
      const ti=nxt(L,c,d,via); if(ti<0) break; const tt=n.type[ti];""")
rep("""  const from=n.ice[k]; let c=from, end='', hit=false;
  for(;;){
    const cx=c%L.W+dx, cy=((c/L.W)|0)+dy;
    if(cx<0||cy<0||cx>=L.W||cy>=L.H) break;
    const ti=cy*L.W+cx, k2=n.ice.indexOf(ti);""","""  const from=n.ice[k], d=dirOf(dx,dy), via=[]; let c=from, end='', hit=false;
  for(let g=0;g<64;g++){
    const ti=nxt(L,c,d,via); if(ti<0||ti===from) break; const k2=n.ice.indexOf(ti);""")
rep("""  if(end==='melt'){n.ice[k]=-1;n.type[c]=T.FLOOR;ev.push({k:'melt',ice:k,from,to:c});}
  else if(end==='sink'){n.ice[k]=-1;n.type[c]=T.FLOOR;n.r[c]=1;ev.push({k:'sink',ice:k,from,to:c});}
  else{n.ice[k]=c;ev.push({k:'slide',ice:k,from,to:c});}""","""  const vv=via.length?via.slice(0,2):null;
  if(end==='melt'){n.ice[k]=-1;n.type[c]=T.FLOOR;ev.push({k:'melt',ice:k,from,to:c,via:vv});}
  else if(end==='sink'){n.ice[k]=-1;n.type[c]=T.FLOOR;n.r[c]=1;ev.push({k:'sink',ice:k,from,to:c,via:vv});}
  else{n.ice[k]=c;ev.push({k:'slide',ice:k,from,to:c,via:vv});}""")
open(p,'w').write(s)
print('ok')
