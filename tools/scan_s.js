const {analyze}=require('./core.js');const base=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const map0=base.map.map(r=>r.replace('S','.'));let n=0;
for(let y=0;y<5;y++)for(let x=0;x<map0[0].length;x++){if(map0[y][x]!=='.')continue;const map=map0.slice();const m=map[y].split('');m[x]='S';map[y]=m.join('');
 const r=analyze({...base,map},+process.env.LIM||2e6);console.log(x+','+y,r.sols,r.shortest,r.states);}
