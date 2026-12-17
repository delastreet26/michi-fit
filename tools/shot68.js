const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{closeModal();startLevel(67);});await p.waitForTimeout(600);
await p.evaluate(()=>closeModal());await p.waitForTimeout(300);
await p.screenshot({path:'l68.png'});await b.close();})();
