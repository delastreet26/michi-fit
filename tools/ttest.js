const {parseLevel,tryMove}=require('./core.js');
function run(map,moves,extra={}){const L=parseLevel({map,...extra});let s=L.init,out=[];for(const c of moves){const r=tryMove(L,s,'URDL'.indexOf(c));if(!r){out.push(c+':NO('+tryMove.why+')');break;}s=r.s;out.push(c+':'+(s.p%L.W)+','+((s.p/L.W)|0)+(s.dead?'†':'')+(s.win?'★':'')+'['+r.ev.map(e=>e.k+(e.via?'via'+e.via:'')).join(' ')+']');}return out.join(' | ');}
console.log('a cae      ', run(['S.T','...','---','...','..E'],'RR'));
console.log('b vacío    ', run(['S.T','...','---','..#','..E'],'RR'));
console.log('c pilar    ', run(['S.T','...','---','..X','..E'],'RR'));
console.log('d hielo>F  ', run(['SIT','...','---','..F','..E'],'R'));
console.log('e hielo>~  ', run(['SIT','...','---','.~~','..E'],'R'));
console.log('f rayo     ', run(['Z..','S.T','---','...','..E'],'D',{em:['D2']}));
console.log('g gana     ', run(['S.T','---','.E.'],'RRD').slice(0,200));
console.log('h 3 pisos  ', run(['S.T','---','.TE','---','...'],'RR'));
const {parseLevel:pl}=require('./core.js'); const L3=pl({map:['S.T','---','.T.','---','..E']}); console.log('below',JSON.stringify(L3.below),'sep',[...L3.sep]);
console.log('i palanca  ', run(['K.S','..T','---','Z..','..E'],'L',{em:['R0']}));
