// node carve.js '<template json>' MOVES  -> plays MOVES on the template (all '.' floor), holes every unvisited '.', E at the end
require('./core.js');
const def=JSON.parse(process.argv[2]), mv=process.argv[3];
const full=def.map.map(r=>r.replace(/E/g,'.'));const L=parseLevel(Object.assign({},def,{map:full}));const W=L.W;
let s=L.init;const vis=new Set([s.p]);
for(const [i,ch] of [...mv].entries()){const r=tryMove(L,s,'URDL'.indexOf(ch));if(!r){console.log('bloqueado en',i+1,ch,tryMove.why,'pos',s.p%W,(s.p/W)|0);process.exit();}
 if(r.s.dead){console.log('muere en',i+1,ch,r.ev.map(e=>e.k).join(','));process.exit();} s=r.s; vis.add(s.p); for(const e of r.ev){ if(e.k==="step"&&e.to!=null&&!e.cart&&!e.lift) vis.add(e.to); if(e.k==="carry"&&e.from!=null) vis.add(e.from); if((e.k==="slide"||e.k==="melt"||e.k==="sink"||e.k==="fanmove")&&e.from!=null&&e.to!=null){ const W2=L.W; let x=e.from%W2,y=(e.from/W2)|0; const tx=e.to%W2,ty=(e.to/W2)|0; while(true){ vis.add(y*W2+x); if(x===tx&&y===ty)break; x+=Math.sign(tx-x); y+=Math.sign(ty-y);} } } }
const g=full.map(r=>r.split(''));
for(let y=0;y<g.length;y++)for(let x=0;x<g[y].length;x++){const i=y*W+x;if((g[y][x]==='.'||g[y][x]==='2')&&!vis.has(i))g[y][x]='#';}
g[(s.p/W)|0][s.p%W]='E';
console.log(JSON.stringify(Object.assign({},def,{map:g.map(r=>r.join(''))})));
