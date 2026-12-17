const {analyze}=require('./core.js');const base=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const into=JSON.parse(process.argv[3]); // dir letters that point into P, per fan
const out=[];const D='URDL';
const opts=into.map(c=>D.split('').filter(x=>x!==c));
for(const a of opts[0])for(const b of opts[1])for(const c of opts[2])for(const d of opts[3]){
 const fan=[a,b,c,d].map(x=>x+'2*');
 // also try every S cell in control rows
 for(let y=0;y<5;y++)for(let x=0;x<base.map[0].length;x++){ if(base.map[y][x]!=='.'&&base.map[y][x]!=='S') continue;
  const map=base.map.map(r=>r.replace('S','.'));const m=map[y].split('');m[x]='S';map[y]=m.join('');
  const r=analyze({...base,map,fan},+process.env.LIM||5e5); if(r.sols>0) out.push([r.sols,r.shortest,fan.join(','),x+','+y]); }}
out.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);console.log('total',out.length);out.slice(0,15).forEach(r=>console.log(r.join('  ')));
