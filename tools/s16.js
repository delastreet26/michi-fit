const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(400);
for(const i of [156,159]){await p.evaluate(i=>{save.seen=MECH.map(m=>m.k);closeModal();startLevel(i);},i);await p.waitForTimeout(500);await p.screenshot({path:'s16_'+(i+1)+'.png',clip:{x:0,y:90,width:410,height:560}});}
await b.close();})();
