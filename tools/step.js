const {parseLevel,tryMove}=require('./core.js');
const def=eval('('+process.argv[2]+')'); const L=parseLevel(def); let s=L.init;
for(const c of process.argv[3]){const r=tryMove(L,s,'URDL'.indexOf(c)); if(!r){console.log(c,'RECHAZADO');break;}
 s=r.s; console.log(c,'pos',s.p%L.W,(s.p/L.W|0),(r.ev||r.events||[]).map(e=>e.type||e.t||JSON.stringify(e).slice(0,40)).join(','),s.dead?'MUERTO':'',s.win?'GANA':'');}
