const {analyze}=require('./core.js');const base=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const into=JSON.parse(process.argv[3]);const D='URDL';const opts=into.map(c=>D.split('').filter(x=>x!==c));
for(const a of opts[0])for(const b of opts[1])for(const c of opts[2])for(const d of opts[3]){
 const fan=[a,b,c,d].map(x=>x+'2*');const r=analyze({...base,fan},+process.env.LIM||4e5);
 console.log(fan.join(','),r.sols,r.shortest,r.states);}
