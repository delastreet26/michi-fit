const {parseLevel,tryMove}=require('./core.js');
const show=(L,s)=>{let o=[];for(let y=0;y<L.H;y++){let r='';for(let x=0;x<L.W;x++){const i=y*L.W+x;r+=i===s.p?'@':s.ice.includes(i)?'I':'.F...X~K.....=V'[s.type[i]]||'?';}o.push(r);}return o.join('|');};
function run(def,moves){const L=parseLevel(def);let s=L.init;const out=['init '+show(L,s)];
 for(const c of moves){const r=tryMove(L,s,'URDL'.indexOf(c)); if(!r){out.push(c+':X('+tryMove.why+')');continue;} s=r.s; out.push(c+':'+show(L,s)+(s.dead?' †':'')+(s.win?' ★':'')+' ['+r.ev.filter(e=>e.k!=='step').map(e=>e.k+(e.wind?'w':'')).join(' ')+']');}
 console.log(def.map.join('|'),JSON.stringify(def.fan||''),'\n   '+out.join('\n   '));}
run({map:["V....",".S...","....."],fan:["R2"]},"U");
run({map:["V..#.",".S...","....."],fan:["R2"]},"U");
run({map:["V.F..","S....","....."],fan:["R2"]},"");
run({map:["VI..F","S....","....."],fan:["R2"]},"");
run({map:["....I.","V.K...","S....."],fan:["R1"]},"RU");
run({map:["Z.V..I","S....."],em:["R0"],fan:["RB"]},"");
