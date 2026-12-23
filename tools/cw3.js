// constructive generator on a template: random legal walk with the real engine over a level where every '.' is floor,
// then unvisited '.' become holes and the last cell the exit. Keeps few-solution results.
// node cw.js template.json seed iters minLen [minRides] [lenMax]
require('./core.js');
const sp=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
let rs=+process.argv[3];const rnd=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff;};
const iters=+process.argv[4], minLen=+process.argv[5], minR=+(process.argv[6]||0), lenMax=+(process.argv[7]||99);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.sw+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(','):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=120000){const L=parseLevel(def);let fr=new Map([[key(L.init),[L.init,1,'']]]);const seen=new Set(fr.keys());let d=0;
 while(fr.size){d++;const nx=new Map();let win=0,sol='';for(const [k,[s,c,p]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){win+=c;sol=p+'URDL'[m];continue;}if(r.s.dead)continue;const kk=key(r.s);
  if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c,p+'URDL'[m]]);if(seen.size>cap)return [-2];}
  if(win)return [d,win,seen.size,sol];fr=nx;}return [-1];}
const base=sp.map; const W=Math.max(...base.map(r=>r.length));
// full level: exit placeholder far away is not needed: we never step on E during the walk, so put none and add it after
const full=base.map(r=>r.replace(/E/g,'.'));
const seen=new Set();const R={short:0};process.on('exit',()=>console.error(JSON.stringify(R)));
for(let it=0;it<iters;it++){
 const def={map:full,em:sp.em,fan:sp.fan,jn:sp.jn};let L;try{L=parseLevel(def);}catch(e){console.log('bad',e.message);process.exit();}
 let s=L.init;const vis=new Set([s.p]);let path='';let steps=0,rides=0,last=s.p;const cand=new Set();full.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.'||(sp.optF&&c==='F'))cand.add(y*W+x);}));
 const target=minLen+Math.floor(rnd()*(lenMax-minLen+1));
 for(let g=0;g<400&&steps<target;g++){
  const opts=[];for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r||r.s.dead||r.s.win)continue;opts.push([m,r]);}
  if(!opts.length)break;
  // a lever pull or a fan turn doesn't move you: allow it only sometimes
  const moving=opts.filter(o=>o[1].s.p!==s.p), still=opts.filter(o=>o[1].s.p===s.p);
  // Warnsdorff: prefer moving to the cell with the fewest onward options (long snakes), with some noise
  const deg=o=>{let c=0;for(let m=0;m<4;m++){const q=tryMove(L,o[1].s,m);if(q&&!q.s.dead&&!q.s.win&&q.s.p!==o[1].s.p)c++;}return c+rnd()*(sp.noise||1.5);};
  let pick;
  if(still.length&&(rnd()<(sp.pStill||.15)||!moving.length)) pick=still[Math.floor(rnd()*still.length)];
  else { if(rnd()<(sp.warn||0)){let best=1e9; for(const o of moving){const v=deg(o);if(v<best){best=v;pick=o;}}} else pick=moving[Math.floor(rnd()*moving.length)]; }
  if(!pick)break; const r=pick[1];
  if(r.ev.some(e=>e.cart||e.lift||e.k==="cartsend"))rides++;
  path+='URDL'[pick[0]]; s=r.s; if(s.p!==last){vis.add(s.p);} last=s.p; steps++;
  for(const e of r.ev){ if(e.k==="step"&&e.to!=null&&!e.cart&&!e.lift) vis.add(e.to); if(e.k==="carry"&&e.from!=null) vis.add(e.from);
   if((e.k==="slide"||e.k==="melt"||e.k==="sink"||e.k==="fanmove")&&e.from!=null&&e.to!=null&&!e.via){ let x=e.from%W,y=(e.from/W)|0; const tx=e.to%W,ty=(e.to/W)|0; for(let q=0;q<40;q++){ vis.add(y*W+x); if(x===tx&&y===ty)break; x+=Math.sign(tx-x); y+=Math.sign(ty-y);} } }
 }
 if(rides<minR||steps<minLen){R.short++;continue;}
 // the end must be a floor tile that is stepped once
 const t0=L.init.type[s.p]; if(!cand.has(s.p)||full[(s.p/W)|0][s.p%W]!==".")continue;
 // every visited candidate stays, the rest are holes
 const g=full.map(r=>r.split(''));for(const c of cand){const x=c%W,y=(c/W)|0;if(!vis.has(c))g[y][x]='#';}
 // doubles: a tile stepped twice in the walk is impossible (crumbles), so none
 g[(s.p/W)|0][s.p%W]='E';
 const map=g.map(r=>r.join(''));const k=map.join('/');if(seen.has(k))continue;seen.add(k);
 const res=bfs({map,em:sp.em,fan:sp.fan,jn:sp.jn});if(process.env.DBG&&res[0]===-1){console.log(path,JSON.stringify(map));process.exit();} if(res[0]<minLen||res[1]>(sp.maxN||1)){R['b'+(res[0]<minLen?res[0]<0?res[0]:'len':'n')]=(R['b'+(res[0]<minLen?res[0]<0?res[0]:'len':'n')]||0)+1;continue;}
 // count rides of the found solution
 const L2=parseLevel({map,em:sp.em,fan:sp.fan,jn:sp.jn});let s2=L2.init,rd=0,lv=0;for(const ch of res[3]){const q=tryMove(L2,s2,'URDL'.indexOf(ch));if(q.ev.some(e=>e.cart||e.lift||e.k==="cartsend"))rd++;if(q.ev.some(e=>e.k==='lever'||e.k==='rotate'))lv++;s2=q.s;}
 if(rd<minR||lv<(sp.minLev||0))continue;
 if(sp.need){const L3=parseLevel({map,em:sp.em,fan:sp.fan,jn:sp.jn});let s3=L3.init,got={};for(const ch of res[3]){const q=tryMove(L3,s3,'URDL'.indexOf(ch));s3=q.s;for(const e of q.ev)got[e.k]=(got[e.k]||0)+1;}if(sp.need.some(k=>!got[k]))continue;}
 console.log(res[0],'n'+res[1],'rides'+rd,'lev'+lv,'st'+res[2],JSON.stringify(map));
}
