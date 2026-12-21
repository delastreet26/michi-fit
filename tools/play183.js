const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const info=await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();startLevel(182);return [LEVELS[182].name,LEVELS[182].map,SOLS[LEVELS[182].name]];});
console.log(JSON.stringify(info));await p.waitForTimeout(800);
const keys={U:'ArrowUp',R:'ArrowRight',D:'ArrowDown',L:'ArrowLeft'};
for(const ch of info[2]){await p.keyboard.press(keys[ch]);await p.waitForTimeout(650);}
await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/p183.png'});
console.log('win?',await p.evaluate(()=>[S.win,S.dead,over]),errs);await b.close();})();
