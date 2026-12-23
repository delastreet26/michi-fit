const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const N0=+process.env.N; const info=await p.evaluate((N0)=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();startLevel(N0-1);return [LEVELS[N0-1].name,LEVELS[N0-1].map,SOLS[LEVELS[N0-1].name]];},N0);
console.log(JSON.stringify(info));await p.waitForTimeout(800);
const keys={U:'ArrowUp',R:'ArrowRight',D:'ArrowDown',L:'ArrowLeft'};
for(const ch of info[2]){await p.keyboard.press(keys[ch]);await p.waitForTimeout(650);}
await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/play.png'});
console.log('win?',await p.evaluate(()=>[S.win,S.dead,over]),errs);await b.close();})();
