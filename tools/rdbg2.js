// random search for lift levels. args: seed W H floors lifts traps holes minLen iters
require('./core.js');
const [seed,W,H,NF,NL,NT,NH,minLen,iters,extra]=process.argv.slice(2).map((v,i)=>i<9?+v:v);
let rs=seed;const rnd=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff;};const ri=n=>Math.floor(rnd()*n);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.sw+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=60000){const L=parseLevel(def);let fr=new Map([[key(L.init),[L.init,1,'']]]);const seen=new Set(fr.keys());let d=0;
 while(fr.size){d++;const nx=new Map();let win=0,sol='';for(const [k,[s,c,p]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){win+=c;sol=p+'URDL'[m];continue;}if(r.s.dead)continue;const kk=key(r.s);
  if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c,p+'URDL'[m]]);if(seen.size>cap)return [-2];}
  if(win)return [d,win,seen.size,sol];fr=nx;}return [-1];}
const ST={};process.on("exit",()=>console.log(JSON.stringify(ST)));const out=[];const seenM=new Set();
for(let it=0;it<iters;it++){
 const g=[];for(let f=0;f<NF;f++){const fl=[];for(let y=0;y<H;y++)fl.push(Array(W).fill('.'));g.push(fl);}
 const free=()=>{for(let k=0;k<200;k++){const f=ri(NF),y=ri(H),x=ri(W);if(g[f][y][x]==='.')return [f,y,x];}return null;};
 for(let k=0;k<NH;k++){const c=free();if(c)g[c[0]][c[1]][c[2]]=rnd()<.7?'#':'2';}
 let ok=true;
 for(let k=0;k<NL;k++){let done=false;for(let t=0;t<100&&!done;t++){const f=ri(NF-1),y=ri(H),x=ri(W);if(g[f][y][x]==='.'&&g[f+1][y][x]==='.'){const up=rnd()<.5;g[f][y][x]=up?'Y':'y';g[f+1][y][x]=up?'y':'Y';done=true;}}if(!done)ok=false;}
 for(let k=0;k<NT;k++){let done=false;for(let t=0;t<100&&!done;t++){const f=ri(NF-1),y=ri(H),x=ri(W);if(g[f][y][x]==='.'&&'.2'.includes(g[f+1][y][x])){g[f][y][x]='T';done=true;}}}
 let c=free();if(!c||c[0]!==0){c=null;for(let t=0;t<50;t++){const y=ri(H),x=ri(W);if(g[0][y][x]==='.'){c=[0,y,x];break;}}} if(!c)continue; g[c[0]][c[1]][c[2]]='S';
 c=free();if(!c)continue;g[c[0]][c[1]][c[2]]='E';
 if(!ok)continue;
 const map=[];g.forEach((fl,f)=>{if(f)map.push('-'.repeat(W));fl.forEach(r=>map.push(r.join('')));});
 const ks=map.join('/');if(seenM.has(ks))continue;seenM.add(ks);
 const r=bfs({map});if(r[0]>0)console.log("S",r[0],r[1],JSON.stringify(map));ST[r[0]>0?(r[1]===1?"u":"m"):r[0]]=(ST[r[0]>0?(r[1]===1?"u":"m"):r[0]]||0)+1;if(r[0]<minLen||r[1]>2)continue;
 // count rides
 const L=parseLevel({map});let s=L.init,rides=0;for(const ch of r[3]){const q=tryMove(L,s,'URDL'.indexOf(ch));if(q.ev.some(e=>e.lift))rides++;s=q.s;}
 if(rides<(+extra||NL*2))continue;
 // every hole/double should matter? skip. check removing each lift (both to '.') breaks
 out.push([r[0],rides,r[2],JSON.stringify(map)]);console.log(r[0],'rides'+rides,'st'+r[2],JSON.stringify(map));
}
