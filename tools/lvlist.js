const fs=require('fs');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const fp=fs.readFileSync('fp_9798.txt','utf8').split('\n');
LEVELS.forEach((d,i)=>{ if(i>=60) return; const m=d.map.join(''); const set=[...new Set(m.replace(/[.S E#-]/g,''))].join(''); const f=(fp[i]||'').split(' '); console.log(i+1,d.name,'|',set,'|',d.map[0].length+'x'+d.map.length,'| len',(f[f.length-4]||'').length,'| sols',f[f.length-3],'| traps',f[f.length-1]); });
