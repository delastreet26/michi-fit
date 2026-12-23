const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{save.done=save.done||{};for(let i=0;i<160;i++)save.done[i]={stars:3};});
await p.evaluate(()=>{closeModal();startLevel(160);});await p.waitForTimeout(600);const t=[];for(let k=0;k<6;k++){const h=await p.evaluate(()=>{const e=document.querySelector('.modal h2,.modal h3,#modal h2');return e?e.textContent:null;});t.push(h);await p.evaluate(()=>closeModal());await p.waitForTimeout(200);}console.log(t);await p.screenshot({path:'l161.png'});
await p.evaluate(()=>{closeModal();startLevel(167);});await p.waitForTimeout(600);await p.screenshot({path:'l168.png'});
console.log(errs);await b.close();})();
