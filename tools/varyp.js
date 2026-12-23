// node vary.js spec.json
// spec: {map, em, fan, place:"..", on:"=" (cells eligible), need:[["I","="],...] (each replacement must make it unsolvable), minLen, top}
require('./core.js');
const sp=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.sw+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=40000){let L;try{L=parseLevel(def);}catch(e){return [-3,0];}if(L.init.p!==L.start||zapped(L,L.init,L.start)||L.init.type.filter(t=>t===T.FIRE).length!==def.map.join('').split('F').length-1||L.init.ice.join()!==parseLevel({map:def.map}).init.ice.join())return [-4,0];let fr=new Map([[key(L.init),[L.init,1]]]);const seen=new Set(fr.keys());let d=0;
 while(fr.size){d++;const nx=new Map();let win=0;for(const [k,[s,c]] of fr)for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r)continue;if(r.s.win){win+=c;continue;}if(r.s.dead)continue;const kk=key(r.s);
  if(seen.has(kk)){if(nx.has(kk))nx.get(kk)[1]+=c;continue;}seen.add(kk);nx.set(kk,[r.s,c]);if(seen.size>cap)return [-2,0];}
  if(win)return [d,win,seen.size];fr=nx;}return [-1,0,seen.size];}
const on=sp.on||'=';const cellsFor=o=>{const a=[];sp.map.forEach((r,y)=>[...r].forEach((c,x)=>{if(o.includes(c))a.push([x,y]);}));return a;};const cells=cellsFor(on);const CE=(sp.onEach||[]).map(cellsFor);
const P=sp.place||'';const out=[];let tried=0;
function rec(idx,used,g,last){ if(idx===P.length){tried++;const map=g.map(r=>r.join('').split(',').join('.'));const def={map,em:sp.em,fan:sp.fan,jn:sp.jn};const [d,n,st]=bfs(def);if(d<(sp.minLen||1))return;
  for(const [a,b] of (sp.need||[])){const m2=map.map(r=>r.split(a).join(b));if(bfs({map:m2,em:sp.em,fan:sp.fan,jn:sp.jn})[0]>0)return;}
  out.push([d,n,st,JSON.stringify(map)]);if(n===1)console.log("F",d,st,JSON.stringify(map));return;}
 const CS=CE[idx]||cells;for(let i=(idx>0&&P[idx]===P[idx-1]&&!CE.length?last+1:0);i<CS.length;i++){if(used.includes(CS[i].join()))continue;const [x,y]=CS[i];const o=g[y][x];g[y][x]=P[idx];rec(idx+1,used.concat(CS[i].join()),g,i);g[y][x]=o;}}
rec(0,[],sp.map.map(r=>r.split('')));
out.sort((a,b)=>(b[0]-a[0])||(a[1]-b[1]));console.log('tried',tried,'ok',out.length);out.slice(0,sp.top||10).forEach(o=>console.log(o[0],'n'+o[1],'st'+o[2],o[3]));
