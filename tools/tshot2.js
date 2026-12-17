const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({...devices['Pixel 7'],deviceScaleFactor:1})).newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(600);
 await pg.evaluate(()=>{closeModal();startLevel(61);}); await pg.waitForTimeout(200);
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.waitForTimeout(300); await pg.screenshot({path:'t2_0.png',clip:{x:0,y:90,width:412,height:640}});
 for(const c of 'LURURRDLD'){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]); await pg.waitForTimeout(350);}
 await pg.waitForTimeout(400); await pg.screenshot({path:'t2_adj.png',clip:{x:0,y:90,width:412,height:640}});
 console.log(errs); await b.close();})();
