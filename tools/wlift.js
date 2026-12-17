// constructive: random walk through floors using lifts -> level; keep few-solution ones
// args: seed W H NF NL len minRides dblProb iters
require('./core.js');
const [seed,W,H,NF,NL,LEN,MINR,DBL,iters]=process.argv.slice(2).map(Number);const ITEM=process.argv[11]||'';
let rs=seed;const rnd=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff;};const ri=n=>Math.floor(rnd()*n);
const key=s=>s.p+'|'+s.keys+'|'+s.sw+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=80000){const L=parseLevel(def);let fr=new Map([[key(L.init),[L.init,1,'']]]);const seen=new Set(fr.keys());let d=0;
 while(fr.size){d++;const nx=new Map();let win=0,sol='';for(const [k,[s,c,p]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){win+=c;sol=p+'URDL'[m];continue;}if(r.s.dead)continue;const kk=key(r.s);
  if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c,p+'URDL'[m]]);if(seen.size>cap)return [-2];}
  if(win)return [d,win,seen.size,sol];fr=nx;}return [-1];}
const D=[[0,-1],[1,0],[0,1],[-1,0]];const seenM=new Set();
for(let it=0;it<iters;it++){
 // lifts: [f,x,y] connects floor f and f+1
 const lifts=[];for(let k=0;k<NL;k++){const f=ri(NF-1),x=ri(W),y=ri(H);if(lifts.some(l=>l[1]===x&&l[2]===y&&Math.abs(l[0]-f)<=1))continue;lifts.push([f,x,y]);}
 const isLift=(f,x,y)=>lifts.findIndex(l=>l[1]===x&&l[2]===y&&(l[0]===f||l[0]+1===f));
 const car=lifts.map(()=>-1), car0=lifts.map(()=>-1);const vis=new Map();
 let f=0,x=ri(W),y=ri(H);if(isLift(f,x,y)>=0)continue;vis.set(f+','+x+','+y,1);const S=[f,x,y];let steps=0,rides=0,last=null;const seq=[];
 for(let g=0;g<LEN*3&&steps<LEN;g++){
  const opts=[];for(const [dx,dy] of D){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const li=isLift(f,nx,ny);
   if(li>=0){const other=lifts[li][0]===f?f+1:lifts[li][0];if(car[li]===-1||car[li]===f){const k2=other+','+nx+','+ny;opts.push(['L',li,other,nx,ny]);}continue;}
   const k=f+','+nx+','+ny,v=vis.get(k)||0;if(v===0||(v===1&&rnd()<DBL&&!(S[0]===f&&S[1]===nx&&S[2]===ny)))opts.push(['W',f,nx,ny]);}
  if(!opts.length)break;const o=opts[ri(opts.length)];
  if(o[0]==='L'){const li=o[1];if(car0[li]===-1)car0[li]=f;car[li]=o[2];f=o[2];x=o[3];y=o[4];rides++;
    // step out to a neighbour on the new floor
    const o2=[];for(const [dx,dy] of D){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H||isLift(f,nx,ny)>=0)continue;const k=f+','+nx+','+ny,v=vis.get(k)||0;if(v===0)o2.push([nx,ny]);}
    if(!o2.length)break;const [nx,ny]=o2[ri(o2.length)];x=nx;y=ny;}
  else{f=o[1];x=o[2];y=o[3];}
  const k=f+','+x+','+y;vis.set(k,(vis.get(k)||0)+1);steps++;last=[f,x,y];seq.push([f,x,y,rides]);}
 if(steps<LEN||rides<MINR||!last||(vis.get(last.join(','))>1))continue;
 if(car0.some(c=>c<0))continue;
 const g=[];for(let ff=0;ff<NF;ff++){const fl=[];for(let yy=0;yy<H;yy++){let r='';for(let xx=0;xx<W;xx++){const li=isLift(ff,xx,yy);if(li>=0){r+=car0[li]===ff?'Y':'y';continue;}const v=vis.get(ff+','+xx+','+yy)||0;r+=v===0?'#':v===2?'2':'.';}fl.push(r);}g.push(fl);}
 const [sf,sx,sy]=S;g[sf][sy]=g[sf][sy].slice(0,sx)+'S'+g[sf][sy].slice(sx+1);const [ef,ex,ey]=last;g[ef][ey]=g[ef][ey].slice(0,ex)+'E'+g[ef][ey].slice(ex+1);
 // items: first char on an earlier single-visit cell, second on a later one on another floor
 if(ITEM){ const one=seq.slice(0,-1).filter(c=>vis.get(c.slice(0,3).join(','))===1); if(one.length<4)continue; const a=ri(one.length-2), b=a+1+ri(one.length-a-2); if(one[a][0]===one[b][0])continue; for(const [c,ch] of [[one[a],ITEM[0]],[one[b],ITEM[1]]]){const [cf,cx,cy]=c;g[cf][cy]=g[cf][cy].slice(0,cx)+ch+g[cf][cy].slice(cx+1);} }
 // S visited twice? then invalid
 if(vis.get(S.join(','))>1)continue;
 const map=[];g.forEach((fl,i)=>{if(i)map.push('-'.repeat(W));map.push(...fl);});const ks=map.join('/');if(seenM.has(ks))continue;seenM.add(ks);
 const r=bfs({map});if(r[0]<LEN-2||r[1]>2)continue;
 const L=parseLevel({map});let s=L.init,rd=0;for(const ch of r[3]){const q=tryMove(L,s,'URDL'.indexOf(ch));if(q.ev.some(e=>e.lift))rd++;s=q.s;}
 if(rd<MINR)continue;
 console.log(r[0],'n'+r[1],'rides'+rd,'st'+r[2],JSON.stringify(map));
}
