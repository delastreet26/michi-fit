const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(500);
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='Y');closeModal();startLevel(120);});await p.waitForTimeout(500);
console.log('modal:',await p.evaluate(()=>document.querySelector('#modal')&&!document.querySelector('#modal').hidden?document.querySelector('#card').innerText:''));
await p.screenshot({path:'lt_0.png'});
await p.click('#card button');await p.waitForTimeout(200);
for(const d of [3,2,2,1,1]){await p.evaluate(d=>act(d),d);await p.waitForTimeout(260);}
await p.evaluate(()=>act(0));
for(const ms of [80,170,300]){await p.waitForTimeout(ms===80?80:90);await p.screenshot({path:'lt_'+ms+'.png',clip:{x:0,y:60,width:410,height:560}});}
await p.waitForTimeout(400);await p.screenshot({path:'lt_end.png',clip:{x:0,y:60,width:410,height:560}});
console.log(errs);await b.close();})();
