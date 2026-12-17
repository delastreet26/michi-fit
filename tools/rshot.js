const fs=require('fs');const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
fs.writeFileSync('test.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+html+'</body></html>');
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({...devices['Pixel 7'],deviceScaleFactor:1})).newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(600);
 for(const i of [56,59]){ await pg.evaluate(i=>{closeModal();startLevel(i);},i); await pg.waitForTimeout(150);
  while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
  await pg.waitForTimeout(300); await pg.screenshot({path:'r_'+(i+1)+'.png',fullPage:false}); }
 console.log(errs); await b.close();})();
