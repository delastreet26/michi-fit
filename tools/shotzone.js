const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k);for(let i=0;i<180;i++) save.done[lvKey(i)]={stars:3,gems:0}; persist(); renderMap(); document.getElementById('map')&&0; });
await p.evaluate(()=>{const t=document.getElementById('towerIn'); const sc=t.closest('[style*=overflow], #mapScreen')||t; window.scrollTo(0,0); const bs=[...document.querySelectorAll('.band')]; bs[bs.length-1].scrollIntoView(); });
await p.waitForTimeout(800);await p.screenshot({path:'zone_map.png'});
await p.evaluate(()=>{startLevel(184);});await p.waitForTimeout(900);await p.screenshot({path:'zone_lv.png'});
console.log(errs);await b.close();})();
