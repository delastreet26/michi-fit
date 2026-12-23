const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
for(const i of [67,81,102]){await p.evaluate(i=>{closeModal();startLevel(i);},i);await p.waitForTimeout(300);
 for(let k=0;k<6;k++){ if(await p.evaluate(()=>document.getElementById('modal').hidden)) break; await p.click('#card [data-a=ok]'); await p.waitForTimeout(200);}
 await p.waitForTimeout(300); await p.screenshot({path:`warm_${i}.png`}); console.log(i+1, await p.evaluate(()=>[B.top, B.name, MUS.song]));}
console.log(errs);await b.close();})();
