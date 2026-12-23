const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{for(let i=0;i<136;i++)save.done[i]={stars:3};save.seen=['move','U','Z','K','2','X'];closeModal();startLevel(136);});
await p.waitForTimeout(500);
console.log('intro:',await p.evaluate(()=>{const c=document.querySelector('#card');return c?c.innerText.slice(0,80):'';}));
await p.screenshot({path:'btn_intro.png'});
await p.click('#card button');await p.waitForTimeout(300);
const key=k=>p.keyboard.press(k);
// first try: ride bottom track without shield -> death
for(const k of ['ArrowDown','ArrowDown','ArrowDown','ArrowDown','ArrowRight']) {await key(k);await p.waitForTimeout(250);}
await p.waitForTimeout(150);await p.screenshot({path:'btn_preview.png'});
await key('ArrowRight');await p.waitForTimeout(520);await p.screenshot({path:'btn_death_mid.png'});
await p.waitForTimeout(1500);console.log('death:',await p.evaluate(()=>{const c=document.querySelector('#card');return c?c.innerText.slice(0,60):'';}));
await p.evaluate(()=>{closeModal();startLevel(136);});await p.waitForTimeout(400);
for(const k of ['ArrowRight','ArrowRight','ArrowDown']){await key(k);await p.waitForTimeout(250);}
await key('ArrowRight');await p.waitForTimeout(260);await p.screenshot({path:'btn_send.png'});
await p.waitForTimeout(600);await p.screenshot({path:'btn_after.png'});
console.log(errs);await b.close();})();
