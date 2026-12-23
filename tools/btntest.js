const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html#creador');await pg.waitForTimeout(400);await pg.mouse.click(200,600);
await pg.evaluate(()=>{audioInit();closeModal();startLevel(12);});await pg.waitForTimeout(300);
while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
await pg.click('#bMusic'); await pg.click('#bSfx'); await pg.waitForTimeout(200);
console.log(await pg.evaluate(()=>({music:save.music,sound:save.sound,on:MUS.on})));
await pg.screenshot({path:'btns.png',clip:{x:0,y:40,width:412,height:90}});
await pg.click('#bMusic'); console.log(await pg.evaluate(()=>({music:save.music,on:MUS.on})), errs);await b.close();})();
