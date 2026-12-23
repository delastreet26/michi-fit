const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{closeModal();LEVELS.push({name:'zz test',tip:'',map:['.S.I...#.','.........','........E'],par:9});startLevel(LEVELS.length-1);});await p.waitForTimeout(300);
for(let k=0;k<6;k++){ if(await p.evaluate(()=>document.getElementById('modal').hidden)) break; await p.click('#card [data-a=ok]'); await p.waitForTimeout(200);}
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); await p.keyboard.press('ArrowRight');
for(const ms of [150,200,250]){await p.waitForTimeout(ms);await p.screenshot({path:`icehole_${ms}.png`,clip:{x:0,y:150,width:410,height:300}});}
console.log(await p.evaluate(()=>S.ice), errs);await b.close();})();
