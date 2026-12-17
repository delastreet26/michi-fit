const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{closeModal();startLevel(90);});await p.waitForTimeout(400);
for(let k=0;k<6;k++){ const t=await p.evaluate(()=>{const m=document.getElementById('modal');return m.hidden?null:document.querySelector('#card h2')?.textContent;}); if(!t)break; console.log('intro:',t); if(t.includes('ruedas')) await p.screenshot({path:'wh_intro.png'}); await p.click('#card [data-a=ok]'); await p.waitForTimeout(300);}
await p.keyboard.press('ArrowDown');await p.waitForTimeout(400);await p.keyboard.press('ArrowRight');await p.waitForTimeout(800);
await p.screenshot({path:'wh_push.png'});
console.log(errs);await b.close();})();
