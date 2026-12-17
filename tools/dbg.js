require('./core.js');const sp=JSON.parse(require('fs').readFileSync(process.argv[2]));
const full=sp.map.map(r=>r.replace(/E/g,'.'));const W=full[0].length;
let rs=7;const rnd=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff;};
const L=parseLevel({map:full,em:sp.em,fan:sp.fan});let s=L.init,steps=0;let log='';
for(let g=0;g<60;g++){const opts=[];for(let m=0;m<4;m++){const r=tryMove(L,s,m);if(!r||r.s.dead||r.s.win)continue;opts.push([m,r]);}if(!opts.length){log+=' STUCK';break;}const p=opts[Math.floor(rnd()*opts.length)];s=p[1].s;log+='URDL'[p[0]];}
console.log(log, remaining(s));
