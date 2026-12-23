const {analyze}=require('./core.js');const sk=JSON.parse(process.argv[2]);const ex=JSON.parse(process.argv[3]||'{}');const res=[];
for(let sy=0;sy<sk.length;sy++)for(let sx=0;sx<sk[0].length;sx++)if(sk[sy][sx]==='.')
for(let y=0;y<sk.length;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.'&&(x!==sx||y!==sy)){const m=sk.map(r=>r.split(''));m[y][x]='E';m[sy][sx]='S';const a=analyze({map:m.map(r=>r.join('')),...ex},5e5);if(a.sols)res.push(`S${sx},${sy} E${x},${y} sols${a.sols} len${a.shortest}`);}
console.log(res.length);console.log(res.slice(0,30).join('\n'));
