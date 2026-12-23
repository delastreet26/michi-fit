const {parseLevel,tryMove}=require('./core.js');
function run(map,moves){ const L=parseLevel({map}); let s=L.init; const out=[]; for(const ch of moves){ const r=tryMove(L,s,'URDL'.indexOf(ch)); if(!r){out.push(ch+':X('+tryMove.why+')');continue;} s=r.s; out.push(ch+':'+r.ev.map(e=>e.k+(e.sail?'~':'')).join('+')+(s.dead?'!dead':'')+(s.win?'!WIN':'')); } return out.join(' '); }
console.log(run(['S.b~~.E'],'RRRRRR'));
console.log(run(['S.b~~.E'],'RRRLLRRR'));   // sail, return, step off
console.log(run(['S.bb~.E'],'RRR'));      // raft into raft
console.log(run(['S.b#.E'],'RRR'));      // raft into void
