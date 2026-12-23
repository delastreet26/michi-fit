require('./core.js');
const key=s=>s.p+'|'+s.ice.join(',')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function bfs(def,cap=20000){const L=parseLevel(def);let fr=[L.init];const seen=new Set([key(L.init)]);let d=0;
 while(fr.length){d++;const nx=[];for(const s of fr)for(let k=0;k<4;k++){const r=tryMove(L,s,k);if(!r)continue;if(r.s.win)return d;if(r.s.dead)continue;const kk=key(r.s);if(seen.has(kk))continue;seen.add(kk);nx.push(r.s);if(seen.size>cap)return -2;}fr=nx;}return -1;}
const lowers=[["==.=E","===X=","X====","==X.X"],["E=.==","===X=","X====","==X.X"],["=.===","===X=","X===E","==X.X"],["==.==","E==X=","X====","==X.X"]];
const base=["S====","=X===","=IT==","====="];
const free=[];for(let y=0;y<4;y++)for(let x=0;x<5;x++)if(base[y][x]==='=')free.push([x,y]);
const out=[];
for(const low of lowers)for(let a=0;a<free.length;a++)for(let b=a+1;b<free.length;b++)for(let t=0;t<free.length;t++){if(t===a||t===b)continue;
 const g=base.map(r=>r.split(''));g[free[a][1]][free[a][0]]='.';g[free[b][1]][free[b][0]]='.';g[free[t][1]][free[t][0]]='T';
 const map=g.map(r=>r.join('')).concat(['-----'],low);const d=bfs({map});if(d<0)continue;
 const d2=bfs({map:map.map(r=>r.replace('I','='))});if(d2!==-1)continue;out.push([d,JSON.stringify(map)]);}
out.sort((x,y)=>y[0]-x[0]);console.log(out.length);out.slice(0,12).forEach(o=>console.log(o[0],o[1]));
