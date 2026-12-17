// prueba posiciones de S y E sobre un esqueleto hecho a mano
const {analyze}=require('./core.js');
const sk=JSON.parse(process.argv[2]); const extra=JSON.parse(process.argv[3]||'{}');
const res=[];
for(let y=0;y<sk.length;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.')
 for(let v=0;v<sk.length;v++)for(let u=0;u<sk[0].length;u++)if(sk[v][u]==='.'&&(u!==x||v!==y)){
  const m=sk.map(r=>r.split('')); m[y][x]='S'; m[v][u]='E'; const map=m.map(r=>r.join(''));
  const a=analyze({map,...extra},3e5); if(a.sols>=1&&a.sols<=3) res.push([a.sols,a.shortest,(a.dead/(a.states+1)).toFixed(2),JSON.stringify(map)]);
 }
res.sort((a,b)=>a[0]-b[0]||b[2]-a[2]); res.slice(0,+process.env.TOP||12).forEach(r=>console.log(r.join('  ')));
console.log('total',res.length);
