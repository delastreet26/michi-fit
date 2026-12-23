const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='VB');const out=[];for(const i of [159,160,163,164,165,166,167]){const m=LEVELS[i].map.join('');const mc=MECH.find(mc=>!save.seen.includes(mc.k)&&mc.test(m,LEVELS[i]));out.push((i+1)+':'+(mc?mc.k:'-'));}return out;});
console.log(r);
await p.evaluate(()=>{save.seen=MECH.map(m=>m.k).filter(k=>k!=='VB');closeModal();startLevel(160);});await p.waitForTimeout(700);await p.screenshot({path:'vb.png'});
await b.close();})();
