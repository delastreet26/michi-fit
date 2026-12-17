const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(500);
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='U');closeModal();startLevel(135);});await p.waitForTimeout(400);
console.log('intro:',await p.evaluate(()=>document.querySelector('#card').innerText.slice(0,60)));
await p.click('#card button');await p.waitForTimeout(200);
for(const d of [1,1,2,2,1,2]){await p.evaluate(d=>act(d),d);await p.waitForTimeout(300);}
await p.screenshot({path:'ct_pre.png',clip:{x:0,y:60,width:410,height:560}});
await p.evaluate(()=>act(1));
for(const ms of [250,500]){await p.waitForTimeout(250);await p.screenshot({path:'ct_'+ms+'.png',clip:{x:0,y:60,width:410,height:560}});}
await p.waitForTimeout(1500);
console.log('modal:',await p.evaluate(()=>document.querySelector('#card').innerText));
console.log(errs);await b.close();})();
