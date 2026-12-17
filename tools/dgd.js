// node dg.js template.json seed restarts nodeBudget minLen
// randomized DFS walks (with backtracking) over the template; each long enough walk that has the needed events is carved and checked for a unique solution
require('./core.js');
const sp=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
let rs=+process.argv[3];const rnd=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff;};
const restarts=+process.argv[4], budget=+process.argv[5], minLen=+process.argv[6];
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.sw+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(','):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=150000){const L=parseLevel(def);let fr=new Map([[key(L.init),[L.init,1,'']]]);const seen=new Set(fr.keys());let d=0;
 while(fr.size){d++;const nx=new Map();let win=0,sol='';for(const [k,[s,c,p]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){win+=c;sol=p+'URDL'[m];continue;}if(r.s.dead)continue;const kk=key(r.s);
  if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c,p+'URDL'[m]]);if(seen.size>cap)return [-2];}
  if(win)return [d,win,seen.size,sol];fr=nx;}return [-1];}
const full=sp.map.map(r=>r.replace(/E/g,'.'));const W=Math.max(...full.map(r=>r.length));
const def={map:full,em:sp.em,fan:sp.fan,jn:sp.jn};const L=parseLevel(def);
const cand=new Set();full.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.'||(sp.optF&&c==='F'))cand.add(y*W+x);}));
const need=sp.need||[];const done=new Set();
function visit(ev,vis){for(const e of ev){ if(e.k==="step"&&e.to!=null&&!e.cart&&!e.lift) vis.push(e.to); if(e.k==="carry"&&e.from!=null) vis.push(e.from);
  if((e.k==="slide"||e.k==="melt"||e.k==="sink"||e.k==="fanmove")&&e.from!=null&&e.to!=null&&!e.via){ let x=e.from%W,y=(e.from/W)|0; const tx=e.to%W,ty=(e.to/W)|0; for(let q=0;q<40;q++){ vis.push(y*W+x); if(x===tx&&y===ty)break; x+=Math.sign(tx-x); y+=Math.sign(ty-y);} } }}
const ST={};process.on('exit',()=>console.error(JSON.stringify(ST)));const st=k=>ST[k]=(ST[k]||0)+1;
function tryCarve(path,s,vis,got){st('call');
  if(path.length<minLen){st('short');return;} if(!cand.has(s.p)||full[(s.p/W)|0][s.p%W]!=='.'){st('endtile');return;}
  if(need.some(k=>!got[k])){st('need');return;}
  const vs=new Set(vis);const g=full.map(r=>r.split(''));for(const c of cand){if(!vs.has(c))g[(c/W)|0][c%W]='#';}
  g[(s.p/W)|0][s.p%W]='E';const map=g.map(r=>r.join(''));const k=map.join('/');if(done.has(k))return;done.add(k);
  const res=bfs({map,em:sp.em,fan:sp.fan,jn:sp.jn});if(res[0]<minLen||res[1]>(sp.maxN||1)){st('bfs'+(res[0]<0?res[0]:res[0]<minLen?'len':'n'));return;}
  // the found solution must still have the needed events
  const L3=parseLevel({map,em:sp.em,fan:sp.fan,jn:sp.jn});let s3=L3.init;const g3={};for(const ch of res[3]){const q=tryMove(L3,s3,'URDL'.indexOf(ch));s3=q.s;for(const e of q.ev)g3[e.k]=(g3[e.k]||0)+1;}
  if(need.some(k=>!g3[k]))return;
  require('fs').appendFileSync(process.env.OUT||'/dev/stdout',[res[0],'n'+res[1],'st'+res[2],JSON.stringify(map),res[3]].join(' ')+'\n');
}
for(let r=0;r<restarts;r++){
  let nodes=0;const seenS=new Set();
  const rec=(s,path,vis,got,still)=>{
    if(++nodes>budget) return; if(path.length>(global.MX||0)){global.MX=path.length;global.MP=path;}
    const opts=[];for(let m=0;m<4;m++){const q=tryMove(L,s,m);if(!q||q.s.dead||q.s.win)continue;const isStill=q.s.p===s.p;if(isStill&&still>=(sp.maxStill||2))continue;opts.push([m,q,isStill]);}
    if(!opts.some(o=>!o[2])) tryCarve(path,s,vis,got);
    for(let i=opts.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
    for(const [m,q,isStill] of opts){const k=key(q.s);if(seenS.has(k))continue;seenS.add(k);
      const v2=vis.slice();v2.push(q.s.p);visit(q.ev,v2);const g2=Object.assign({},got);for(const e of q.ev)g2[e.k]=1;
      rec(q.s,path+'URDL'[m],v2,g2,isStill?still+1:0); if(nodes>budget) return;}
  };
  rec(L.init,'',[L.init.p],{},0);
}
process.on('exit',()=>console.error('max',global.MX,global.MP));
