const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
for(const i of [172,173,174]){await p.evaluate(i=>{save.seen=MECH.map(m=>m.k);closeModal();startLevel(i);},i);await p.waitForTimeout(700);await p.screenshot({path:'b'+(i+1)+'.png'});}
console.log(errs);await b.close();})();
