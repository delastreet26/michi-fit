const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='M');closeModal();startLevel(168);});await p.waitForTimeout(700);await p.screenshot({path:'m169.png'});
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k);closeModal();startLevel(169);});await p.waitForTimeout(700);await p.screenshot({path:'m170.png'});
await p.evaluate(()=>{closeModal();startLevel(170);});await p.waitForTimeout(700);await p.screenshot({path:"m171.png"});await p.evaluate(()=>{closeModal();startLevel(171);});await p.waitForTimeout(700);await p.screenshot({path:"m172.png"});
console.log(errs);await b.close();})();
