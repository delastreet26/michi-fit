const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();openEditor();edFromDef({name:'Prueba',map:['S..','#X.','E..']});});
await p.click('#edSolve');
await p.waitForFunction(()=>!document.getElementById('edMore')&&!document.getElementById('edReport').hidden,null,{timeout:60000});
console.log(await p.evaluate(()=>document.getElementById('edReport').innerText));
console.log(errs);await b.close();})();
