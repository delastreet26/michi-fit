const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='VU');closeModal();startLevel(175);});await p.waitForTimeout(700);await p.screenshot({path:'vu_intro.png'});
await p.evaluate(()=>{closeModal();});await p.waitForTimeout(700);await p.screenshot({path:'b176.png'});
await p.evaluate(()=>{startLevel(176);});await p.waitForTimeout(700);await p.screenshot({path:'b177.png'});
console.log(errs);await b.close();})();
