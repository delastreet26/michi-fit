// node shot.js cands.txt out_prefix  (lines name|json) -> screenshot per level, plays its solution partly (arg3 = steps to play)
const {chromium}=require('playwright');const fs=require('fs');
const lines=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>l.split('|'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
for(const [n,j] of lines){ const d=JSON.parse(j); d.name='TEST '+n; d.tip=''; d.par=30;
 await p.evaluate(d=>{save.creator=true;LEVELS.push(d);closeModal();startLevel(LEVELS.length-1);closeModal();},d);await p.waitForTimeout(500);
 await p.evaluate(()=>closeModal&&closeModal());await p.waitForTimeout(200);
 await p.screenshot({path:process.argv[3]+n+'.png',clip:{x:0,y:60,width:410,height:560}}); }
console.log(errs);await b.close();})();
