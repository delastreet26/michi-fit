const {parseLevel,tryMove}=require('./core.js');
function run(map,moves){const L=parseLevel({map});let s=L.init;const out=[];
 for(const c of moves){const r=tryMove(L,s,'URDL'.indexOf(c)); if(!r){out.push(c+':X('+tryMove.why+')');continue;} s=r.s; out.push(c+':'+(s.p%L.W)+','+((s.p/L.W)|0)+(s.dead?'†':'')+' '+r.ev.filter(e=>e.k!=='step').map(e=>e.k+(e.to!=null?'→'+e.to:'')).join(' '));}
 console.log(map.join('|'),'\n  ',out.join('  |  '));}
run(["S===.."],"R");          // slide, land on first floor
run(["S===#."],"R");          // fall into void
run(["S===X."],"R");          // stop on ice before pillar
run([".S=.","...."],"LRR");   // walk back, hole at S → fall later?
run(["SII..."],"R");          // A adjacent B: B flies, player stays
run(["SI.I.."],"R");          // A slides, hits B, B flies
run(["S.I=.","....."],"RR");  // push block across ice floor
