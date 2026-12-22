const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:780},acceptDownloads:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const N0=+process.env.N||5;
const info=await p.evaluate((N0)=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();startLevel(N0-1);return [SOLS[LEVELS[N0-1].name]];},N0);
await p.waitForTimeout(700);
const keys={U:'ArrowUp',R:'ArrowRight',D:'ArrowDown',L:'ArrowLeft'};
for(const ch of info[0]){await p.keyboard.press(keys[ch]);await p.waitForTimeout(450);}
await p.waitForSelector('[data-a="story"]',{timeout:15000});await p.waitForTimeout(1500);
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-a="story"]')]);
await dl.saveAs(process.env.OUT||'/tmp/story.png');console.log('descarga',dl.suggestedFilename(),errs);await b.close();})();
