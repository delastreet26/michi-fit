const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({...devices['Pixel 7'],deviceScaleFactor:1})).newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(600);
 await pg.evaluate(()=>{closeModal();startLevel(62);}); await pg.waitForTimeout(200);
 await pg.screenshot({path:'t_intro.png'});
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.waitForTimeout(300); await pg.screenshot({path:'t_0.png'});
 for(const c of 'RRRDDLLLU'){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]); await pg.waitForTimeout(300);}
 await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(900); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(150); await pg.screenshot({path:'t_drop.png'});
 await pg.waitForTimeout(900); await pg.screenshot({path:'t_after.png'});
 console.log(errs); await b.close();})();
