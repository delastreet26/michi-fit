const {analyze}=require('./core.js');const base=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const into=JSON.parse(process.argv[3]);const D='URDL';const opts=into.map(c=>D.split('').filter(x=>x!==c));let n=0;
const cells=[];base.map.forEach((r,y)=>{if(y<5)for(let x=0;x<r.length;x++)if(r[x]==='.'||r[x]==='S')cells.push([x,y]);});
for(const a of opts[0])for(const b of opts[1])for(const c of opts[2])for(const d of opts[3])for(const [x,y] of (process.env.SC?JSON.parse(process.env.SC):cells)){
 const fan=[a,b,c,d].map(x=>x+'2*');const map=base.map.map(r=>r.replace('S','.'));const m=map[y].split('');m[x]='S';map[y]=m.join('');
 const r=analyze({...base,map,fan},+process.env.LIM||2e5); if(r.sols>0){n++;console.log(fan.join(','),x+','+y,r.sols,r.shortest);}}
console.log('total',n);
