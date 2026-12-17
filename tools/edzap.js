const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{ closeModal(); const old=edToDef; edToDef=()=>({map:['Z....','S....','....E'],em:['D2']}); const a=edCheck(); edToDef=()=>({map:['Z....','.S...','....E'],em:['D2']}); const b=edCheck(); edToDef=old; return [a,b]; });
console.log(r, errs); await b.close();})();
