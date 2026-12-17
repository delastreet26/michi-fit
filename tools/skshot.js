const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html'); await pg.waitForTimeout(700);
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.click('#bSkin'); await pg.waitForTimeout(300);
 await pg.screenshot({path:'sk_0.png'});
 const rows=await pg.$$('.skinRow');
 await (await rows[0].$('[data-d="1"]')).click(); await (await rows[1].$('[data-d="1"]')).click(); await (await rows[2].$('[data-d="1"]')).click();
 await pg.waitForTimeout(200); await pg.screenshot({path:'sk_1.png'});
 await (await rows[0].$('[data-d="1"]')).click(); await pg.waitForTimeout(200); await pg.screenshot({path:'sk_lock.png'});
 await (await rows[0].$('[data-d="-1"]')).click();
 await pg.click('[data-a="ok"]'); await pg.waitForTimeout(400); await pg.screenshot({path:'sk_map.png'});
 await pg.evaluate(()=>{startLevel(0);}); await pg.waitForTimeout(300);
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.waitForTimeout(300); await pg.screenshot({path:'sk_game.png'});
 console.log(errs, await pg.evaluate(()=>JSON.stringify(save.skin))); await b.close();})();
