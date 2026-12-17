const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(async()=>{ for(let i=0;i<120;i++) save.done[LEVELS[i].name]={stars:1+i%3,best:10+i,gems:i%2}; save.skin={top:3,mid:2,bot:1}; save.nick='Prueba'; save.cc='ES'; persist();
  const before=JSON.stringify(save.done); const code=await exportSave();
  save.done={}; save.skin=null; persist(); const n=await importSave(code); const after=JSON.stringify(save.done);
  let bad=0; try{ await importSave('TZ2.xxxx'); }catch(e){ bad=1; }
  return {len:code.length, n, same: JSON.stringify(Object.entries(JSON.parse(before)).sort())===JSON.stringify(Object.entries(JSON.parse(after)).sort()), skin:save.skin, bad}; });
console.log(JSON.stringify(r));
await p.evaluate(()=>renderMap()); await p.click('#bSave'); await p.waitForTimeout(500); await p.screenshot({path:'s_box.png'});
console.log(errs);await b.close();})();
