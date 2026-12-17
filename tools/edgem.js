const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
for(const lv of [66,89]){
await p.evaluate(i=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();openEditor();edFromDef(LEVELS[i]);},lv);await p.waitForTimeout(300);
await p.click('#edSolve');
await p.waitForFunction(()=>!document.getElementById('edMore')&&!document.getElementById('edReport').hidden,null,{timeout:120000});
console.log('R',lv+1,await p.evaluate(()=>document.getElementById('edReport').innerText));}
await p.evaluate(()=>document.getElementById('edReport').scrollIntoView());await p.screenshot({path:'e_gem.png'});
console.log('tools',await p.evaluate(()=>ED_CATS.map(c=>c.join('/')).join(' | ')));
console.log(errs);await b.close();})();
