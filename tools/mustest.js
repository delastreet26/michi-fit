const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file://'+process.cwd()+'/test.html#creador');await pg.waitForTimeout(400);
await pg.mouse.click(200,600); 
await pg.evaluate(()=>{audioInit();closeModal();startLevel(12);});await pg.waitForTimeout(300);
while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
await pg.waitForTimeout(1500);
console.log('music on',await pg.evaluate(()=>MUS.on), 'ac',await pg.evaluate(()=>AC&&AC.state));
await pg.click('#bSound'); console.log('label',await pg.textContent('#bSound'),await pg.evaluate(()=>MUS.on));
await pg.click('#bSound'); console.log('label',await pg.textContent('#bSound'));
await pg.click('#bSound'); console.log('label',await pg.textContent('#bSound'),await pg.evaluate(()=>MUS.on));
await pg.screenshot({path:'snd.png'});
await pg.click('#bMap'); await pg.waitForTimeout(300); console.log('on map',await pg.evaluate(()=>MUS.on));
console.log('errors',errs);await b.close();})();
