// node evcheck.js '{"map":[...],"em":[],"fan":[]}' SOL  -> cuenta eventos de la solución
const {parseLevel,tryMove}=require('./core.js'); const def=JSON.parse(process.argv[2]); const L=parseLevel(def); let s=L.init; const c={};
for(const ch of process.argv[3]){ const r=tryMove(L,s,'URDL'.indexOf(ch)); if(!r){console.log('mov inválido',ch);break;} for(const e of r.ev){const k=e.k+(e.sail?'~vela':'')+(e.raft?'~sube':''); c[k]=(c[k]||0)+1;} s=r.s; }
console.log(JSON.stringify(c),'win',s.win);
