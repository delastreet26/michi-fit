const {analyze}=require('./core.js');const base=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const into=JSON.parse(process.argv[3]);const D='URDL';const opts=into.map(c=>D.split('').filter(x=>x!==c));
const combos=[[]];for(const o of opts){const nx=[];for(const c of combos)for(const x of o)nx.push(c.concat(x));combos.splice(0,combos.length,...nx);}
const map0=base.map.map(r=>r.replace('S','.'));const rows=+process.env.CROWS||5;let n=0;
for(const cb of combos){const fan=cb.map(x=>x+'2*');
 for(let y=0;y<rows;y++)for(let x=0;x<map0[0].length;x++){if(map0[y][x]!=='.')continue;const map=map0.slice();const m=map[y].split('');m[x]='S';map[y]=m.join('');
  const r=analyze({...base,map,fan},+process.env.LIM||1e6);if(r.sols>0){n++;console.log(fan.join(','),x+','+y,r.sols,r.shortest,r.states);}}}
console.log('total',n);
