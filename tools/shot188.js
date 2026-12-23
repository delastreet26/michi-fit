const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();startLevel(187);});await p.waitForTimeout(900);
await p.screenshot({path:'/tmp/l188.png'});console.log(errs);await b.close();})();
