// gira una planta 90° en sentido horario: (x,y) -> (H-1-y, x); U->R, R->D, D->L, L->U
const ROT={U:'R',R:'D',D:'L',L:'U'};
const ARW={'^':'>','>':'v','v':'<','<':'^'};
function rot(l){ const m=l.map,H=m.length,W=m[0].length; const out=[];
  for(let y=0;y<W;y++){let r='';for(let x=0;x<H;x++){const c=m[H-1-x][y]; r+=ARW[c]||c;} out.push(r);}
  // emitters/fans are listed in scan order: recompute order after rotation
  const pos=(mm,ch)=>{const a=[];mm.forEach((r,y)=>[...r].forEach((c,x)=>{if(c===ch)a.push([x,y]);}));return a;};
  const remap=(ch,list)=>{ if(!list) return list; const old=pos(m,ch); const nw=pos(out,ch);
    return nw.map(([x,y])=>{ const ox=y, oy=H-1-x; const k=old.findIndex(([a,b])=>a===ox&&b===oy); const s=list[k]; return ROT[s[0]]+s.slice(1); }); };
  const n={...l,map:out}; if(l.em) n.em=remap('Z',l.em); if(l.fan) n.fan=remap('V',l.fan); return n; }
module.exports=rot;
if(require.main===module){ const l=JSON.parse(process.argv[2]); console.log(JSON.stringify(rot(l))); }
