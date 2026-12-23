// lists levels whose lever (K) is within a few cells of the start
const fs=require('fs');const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
LEVELS.forEach((l,i)=>{ let s=null,ks=[]; l.map.forEach((r,y)=>[...r].forEach((c,x)=>{ if(c==='S') s=[x,y]; if(c==='K') ks.push([x,y]); }));
  if(!s||!ks.length) return; const d=Math.min(...ks.map(k=>Math.abs(k[0]-s[0])+Math.abs(k[1]-s[1])));
  if(d<=3) console.log(i+1,l.name,'dist',d); });
