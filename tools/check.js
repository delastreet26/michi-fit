const {analyze}=require('./core.js');
const lv=eval(require('fs').readFileSync(process.argv[2],'utf8'));
lv.forEach((l,i)=>{const a=analyze(l.map,2e6); console.log(String(i+1).padStart(2), l.name.padEnd(22), a.sols>0?'OK ':'NO!', `sols=${a.sols} all=${a.solsAll} len=${a.shortest}/${a.shortestAll} states=${a.states} dead=${(a.dead/(a.states+1)).toFixed(2)} gems=${a.gems}`);});
