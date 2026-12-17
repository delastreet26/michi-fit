require("./core.js");
const L=parseLevel(JSON.parse(process.argv[2]));let s=L.init;const W=L.W;const f=c=>"("+(c%W)+","+Math.floor(c/W)+")";let i=0;
for(const ch of process.argv[3]){const r=tryMove(L,s,"URDL".indexOf(ch));if(!r){console.log(i+1,ch,'blocked');break;}s=r.s;i++;console.log(i,ch,f(s.p),'rem',remaining(s),r.ev.filter(e=>e.k!="step").map(e=>e.k+(e.i!=null?f(e.i):"")+(e.to!=null?"->"+f(e.to):"")).join(" "),s.dead?'DEAD':'');}
