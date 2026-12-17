const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(400);
for(const m of [["S.Y","..E"],["S.Y","---","..Y","E.."],["S.Y","---","...","E.."],["S.Y","---","..y","E.."]]) console.log(JSON.stringify(m),await p.evaluate(m=>{edFromDef({map:m});return edCheck();},m));
console.log(errs);await b.close();})();
