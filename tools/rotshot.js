const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:400,height:760}});
const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html'); await pg.waitForTimeout(700);
await pg.evaluate(()=>{save.seen=save.seen.filter(k=>k!=='V*');closeModal();startLevel(45);}); await pg.waitForTimeout(500);
await pg.screenshot({path:'rot_intro.png'});
await pg.evaluate(()=>closeModal()); await pg.waitForTimeout(200);
for(const k of ['ArrowUp','ArrowLeft','ArrowLeft']){await pg.keyboard.press(k);await pg.waitForTimeout(500);}
await pg.waitForTimeout(400); await pg.screenshot({path:'rot_after.png'});
console.log(errs); await b.close();})();
