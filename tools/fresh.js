const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(1200);await p.screenshot({path:'f_map.png'});
await p.click('#bGo',{force:true});await p.waitForTimeout(600);await p.screenshot({path:'f_l1.png'});
console.log(errs);await b.close();})();
