const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k).filter(k=>k!=='b');persist();renderMap();startLevel(177);});await p.waitForTimeout(900);
await p.screenshot({path:'raft_intro.png'});
await p.click('#card button',{force:true});await p.waitForTimeout(600);await p.screenshot({path:'raft_l1.png'});
const keys={U:'ArrowUp',R:'ArrowRight',D:'ArrowDown',L:'ArrowLeft'};
for(const ch of 'RDRD'){await p.keyboard.press(keys[ch]);await p.waitForTimeout(420);}   // board then sail
await p.keyboard.press('ArrowDown'); await p.waitForTimeout(60); await p.screenshot({path:'raft_mid.png'}); await p.waitForTimeout(500);
await p.screenshot({path:'raft_on.png'});
console.log(errs);await b.close();})();
