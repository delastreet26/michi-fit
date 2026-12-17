const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({...devices['Pixel 7']}); const pg=await ctx.newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(700);
 await pg.evaluate(()=>{closeModal();startLevel(52);}); await pg.waitForTimeout(200);
 await pg.screenshot({path:'pt_intro.png'});
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.waitForTimeout(300); await pg.screenshot({path:'pt_0.png'});
 for(const c of 'RRRDDLLLU'){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]); await pg.waitForTimeout(350);}
 await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(160); await pg.screenshot({path:'pt_mid.png'});
 await pg.waitForTimeout(900); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(110); await pg.screenshot({path:'pt_tp.png'});
 await pg.waitForTimeout(800); await pg.screenshot({path:'pt_after.png'});
 console.log(errs); await b.close();})();
