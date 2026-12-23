const {spawn}=require('child_process'); const fs=require('fs');
const lines=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>{const [id,cfg]=l.split('|');return {id,cfg};});
let i=0, running=0;
function next(){ while(running<4&&i<lines.length){ const {id,cfg}=lines[i++]; running++;
  const p=spawn('timeout',['700','node','gen3.js',cfg,String(+id*7+3)]); const out=fs.createWriteStream('r_'+id+'.txt'); p.stdout.pipe(out); p.stderr.pipe(out);
  p.on('close',()=>{running--; next(); if(running===0&&i>=lines.length) console.log('done');}); } }
next();
