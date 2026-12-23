const {parseLevel,tryMove}=require('./core.js');
const W=L=>i=>[i%L.W,(i/L.W)|0];
function run(def,moves){const L=parseLevel(def);let s=L.init;const xy=W(L);for(const m of moves){const r=tryMove(L,s,'URDL'.indexOf(m));if(!r){console.log('  blocked',m,tryMove.why);break;}s=r.s;console.log('  ',m,'->',xy(s.p),r.ev.map(e=>e.k+(e.via?'(via '+e.via.map(v=>xy(v)).join('>')+')':'')).join(','));}return {L,s};}
console.log('1 jugador por portal'); run({map:["SP...",".....","...P.","....E"]},'R');
console.log('2 bloque por portal (apaga fuego)'); let r=run({map:["SIP..",".....","..P.F","....E"]},'R'); console.log('   fuego?',r.s.type[14]);
console.log('3 rayo por portal'); {const L=parseLevel({map:["ZP...",".....","P....","....E","S...."],em:["R2"]}); console.log('  ',global.beams(L,L.init).map(b=>b.cells.map(i=>[i%5,(i/5)|0].join(',')).join(' ')));}
console.log('4 viento te lleva por portal'); run({map:["V.P..",".S...","....P",".....","....E"],fan:["R2"]},'U');
console.log('5 salida tapada'); run({map:["SP..","...X","..PX","...E"]},'R');
