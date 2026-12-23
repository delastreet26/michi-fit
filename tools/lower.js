// test lower floor alone: args skeleton(with S fixed) extra ; tries all E
const {analyze}=require('./core.js');const sk=JSON.parse(process.argv[2]);const ex=JSON.parse(process.argv[3]||'{}');
for(let y=0;y<sk.length;y++)for(let x=0;x<sk[0].length;x++)if(sk[y][x]==='.'){const m=sk.map(r=>r.split(''));m[y][x]='E';const a=analyze({map:m.map(r=>r.join('')),...ex},5e5);if(a.sols)console.log(x,y,a.sols,a.shortest);}
