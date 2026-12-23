const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file://'+process.cwd()+'/test.html#creador');await pg.waitForTimeout(400);await pg.mouse.click(200,600);
for(const i of [0,6,10,16,20,26,30,36]){ await pg.evaluate(i=>{audioInit();closeModal();startLevel(i);},i); await pg.waitForTimeout(900);
  console.log(i+1, await pg.evaluate(()=>MUS.song+' '+MUS.on)); }
console.log('errors',errs);await b.close();})();
