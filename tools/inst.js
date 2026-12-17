const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [dev,name] of [['iPhone 13','ios'],['Pixel 7','android']]){
  const ctx=await b.newContext({...devices[dev]}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
  const sw=await p.evaluate(async()=>{ const r=await navigator.serviceWorker.getRegistration(); return !!r; });
  const man=await p.evaluate(async()=>{ const r=await fetch('manifest.webmanifest'); const j=await r.json(); return j.icons.length; });
  await p.click('#bInstall'); await p.waitForTimeout(500); await p.screenshot({path:'i_'+name+'.png'});
  console.log(name,'sw',sw,'icons',man,errs); await ctx.close(); }
await b.close();})();
